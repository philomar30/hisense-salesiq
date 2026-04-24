import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq, and, ne } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];
const VALID_ROLES = ["trainer", "promoter"];

// GET /api/users — list users visible to the caller
router.get("/users", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const rows = await db.select({
    id: usersTable.id, email: usersTable.email, name: usersTable.name,
    role: usersTable.role, country: usersTable.country, active: usersTable.active,
    status: usersTable.status, store: usersTable.store,
    createdBy: usersTable.createdBy, lastLoginAt: usersTable.lastLoginAt, createdAt: usersTable.createdAt,
  }).from(usersTable);

  const filtered = me.role === "developer_admin"
    ? rows
    : rows.filter(u => u.country === me.country && u.role === "promoter");

  return res.json(filtered);
});

// POST /api/users — create a new user
router.post("/users", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const { email, password, name, role, country } = req.body as {
    email?: string; password?: string; name?: string; role?: string; country?: string;
  };

  if (!email || !password || !name || !role || !country) {
    return res.status(400).json({ error: "All fields required" });
  }

  // Trainers can only create promoters in their own country
  if (me.role === "trainer") {
    if (role !== "promoter") return res.status(403).json({ error: "Trainers can only create promoter accounts" });
    if (country !== me.country) return res.status(403).json({ error: "You can only create promoters for your country" });
  }

  if (!GCC_COUNTRIES.includes(country) && country !== "all") {
    return res.status(400).json({ error: "Invalid country" });
  }
  if (!VALID_ROLES.includes(role) && !(me.role === "developer_admin" && role === "trainer")) {
    return res.status(400).json({ error: "Invalid role" });
  }

  const emailNorm = email.toLowerCase().trim();
  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, emailNorm)).limit(1);
  if (existing.length) return res.status(409).json({ error: "Email already in use" });

  const passwordHash = await bcrypt.hash(password, 12);
  const [created] = await db.insert(usersTable).values({
    email: emailNorm, passwordHash, name, role, country,
    createdBy: me.email, active: true,
  }).returning({ id: usersTable.id, email: usersTable.email, name: usersTable.name, role: usersTable.role, country: usersTable.country });

  return res.status(201).json(created);
});

// PUT /api/users/:id — update user
router.put("/users/:id", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);
  const { name, password, active, country, role } = req.body as {
    name?: string; password?: string; active?: boolean; country?: string; role?: string;
  };

  const [target] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
  if (!target) return res.status(404).json({ error: "User not found" });

  if (me.role === "trainer" && (target.country !== me.country || target.role !== "promoter")) {
    return res.status(403).json({ error: "Forbidden" });
  }

  const updates: Partial<typeof target> = {};
  if (name) updates.name = name;
  if (active !== undefined) updates.active = active;
  if (password) updates.passwordHash = await bcrypt.hash(password, 12);
  if (me.role === "developer_admin" && country) updates.country = country;
  if (me.role === "developer_admin" && role) updates.role = role;

  await db.update(usersTable).set(updates).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

// DELETE /api/users/:id
router.delete("/users/:id", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);

  const [target] = await db.select().from(usersTable).where(and(eq(usersTable.id, id), ne(usersTable.role, "developer_admin"))).limit(1);
  if (!target) return res.status(404).json({ error: "User not found or protected" });

  if (me.role === "trainer" && (target.country !== me.country || target.role !== "promoter")) {
    return res.status(403).json({ error: "Forbidden" });
  }

  await db.delete(usersTable).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

// GET /api/users/pending — list pending sign-up requests
router.get("/users/pending", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const rows = await db.select({
    id: usersTable.id, email: usersTable.email, name: usersTable.name,
    role: usersTable.role, country: usersTable.country, status: usersTable.status,
    store: usersTable.store, description: usersTable.description, createdAt: usersTable.createdAt,
  }).from(usersTable);

  const pending = rows.filter(u => u.status === "pending");
  const result = me.role === "developer_admin"
    ? pending
    : pending.filter(u => u.country === me.country);

  return res.json(result);
});

// POST /api/users/:id/approve
router.post("/users/:id/approve", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);

  const [target] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
  if (!target) return res.status(404).json({ error: "User not found" });
  if (target.status !== "pending") return res.status(400).json({ error: "User is not pending" });

  if (me.role === "trainer" && target.country !== me.country) {
    return res.status(403).json({ error: "Forbidden" });
  }

  await db.update(usersTable).set({ active: true, status: "approved" }).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

// POST /api/users/:id/reject
router.post("/users/:id/reject", requireAuth(["developer_admin", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);

  const [target] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
  if (!target) return res.status(404).json({ error: "User not found" });

  if (me.role === "trainer" && target.country !== me.country) {
    return res.status(403).json({ error: "Forbidden" });
  }

  await db.delete(usersTable).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

export default router;
