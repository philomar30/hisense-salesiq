/**
 * Idempotent schema sync script — no Supabase diff API, no migration tracking table.
 * Reads generated migration SQL files, rewrites CREATE TABLE → CREATE TABLE IF NOT EXISTS,
 * and executes them directly over a plain PostgreSQL connection.
 * Safe to run on every deployment regardless of whether the schema already exists.
 */
import pg from "pg";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const url = process.env.SUPABASE_DATABASE_URL || process.env.DATABASE_URL;
if (!url) {
  console.error("ERROR: SUPABASE_DATABASE_URL or DATABASE_URL must be set.");
  process.exit(1);
}

const migrationsDir = path.join(__dirname, "migrations");

// Collect all .sql files in order
const sqlFiles = fs
  .readdirSync(migrationsDir)
  .filter(f => f.endsWith(".sql"))
  .sort();

if (sqlFiles.length === 0) {
  console.log("No migration SQL files found — nothing to do.");
  process.exit(0);
}

const pool = new Pool({ connectionString: url });

try {
  for (const file of sqlFiles) {
    const raw = fs.readFileSync(path.join(migrationsDir, file), "utf8");

    // Make every CREATE TABLE idempotent
    const sql = raw
      .replace(/CREATE TABLE(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE TABLE IF NOT EXISTS")
      .replace(/CREATE INDEX(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE INDEX IF NOT EXISTS")
      .replace(/CREATE UNIQUE INDEX(?!\s+IF\s+NOT\s+EXISTS)/gi, "CREATE UNIQUE INDEX IF NOT EXISTS");

    console.log(`Applying: ${file}`);
    await pool.query(sql);
    console.log(`✓ ${file}`);
  }
  console.log("Schema sync complete.");
} catch (err) {
  console.error("Schema sync failed:", err.message);
  process.exit(1);
} finally {
  await pool.end();
}
