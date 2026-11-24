// Validation rules for the create/edit project forms (used by lib/actions.ts).
// FormData values are untyped and can be missing or malformed, so every field
// is checked on the server before anything is written to the database.

import { z } from "zod";

// Built per call so the "current year" limit is always up to date.
export function projectFormSchema() {
  const currentYear = new Date().getFullYear();

  return z.object({
    type: z.enum(["opensource", "school"], {
      error: "Choose whether this is an open source or a school project.",
    }),

    title: z
      .string()
      .trim()
      .min(3, "Title must be at least 3 characters.")
      .max(100, "Title must be 100 characters or fewer."),

    description: z
      .string()
      .trim()
      .min(20, "Description must be at least 20 characters.")
      .max(1000, "Description must be 1000 characters or fewer."),

    // "TypeScript, Next.js" -> ["TypeScript", "Next.js"]
    technologies: z
      .string()
      .transform((text) =>
        text
          .split(",")
          .map((tech) => tech.trim())
          .filter(Boolean),
      )
      .pipe(
        z
          .array(z.string().max(40, "Each technology must be 40 characters or fewer."))
          .min(1, "Add at least one technology.")
          .max(15, "Add 15 technologies or fewer."),
      ),

    // Optional: an empty box is fine, otherwise it must be a web address.
    link: z.union([
      z.literal(""),
      z.url({
        protocol: /^https?$/,
        error: "Enter a full web address starting with https://",
      }),
    ]),

    yearCompleted: z
      .string()
      .trim()
      .min(1, "Enter the year the project was completed.")
      .pipe(
        z.coerce
          .number<string>({ error: "Year must be a number, like 2025." }) // input: the form text
          .int("Year must be a whole number.")
          .gte(2000, "Year must be 2000 or later.")
          .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
      ),
  });
}

export type ProjectFormFields =
  | "type"
  | "title"
  | "description"
  | "technologies"
  | "link"
  | "yearCompleted";

// What the server action sends back to the form (used by useActionState).
export type ProjectFormState = {
  errors?: Partial<Record<ProjectFormFields, string[]>>;
  message?: string | null;
  // The text the user typed, sent back so a failed submit doesn't wipe the form.
  values?: Partial<Record<ProjectFormFields, string>>;
};
