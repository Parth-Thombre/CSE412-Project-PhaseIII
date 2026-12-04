import "dotenv/config";

async function main() {
  const { prisma } = await import("../lib/prisma");

  try {
    const counts = await prisma.$transaction([
      prisma.user.count(),
      prisma.project.count(),
      prisma.tag.count(),
      prisma.comment.count(),
      prisma.projectMember.count(),
      prisma.projectTag.count(),
      prisma.upvote.count(),
    ]);

    console.log("Connected to PostgreSQL. Row counts:");
    console.table({
      users: counts[0],
      projects: counts[1],
      tags: counts[2],
      comments: counts[3],
      project_members: counts[4],
      project_tags: counts[5],
      upvotes: counts[6],
    });
  } finally {
    await prisma.$disconnect();
  }
}

main().catch(() => {
  console.error("Database check failed. Check DATABASE_URL, the PostgreSQL server, and the seven Phase 2 tables.");
  process.exitCode = 1;
});
