"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession } from "@/lib/session";

export type AuthState = { error?: string };

// Same rule as the chk_users_asu_email CHECK constraint in the database.
const ASU_EMAIL = /^[A-Z0-9._%+-]+@asu\.edu$/i;

export async function register(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");

  if (!name || name.length > 100) return { error: "Enter your name (up to 100 characters)." };
  if (!ASU_EMAIL.test(email) || email.length > 255) return { error: "Use your @asu.edu email address." };
  if (password.length < 8 || password.length > 72) return { error: "Password must be 8 to 72 characters." };
  if (password !== confirm) return { error: "Passwords do not match." };

  if (await prisma.user.findUnique({ where: { email } })) {
    return { error: "An account with that email already exists." };
  }

  let userId: number;
  try {
    const user = await prisma.user.create({
      data: { name, email, passwordHash: await bcrypt.hash(password, 12), role: "Student" },
      select: { id: true },
    });
    userId = user.id;
  } catch (e) {
    if ((e as { code?: string }).code === "P2002") return { error: "An account with that email already exists." };
    return { error: "Could not create the account. Please try again." };
  }

  await createSession({ userId, role: "Student" });
  redirect("/");
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = await prisma.user.findUnique({ where: { email } });
  // Demo rows have password_hash '!', which never matches, so they cannot sign in.
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !ok) return { error: "Incorrect email or password." };

  await createSession({ userId: user.id, role: user.role === "Admin" ? "Admin" : "Student" });
  redirect(user.role === "Admin" ? "/admin" : "/");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
