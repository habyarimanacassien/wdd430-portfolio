import ProjectNotFound from "@/components/ProjectNotFound";

// Shown when /projects/[id] calls notFound() (for example /projects/999).
export default function PublicProjectNotFound() {
  return <ProjectNotFound backHref="/projects" backLabel="Back to Projects" />;
}
