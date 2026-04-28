import { Router, type IRouter, type Request, type Response } from "express";
import { Readable } from "stream";
import multer from "multer";
import { db, productSpecsTable, productMediaTable } from "@workspace/db";
import { eq, asc, and } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";
import { openai } from "@workspace/integrations-openai-ai-server";
import { ObjectStorageService, ObjectNotFoundError } from "../lib/objectStorage";

const router: IRouter = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 20 * 1024 * 1024 } });
const objectStorageService = new ObjectStorageService();

const VALID_PRODUCT_IDS = ["pureview", "pureflat", "washer-1i", "washer-5i", "xzone-master", "gorenje-2026"];

// ─── Specs ────────────────────────────────────────────────────────────────────

/** GET /api/products/:productId/specs */
router.get("/products/:productId/specs", requireAuth(), async (req: Request, res: Response) => {
  const { productId } = req.params;
  if (!VALID_PRODUCT_IDS.includes(productId)) {
    res.status(404).json({ error: "Unknown product" }); return;
  }
  try {
    const specs = await db.select().from(productSpecsTable)
      .where(eq(productSpecsTable.productId, productId))
      .orderBy(asc(productSpecsTable.position), asc(productSpecsTable.id));
    res.json(specs);
  } catch (err) {
    console.error("GET specs error:", err);
    res.status(500).json({ error: "Failed to load specs" });
  }
});

/** POST /api/products/:productId/specs — replace all specs for a product */
router.post("/products/:productId/specs", requireAuth(["developer_admin", "manager", "trainer"]), async (req: Request, res: Response) => {
  const { productId } = req.params;
  if (!VALID_PRODUCT_IDS.includes(productId)) {
    res.status(404).json({ error: "Unknown product" }); return;
  }
  const { specs } = req.body as { specs: { key: string; value: string }[] };
  if (!Array.isArray(specs)) {
    res.status(400).json({ error: "specs must be an array of {key, value}" }); return;
  }
  try {
    await db.delete(productSpecsTable).where(eq(productSpecsTable.productId, productId));
    if (specs.length > 0) {
      await db.insert(productSpecsTable).values(
        specs.map((s, i) => ({ productId, key: s.key.trim(), value: s.value.trim(), position: i }))
      );
    }
    const saved = await db.select().from(productSpecsTable)
      .where(eq(productSpecsTable.productId, productId))
      .orderBy(asc(productSpecsTable.position));
    res.json(saved);
  } catch (err) {
    console.error("POST specs error:", err);
    res.status(500).json({ error: "Failed to save specs" });
  }
});

// ─── Spec sheet parsing ───────────────────────────────────────────────────────

/** POST /api/products/:productId/parse-spec — upload + AI parse, returns draft (NOT saved) */
router.post(
  "/products/:productId/parse-spec",
  requireAuth(["developer_admin", "manager", "trainer"]),
  upload.single("file"),
  async (req: Request, res: Response) => {
    const { productId } = req.params;
    if (!VALID_PRODUCT_IDS.includes(productId)) {
      res.status(404).json({ error: "Unknown product" }); return;
    }
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" }); return;
    }

    const { mimetype, buffer, originalname } = req.file;
    let rawContent = "";
    let isImageFile = false;

    try {
      if (mimetype === "application/pdf" || originalname.toLowerCase().endsWith(".pdf")) {
        // Parse PDF text
        const pdfParse = (await import("pdf-parse")).default;
        const parsed = await pdfParse(buffer);
        rawContent = parsed.text;
      } else if (
        mimetype.includes("spreadsheet") || mimetype.includes("excel") ||
        originalname.match(/\.(xlsx|xls|csv)$/i)
      ) {
        // Parse Excel/CSV
        const XLSX = await import("xlsx");
        const wb = XLSX.read(buffer, { type: "buffer" });
        const rows: string[] = [];
        wb.SheetNames.forEach(name => {
          const sheet = wb.Sheets[name]!;
          const data = XLSX.utils.sheet_to_csv(sheet);
          rows.push(`## Sheet: ${name}\n${data}`);
        });
        rawContent = rows.join("\n\n");
      } else if (mimetype.startsWith("image/")) {
        isImageFile = true;
      } else {
        // Treat as plain text
        rawContent = buffer.toString("utf-8");
      }

      let messages: Parameters<typeof openai.chat.completions.create>[0]["messages"];

      if (isImageFile) {
        const base64 = buffer.toString("base64");
        messages = [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `You are a product specification extractor. This is a product spec sheet image for a Hisense product (product ID: ${productId}).
Extract ALL technical specifications you can see. Return ONLY a JSON array like:
[{"key":"Gross Capacity","value":"600L"},{"key":"Energy Class","value":"A+++"}]
No markdown, no explanation — pure JSON array only.`,
              },
              { type: "image_url", image_url: { url: `data:${mimetype};base64,${base64}`, detail: "high" } },
            ],
          },
        ];
      } else {
        messages = [
          {
            role: "system",
            content: `You are a product specification extractor for Hisense appliances. Extract technical specifications from document text and return a clean JSON array. Each spec is an object with "key" (spec name) and "value" (spec value). Be thorough — include capacity, dimensions, energy ratings, speeds, programs, connectivity, display type, noise levels, motor type, and any other technical spec. Remove duplicates. Return ONLY a valid JSON array — no markdown, no explanation.`,
          },
          {
            role: "user",
            content: `Product ID: ${productId}\n\nDocument content:\n${rawContent.slice(0, 12000)}`,
          },
        ];
      }

      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages,
        temperature: 0.1,
        max_tokens: 2000,
      });

      const raw = completion.choices[0]?.message?.content?.trim() ?? "[]";

      // Strip markdown code fences if present
      const jsonStr = raw.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim();
      let specs: { key: string; value: string }[] = [];
      try {
        specs = JSON.parse(jsonStr);
        if (!Array.isArray(specs)) specs = [];
        // Validate shape
        specs = specs.filter(s => s && typeof s.key === "string" && typeof s.value === "string" && s.key.trim());
      } catch {
        specs = [];
      }

      res.json({ specs, rawText: rawContent.slice(0, 3000) });
    } catch (err) {
      console.error("parse-spec error:", err);
      res.status(500).json({ error: "Failed to parse spec file. Please try a different file." });
    }
  }
);

