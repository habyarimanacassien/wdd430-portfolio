import ProjectNotFound from "@/components/ProjectNotFound";

// Shown when the edit page calls notFound(): the id doesn't exist or isn't a number.
// notFound() takes precedence over error.tsx, so this specific 404 is shown instead.
export default function EditProjectNotFound() {
  return <ProjectNotFound backHref="/dashboard/projects" backLabel="Back to Dashboard" />;
}
