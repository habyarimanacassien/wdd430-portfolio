import type { Metadata } from "next";
import Link from "next/link";
import ProjectList from "@/components/ProjectList";
import { getProjects } from "@/lib/projects-db";

export const metadata: Metadata = {
  title: "Manage Projects",
};

// /dashboard/projects: the owner's list, with Add / Edit / Delete controls.
// The public /projects pages stay read-only.
export default async function DashboardProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Manage Projects</h1>
        <Link
          href="/dashboard/projects/new"
          className="rounded-md bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800"
        >
          + Add a Project
        </Link>
      </div>

      {projects.length > 0 ? (
        <ProjectList projects={projects} showActions />
      ) : (
        <p className="text-gray-700 dark:text-gray-300">No projects yet. Add your first one!</p>
      )}
    </>
  );
}
