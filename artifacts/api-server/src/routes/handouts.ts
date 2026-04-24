import { Router, type IRouter, type Request, type Response } from "express";
import { db, handoutsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router: IRouter = Router();

/** GET /handouts?category=cooling  — returns all handouts (any authenticated user) */
router.get("/handouts", requireAuth(), async (req: Request, res: Response) => {
  try {
    const { category } = req.query as { category?: string };
    const rows = category
      ? await db.select().from(handoutsTable).where(eq(handoutsTable.category, category)).orderBy(asc(handoutsTable.createdAt))
      : await db.select().from(handoutsTable).orderBy(asc(handoutsTable.category), asc(handoutsTable.createdAt));
    res.json(rows);
  } catch (err) {
    console.error("GET /handouts error:", err);
    res.status(500).json({ error: "Failed to fetch handouts" });
  }
});

/** POST /handouts  — admin creates a handout record after uploading the PDF */
router.post("/handouts", requireAuth(["developer_admin", "manager", "trainer"]), async (req: Request, res: Response) => {
  const { category, title, description, objectPath, fileName, fileSize } = req.body ?? {};
  if (!category || !title || !objectPath) {
    res.status(400).json({ error: "Missing required fields: category, title, objectPath" });
    return;
  }
  try {
    const [row] = await db.insert(handoutsTable).values({
      category,
      title,
      description: description ?? "",
      objectPath,
      fileName: fileName ?? "",
      fileSize: fileSize ?? 0,
      uploadedBy: req.user?.name ?? req.user?.email ?? "admin",
    }).returning();
    res.status(201).json(row);
  } catch (err) {
    console.error("POST /handouts error:", err);
    res.status(500).json({ error: "Failed to save handout" });
  }
});

/** DELETE /handouts/:id  — admin deletes a handout record */
router.delete("/handouts/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    await db.delete(handoutsTable).where(eq(handoutsTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /handouts error:", err);
    res.status(500).json({ error: "Failed to delete handout" });
  }
});

export default router;
