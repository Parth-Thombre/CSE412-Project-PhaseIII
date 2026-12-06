export default function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full bg-maroon/10 px-2.5 py-0.5 text-xs font-medium text-maroon"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
