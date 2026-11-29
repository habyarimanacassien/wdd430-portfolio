// proxy.ts  (project root)
// Next.js 16 renamed "middleware.ts" to "proxy.ts"; it works the same way.
// It runs before matching pages render and uses the `authorized` callback in
// auth.config.ts to send signed-out visitors from /dashboard to /login.
import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Only the routes that care about sign-in: the owner dashboard and the login page.
  // Public pages (/, /about, /projects, ...) skip this check entirely.
  matcher: ["/dashboard/:path*", "/login"],
};
