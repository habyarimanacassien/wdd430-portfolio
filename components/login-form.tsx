"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";

const inputClass =
  "block w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-gray-900 " +
  "focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600";

// Client form: useActionState sends the form to the `authenticate` Server
// Action and gives back its error message (or nothing on success).
export function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-5">
      {/* Where to go after signing in (e.g. the dashboard page that sent us here). */}
      <input type="hidden" name="redirectTo" value={redirectTo} />

      <div>
        <label htmlFor="email" className="mb-1 block font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          autoComplete="email"
          required
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          name="password"
          autoComplete="current-password"
          minLength={8}
          required
          aria-describedby="login-error"
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className="w-full rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? "Signing in…" : "Sign In"}
      </button>

      {/* Always rendered, so screen readers announce the message when it appears. */}
      <div id="login-error" aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p role="alert" className="rounded border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-900">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
