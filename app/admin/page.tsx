import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { setFeatured, setStatus } from "./actions";

export const dynamic = "force-dynamic";

type Row = Awaited<ReturnType<typeof loadProjects>>[number];

function loadProjects() {
  return prisma.project.findMany({
    orderBy: { createdDate: "desc" },
    include: {
      members: { where: { isSubmitter: true }, include: { user: { select: { name: true, email: true } } } },
      _count: { select: { upvotes: true, comments: true } },
    },
  });
}

function StatusButton({ id, status, label }: { id: number; status: string; label: string }) {
  return (
    <form action={setStatus} style={{ display: "inline" }}>
      <input type="hidden" name="projectId" value={id} />
      <input type="hidden" name="status" value={status} />
      <button type="submit">{label}</button>
    </form>
  );
}

function ProjectRow({ p }: { p: Row }) {
  const submitter = p.members[0]?.user;
  return (
    <tr>
      <td>{p.title}</td>
      <td>{submitter ? `${submitter.name} (${submitter.email})` : "Unknown"}</td>
      <td>{p.semester}</td>
      <td>{p._count.upvotes} upvotes, {p._count.comments} comments</td>
      <td>{p.isFeatured ? "Featured" : ""}</td>
      <td>
        {p.status !== "Approved" && <StatusButton id={p.id} status="Approved" label="Approve" />}
        {p.status !== "Rejected" && <StatusButton id={p.id} status="Rejected" label="Reject" />}
        {p.status === "Approved" && (
          <form action={setFeatured} style={{ display: "inline" }}>
            <input type="hidden" name="projectId" value={p.id} />
            <input type="hidden" name="featured" value={String(!p.isFeatured)} />
            <button type="submit">{p.isFeatured ? "Unfeature" : "Feature"}</button>
          </form>
        )}
      </td>
    </tr>
  );
}

function Section({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <section>
      <h2>{title} ({rows.length})</h2>
      {rows.length === 0 ? (
        <p>No projects.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Title</th><th>Submitted by</th><th>Semester</th><th>Activity</th><th>Featured</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>{rows.map((p) => <ProjectRow key={p.id} p={p} />)}</tbody>
        </table>
      )}
    </section>
  );
}

export default async function AdminPage() {
  const admin = await requireAdmin();
  const projects = await loadProjects();

  return (
    <main>
      <h1>Admin dashboard</h1>
      <p>Signed in as {admin.name}</p>
      <Section title="Pending review" rows={projects.filter((p) => p.status === "Pending")} />
      <Section title="Approved" rows={projects.filter((p) => p.status === "Approved")} />
      <Section title="Rejected" rows={projects.filter((p) => p.status === "Rejected")} />
    </main>
  );
}