// ─── Media ────────────────────────────────────────────────────────────────────

/**
 * GET /api/products/:productId/image
 * Public (no auth) — streams the latest uploaded product image from GCS.
 * Returns 404 if no image has been uploaded yet (frontend falls back to static asset).
 */
router.get("/products/:productId/image", async (req: Request, res: Response) => {
  const { productId } = req.params;
  if (!VALID_PRODUCT_IDS.includes(productId)) {
    res.status(404).json({ error: "Unknown product" }); return;
  }
  try {
    const [row] = await db.select()
      .from(productMediaTable)
      .where(and(eq(productMediaTable.productId, productId), eq(productMediaTable.type, "image")))
      .limit(1);
    if (!row) { res.status(404).json({ error: "No image" }); return; }

    const objectFile = await objectStorageService.getObjectEntityFile(row.objectPath);
    const response   = await objectStorageService.downloadObject(objectFile);
    res.status(response.status);
    response.headers.forEach((value: string, key: string) => res.setHeader(key, value));
    res.setHeader("Cache-Control", "public, max-age=3600");
    if (response.body) {
      const nodeStream = Readable.fromWeb(response.body as Parameters<typeof Readable.fromWeb>[0]);
      nodeStream.pipe(res);
    } else {
      res.end();
    }
  } catch (err: unknown) {
    if (err instanceof ObjectNotFoundError) { res.status(404).json({ error: "Image file not found" }); return; }
    console.error("GET /products/:productId/image error:", err);
    res.status(500).json({ error: "Failed to serve image" });
  }
});

/** GET /api/products/:productId/media */
router.get("/products/:productId/media", requireAuth(), async (req: Request, res: Response) => {
  const { productId } = req.params;
  if (!VALID_PRODUCT_IDS.includes(productId)) {
    res.status(404).json({ error: "Unknown product" }); return;
  }
  try {
    const media = await db.select().from(productMediaTable)
      .where(eq(productMediaTable.productId, productId))
      .orderBy(asc(productMediaTable.createdAt));
    res.json(media);
  } catch (err) {
    console.error("GET media error:", err);
    res.status(500).json({ error: "Failed to load media" });
  }
});

/** POST /api/products/:productId/media — save a media record after GCS upload */
router.post("/products/:productId/media", requireAuth(["developer_admin", "manager", "trainer"]), async (req: Request, res: Response) => {
  const { productId } = req.params;
  if (!VALID_PRODUCT_IDS.includes(productId)) {
    res.status(404).json({ error: "Unknown product" }); return;
  }
  const { type, objectPath, fileName, mimeType, label } = req.body ?? {};
  if (!type || !objectPath) {
    res.status(400).json({ error: "type and objectPath are required" }); return;
  }
  try {
    // If it's an image, remove old product images first (one active image per product)
    if (type === "image") {
      await db.delete(productMediaTable).where(
        and(eq(productMediaTable.productId, productId), eq(productMediaTable.type, "image"))
      );
    }
    const [row] = await db.insert(productMediaTable).values({
      productId, type, objectPath,
      fileName: fileName ?? "",
      mimeType: mimeType ?? "",
      label: label ?? "",
    }).returning();
    res.status(201).json(row);
  } catch (err) {
    console.error("POST media error:", err);
    res.status(500).json({ error: "Failed to save media" });
  }
});

/** DELETE /api/products/:productId/media/:id */
router.delete("/products/:productId/media/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid id" }); return; }
  try {
    await db.delete(productMediaTable).where(eq(productMediaTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE media error:", err);
    res.status(500).json({ error: "Failed to delete media" });
  }
});

export default router;
