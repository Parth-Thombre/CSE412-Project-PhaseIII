import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export default async function AuthNav() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <nav className="flex items-center gap-4">
        <Link href="/register" className="hover:text-gold">
          Register
        </Link>
        <Link
          href="/login"
          className="rounded-md bg-gold px-3 py-1.5 font-semibold text-gray-900 hover:bg-yellow-300"
        >
          Log in
        </Link>
      </nav>
    );
  }

  return (
    <nav className="flex items-center gap-4">
      <Link href="/my-projects" className="hover:text-gold">My projects</Link>
      {user.role === "Admin" && (
        <Link href="/admin" className="hover:text-gold">
          Admin
        </Link>
      )}
      <span className="text-white/80">Hi, {user.name}</span>
      <form action={logout}>
        <button
          type="submit"
          className="rounded-md border border-white/40 px-3 py-1.5 font-semibold text-white hover:bg-white/10"
        >
          Log out
        </button>
      </form>
    </nav>
  );
}
