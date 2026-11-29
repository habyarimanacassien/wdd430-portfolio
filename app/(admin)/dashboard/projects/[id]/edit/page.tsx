import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectForm from "@/components/ProjectForm";
import { updateProject } from "@/lib/actions";
import { getProjectById } from "@/lib/projects-db";

export const metadata: Metadata = {
  title: "Edit Project",
};

// /dashboard/projects/1/edit, ... ([id] is a dynamic route segment)
export default async function EditProjectPage(props: PageProps<"/dashboard/projects/[id]/edit">) {
  const { id } = await props.params; // params is a Promise in Next.js 15+

  // "/dashboard/projects/abc/edit" or a missing project -> not-found.tsx
  if (!/^\d+$/.test(id)) notFound();
  const project = await getProjectById(Number(id));
  if (!project) notFound();

  // bind() fixes the id, so the form can only ever update this one project.
  const updateThisProject = updateProject.bind(null, project.id);

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Edit &ldquo;{project.title}&rdquo;</h1>
      <ProjectForm action={updateThisProject} project={project} submitLabel="Update Project" />
    </>
  );
}
