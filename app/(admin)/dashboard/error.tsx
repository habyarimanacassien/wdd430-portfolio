"use client"; // Error boundaries must be Client Components.

import ErrorFallback from "@/components/ErrorFallback";

// Catches uncaught errors in the owner dashboard, including a failed delete
// or an action rejected because the session expired.
export default function DashboardError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <ErrorFallback
      error={error}
      retry={retry}
      backHref="/dashboard/projects"
      backLabel="Go Back to Dashboard"
    />
  );
}
