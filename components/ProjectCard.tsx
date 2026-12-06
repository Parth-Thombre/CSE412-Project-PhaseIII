import Link from "next/link";
import type { Project } from "@/lib/projects";
import TagList from "./TagList";

export default function ProjectCard({ project }: { project: Project }) {
  const memberNames = project.members.map((m) => m.name).join(", ");

  return (
    <Link
      href={`/projects/${project.id}`}
      className="flex flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:border-maroon hover:shadow-md"
    >
      <div className="mb-2 flex h-5 items-center justify-between text-xs text-gray-500">
        <span>{project.semester}</span>
        {project.isFeatured && (
          <span className="rounded bg-gold px-2 py-0.5 font-semibold text-gray-900">
            Featured
          </span>
        )}
      </div>

      <h3 className="mb-2 text-lg font-semibold text-gray-900">{project.title}</h3>
      <p className="mb-4 line-clamp-3 text-sm text-gray-600">{project.description}</p>

      <div className="mt-auto space-y-3">
        <TagList tags={project.tags} />
        <p className="text-xs text-gray-500">By {memberNames}</p>
        <div className="flex gap-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
          <span>▲ {project.upvoteCount} {project.upvoteCount === 1 ? "upvote" : "upvotes"}</span>
          <span>
            💬 {project.comments.length} {project.comments.length === 1 ? "comment" : "comments"}
          </span>
        </div>
      </div>
    </Link>
  );
}
