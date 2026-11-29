import Link from "next/link";
import { auth } from "@/auth";
import NavLinks from "./NavLinks";
import { SignOutButton } from "./sign-out-button";

const authLinkClass =
  "rounded-md border border-white px-3 py-1 text-sm font-semibold hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white";

// Server Component: it reads the session on the server with auth(), so the
// owner sees Dashboard / Sign Out and visitors see Sign In. Only NavLinks
// inside it is a Client Component (it needs usePathname()).
export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-blue-600 py-4 text-white shadow-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4">
        <div id="header-title" className="text-2xl font-bold">
          Cassien Habyarimana
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <NavLinks />
          {session?.user ? (
            <>
              <Link href="/dashboard/projects" className={authLinkClass}>
                Dashboard
              </Link>
              <SignOutButton className={authLinkClass} />
            </>
          ) : (
            <Link href="/login" className={authLinkClass}>
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
