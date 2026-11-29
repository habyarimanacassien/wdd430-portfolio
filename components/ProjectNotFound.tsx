import Link from "next/link";

// The "Project Not Found" message used by the not-found.tsx files of the public
// detail page and the dashboard edit page.
export default function ProjectNotFound({ backHref, backLabel }: { backHref: string; backLabel: string }) {
  return (
    <div className="mx-auto mt-8 max-w-xl rounded-lg border border-gray-300 bg-white p-6 text-center text-gray-900 shadow-sm">
      <h1 className="text-2xl font-bold">Project Not Found</h1>
      <p className="mt-3 text-gray-700">
        The project you are looking for does not exist. It may have been deleted.
      </p>
      <Link
        href={backHref}
        className="mt-6 inline-block rounded-md border border-gray-400 px-4 py-2 font-semibold hover:bg-gray-100"
      >
        {backLabel}
      </Link>
    </div>
  );
}
