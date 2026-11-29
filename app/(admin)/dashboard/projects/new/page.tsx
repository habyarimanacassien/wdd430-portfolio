import type { Metadata } from "next";
import ProjectForm from "@/components/ProjectForm";
import { createProject } from "@/lib/actions";

export const metadata: Metadata = {
  title: "Add Project",
};

// /dashboard/projects/new: the form submits straight to the createProject Server Action.
export default function NewProjectPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Add a Project</h1>
      <ProjectForm action={createProject} submitLabel="Save Project" />
    </>
  );
}
