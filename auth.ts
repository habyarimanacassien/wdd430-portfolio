// auth.ts  (project root)
// The full Auth.js setup: the email/password (Credentials) provider. bcrypt and
// database calls are fine here because proxy.ts never imports this file.
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { getUserByEmail } from "@/lib/users-db";

const credentialsSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const { auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { email, password } = parsed.data;
        const user = await getUserByEmail(email);
        if (!user) return null;

        const passwordsMatch = await bcrypt.compare(password, user.passwordHash);
        if (!passwordsMatch) return null;

        // Only what the session needs. Never return the password hash.
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
