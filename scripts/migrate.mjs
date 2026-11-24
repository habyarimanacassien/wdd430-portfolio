// Runs db/001-add-year-completed.sql against the database in .env.local.
// Usage:  npm run db:migrate
import { readFile } from "node:fs/promises";
import { sql } from "@vercel/postgres";

const file = new URL("../db/001-add-year-completed.sql", import.meta.url);
const statement = (await readFile(file, "utf8"))
  .split("\n")
  .filter((line) => !line.trim().startsWith("--")) // drop comment lines
  .join("\n")
  .trim();

await sql.query(statement);

const { rows } = await sql`SELECT id, title, year_completed FROM projects ORDER BY id`;
console.log("Migration done. Current projects:");
console.table(rows);
