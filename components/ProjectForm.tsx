"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { ProjectRecord } from "@/lib/projects-db";
import type { ProjectFormFields, ProjectFormState } from "@/lib/project-schema";

interface ProjectFormProps {
  // createProject, or updateProject.bind(null, id) for the edit page.
  action: (state: ProjectFormState, formData: FormData) => Promise<ProjectFormState>;
  project?: ProjectRecord; // when editing: fills in the current values
  submitLabel: string;
}

// Must match the shape the server action returns.
const initialState: ProjectFormState = { message: null, errors: {} };

const inputClass =
  "block w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-gray-900 " +
  "focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600 " +
  "aria-[invalid=true]:border-red-600";
const labelClass = "mb-1 block font-medium";
const hintClass = "mb-1 text-sm text-gray-600 dark:text-gray-400";

// Shared by the Create and Edit pages. Accessibility:
// - every input has a <label> linked by htmlFor/id
// - errors live in a container linked by aria-describedby, with aria-live="polite"
//   so screen readers announce them when they appear
// - aria-invalid marks fields with errors; focus rings stay visible
export default function ProjectForm({ action, project, submitLabel }: ProjectFormProps) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  // After a failed submit, show what the user typed; otherwise the saved values.
  const value = (field: ProjectFormFields, saved?: string | number | string[]) =>
    state.values?.[field] ??
    (Array.isArray(saved) ? saved.join(", ") : saved?.toString() ?? "");

  const hasError = (field: ProjectFormFields) => Boolean(state.errors?.[field]?.length);

  // The error container for one field (always rendered, so aria-live works).
  const fieldErrors = (field: ProjectFormFields) => (
    <div id={`${field}-error`} aria-live="polite" aria-atomic="true">
      {state.errors?.[field]?.map((error) => (
        <p key={error} className="mt-1 text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      ))}
    </div>
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label htmlFor="type" className={labelClass}>
          Project type
        </label>
        <select
          id="type"
          name="type"
          defaultValue={value("type", project?.type)}
          aria-describedby="type-error"
          aria-invalid={hasError("type")}
          required
          className={inputClass}
        >
          <option value="">Choose a type…</option>
          <option value="opensource">Open source</option>
          <option value="school">School</option>
        </select>
        {fieldErrors("type")}
      </div>

      <div>
        <label htmlFor="title" className={labelClass}>
          Project title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={value("title", project?.title)}
          aria-describedby="title-error"
          aria-invalid={hasError("title")}
          required
          className={inputClass}
        />
        {fieldErrors("title")}
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <p id="description-hint" className={hintClass}>
          At least 20 characters.
        </p>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={value("description", project?.description)}
          aria-describedby="description-hint description-error"
          aria-invalid={hasError("description")}
          required
          className={inputClass}
        />
        {fieldErrors("description")}
      </div>

      <div>
        <label htmlFor="technologies" className={labelClass}>
          Technologies
        </label>
        <p id="technologies-hint" className={hintClass}>
          Separate them with commas, for example: TypeScript, Next.js
        </p>
        <input
          id="technologies"
          name="technologies"
          type="text"
          defaultValue={value("technologies", project?.technologies)}
          aria-describedby="technologies-hint technologies-error"
          aria-invalid={hasError("technologies")}
          required
          className={inputClass}
        />
        {fieldErrors("technologies")}
      </div>

      <div>
        <label htmlFor="link" className={labelClass}>
          Project link <span className="font-normal">(optional)</span>
        </label>
        <input
          id="link"
          name="link"
          type="url"
          placeholder="https://github.com/…"
          defaultValue={value("link", project?.link)}
          aria-describedby="link-error"
          aria-invalid={hasError("link")}
          className={inputClass}
        />
        {fieldErrors("link")}
      </div>

      <div>
        <label htmlFor="yearCompleted" className={labelClass}>
          Year completed
        </label>
        <input
          id="yearCompleted"
          name="yearCompleted"
          type="number"
          min="2000"
          max={new Date().getFullYear()}
          defaultValue={value("yearCompleted", project?.yearCompleted)}
          aria-describedby="yearCompleted-error"
          aria-invalid={hasError("yearCompleted")}
          required
          className={inputClass}
        />
        {fieldErrors("yearCompleted")}
      </div>

      {/* Form-level message (validation summary or database error). */}
      <div aria-live="polite" aria-atomic="true">
        {state.message ? (
          <p className="rounded border-l-4 border-red-600 bg-red-50 p-3 text-sm text-red-900">
            {state.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={isPending}
          className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Saving…" : submitLabel}
        </button>
        <Link
          href="/dashboard/projects"
          className="rounded-md border border-gray-400 px-4 py-2 font-semibold hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
