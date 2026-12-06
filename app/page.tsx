import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SearchFilters from "@/components/SearchFilters";
import {
  getAllTags,
  getApprovedProjects,
  getFeaturedProject,
  getSemesters,
  type Filters,
} from "@/lib/projects";

type Props = { searchParams: Promise<Filters> };

export default async function HomePage({ searchParams }: Props) {
  const filters = await searchParams;
  const projects = await getApprovedProjects(filters);
  const allProjects = await getApprovedProjects({});
  const featured = await getFeaturedProject();
  const tags = await getAllTags();
  const semesters = await getSemesters();

  const isFiltering = Boolean(filters.q || filters.tag || filters.semester);

  return (
    <div className="space-y-8">
      <section className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Explore student database projects</h1>
          <p className="mt-2 text-gray-600">
            Browse write-ups, ER diagrams, and video demos from CSE 412 students.
          </p>
        </div>
        <div className="flex gap-8 text-center">
          <div>
            <p className="text-2xl font-bold text-maroon">{allProjects.length}</p>
            <p className="text-xs text-gray-500">Projects</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-maroon">{tags.length}</p>
            <p className="text-xs text-gray-500">Technologies</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-maroon">{semesters.length}</p>
            <p className="text-xs text-gray-500">Semesters</p>
          </div>
        </div>
      </section>

      {/* Hide the featured banner while searching */}
      {featured && !isFiltering && (
        <section className="grid grid-cols-3 gap-8 rounded-xl bg-maroon p-8 text-white">
          <div className="col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-gold">
              ★ Featured project
            </p>
            <h2 className="mt-2 text-3xl font-bold">{featured.title}</h2>
            <p className="mt-3 text-white/80">{featured.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${featured.id}`}
              className="mt-6 inline-block rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-yellow-300"
            >
              View project →
            </Link>
          </div>

          <div className="rounded-lg bg-white/10 p-5">
            <div className="grid grid-cols-2 gap-4 border-b border-white/20 pb-4 text-center">
              <div>
                <p className="text-3xl font-bold text-gold">{featured.upvoteCount}</p>
                <p className="text-xs text-white/70">Upvotes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gold">{featured.comments.length}</p>
                <p className="text-xs text-white/70">Comments</p>
              </div>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-white/70">Team</p>
            <ul className="mt-2 space-y-1 text-sm">
              {featured.members.map((m) => (
                <li key={m.name}>{m.name}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-white/70">{featured.semester}</p>
          </div>
        </section>
      )}

      <SearchFilters filters={filters} tags={tags} semesters={semesters} />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {isFiltering ? "Search results" : "All projects"}
          </h2>
          <span className="text-sm text-gray-500">{projects.length} found</span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
            No projects match your search.{" "}
            <Link href="/" className="text-maroon underline">
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {!isFiltering && (
        <section>
          <h2 className="mb-3 text-xl font-semibold text-gray-900">Browse by technology</h2>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/?tag=${encodeURIComponent(tag)}`}
                className="rounded-full border border-gray-300 bg-white px-3 py-1 text-sm hover:border-maroon hover:text-maroon"
              >
                {tag}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
