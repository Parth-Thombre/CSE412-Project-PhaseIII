import "dotenv/config";
import { prisma } from "../lib/prisma";

const marker = "CRUD_TEST_ROLLBACK";

async function main() {
  try {
    await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: { name: "CRUD verification", email: `crud-test-${Date.now()}@asu.edu`, passwordHash: "!", role: "Student" },
        select: { id: true },
      });
      const inserted = await tx.project.create({
        data: {
          title: "CRUD verification project",
          description: "Temporary row used to verify database insert, update, delete, and query operations.",
          youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          pdfUrl: "https://example.com/crud-verification.pdf",
          semester: "Fall 2026",
          status: "Pending",
          members: { create: { userId: user.id, isSubmitter: true } },
        },
        select: { id: true, title: true },
      });
      if (inserted.title !== "CRUD verification project") throw new Error("Insert check failed.");

      await tx.project.update({ where: { id: inserted.id }, data: { title: "CRUD verification updated" } });
      const queried = await tx.project.findFirst({ where: { id: inserted.id, title: "CRUD verification updated" } });
      if (!queried) throw new Error("Update or query check failed.");

      await tx.project.delete({ where: { id: inserted.id } });
      const deleted = await tx.project.findUnique({ where: { id: inserted.id } });
      if (deleted) throw new Error("Delete check failed.");

      // Roll back both the temporary user and all CRUD operations after verification.
      throw new Error(marker);
    });
  } catch (error) {
    if (error instanceof Error && error.message === marker) {
      console.log("Project CRUD database check passed: Insert, Update, Delete, and Query. Temporary rows were rolled back.");
      return;
    }
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error("Project CRUD database check failed:", error);
  process.exitCode = 1;
});
