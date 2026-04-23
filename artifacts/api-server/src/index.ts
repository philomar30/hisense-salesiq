import app from "./app";
import { logger } from "./lib/logger";
import { db } from "@workspace/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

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

seedAdminIfNeeded().then(() => {
  app.listen(port, (err) => {
    if (err) {
      logger.error({ err }, "Error listening on port");
      process.exit(1);
    }
    logger.info({ port }, "Server listening");
  });
});
