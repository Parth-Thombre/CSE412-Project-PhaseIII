import { prisma } from "./prisma";
import type { Prisma } from "@/generated/prisma/client";

export type Member = { name: string; isSubmitter: boolean };

export type Comment = {
  id: number;
  body: string;
  createdAt: Date;
  authorName: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  youtubeUrl: string;
  pdfUrl: string;
  createdDate: Date;
  status: string;
  isFeatured: boolean;
  semester: string;
  tags: string[];
  members: Member[];
  comments: Comment[];
  upvoteCount: number;
};

export type Filters = {
  q?: string;
  tag?: string;
  semester?: string;
  sort?: string;
};

const projectInclude = {
  tags: { include: { tag: true } },
  members: { include: { user: true } },
  comments: { include: { author: true }, orderBy: { createdAt: "desc" as const } },
  _count: { select: { upvotes: true } },
};

type ProjectRow = Prisma.ProjectGetPayload<{ include: typeof projectInclude }>;

// Converts a database row into the shape the pages use
function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    youtubeUrl: row.youtubeUrl,
    pdfUrl: row.pdfUrl,
    createdDate: row.createdDate,
    status: row.status,
    isFeatured: row.isFeatured,
    semester: row.semester,
    tags: row.tags.map((t) => t.tag.name).sort(),
    members: row.members
      .map((m) => ({ name: m.user.name, isSubmitter: m.isSubmitter }))
      .sort((a, b) => Number(b.isSubmitter) - Number(a.isSubmitter)),
    comments: row.comments.map((c) => ({
      id: c.id,
      body: c.body,
      createdAt: c.createdAt,
      authorName: c.author.name,
    })),
    upvoteCount: row._count.upvotes,
  };
}

// Only approved projects are public
export async function getApprovedProjects(filters: Filters): Promise<Project[]> {
  const rows = await prisma.project.findMany({
    where: {
      status: "Approved",
      semester: filters.semester || undefined,
      tags: filters.tag ? { some: { tag: { name: filters.tag } } } : undefined,
      OR: filters.q
        ? [
            { title: { contains: filters.q, mode: "insensitive" } },
            { description: { contains: filters.q, mode: "insensitive" } },
          ]
        : undefined,
    },
    include: projectInclude,
    orderBy:
      filters.sort === "upvotes"
        ? [{ upvotes: { _count: "desc" } }, { createdDate: "desc" }]
        : { createdDate: "desc" },
  });

  return rows.map(toProject);
}

export async function getFeaturedProject(): Promise<Project | null> {
  const row = await prisma.project.findFirst({
    where: { status: "Approved", isFeatured: true },
    include: projectInclude,
    orderBy: { createdDate: "desc" },
  });
  return row ? toProject(row) : null;
}

export async function getProjectById(id: number): Promise<Project | null> {
  if (!Number.isInteger(id)) return null;

  const row = await prisma.project.findFirst({
    where: { id, status: "Approved" },
    include: projectInclude,
  });
  return row ? toProject(row) : null;
}

export async function getAllTags(): Promise<string[]> {
  const tags = await prisma.tag.findMany({ orderBy: { name: "asc" } });
  return tags.map((t) => t.name);
}

export async function getSemesters(): Promise<string[]> {
  const rows = await prisma.project.findMany({
    where: { status: "Approved" },
    distinct: ["semester"],
    select: { semester: true },
    orderBy: { semester: "asc" },
  });
  return rows.map((r) => r.semester);
}
