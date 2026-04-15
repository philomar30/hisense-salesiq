import bcrypt from "bcryptjs";
import { db } from "../lib/db";
import { usersTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

async function seed() {
  const email = "dev@hisense-gcc.com";
  const password = "DevAdmin2026!";

  const existing = await db.select({ id: usersTable.id }).from(usersTable).where(eq(usersTable.email, email)).limit(1);
  if (existing.length) {
    console.log("✓ Developer admin already exists");
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await db.insert(usersTable).values({
    email,
    passwordHash,
    name: "Developer Admin",
    role: "developer_admin",
    country: "all",
    active: true,
    createdBy: "system",
  });

  console.log("✓ Developer admin created: dev@hisense-gcc.com / DevAdmin2026!");
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });
