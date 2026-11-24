"use client";

import { useFormStatus } from "react-dom";
import { deleteProject } from "@/lib/actions";

// The button reads its form's status, so it can say "Deleting…" while waiting.
function SubmitButton({ title }: { title: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md border border-red-700 px-3 py-1 text-sm font-semibold text-red-700 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 disabled:opacity-60"
    >
      {pending ? "Deleting…" : "Delete"}
      {/* Screen readers hear "Delete Quiz Generator", not just "Delete". */}
      <span className="sr-only"> {title}</span>
    </button>
  );
}

// One small form per project card. bind() fixes this card's id, so each
// delete removes exactly one record.
export default function DeleteProjectButton({ id, title }: { id: number; title: string }) {
  return (
    <form
      action={deleteProject.bind(null, id)}
      onSubmit={(event) => {
        // Ask first: deleting cannot be undone.
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <SubmitButton title={title} />
    </form>
  );
}
