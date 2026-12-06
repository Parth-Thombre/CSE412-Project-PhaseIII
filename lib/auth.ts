import { redirect } from "next/navigation";
import { prisma } from "./prisma";
import { readSession } from "./session";

// Always re-reads the user from the database, so a role change or deleted
// account takes effect immediately instead of trusting the cookie's role.
export async function getCurrentUser() {
  const session = await readSession();
  if (!session) return null;
  return prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, name: true, email: true, role: true },
  });
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "Admin") redirect("/");
  return user;
}
