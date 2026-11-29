"use client"; // Error boundaries must be Client Components.

import ErrorFallback from "@/components/ErrorFallback";

// Catches any uncaught error in a public /projects/* page, such as a database
// that can't be reached. The projects layout (heading and tabs) stays on screen.
export default function ProjectsError({ error, retry }: { error: unknown; retry: () => void }) {
  return (
    <ErrorFallback error={error} retry={retry} backHref="/projects" backLabel="Go Back to Projects" />
  );
}
