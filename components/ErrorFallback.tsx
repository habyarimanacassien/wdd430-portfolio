"use client"; // used by error.tsx files, which must be Client Components

import Link from "next/link";
import { useEffect } from "react";

interface ErrorFallbackProps {
  error: unknown;
  retry: () => void; // Next.js 16 name (older versions called it `reset`)
  backHref: string;
  backLabel: string;
}

// The "Something went wrong!" screen shared by app/(portfolio)/projects/error.tsx
// and app/(admin)/dashboard/error.tsx.
export default function ErrorFallback({ error, retry, backHref, backLabel }: ErrorFallbackProps) {
  useEffect(() => {
    // Log the real error for the developer (browser console).
    console.error("An uncaught error occurred:", error);
  }, [error]);

  return (
    <div
      role="alert"
      className="mx-auto mt-8 max-w-xl rounded-lg border border-red-300 bg-red-50 p-6 text-center text-red-900 shadow-sm"
    >
      <h1 className="text-2xl font-bold">Something went wrong!</h1>
      <p className="mt-3">An unexpected error occurred. Please try again.</p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white hover:bg-red-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
        >
          Try Again
        </button>
        <Link
          href={backHref}
          className="rounded-md border border-red-700 px-4 py-2 font-semibold hover:bg-red-100"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
