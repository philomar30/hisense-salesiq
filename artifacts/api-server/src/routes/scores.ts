import { Router, type IRouter } from "express";
import { db, promoterScoresTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router: IRouter = Router();

router.get("/scores", async (_req, res) => {
  try {
    const rows = await db
      .select()
      .from(promoterScoresTable)
      .orderBy(desc(promoterScoresTable.createdAt));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to load scores" });
  }
});

router.post("/scores", async (req, res) => {
  try {
    const body = req.body;
    if (!body?.sessionId || !body?.playerName) {
      return res.status(400).json({ error: "sessionId and playerName are required" });
    }

    const payload = {
      sessionId: String(body.sessionId),
      playerName: String(body.playerName),
      country: String(body.country ?? ""),
      storeLocation: String(body.storeLocation ?? ""),
      productName: String(body.productName ?? ""),
      date: String(body.date ?? ""),
      time: String(body.time ?? ""),
      quizScore: Number(body.quizScore ?? 0),
      quizTotal: Number(body.quizTotal ?? 0),
      quizAccuracy: String(body.quizAccuracy ?? "0%"),
      totalPoints: Number(body.totalPoints ?? 0),
      rank: String(body.rank ?? "📋 Trainee"),
      achievements: Array.isArray(body.achievements) ? body.achievements.map(String) : [],
      sessionMinutes: Number(body.sessionMinutes ?? 0),
      completed: Boolean(body.completed ?? false),
    };

    const existing = await db
      .select({ id: promoterScoresTable.id })
      .from(promoterScoresTable)
      .where(eq(promoterScoresTable.sessionId, payload.sessionId))
      .limit(1);

    if (existing.length > 0) {
      await db
        .update(promoterScoresTable)
        .set(payload)
        .where(eq(promoterScoresTable.sessionId, payload.sessionId));
    } else {
      await db.insert(promoterScoresTable).values(payload);
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to save score" });
  }
});

router.delete("/scores", requireAuth(["developer_admin", "manager"]), async (_req, res) => {
  try {
    await db.delete(promoterScoresTable);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear scores" });
  }
});

export default router;
