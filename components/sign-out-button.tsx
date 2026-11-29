import { signOutAction } from "@/lib/actions";

// Server Component: a tiny form whose action is the signOutAction Server Action.
// Works even before JavaScript has loaded in the browser.
export function SignOutButton({ className = "" }: { className?: string }) {
  return (
    <form action={signOutAction}>
      <button type="submit" className={className}>
        Sign Out
      </button>
    </form>
  );
}
