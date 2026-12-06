import Link from "next/link";
import AuthNav from "./AuthNav";

export default function Header() {
  return (
    <header className="bg-maroon text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          CSE 412 <span className="text-gold">Project Showcase</span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="hover:text-gold">
            Browse
          </Link>
          <Link href="/submit" className="hover:text-gold">
            Submit
          </Link>
          <AuthNav />
        </div>
      </div>
    </header>
  );
}
