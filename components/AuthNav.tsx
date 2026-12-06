import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

// Drop <AuthNav /> into app/layout.tsx (or Person 2's header).
export default async function AuthNav() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <nav>
        <Link href="/login">Log in</Link> <Link href="/register">Register</Link>
      </nav>
    );
  }

  return (
    <nav>
      <span>{user.name}</span>
      {user.role === "Admin" && <Link href="/admin"> Admin</Link>}
      <form action={logout} style={{ display: "inline" }}>
        <button type="submit">Log out</button>
      </form>
    </nav>
  );
}
