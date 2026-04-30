import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

const JWT_SECRET = process.env["SESSION_SECRET"] || "hisense-quiztastic-dev-secret";
const JWT_EXPIRY = "7d";

const GCC_COUNTRIES = ["UAE", "Oman", "Bahrain", "Qatar", "Kuwait"];

export interface JWTPayload {
  userId: number;
  email: string;
  role: string;
  country: string;
  countries: string[];
  name: string;
  division?: string | null;
}

export function signToken(payload: JWTPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRY });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const [user] = await db.select().from(usersTable).where(eq(usersTable.email, email.toLowerCase().trim())).limit(1);
  if (!user) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  // Check approval status before active check
  if (user.status === "pending") {
    return res.status(403).json({ error: "pending_approval", message: "Your account is pending admin approval. You will be notified once approved." });
  }
  if (user.status === "rejected") {
    return res.status(403).json({ error: "account_rejected", message: "Your account registration was not approved. Please contact your trainer." });
  }
  if (!user.active) {
    return res.status(401).json({ error: "Your account has been deactivated. Please contact your admin." });
  }

  await db.update(usersTable).set({ lastLoginAt: new Date() }).where(eq(usersTable.id, user.id));

  const token = signToken({ userId: user.id, email: user.email, role: user.role, country: user.country, countries: user.countries ?? [], name: user.name, division: user.division });
  const { passwordHash: _ph, ...safeUser } = user;
  return res.json({ token, user: safeUser });
});

// Map self-registration description to a system role
function descriptionToRole(description?: string): "trainer" | "promoter" {
  const trainerDescriptions = ["Hisense Trainer", "Trainer"];
  return trainerDescriptions.includes(description ?? "") ? "trainer" : "promoter";
}

// POST /api/auth/register — self-registration (saved as pending)
router.post("/register", async (req, res) => {
  const { email, password, name, country, store, description, division } = req.body as {
    email?: string; password?: string; name?: string; country?: string; store?: string; description?: string; division?: string;
  };

  if (!email || !password || !name || !country) {
    return res.status(400).json({ error: "Name, email, password, and country are required" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }
  if (!GCC_COUNTRIES.includes(country)) {
    return res.status(400).json({ error: "Please select a valid GCC country" });
  }

  const emailNorm = email.toLowerCase().trim();
  const existing = await db.select({ id: usersTable.id, status: usersTable.status })
    .from(usersTable).where(eq(usersTable.email, emailNorm)).limit(1);

  if (existing.length) {
    if (existing[0]!.status === "pending") {
      return res.status(409).json({ error: "A sign-up request with this email is already pending approval." });
    }
    return res.status(409).json({ error: "An account with this email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const assignedRole = descriptionToRole(description);
  await db.insert(usersTable).values({
    email: emailNorm,
    passwordHash,
    name: name.trim(),
    role: assignedRole,
    country,
    store: store?.trim() ?? "",
    description: description?.trim() ?? "",
    division: division ?? null,
    active: false,
    status: "pending",
    createdBy: "self-registration",
  });

  return res.status(201).json({ ok: true, message: "Registration submitted. An admin will review your request shortly." });
});

// GET /api/auth/me
router.get("/me", async (req, res) => {
  const auth = req.headers["authorization"];
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const payload = verifyToken(auth.slice(7));
  if (!payload) return res.status(401).json({ error: "Invalid token" });

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, payload.userId)).limit(1);
  if (!user || !user.active) return res.status(401).json({ error: "User not found" });

  const { passwordHash: _ph, ...safeUser } = user;
  return res.json({ user: safeUser });
});

// PUT /api/auth/me — update own credentials (name, email, password)
router.put("/me", async (req, res) => {
  const auth = req.headers["authorization"];
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const payload = verifyToken(auth.slice(7));
  if (!payload) return res.status(401).json({ error: "Invalid token" });

  const { name, email, currentPassword, newPassword, division } = req.body as {
    name?: string; email?: string; currentPassword?: string; newPassword?: string; division?: string;
  };

  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, payload.userId)).limit(1);
  if (!user) return res.status(404).json({ error: "User not found" });

  const updates: Partial<typeof user> = {};

  // Password change requires current password verification
  if (newPassword) {
    if (!currentPassword) return res.status(400).json({ error: "Current password is required to set a new password" });
    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) return res.status(401).json({ error: "Current password is incorrect" });
    if (newPassword.length < 8) return res.status(400).json({ error: "New password must be at least 8 characters" });
    updates.passwordHash = await bcrypt.hash(newPassword, 12);
  }

  if (name?.trim()) updates.name = name.trim();

  if (division !== undefined) updates.division = division || null;

  if (email?.trim()) {
    const emailNorm = email.toLowerCase().trim();
    if (emailNorm !== user.email) {
      const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, emailNorm)).limit(1);
      if (existing.length) return res.status(409).json({ error: "Email already in use by another account" });
      updates.email = emailNorm;
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ error: "No changes provided" });
  }

  await db.update(usersTable).set(updates).where(eq(usersTable.id, user.id));

  // Return a fresh token with updated info
  const updated = { ...user, ...updates };
  const token = signToken({ userId: updated.id, email: updated.email!, role: updated.role, country: updated.country, countries: updated.countries ?? [], name: updated.name, division: updated.division });
  return res.json({ ok: true, token });
});

// POST /api/auth/logout  (stateless JWT — client just drops the token)
router.post("/logout", (_req, res) => res.json({ ok: true }));

export default router;
