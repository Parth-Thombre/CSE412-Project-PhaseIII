"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

function refresh() {
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function setStatus(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("projectId"));
  const status = formData.get("status");
  if (!Number.isInteger(id)) return;
  if (status !== "Approved" && status !== "Rejected" && status !== "Pending") return;

  // chk_projects_featured_only_if_approved: a project that is not Approved
  // cannot stay featured, so clear the flag in the same update.
  await prisma.project.updateMany({
    where: { id },
    data: status === "Approved" ? { status } : { status, isFeatured: false },
  });
  refresh();
}

export async function setFeatured(formData: FormData) {
  await requireAdmin();
  const id = Number(formData.get("projectId"));
  const featured = formData.get("featured") === "true";
  if (!Number.isInteger(id)) return;

  // Only Approved projects can be featured; updateMany with the status filter
  // avoids tripping the CHECK constraint if the project changed meanwhile.
  await prisma.project.updateMany({
    where: featured ? { id, status: "Approved" } : { id },
    data: { isFeatured: featured },
  });
  refresh();
}
