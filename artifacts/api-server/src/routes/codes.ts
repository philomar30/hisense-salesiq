import { Router } from "express";
import { db } from "@workspace/db";
import { sessionCodesTable } from "@workspace/db/schema";
import { eq, sql } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

function generateCode(prefix = "HQ"): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = () => Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `${prefix}-${part()}-${part()}`;
}

// GET /api/codes — list all session codes (admin only)
router.get("/codes", requireAuth(["developer_admin", "manager", "trainer"]), async (_req, res) => {
  try {
    const codes = await db.select().from(sessionCodesTable).orderBy(sessionCodesTable.createdAt);
    res.json(codes.reverse());
  } catch (err) {
    console.error("GET /api/codes error:", err);
    res.status(500).json({ error: "Failed to fetch codes" });
  }
});

// POST /api/codes — create a new session code
router.post("/codes", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const { name, division = "all", createdBy = "Admin", expiresAt } = req.body;
  if (!name?.trim()) return res.status(400).json({ error: "name is required" });
  const code = generateCode("HQ");
  try {
    const [created] = await db.insert(sessionCodesTable).values({
      code,
      name: name.trim(),
      division,
      createdBy,
      isActive: true,
      usageCount: 0,
      expiresAt: expiresAt ? new Date(expiresAt) : null,
    }).returning();
    res.json(created);
  } catch (err) {
    console.error("POST /api/codes error:", err);
    res.status(500).json({ error: "Failed to create code" });
  }
});

// GET /api/codes/validate/:code — validate a code (public endpoint for promoters)
router.get("/codes/validate/:code", async (req, res) => {
  const { code } = req.params;
  try {
    const [found] = await db.select().from(sessionCodesTable).where(eq(sessionCodesTable.code, code.toUpperCase()));
    if (!found) return res.status(404).json({ valid: false, error: "Code not found" });
    if (!found.isActive) return res.status(403).json({ valid: false, error: "This code is no longer active" });
    if (found.expiresAt && new Date(found.expiresAt) < new Date()) {
      return res.status(403).json({ valid: false, error: "This code has expired" });
    }
    // Increment usage count
    await db.update(sessionCodesTable)
      .set({ usageCount: sql`${sessionCodesTable.usageCount} + 1` })
      .where(eq(sessionCodesTable.id, found.id));
    res.json({ valid: true, code: found.code, name: found.name, division: found.division });
  } catch (err) {
    console.error("GET /api/codes/validate error:", err);
    res.status(500).json({ valid: false, error: "Server error" });
  }
});

// PATCH /api/codes/:id — toggle active / update
router.patch("/codes/:id", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const id = Number(req.params.id);
  const { isActive, name } = req.body;
  try {
    const updates: Record<string, unknown> = {};
    if (isActive !== undefined) updates.isActive = isActive;
    if (name !== undefined) updates.name = name;
    const [updated] = await db.update(sessionCodesTable).set(updates).where(eq(sessionCodesTable.id, id)).returning();
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    console.error("PATCH /api/codes error:", err);
    res.status(500).json({ error: "Failed to update code" });
  }
});

// DELETE /api/codes/:id
router.delete("/codes/:id", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const id = Number(req.params.id);
  try {
    await db.delete(sessionCodesTable).where(eq(sessionCodesTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/codes error:", err);
    res.status(500).json({ error: "Failed to delete code" });
  }
});

export default router;
