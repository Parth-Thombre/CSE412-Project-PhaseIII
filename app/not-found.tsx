import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-bold text-gray-900">Project not found</h1>
      <p className="mt-2 text-gray-600">It may not exist or may still be waiting for approval.</p>
      <Link href="/" className="mt-4 inline-block text-maroon underline">
        Back to all projects
      </Link>
    </div>
  );
}
