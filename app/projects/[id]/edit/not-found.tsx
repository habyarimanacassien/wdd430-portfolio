import Link from "next/link";

// Shown when the edit page calls notFound(): the id doesn't exist or isn't a number.
// notFound() takes precedence over error.tsx, so this specific 404 is shown instead.
export default function ProjectNotFound() {
  return (
    <div className="mx-auto mt-8 max-w-xl rounded-lg border border-gray-300 bg-white p-6 text-center text-gray-900 shadow-sm">
      <h1 className="text-2xl font-bold">Project Not Found</h1>
      <p className="mt-3 text-gray-700">
        The project you are looking for does not exist. It may have been deleted.
      </p>
      <Link
        href="/projects"
        className="mt-6 inline-block rounded-md border border-gray-400 px-4 py-2 font-semibold hover:bg-gray-100"
      >
        Back to Projects
      </Link>
    </div>
  );
}
