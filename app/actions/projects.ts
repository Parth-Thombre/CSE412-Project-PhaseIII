"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";

export type ProjectFormState = { error?: string; success?: boolean };

function readProject(formData: FormData): { error: string; data?: never } | { data: { title: string; description: string; youtubeUrl: string; pdfUrl: string; semester: string; tags: string[] }; error?: never } {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const youtubeUrl = String(formData.get("youtubeUrl") ?? "").trim();
  const pdfUrl = String(formData.get("pdfUrl") ?? "").trim();
  const semester = String(formData.get("semester") ?? "").trim();
  const tags = [...new Set(String(formData.get("tags") ?? "").split(",").map((tag) => tag.trim()).filter(Boolean))];

  if (title.length < 3 || title.length > 200) return { error: "Title must be between 3 and 200 characters." };
  if (description.length < 20 || description.length > 10000) return { error: "Description must be between 20 and 10,000 characters." };
  if (semester.length < 3 || semester.length > 20) return { error: "Enter a semester, such as Fall 2026." };
  if (tags.some((tag) => tag.length > 100) || tags.length > 10) return { error: "Use up to 10 tags, each no longer than 100 characters." };
  for (const [label, value] of [["YouTube", youtubeUrl], ["PDF", pdfUrl]]) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
      if (value.length > 500) throw new Error();
    } catch {
      return { error: `Enter a valid ${label} link (up to 500 characters).` };
    }
  }
  return { data: { title, description, youtubeUrl, pdfUrl, semester, tags } };
}

export async function createProject(_prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  const user = await requireUser();
  const parsed = readProject(formData);
  if ("error" in parsed) return { error: parsed.error };
  const { tags, ...project } = parsed.data;
  try {
    const created = await prisma.$transaction(async (tx) => {
      const row = await tx.project.create({
        data: { ...project, status: "Pending", members: { create: { userId: user.id, isSubmitter: true } } },
        select: { id: true },
      });
      for (const name of tags) {
        const tag = await tx.tag.upsert({ where: { name }, create: { name }, update: {} });
        await tx.projectTag.create({ data: { projectId: row.id, tagId: tag.id } });
      }
      return row;
    });
    revalidatePath("/");
    redirect("/my-projects?created=1");
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    return { error: "We couldn't save the project. Please try again." };
  }
}

export async function updateProject(_prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  const user = await requireUser();
  const id = Number(formData.get("projectId"));
  if (!Number.isInteger(id) || id < 1) return { error: "Invalid project." };
  const parsed = readProject(formData);
  if ("error" in parsed) return { error: parsed.error };
  const { tags, ...project } = parsed.data;
  try {
    await prisma.$transaction(async (tx) => {
      const owned = await tx.projectMember.findFirst({ where: { projectId: id, userId: user.id, isSubmitter: true } });
      if (!owned) throw new Error("NOT_OWNER");
      await tx.project.update({ where: { id }, data: { ...project, status: "Pending", isFeatured: false } });
      await tx.projectTag.deleteMany({ where: { projectId: id } });
      for (const name of tags) {
        const tag = await tx.tag.upsert({ where: { name }, create: { name }, update: {} });
        await tx.projectTag.create({ data: { projectId: id, tagId: tag.id } });
      }
    });
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    return { error: error instanceof Error && error.message === "NOT_OWNER" ? "Only the project submitter can edit it." : "We couldn't update the project. Please try again." };
  }
  revalidatePath("/");
  revalidatePath(`/projects/${id}`);
  revalidatePath(`/projects/${id}/edit`);
  redirect(`/projects/${id}/edit?updated=1`);
}

export async function deleteProject(formData: FormData) {
  const user = await requireUser();
  const id = Number(formData.get("projectId"));
  if (!Number.isInteger(id) || id < 1) return;
  const result = await prisma.project.deleteMany({
    where: { id, members: { some: { userId: user.id, isSubmitter: true } } },
  });
  if (result.count) {
    revalidatePath("/");
    revalidatePath(`/projects/${id}`);
    redirect("/my-projects?deleted=1");
  }
}

export async function addComment(projectId: number, _prev: ProjectFormState, formData: FormData): Promise<ProjectFormState> {
  const user = await requireUser();
  const body = String(formData.get("body") ?? "").trim();
  if (!Number.isInteger(projectId) || projectId < 1) return { error: "Invalid project." };
  if (body.length < 2 || body.length > 2000) return { error: "Comment must be between 2 and 2,000 characters." };
  const project = await prisma.project.findFirst({ where: { id: projectId, status: "Approved" }, select: { id: true } });
  if (!project) return { error: "This project is not available for comments." };
  await prisma.comment.create({ data: { body, userId: user.id, projectId } });
  revalidatePath(`/projects/${projectId}`);
  return { success: true };
}

export async function toggleUpvote(formData: FormData) {
  const user = await requireUser();
  const projectId = Number(formData.get("projectId"));
  if (!Number.isInteger(projectId) || projectId < 1) return;
  const project = await prisma.project.findFirst({ where: { id: projectId, status: "Approved" }, select: { id: true } });
  if (!project) return;
  const where = { userId_projectId: { userId: user.id, projectId } };
  const existing = await prisma.upvote.findUnique({ where });
  if (existing) await prisma.upvote.delete({ where });
  else await prisma.upvote.create({ data: { userId: user.id, projectId } });
  revalidatePath(`/projects/${projectId}`);
  revalidatePath("/");
}
