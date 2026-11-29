// Runs every db/*.sql file, in name order (001-..., 002-...), against the
// database in .env.local. Each file is written to be safe to run again.
// Usage:  npm run db:migrate
import { readdir, readFile } from "node:fs/promises";
import { sql } from "@vercel/postgres";

const dir = new URL("../db/", import.meta.url);
const files = (await readdir(dir)).filter((name) => name.endsWith(".sql")).sort();

for (const name of files) {
  const statement = (await readFile(new URL(name, dir), "utf8"))
    .split("\n")
    .filter((line) => !line.trim().startsWith("--")) // drop comment lines
    .join("\n")
    .trim();

  await sql.query(statement);
  console.log(`✓ ${name}`);
}

const { rows } = await sql`
  SELECT table_name FROM information_schema.tables
  WHERE table_schema = 'public' ORDER BY table_name`;
console.log("Tables now in the database:", rows.map((row) => row.table_name).join(", "));
