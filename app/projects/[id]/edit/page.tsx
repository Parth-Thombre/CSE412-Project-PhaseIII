import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateProject } from "@/app/actions/projects";
import ProjectForm from "@/components/ProjectForm";

export default async function EditProjectPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ updated?: string }> }) {
  const { id: rawId } = await params;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) notFound();
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const project = await prisma.project.findFirst({ where: { id, members: { some: { userId: user.id, isSubmitter: true } } }, include: { tags: { include: { tag: true } } } });
  if (!project) notFound();
  const { updated } = await searchParams;
  return <main><Link href="/my-projects">← My projects</Link><h1>Edit project</h1><p>Saving changes sends the project back to Pending review.</p>{updated && <p role="status" className="rounded-md bg-green-50 p-3 text-green-800">Changes saved successfully. The project is pending review.</p>}<ProjectForm action={updateProject} values={{ id, title: project.title, description: project.description, youtubeUrl: project.youtubeUrl, pdfUrl: project.pdfUrl, semester: project.semester, tags: project.tags.map((tag) => tag.tag.name) }} /></main>;
}
