// auth.config.ts  (project root)
// Settings that are safe to run in proxy.ts: no database and no bcrypt here.
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login", // use our own login page instead of the Auth.js default
  },
  callbacks: {
    // Runs in proxy.ts before a matched page renders.
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;

      // Protect /dashboard and everything under it.
      if (nextUrl.pathname.startsWith("/dashboard")) {
        return isLoggedIn; // false -> redirect to /login?callbackUrl=...
      }

      // Send already-signed-in owners from the login page to their dashboard.
      if (isLoggedIn && nextUrl.pathname === "/login") {
        return Response.redirect(new URL("/dashboard/projects", nextUrl));
      }

      return true;
    },
  },
  providers: [], // the real provider is added in auth.ts
} satisfies NextAuthConfig;
