import Link from "next/link";
import { notFound } from "next/navigation";
import TagList from "@/components/TagList";
import { getProjectById } from "@/lib/projects";

type Props = { params: Promise<{ id: string }> };

// Turns a normal YouTube link into an embeddable one.
function toEmbedUrl(url: string) {
  const match = url.match(/(?:v=|youtu\.be\/)([\w-]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = await getProjectById(Number(id));

  if (!project) {
    notFound();
  }

  const embedUrl = toEmbedUrl(project.youtubeUrl);

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-block text-sm text-maroon hover:underline">
        ← Back to all projects
      </Link>

      <section className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
            <span>{project.semester}</span>
            <span>·</span>
            <span>Submitted {formatDate(project.createdDate)}</span>
            {project.isFeatured && (
              <span className="rounded bg-gold px-2 py-0.5 text-xs font-semibold text-gray-900">
                Featured
              </span>
            )}
          </div>
          <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
          <div className="mt-3">
            <TagList tags={project.tags} />
          </div>
        </div>

        <button className="flex flex-col items-center rounded-lg border border-gray-300 bg-white px-5 py-2 hover:border-maroon hover:text-maroon">
          <span className="text-lg">▲</span>
          <span className="text-sm font-semibold">{project.upvoteCount}</span>
        </button>
      </section>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <div className="aspect-video overflow-hidden rounded-lg bg-gray-900">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={`${project.title} video demo`}
                className="h-full w-full"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-400">
                Video not available
              </div>
            )}
          </div>

          <section className="rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="mb-2 text-lg font-semibold">About this project</h2>
            <p className="text-gray-700">{project.description}</p>
          </section>

          <section className="rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="mb-4 text-lg font-semibold">
              Comments ({project.comments.length})
            </h2>

            <form className="mb-5">
              <textarea
                placeholder="Log in to leave a comment..."
                rows={3}
                className="w-full rounded-md border border-gray-300 p-3 text-sm"
              />
              <button
                type="button"
                className="mt-2 rounded-md bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-dark"
              >
                Post comment
              </button>
            </form>

            {project.comments.length === 0 ? (
              <p className="text-sm text-gray-500">No comments yet.</p>
            ) : (
              <ul className="space-y-4">
                {project.comments.map((comment) => (
                  <li key={comment.id} className="border-t border-gray-100 pt-4">
                    <div className="mb-1 flex items-center gap-2 text-sm">
                      <span className="font-semibold text-gray-900">{comment.authorName}</span>
                      <span className="text-gray-400">{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-sm text-gray-700">{comment.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="space-y-6">
          <section className="rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="mb-3 text-lg font-semibold">Resources</h2>
            <div className="space-y-2">
              <a
                href={project.pdfUrl}
                target="_blank"
                className="block rounded-md bg-maroon px-4 py-2 text-center text-sm font-semibold text-white hover:bg-maroon-dark"
              >
                View PDF write-up
              </a>
              <a
                href={project.youtubeUrl}
                target="_blank"
                className="block rounded-md border border-gray-300 px-4 py-2 text-center text-sm font-semibold hover:border-maroon hover:text-maroon"
              >
                Watch on YouTube
              </a>
            </div>
          </section>

          <section className="rounded-lg border border-gray-200 bg-white p-5">
            <h2 className="mb-3 text-lg font-semibold">Team</h2>
            <ul className="space-y-2">
              {project.members.map((member) => (
                <li key={member.name} className="flex items-center justify-between text-sm">
                  <span>{member.name}</span>
                  {member.isSubmitter && (
                    <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                      Submitter
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
