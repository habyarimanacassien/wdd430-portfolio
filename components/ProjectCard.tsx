import Link from "next/link";
import type { ReactNode } from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  yearCompleted?: number;
  detailsHref?: string; // public lists: the title links to /projects/[id]
  actions?: ReactNode; // dashboard: Edit / Delete buttons
}

export default function ProjectCard({
  title,
  description,
  technologies,
  link,
  yearCompleted,
  detailsHref,
  actions,
}: ProjectCardProps) {
  return (
    // text-gray-900 is set on the card itself: the card background is always
    // light, so its text must always be dark (even when the page is in dark mode).
    <article className="flex flex-col rounded border-l-4 border-blue-600 bg-gray-50 p-4 text-gray-900">
      <h3 className="mb-2 text-xl font-bold">
        {detailsHref ? (
          <Link href={detailsHref} className="hover:underline">
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      <p className="mb-3 text-gray-700">{description}</p>
      <p className="text-sm text-gray-700">
        <strong>Technologies:</strong> {technologies.join(", ")}
      </p>
      {yearCompleted && (
        <p className="mt-1 text-sm text-gray-700">
          <strong>Completed:</strong> {yearCompleted}
        </p>
      )}
      {link && (
        <p className="mt-2">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline"
          >
            View Project
            <span className="sr-only"> {title} (opens in a new tab)</span>
          </a>
        </p>
      )}
      {actions && <div className="mt-auto flex gap-2 pt-4">{actions}</div>}
    </article>
  );
}
