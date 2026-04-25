import { Router, type IRouter } from "express";
import { db, quizQuestionsTable, productFeaturesTable, matchPairsTable } from "@workspace/db";
import { eq, asc } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router: IRouter = Router();

// ─── GET all content for a product ──────────────────────────────────────────

router.get("/content/:productId", async (req, res) => {
  const { productId } = req.params;
  try {
    const [questions, features, matches] = await Promise.all([
      db.select().from(quizQuestionsTable).where(eq(quizQuestionsTable.productId, productId)).orderBy(asc(quizQuestionsTable.position), asc(quizQuestionsTable.id)),
      db.select().from(productFeaturesTable).where(eq(productFeaturesTable.productId, productId)).orderBy(asc(productFeaturesTable.position), asc(productFeaturesTable.id)),
      db.select().from(matchPairsTable).where(eq(matchPairsTable.productId, productId)).orderBy(asc(matchPairsTable.position), asc(matchPairsTable.id)),
    ]);
    res.json({ questions, features, matches });
  } catch {
    res.status(500).json({ error: "Failed to load content" });
  }
});

// ─── Seed a product's content from static data ───────────────────────────────

router.post("/content/:productId/seed", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const { productId } = req.params;
  const { questions = [], features = [], matches = [] } = req.body ?? {};
  try {
    // Clear existing
    await Promise.all([
      db.delete(quizQuestionsTable).where(eq(quizQuestionsTable.productId, productId)),
      db.delete(productFeaturesTable).where(eq(productFeaturesTable.productId, productId)),
      db.delete(matchPairsTable).where(eq(matchPairsTable.productId, productId)),
    ]);
    // Insert questions
    if (questions.length > 0) {
      await db.insert(quizQuestionsTable).values(
        questions.map((q: Record<string, unknown>, i: number) => ({
          productId,
          category: String(q.category ?? ""),
          question: String(q.question ?? ""),
          options: Array.isArray(q.options) ? q.options.map(String) : [],
          correctIndex: Number(q.correctIndex ?? 0),
          explanation: String(q.explanation ?? ""),
          points: Number(q.points ?? 100),
          position: i,
        }))
      );
    }
    // Insert features
    if (features.length > 0) {
      await db.insert(productFeaturesTable).values(
        features.map((f: Record<string, unknown>, i: number) => ({
          productId,
          featureKey: String(f.id ?? `feat-${i}`),
          name: String(f.name ?? ""),
          category: String(f.category ?? ""),
          icon: String(f.icon ?? "⭐"),
          shortDesc: String(f.shortDesc ?? ""),
          fullDesc: String(f.fullDesc ?? ""),
          benefit: String(f.benefit ?? ""),
          promoterTip: String(f.promoterTip ?? ""),
          color: String(f.color ?? "text-primary"),
          position: i,
        }))
      );
    }
    // Insert match pairs
    if (matches.length > 0) {
      await db.insert(matchPairsTable).values(
        matches.map((m: Record<string, unknown>, i: number) => ({
          productId,
          term: String(m.feature ?? m.term ?? ""),
          definition: String(m.benefit ?? m.definition ?? ""),
          position: i,
        }))
      );
    }
    res.json({ ok: true, questions: questions.length, features: features.length, matches: matches.length });
  } catch (err) {
    res.status(500).json({ error: "Failed to seed content" });
  }
});

// ─── Quiz Questions CRUD ─────────────────────────────────────────────────────

router.post("/questions", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const b = req.body;
  if (!b?.productId || !b?.question) return res.status(400).json({ error: "productId and question required" });
  try {
    const count = await db.select().from(quizQuestionsTable).where(eq(quizQuestionsTable.productId, b.productId));
    const [row] = await db.insert(quizQuestionsTable).values({
      productId: String(b.productId),
      category: String(b.category ?? ""),
      question: String(b.question),
      options: Array.isArray(b.options) ? b.options.map(String) : ["", "", "", ""],
      correctIndex: Number(b.correctIndex ?? 0),
      explanation: String(b.explanation ?? ""),
      points: Number(b.points ?? 100),
      position: count.length,
    }).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to create question" });
  }
});

