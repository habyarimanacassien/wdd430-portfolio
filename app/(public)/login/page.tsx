import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  robots: { index: false }, // keep the login page out of search results
};

// /login. The proxy adds ?callbackUrl=/dashboard/... when it sends a signed-out
// visitor here, so after signing in they return to the page they wanted.
export default async function LoginPage(props: PageProps<"/login">) {
  const { callbackUrl } = await props.searchParams;
  const redirectTo = typeof callbackUrl === "string" ? callbackUrl : "/dashboard/projects";

  return (
    // Not a <main>: the root layout already has the page's one <main>.
    <div className="flex justify-center px-4 py-16">
      <div className="w-full max-w-sm rounded-lg border border-gray-300 bg-white p-6 text-gray-900 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold">Sign In</h1>
        <p className="mb-6 text-sm text-gray-700">
          Owner sign-in to add, edit, and delete portfolio projects.
        </p>
        <LoginForm redirectTo={redirectTo} />
      </div>
    </div>
  );
}
