import "dotenv/config";
import bcrypt from "bcryptjs";

// Test credentials for the Application Manual. Safe to re-run: it upserts.
const ACCOUNTS = [
  { name: "Test Admin", email: "cse412-admin@asu.edu", password: "AdminDemo#2026", role: "Admin" },
  { name: "Test Student", email: "cse412-student@asu.edu", password: "StudentDemo#2026", role: "Student" },
];

async function main() {
  const { prisma } = await import("../lib/prisma");
  try {
    for (const a of ACCOUNTS) {
      const passwordHash = await bcrypt.hash(a.password, 12);
      await prisma.user.upsert({
        where: { email: a.email },
        update: { name: a.name, passwordHash, role: a.role },
        create: { name: a.name, email: a.email, passwordHash, role: a.role },
      });
      console.log(`${a.role}: ${a.email} / ${a.password}`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error("Seeding accounts failed:", e);
  process.exitCode = 1;
});
