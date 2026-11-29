"use server";

// Server Actions: these functions run only on the server, so the database
// credentials never reach the browser. Forms call them through their `action`.

import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { z } from "zod";
import { auth, signIn, signOut } from "@/auth";
import {
  projectFormSchema,
  type ProjectFormFields,
  type ProjectFormState,
} from "./project-schema";

// ---------- Authentication (Week 5) ----------

// Owner-only model: any signed-in user is the portfolio owner.
// "Never trust the client": every action that changes data calls this first,
// even though the buttons only appear inside the protected /dashboard pages,
// because anyone can send a request to a Server Action directly.
async function requireOwnerSession() {
  const session = await auth();
  if (!session?.user) throw new Error("Not authenticated");
  return session;
}

// After sign-in, go back to the page that asked for it. Auth.js sends a full URL
// ("http://localhost:3000/dashboard/projects/new"), so keep only its path and
// query. A link to another website ("https://evil.example/x") therefore becomes
// "/x" on THIS site: visitors can never be sent off-site.
function safeRedirectPath(value: FormDataEntryValue | null) {
  const fallback = "/dashboard/projects";
  if (typeof value !== "string" || value === "") return fallback;
  try {
    const url = new URL(value, "http://placeholder.local");
    return url.pathname.startsWith("//") ? fallback : url.pathname + url.search;
  } catch {
    return fallback;
  }
}

// Used by components/login-form.tsx with useActionState.
// Returns an error message to show, or redirects on success.
export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: safeRedirectPath(formData.get("redirectTo")),
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "Invalid email or password.";
        default:
          return "Something went wrong. Please try again.";
      }
    }
    throw error; // re-throw so Next.js can perform the success redirect
  }
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

// ---------- Shared helpers ----------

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

// Refresh every page that shows projects, so changes appear immediately.
function refreshProjectPages() {
  revalidatePath("/");
  revalidatePath("/projects", "layout"); // public /projects pages
  revalidatePath("/dashboard", "layout"); // owner dashboard pages
}

// ---------- Create ----------

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireOwnerSession();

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
  redirect("/dashboard/projects"); // must be outside try/catch: redirect works by throwing
}

// ---------- Update ----------

// Called as updateProject.bind(null, id), so `id` is fixed per edit page.
export async function updateProject(
  id: number,
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireOwnerSession();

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
  redirect("/dashboard/projects");
}

// ---------- Delete ----------

// Called as deleteProject.bind(null, id) from each dashboard card's delete button.
// Errors are thrown (not returned), so the dashboard's error.tsx shows them.
export async function deleteProject(id: number): Promise<void> {
  await requireOwnerSession();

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
