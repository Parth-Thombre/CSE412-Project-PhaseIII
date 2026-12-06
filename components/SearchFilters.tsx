import type { Filters } from "@/lib/projects";

type Props = {
  filters: Filters;
  tags: string[];
  semesters: string[];
};

// Submitting puts the filters in the URL, e.g. /?q=room&tag=PostgreSQL
export default function SearchFilters({ filters, tags, semesters }: Props) {
  return (
    <form className="grid grid-cols-5 gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <input
        type="text"
        name="q"
        defaultValue={filters.q}
        placeholder="Search projects..."
        className="rounded-md border border-gray-300 col-span-2 px-3 py-2 text-sm"
      />

      <select
        name="tag"
        defaultValue={filters.tag ?? ""}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="">All technologies</option>
        {tags.map((tag) => (
          <option key={tag} value={tag}>
            {tag}
          </option>
        ))}
      </select>

      <select
        name="semester"
        defaultValue={filters.semester ?? ""}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      >
        <option value="">All semesters</option>
        {semesters.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <select
          name="sort"
          defaultValue={filters.sort ?? "newest"}
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="newest">Newest</option>
          <option value="upvotes">Most upvoted</option>
        </select>
        <button
          type="submit"
          className="rounded-md bg-maroon px-4 py-2 text-sm font-semibold text-white hover:bg-maroon-dark"
        >
          Go
        </button>
      </div>
    </form>
  );
}
