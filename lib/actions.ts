"use server";

// Server Actions: these functions run only on the server, so the database
// credentials never reach the browser. Forms call them through their `action`.

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  projectFormSchema,
  type ProjectFormFields,
  type ProjectFormState,
} from "./project-schema";

const FIELDS: ProjectFormFields[] = [
  "type",
  "title",
  "description",
  "technologies",
  "link",
  "yearCompleted",
];

// Read every field as text. A missing field becomes "" so Zod reports a
// friendly message ("Title must be at least 3 characters.") instead of a crash.
function readForm(formData: FormData) {
  const values = {} as Record<ProjectFormFields, string>;
  for (const field of FIELDS) {
    const value = formData.get(field);
    values[field] = typeof value === "string" ? value : "";
  }
  return values;
}

// Ids come from the page, but never trust anything sent to the server.
function isValidId(id: number) {
  return Number.isInteger(id) && id >= 1 && id <= 2147483647;
}

// Refresh every page that lists projects, so changes show up immediately.
function refreshProjectPages() {
  revalidatePath("/");
  revalidatePath("/projects", "layout"); // /projects and everything under it
}

// ---------- Create ----------

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const values = readForm(formData);
  const parsed = projectFormSchema().safeParse(values);

  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      message: "Some fields need fixing. The project was not saved.",
      values,
    };
  }

  const { type, title, description, technologies, link, yearCompleted } = parsed.data;

  try {
    // `sql` only accepts single values, so the technologies list is sent as a
    // JSON string and Postgres turns it back into a text[] array.
    await sql`
      INSERT INTO projects (type, title, description, technologies, link, year_completed)
      VALUES (
        ${type},
        ${title},
        ${description},
        ARRAY(SELECT json_array_elements_text(${JSON.stringify(technologies)}::json)),
        ${link || null},
        ${yearCompleted}
      )`;
  } catch (error) {
    console.error("Database error creating project:", error);
    return { message: "Database error: the project could not be saved. Please try again.", values };
  }

  refreshProjectPages();
  redirect("/projects"); // must be outside try/catch: redirect works by throwing
}

// ---------- Update ----------

// Called as updateProject.bind(null, id), so `id` is fixed per edit page.
export async function updateProject(
  id: number,
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const values = readForm(formData);
  if (!isValidId(id)) {
    return { message: "Invalid project id.", values };
  }

  const parsed = projectFormSchema().safeParse(values);
  if (!parsed.success) {
    return {
      errors: z.flattenError(parsed.error).fieldErrors,
      message: "Some fields need fixing. The changes were not saved.",
      values,
    };
  }

  const { type, title, description, technologies, link, yearCompleted } = parsed.data;

  try {
    const result = await sql`
      UPDATE projects
      SET type = ${type},
          title = ${title},
          description = ${description},
          technologies = ARRAY(SELECT json_array_elements_text(${JSON.stringify(technologies)}::json)),
          link = ${link || null},
          year_completed = ${yearCompleted}
      WHERE id = ${id}`;
    if (result.rowCount === 0) {
      return { message: "This project no longer exists. It may have been deleted.", values };
    }
  } catch (error) {
    console.error("Database error updating project:", error);
    return { message: "Database error: the changes could not be saved. Please try again.", values };
  }

  refreshProjectPages();
  redirect("/projects");
}

// ---------- Delete ----------

// Called as deleteProject.bind(null, id) from each project card's delete button.
// Errors are thrown (not returned), so app/projects/error.tsx shows them.
export async function deleteProject(id: number): Promise<void> {
  if (!isValidId(id)) {
    throw new Error("Invalid project id.");
  }

  try {
    await sql`DELETE FROM projects WHERE id = ${id}`;
  } catch (error) {
    console.error("Database error deleting project:", error);
    throw new Error("Failed to delete project. Please try again later.");
  }

  refreshProjectPages();
}
