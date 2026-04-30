import { Router } from "express";
import bcrypt from "bcryptjs";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq, and, ne } from "drizzle-orm";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];
const VALID_COUNTRIES = [...GCC_COUNTRIES, "GCC"];
const VALID_ROLES = ["trainer", "promoter"];

const isFullAdmin = (role: string) => role === "developer_admin" || role === "manager";

// GET /api/users — list users visible to the caller
router.get("/users", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const me = req.user!;
  const rows = await db.select({
    id: usersTable.id, email: usersTable.email, name: usersTable.name,
    role: usersTable.role, country: usersTable.country, countries: usersTable.countries, active: usersTable.active,
    status: usersTable.status, store: usersTable.store, description: usersTable.description,
    permissions: usersTable.permissions,
    createdBy: usersTable.createdBy, lastLoginAt: usersTable.lastLoginAt, createdAt: usersTable.createdAt,
  }).from(usersTable);

  const filtered = isFullAdmin(me.role)
    ? rows
    : rows.filter(u => u.country === me.country && u.role === "promoter");

  return res.json(filtered);
});

// POST /api/users — create a new user
router.post("/users", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const me = req.user!;
  const { email, password, name, role, country, countries } = req.body as {
    email?: string; password?: string; name?: string; role?: string; country?: string; countries?: string[];
  };

  if (!email || !password || !name || !role) {
    return res.status(400).json({ error: "All fields required" });
  }

  // Resolve effective country list
  const resolvedCountries: string[] = Array.isArray(countries) && countries.length > 0 ? countries : (country ? [country] : []);
  const primaryCountry = resolvedCountries[0] ?? me.country ?? "UAE";

  // Trainers can only create promoters in their own country
  if (me.role === "trainer") {
    if (role !== "promoter") return res.status(403).json({ error: "Trainers can only create promoter accounts" });
  }

  // Managers can create trainer/promoter but NOT manager/developer_admin
  if (me.role === "manager") {
    if (role === "manager" || role === "developer_admin") {
      return res.status(403).json({ error: "Managers cannot create admin accounts" });
    }
  }

  if (resolvedCountries.some(c => !VALID_COUNTRIES.includes(c))) {
    return res.status(400).json({ error: "Invalid country selection" });
  }

  const allowed =
    me.role === "developer_admin"
      ? [...VALID_ROLES, "manager"]
      : VALID_ROLES;

  if (!allowed.includes(role) && !(me.role === "developer_admin" && role === "trainer")) {
    return res.status(400).json({ error: "Invalid role" });
  }

  const emailNorm = email.toLowerCase().trim();
  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, emailNorm)).limit(1);
  if (existing.length) return res.status(409).json({ error: "Email already in use" });

  const passwordHash = await bcrypt.hash(password, 12);
  const [created] = await db.insert(usersTable).values({
    email: emailNorm, passwordHash, name, role,
    country: primaryCountry,
    countries: resolvedCountries,
    createdBy: me.email, active: true,
  }).returning({ id: usersTable.id, email: usersTable.email, name: usersTable.name, role: usersTable.role, country: usersTable.country, countries: usersTable.countries });

  return res.status(201).json(created);
});

// PUT /api/users/:id — update user
router.put("/users/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);
  const { name, password, active, country, countries, role, permissions } = req.body as {
    name?: string; password?: string; active?: boolean; country?: string; countries?: string[]; role?: string; permissions?: string[];
  };

  const [target] = await db.select().from(usersTable).where(eq(usersTable.id, id)).limit(1);
  if (!target) return res.status(404).json({ error: "User not found" });

  // Trainers can only edit promoters in their own country
  if (me.role === "trainer" && (target.country !== me.country || target.role !== "promoter")) {
    return res.status(403).json({ error: "Forbidden" });
  }

  // Managers cannot edit developer_admin or other manager accounts
  if (me.role === "manager" && (target.role === "developer_admin" || target.role === "manager")) {
    return res.status(403).json({ error: "Forbidden" });
  }

  // Managers cannot promote to manager/developer_admin
  if (me.role === "manager" && role && (role === "manager" || role === "developer_admin")) {
    return res.status(403).json({ error: "Managers cannot assign admin roles" });
  }

  const updates: Partial<typeof target> = {};
  if (name) updates.name = name;
  if (active !== undefined) updates.active = active;
  if (password) updates.passwordHash = await bcrypt.hash(password, 12);
  if (isFullAdmin(me.role) && role) updates.role = role;
  if (isFullAdmin(me.role) && permissions !== undefined) updates.permissions = permissions;
  // Handle country access update
  if (isFullAdmin(me.role) && Array.isArray(countries) && countries.length > 0) {
    updates.countries = countries;
    updates.country = countries[0]!; // keep legacy field in sync
  } else if (isFullAdmin(me.role) && country) {
    updates.country = country;
  }

  await db.update(usersTable).set(updates).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

// DELETE /api/users/:id
router.delete("/users/:id", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const me = req.user!;
  const id = Number(req.params["id"]);

  const [target] = await db.select().from(usersTable).where(and(eq(usersTable.id, id), ne(usersTable.role, "developer_admin"))).limit(1);
  if (!target) return res.status(404).json({ error: "User not found or protected" });

  // Trainers can only delete promoters in their own country
  if (me.role === "trainer" && (target.country !== me.country || target.role !== "promoter")) {
    return res.status(403).json({ error: "Forbidden" });
  }

  // Managers cannot delete other managers
  if (me.role === "manager" && target.role === "manager") {
    return res.status(403).json({ error: "Forbidden" });
  }

  await db.delete(usersTable).where(eq(usersTable.id, id));
  return res.json({ ok: true });
});

// GET /api/users/pending — list pending sign-up requests
router.get("/users/pending", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
  const me = req.user!;
  const rows = await db.select({
    id: usersTable.id, email: usersTable.email, name: usersTable.name,
    role: usersTable.role, country: usersTable.country, status: usersTable.status,
    store: usersTable.store, description: usersTable.description, createdAt: usersTable.createdAt,
  }).from(usersTable);

  const pending = rows.filter(u => u.status === "pending");
  const result = isFullAdmin(me.role)
    ? pending
    : pending.filter(u => u.country === me.country);

  return res.json(result);
});

// POST /api/users/:id/approve
router.post("/users/:id/approve", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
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
router.post("/users/:id/reject", requireAuth(["developer_admin", "manager", "trainer"]), async (req, res) => {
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
