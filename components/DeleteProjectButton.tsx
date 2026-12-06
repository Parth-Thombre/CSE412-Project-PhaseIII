"use client";

import { deleteProject } from "@/app/actions/projects";

export default function DeleteProjectButton({ projectId }: { projectId: number }) {
  return <form action={deleteProject} onSubmit={(event) => { if (!window.confirm("Delete this project and its comments and votes? This cannot be undone.")) event.preventDefault(); }}>
    <input type="hidden" name="projectId" value={projectId}/>
    <button type="submit" className="bg-gray-700 hover:bg-gray-900">Delete</button>
  </form>;
}
