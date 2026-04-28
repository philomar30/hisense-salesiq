import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema";

const { Pool } = pg;

const connectionString = process.env.SUPABASE_DATABASE_URL;

if (!connectionString) {
  throw new Error(
    "SUPABASE_DATABASE_URL is not set. This app uses Supabase exclusively — do NOT fall back to DATABASE_URL (Replit PostgreSQL). Set SUPABASE_DATABASE_URL as a shared env var in the Replit project settings.",
  );
}

export const pool = new Pool({ connectionString });
export const db = drizzle(pool, { schema });

export * from "./schema";
