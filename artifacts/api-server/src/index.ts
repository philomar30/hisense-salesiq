import app from "./app";
import { logger } from "./lib/logger";
import { db, pool } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import fs from "fs";
import path from "path";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

async function runMigrations() {
  // CWD is `artifacts/api-server/` in dev, workspace root in production
  const candidates = [
    path.resolve(process.cwd(), "lib/db/migrations"),         // production
    path.resolve(process.cwd(), "../../lib/db/migrations"),   // development
  ];
  const migrationsDir = candidates.find(p => fs.existsSync(p));
  if (!migrationsDir) {
    logger.warn("Migrations folder not found — skipping schema sync");
    return;
  }
  const files = fs.readdirSync(migrationsDir).filter(f => f.endsWith(".sql")).sort();
  for (const file of files) {
    const raw = fs.readFileSync(path.join(migrationsDir, file), "utf8");
    const sql = raw
      .replace(/CREATE TABLE(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE TABLE IF NOT EXISTS")
      .replace(/CREATE INDEX(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE INDEX IF NOT EXISTS")
      .replace(/CREATE UNIQUE INDEX(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE UNIQUE INDEX IF NOT EXISTS");
    try {
      await pool.query(sql);
    } catch (err: unknown) {
      logger.warn({ err, file }, "Migration file warning (non-fatal)");
    }
  }
  logger.info("Schema sync complete");
}

async function seedAdminIfNeeded() {
  try {
    const email = "dev@hisense-gcc.com";
    const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, email)).limit(1);
    if (existing.length) {
      logger.info("Developer admin already exists — skipping seed");
      return;
    }
    const passwordHash = await bcrypt.hash("DevAdmin2026!", 12);
    await db.insert(usersTable).values({
      email,
      passwordHash,
      name: "Developer Admin",
      role: "developer_admin",
      country: "all",
      active: true,
      createdBy: "system",
    });
    logger.info("Developer admin seeded: dev@hisense-gcc.com");
  } catch (err) {
    logger.error({ err }, "Failed to seed developer admin");
  }
}

runMigrations().then(() => seedAdminIfNeeded()).then(() => {
  app.listen(port, (err) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }
    logger.info({ port }, "Server listening");
  });
});
