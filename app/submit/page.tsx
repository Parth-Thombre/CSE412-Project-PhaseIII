import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createProject } from "@/app/actions/projects";
import ProjectForm from "@/components/ProjectForm";

export default async function SubmitPage() {
  await requireUser();
  return <main><Link href="/my-projects">← My projects</Link><h1>Submit a project</h1><p>Share your CSE 412 project with the community. Submissions are reviewed before appearing in the gallery.</p><ProjectForm action={createProject} /></main>;
}
