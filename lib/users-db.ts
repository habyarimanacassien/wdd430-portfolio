// User lookups for sign-in (used only by auth.ts, on the server).
import { sql } from "@vercel/postgres";

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

// Returns the user with this email, or undefined if there is none.
export async function getUserByEmail(email: string): Promise<UserRecord | undefined> {
  const { rows } = await sql<UserRecord>`
    SELECT id, name, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email.trim().toLowerCase()}`;
  return rows[0];
}
