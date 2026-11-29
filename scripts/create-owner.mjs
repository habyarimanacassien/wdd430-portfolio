// Creates (or updates) the portfolio owner's login in the users table.
// Usage:  npm run db:create-owner
// It asks for a name, email, and password, then stores a bcrypt HASH of the
// password (never the password itself). Running it again with the same email
// changes that account's name and password.
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import bcrypt from "bcryptjs";
import { sql } from "@vercel/postgres";

const rl = createInterface({ input, output });
const name = (await rl.question("Your name: ")).trim();
const email = (await rl.question("Login email: ")).trim().toLowerCase();
const password = await rl.question("Password (at least 8 characters): ");
rl.close();

if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
  console.error("Please enter a name, a valid email, and a password of 8+ characters.");
  process.exit(1);
}

const passwordHash = await bcrypt.hash(password, 10);

await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name}, ${email}, ${passwordHash})
  ON CONFLICT (email) DO UPDATE
  SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash`;

console.log(`✓ Owner account ready for ${email}. Sign in at /login`);
