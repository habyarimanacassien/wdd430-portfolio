import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Dashboard" },
  robots: { index: false }, // private pages: keep them out of search results
};

// Wraps every /dashboard/* page. proxy.ts already sends signed-out visitors to
// /login; checking the session here as well is a second line of defense.
export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-gray-300 pb-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
            Owner Dashboard
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            Signed in as <strong>{session.user.name ?? session.user.email}</strong>
          </p>
        </div>
        <SignOutButton className="rounded-md border border-gray-400 px-3 py-1 text-sm font-semibold hover:bg-gray-100 dark:hover:bg-gray-800" />
      </div>
      {children}
    </div>
  );
}
