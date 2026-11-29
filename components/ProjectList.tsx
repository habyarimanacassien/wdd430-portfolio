import Link from "next/link";
import ProjectCard from "./ProjectCard";
import DeleteProjectButton from "./DeleteProjectButton";

// Exported so app/page.tsx can reuse the same type for its data.
export interface Project {
  id?: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  yearCompleted?: number;
}

interface ProjectListProps {
  projects: Project[];
  showActions?: boolean; // show Edit / Delete on each card (owner dashboard only)
}

export default function ProjectList({ projects, showActions = false }: ProjectListProps) {
  return (
    <section className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.id ?? project.title}
          {...project}
          detailsHref={project.id ? `/projects/${project.id}` : undefined}
          actions={
            showActions && project.id ? (
              <>
                <Link
                  href={`/dashboard/projects/${project.id}/edit`}
                  className="rounded-md border border-blue-700 px-3 py-1 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                >
                  Edit<span className="sr-only"> {project.title}</span>
                </Link>
                <DeleteProjectButton id={project.id} title={project.title} />
              </>
            ) : undefined
          }
        />
      ))}
    </section>
  );
}
