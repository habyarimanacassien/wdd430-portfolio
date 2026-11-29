import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getProjectById, type ProjectRecord } from "@/lib/projects-db";

// /projects/1, /projects/2, ...: the public, read-only project detail page.
// (/projects/opensource and /projects/school still work: a folder with a fixed
// name always wins over the [id] dynamic folder.)

// cache() makes generateMetadata and the page share ONE database query per request.
const loadProject = cache(async (id: string): Promise<ProjectRecord | undefined> => {
  if (!/^\d+$/.test(id)) return undefined; // "/projects/abc" -> not found
  return getProjectById(Number(id));
});

// Week 5 metadata: build the title/description/Open Graph tags from the project itself.
export async function generateMetadata(props: PageProps<"/projects/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const project = await loadProject(id);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    // A page's openGraph REPLACES the parent's (shallow merge), so the site
    // name and the shared image from app/opengraph-image.tsx are repeated here.
    openGraph: {
      title: project.title,
      description: project.description,
      siteName: "Cassien Habyarimana | Project Portfolio",
      images: ["/opengraph-image"],
    },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[id]">) {
  const { id } = await props.params; // params is a Promise in Next.js 15+
  const project = await loadProject(id);
  if (!project) notFound();

  return (
    <article className="rounded border-l-4 border-blue-600 bg-gray-50 p-6 text-gray-900">
      <h1 className="mb-4 text-3xl font-bold">{project.title}</h1>
      <p className="mb-4 text-lg text-gray-700">{project.description}</p>
      <dl className="space-y-1 text-gray-700">
        <div>
          <dt className="inline font-semibold">Type: </dt>
          <dd className="inline">{project.type === "opensource" ? "Open source" : "School"}</dd>
        </div>
        <div>
          <dt className="inline font-semibold">Technologies: </dt>
          <dd className="inline">{project.technologies.join(", ")}</dd>
        </div>
        {project.yearCompleted && (
          <div>
            <dt className="inline font-semibold">Completed: </dt>
            <dd className="inline">{project.yearCompleted}</dd>
          </div>
        )}
      </dl>
      {project.link && (
        <p className="mt-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline hover:no-underline"
          >
            View the code / live project
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      )}
    </article>
  );
}
