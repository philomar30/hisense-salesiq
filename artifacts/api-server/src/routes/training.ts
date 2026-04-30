import { Router, type IRouter, type Request, type Response } from "express";
import { db, trainingModulesTable, trainingLessonsTable, lessonProgressTable } from "@workspace/db";
import { eq, asc, and } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router: IRouter = Router();

/** GET /training/modules — all modules with their lessons */
router.get("/training/modules", async (_req: Request, res: Response) => {
  try {
    const modules  = await db.select().from(trainingModulesTable).orderBy(asc(trainingModulesTable.sortOrder), asc(trainingModulesTable.createdAt));
    const lessons  = await db.select().from(trainingLessonsTable).orderBy(asc(trainingLessonsTable.moduleId), asc(trainingLessonsTable.sortOrder), asc(trainingLessonsTable.createdAt));
    const result = modules.map(m => ({
      ...m,
      lessons: lessons.filter(l => l.moduleId === m.id),
    }));
    // stale-while-revalidate: serve from cache instantly, revalidate in background
    res.setHeader("Cache-Control", "public, max-age=30, stale-while-revalidate=300");
    res.json(result);
  } catch (err) {
    console.error("GET /training/modules error:", err);
    res.status(500).json({ error: "Failed to fetch training modules" });
  }
});

/** POST /training/modules — admin creates a module */
router.post("/training/modules", requireAuth(["developer_admin", "trainer"]), async (req: Request, res: Response) => {
  const { title, tag, tagColor, sortOrder } = req.body ?? {};
  if (!title?.trim()) { res.status(400).json({ error: "title is required" }); return; }
  try {
    const [row] = await db.insert(trainingModulesTable).values({
      title: title.trim(),
      tag: tag ?? "HA",
      tagColor: tagColor ?? "#00D4B8",
      sortOrder: sortOrder ?? 0,
    }).returning();
    res.status(201).json(row);
  } catch (err) {
    console.error("POST /training/modules error:", err);
    res.status(500).json({ error: "Failed to create module" });
  }
});

/** DELETE /training/modules/:id */
router.delete("/training/modules/:id", requireAuth(["developer_admin", "trainer"]), async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) { res.status(400).json({ error: "invalid id" }); return; }
  try {
    await db.delete(trainingLessonsTable).where(eq(trainingLessonsTable.moduleId, id));
    await db.delete(trainingModulesTable).where(eq(trainingModulesTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /training/modules/:id error:", err);
    res.status(500).json({ error: "Failed to delete module" });
  }
});

/** POST /training/lessons — admin adds a lesson to a module */
router.post("/training/lessons", requireAuth(["developer_admin", "trainer"]), async (req: Request, res: Response) => {
  const { moduleId, title, type, duration, contentUrl, sortOrder } = req.body ?? {};
  if (!moduleId || !title?.trim()) { res.status(400).json({ error: "moduleId and title are required" }); return; }
  try {
    const [row] = await db.insert(trainingLessonsTable).values({
      moduleId: Number(moduleId),
      title: title.trim(),
      type: type ?? "video",
      duration: duration ?? "",
      contentUrl: contentUrl ?? "",
      sortOrder: sortOrder ?? 0,
    }).returning();
    res.status(201).json(row);
  } catch (err) {
    console.error("POST /training/lessons error:", err);
    res.status(500).json({ error: "Failed to create lesson" });
  }
});

/** PUT /training/lessons/:id */
router.put("/training/lessons/:id", requireAuth(["developer_admin", "trainer"]), async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) { res.status(400).json({ error: "invalid id" }); return; }
  const { title, type, duration, contentUrl } = req.body ?? {};
  try {
    const [row] = await db.update(trainingLessonsTable)
      .set({ title, type, duration, contentUrl })
      .where(eq(trainingLessonsTable.id, id))
      .returning();
    res.json(row);
  } catch (err) {
    console.error("PUT /training/lessons/:id error:", err);
    res.status(500).json({ error: "Failed to update lesson" });
  }
});

/** DELETE /training/lessons/:id */
router.delete("/training/lessons/:id", requireAuth(["developer_admin", "trainer"]), async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!id) { res.status(400).json({ error: "invalid id" }); return; }
  try {
    await db.delete(trainingLessonsTable).where(eq(trainingLessonsTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /training/lessons/:id error:", err);
    res.status(500).json({ error: "Failed to delete lesson" });
  }
});

/* ── Lesson progress (per-user completion state) ───────────────────────────── */

/** GET /training/progress — returns all completed lesson IDs for the current user */
router.get("/training/progress", requireAuth(), async (req: Request, res: Response) => {
  const userId = req.user!.userId;
  try {
    const rows = await db.select({ lessonId: lessonProgressTable.lessonId })
      .from(lessonProgressTable)
      .where(eq(lessonProgressTable.userId, userId));
    res.json(rows.map(r => r.lessonId));
  } catch (err) {
    req.log.error({ err }, "GET /training/progress error");
    res.status(500).json({ error: "Failed to fetch progress" });
  }
});

/** POST /training/progress/:lessonId — mark a lesson as done */
router.post("/training/progress/:lessonId", requireAuth(), async (req: Request, res: Response) => {
  const userId   = req.user!.userId;
  const lessonId = Number(req.params.lessonId);
  if (!lessonId) { res.status(400).json({ error: "invalid lessonId" }); return; }
  try {
    await db.insert(lessonProgressTable)
      .values({ userId, lessonId })
      .onConflictDoNothing();
    res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "POST /training/progress error");
    res.status(500).json({ error: "Failed to save progress" });
  }
});

/** DELETE /training/progress/:lessonId — mark a lesson as not done */
router.delete("/training/progress/:lessonId", requireAuth(), async (req: Request, res: Response) => {
  const userId   = req.user!.userId;
  const lessonId = Number(req.params.lessonId);
  if (!lessonId) { res.status(400).json({ error: "invalid lessonId" }); return; }
  try {
    await db.delete(lessonProgressTable)
      .where(and(eq(lessonProgressTable.userId, userId), eq(lessonProgressTable.lessonId, lessonId)));
    res.json({ ok: true });
  } catch (err) {
    req.log.error({ err }, "DELETE /training/progress error");
    res.status(500).json({ error: "Failed to remove progress" });
  }
});

export default router;
