"use client";

import { useActionState } from "react";
import type { ProjectFormState } from "@/app/actions/projects";

type Values = { id?: number; title?: string; description?: string; youtubeUrl?: string; pdfUrl?: string; semester?: string; tags?: string[] };

export default function ProjectForm({ action, values = {} }: { action: (state: ProjectFormState, formData: FormData) => Promise<ProjectFormState>; values?: Values }) {
  const [state, formAction, pending] = useActionState<ProjectFormState, FormData>(action, {});
  return (
    <form action={formAction} className="space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      {values.id && <input type="hidden" name="projectId" value={values.id} />}
      <label>Project title<input name="title" required minLength={3} maxLength={200} defaultValue={values.title} /></label>
      <label>Description<textarea name="description" required minLength={20} maxLength={10000} rows={7} defaultValue={values.description} /></label>
      <label>YouTube demo URL<input name="youtubeUrl" type="url" required maxLength={500} placeholder="https://www.youtube.com/watch?v=..." defaultValue={values.youtubeUrl} /></label>
      <label>PDF write-up URL<input name="pdfUrl" type="url" required maxLength={500} placeholder="https://..." defaultValue={values.pdfUrl} /></label>
      <label>Semester<input name="semester" required minLength={3} maxLength={20} placeholder="Fall 2026" defaultValue={values.semester} /></label>
      <label>Technologies / tags<input name="tags" maxLength={1100} placeholder="PostgreSQL, Next.js, Prisma" defaultValue={values.tags?.join(", ")} /></label>
      <p className="text-xs text-gray-500">Separate tags with commas. New submissions and edited projects go to Pending review.</p>
      {state.error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Saving…" : values.id ? "Save changes" : "Submit project"}</button>
    </form>
  );
}
