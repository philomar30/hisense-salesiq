import { Router } from "express";
import { db } from "@workspace/db";
import { trainingCategoriesTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

// Built-in categories (always returned, cannot be deleted)
const BUILT_IN_CATEGORIES = [
  { id: "fridge",       division: "HA", label: "Refrigerators",    icon: "❄️", gradientStart: "#4FC3F7", gradientEnd: "#0288D1", isBuiltIn: true, sortOrder: 0  },
  { id: "washer",       division: "HA", label: "Washing Machines",  icon: "🫧", gradientStart: "#4DD0E1", gradientEnd: "#00838F", isBuiltIn: true, sortOrder: 1  },
  { id: "washer-dryer", division: "HA", label: "Washer Dryers",     icon: "💨", gradientStart: "#F48FB1", gradientEnd: "#C2185B", isBuiltIn: true, sortOrder: 2  },
  { id: "full-range",   division: "HA", label: "Gorenje Range",     icon: "🏠", gradientStart: "#FFB74D", gradientEnd: "#E65100", isBuiltIn: true, sortOrder: 3  },
  { id: "tv",           division: "TV", label: "TV",                icon: "📺", gradientStart: "#7986CB", gradientEnd: "#283593", isBuiltIn: true, sortOrder: 0  },
  { id: "laser-tv",     division: "TV", label: "Laser TV",          icon: "✨", gradientStart: "#CE93D8", gradientEnd: "#6A1B9A", isBuiltIn: true, sortOrder: 1  },
  { id: "audio",        division: "TV", label: "Audio",             icon: "🔊", gradientStart: "#EF9A9A", gradientEnd: "#B71C1C", isBuiltIn: true, sortOrder: 2  },
];

// GET /api/categories — return built-ins merged with DB custom ones
router.get("/categories", async (_req, res) => {
  try {
    const custom = await db.select().from(trainingCategoriesTable);
    // Merge: built-ins first, then custom ones not already in built-in
    const customIds = new Set(custom.map(c => c.id));
    const merged = [
      ...BUILT_IN_CATEGORIES.filter(b => !customIds.has(b.id)),
      ...BUILT_IN_CATEGORIES.filter(b => customIds.has(b.id)).map(b => {
        const override = custom.find(c => c.id === b.id)!;
        return { ...b, ...override };
      }),
      ...custom.filter(c => !BUILT_IN_CATEGORIES.some(b => b.id === c.id)),
    ].sort((a, b) => {
      if (a.division !== b.division) return a.division === "HA" ? -1 : 1;
      return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    });
    res.json(merged);
  } catch (err) {
    console.error("GET /api/categories error:", err);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});

// POST /api/categories — create a new custom category
router.post("/categories", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const { id, division, label, icon, gradientStart, gradientEnd, sortOrder } = req.body;
  if (!id || !division || !label) {
    return res.status(400).json({ error: "id, division, and label are required" });
  }
  if (!["HA", "TV"].includes(division)) {
    return res.status(400).json({ error: "division must be HA or TV" });
  }
  try {
    const [created] = await db
      .insert(trainingCategoriesTable)
      .values({
        id: id.toLowerCase().replace(/\s+/g, "-"),
        division,
        label,
        icon: icon || "📦",
        gradientStart: gradientStart || "#00AEF0",
        gradientEnd: gradientEnd || "#0077B6",
        isBuiltIn: false,
        sortOrder: sortOrder ?? 99,
      })
      .onConflictDoUpdate({
        target: trainingCategoriesTable.id,
        set: { label, icon, gradientStart, gradientEnd, sortOrder },
      })
      .returning();
    res.json(created);
  } catch (err) {
    console.error("POST /api/categories error:", err);
    res.status(500).json({ error: "Failed to create category" });
  }
});

// PUT /api/categories/:id — update a category
router.put("/categories/:id", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const { id } = req.params;
  const { label, icon, gradientStart, gradientEnd, sortOrder } = req.body;
  try {
    const [updated] = await db
      .update(trainingCategoriesTable)
      .set({ label, icon, gradientStart, gradientEnd, sortOrder })
      .where(eq(trainingCategoriesTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Category not found" });
    res.json(updated);
  } catch (err) {
    console.error("PUT /api/categories/:id error:", err);
    res.status(500).json({ error: "Failed to update category" });
  }
});

// DELETE /api/categories/:id — remove a custom category
router.delete("/categories/:id", requireAuth(["developer_admin", "manager"]), async (req, res) => {
  const { id } = req.params;
  const isBuiltIn = BUILT_IN_CATEGORIES.some(b => b.id === id);
  if (isBuiltIn) {
    return res.status(403).json({ error: "Cannot delete built-in categories" });
  }
  try {
    await db.delete(trainingCategoriesTable).where(eq(trainingCategoriesTable.id, id));
    res.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/categories/:id error:", err);
    res.status(500).json({ error: "Failed to delete category" });
  }
});

export default router;
