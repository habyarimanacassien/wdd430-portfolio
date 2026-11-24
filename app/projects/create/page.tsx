import type { Metadata } from "next";
import ProjectForm from "@/components/ProjectForm";
import { createProject } from "@/lib/actions";

export const metadata: Metadata = {
  title: "Add Project",
  description: "Add a new project to the portfolio.",
};

// /projects/create: the form submits straight to the createProject Server Action.
export default function CreateProjectPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Add a Project</h1>
      <ProjectForm action={createProject} submitLabel="Save Project" />
    </>
  );
}
