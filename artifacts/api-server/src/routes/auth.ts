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
  name: string;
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

  const token = signToken({ userId: user.id, email: user.email, role: user.role, country: user.country, name: user.name });
  const { passwordHash: _ph, ...safeUser } = user;
  return res.json({ token, user: safeUser });
});

// POST /api/auth/register — self-registration for promoters (saved as pending)
router.post("/register", async (req, res) => {
  const { email, password, name, country, store, description } = req.body as {
    email?: string; password?: string; name?: string; country?: string; store?: string; description?: string;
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
  await db.insert(usersTable).values({
    email: emailNorm,
    passwordHash,
    name: name.trim(),
    role: "promoter",
    country,
    store: store?.trim() ?? "",
    description: description?.trim() ?? "",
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

// POST /api/auth/logout  (stateless JWT — client just drops the token)
router.post("/logout", (_req, res) => res.json({ ok: true }));

export default router;