router.put("/questions/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  try {
    const [row] = await db.update(quizQuestionsTable).set({
      category: b.category !== undefined ? String(b.category) : undefined,
      question: b.question !== undefined ? String(b.question) : undefined,
      options: Array.isArray(b.options) ? b.options.map(String) : undefined,
      correctIndex: b.correctIndex !== undefined ? Number(b.correctIndex) : undefined,
      explanation: b.explanation !== undefined ? String(b.explanation) : undefined,
      points: b.points !== undefined ? Number(b.points) : undefined,
    }).where(eq(quizQuestionsTable.id, id)).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to update question" });
  }
});

router.delete("/questions/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  try {
    await db.delete(quizQuestionsTable).where(eq(quizQuestionsTable.id, Number(req.params.id)));
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to delete question" });
  }
});

// ─── Product Features CRUD ───────────────────────────────────────────────────

router.post("/features", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const b = req.body;
  if (!b?.productId || !b?.name) return res.status(400).json({ error: "productId and name required" });
  try {
    const count = await db.select().from(productFeaturesTable).where(eq(productFeaturesTable.productId, b.productId));
    const [row] = await db.insert(productFeaturesTable).values({
      productId: String(b.productId),
      featureKey: String(b.featureKey ?? `feat-${Date.now()}`),
      name: String(b.name),
      category: String(b.category ?? ""),
      icon: String(b.icon ?? "⭐"),
      shortDesc: String(b.shortDesc ?? ""),
      fullDesc: String(b.fullDesc ?? ""),
      benefit: String(b.benefit ?? ""),
      promoterTip: String(b.promoterTip ?? ""),
      color: String(b.color ?? "text-primary"),
      position: count.length,
    }).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to create feature" });
  }
});

router.put("/features/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  try {
    const [row] = await db.update(productFeaturesTable).set({
      name: b.name !== undefined ? String(b.name) : undefined,
      category: b.category !== undefined ? String(b.category) : undefined,
      icon: b.icon !== undefined ? String(b.icon) : undefined,
      shortDesc: b.shortDesc !== undefined ? String(b.shortDesc) : undefined,
      fullDesc: b.fullDesc !== undefined ? String(b.fullDesc) : undefined,
      benefit: b.benefit !== undefined ? String(b.benefit) : undefined,
      promoterTip: b.promoterTip !== undefined ? String(b.promoterTip) : undefined,
    }).where(eq(productFeaturesTable.id, id)).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to update feature" });
  }
});

router.delete("/features/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  try {
    await db.delete(productFeaturesTable).where(eq(productFeaturesTable.id, Number(req.params.id)));
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to delete feature" });
  }
});

// ─── Match Pairs CRUD ────────────────────────────────────────────────────────

router.post("/matches", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const b = req.body;
  if (!b?.productId || !b?.term) return res.status(400).json({ error: "productId and term required" });
  try {
    const count = await db.select().from(matchPairsTable).where(eq(matchPairsTable.productId, b.productId));
    const [row] = await db.insert(matchPairsTable).values({
      productId: String(b.productId),
      term: String(b.term),
      definition: String(b.definition ?? ""),
      position: count.length,
    }).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to create match pair" });
  }
});

router.put("/matches/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const id = Number(req.params.id);
  const b = req.body;
  try {
    const [row] = await db.update(matchPairsTable).set({
      term: b.term !== undefined ? String(b.term) : undefined,
      definition: b.definition !== undefined ? String(b.definition) : undefined,
    }).where(eq(matchPairsTable.id, id)).returning();
    res.json(row);
  } catch {
    res.status(500).json({ error: "Failed to update match pair" });
  }
});

router.delete("/matches/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  try {
    await db.delete(matchPairsTable).where(eq(matchPairsTable.id, Number(req.params.id)));
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Failed to delete match pair" });
  }
});

export default router;
