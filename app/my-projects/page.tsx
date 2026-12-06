import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import DeleteProjectButton from "@/components/DeleteProjectButton";

export const dynamic = "force-dynamic";

export default async function MyProjectsPage({ searchParams }: { searchParams: Promise<{ created?: string; deleted?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  const projects = await prisma.project.findMany({
    where: { members: { some: { userId: user.id, isSubmitter: true } } },
    include: { tags: { include: { tag: true } }, _count: { select: { comments: true, upvotes: true } } },
    orderBy: { createdDate: "desc" },
  });
  return <main className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h1>My projects</h1><p>Manage your submissions and see their review status.</p></div><Link className="rounded-md bg-maroon px-4 py-2 font-semibold text-white no-underline" href="/submit">Submit a project</Link></div>
    {params.created && <p role="status" className="rounded-md bg-green-50 p-3 text-green-800">Project submitted successfully. It is pending review.</p>}
    {params.deleted && <p role="status" className="rounded-md bg-green-50 p-3 text-green-800">Project deleted successfully.</p>}
    {projects.length === 0 ? <p>You have not submitted any projects yet.</p> : <div className="space-y-4">{projects.map((project) => <article key={project.id} className="rounded-lg border border-gray-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="m-0 text-lg font-semibold">{project.title}</h2><p className="mt-1 text-sm text-gray-600">{project.semester} · {project._count.upvotes} upvotes · {project._count.comments} comments</p></div><span className="rounded-full bg-gray-100 px-3 py-1 text-sm">{project.status}</span></div><p className="mt-3 text-sm text-gray-600">{project.tags.map((t) => t.tag.name).join(", ")}</p><div className="mt-4 flex gap-4"><Link href={`/projects/${project.id}/edit`}>Edit</Link>{project.status === "Approved" && <Link href={`/projects/${project.id}`}>View</Link>}<DeleteProjectButton projectId={project.id}/></div></article>)}</div>}
  </main>;
}
