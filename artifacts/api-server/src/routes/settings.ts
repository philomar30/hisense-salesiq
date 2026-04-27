import { Router, type IRouter } from "express";
import { db, appSettingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router: IRouter = Router();

router.get("/settings/:key", async (req, res) => {
  const { key } = req.params;
  try {
    const [row] = await db.select().from(appSettingsTable).where(eq(appSettingsTable.key, key)).limit(1);
    res.json({ key, value: row ? JSON.parse(row.value) : null });
  } catch {
    res.status(500).json({ error: "Failed to load setting" });
  }
});

router.put("/settings/:key", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const { key } = req.params;
  const value = JSON.stringify(req.body.value ?? {});
  try {
    await db
      .insert(appSettingsTable)
      .values({ key, value, updatedAt: new Date() })
      .onConflictDoUpdate({ target: appSettingsTable.key, set: { value, updatedAt: new Date() } });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to save setting" });
  }
});

export default router;
