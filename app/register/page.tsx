"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register, type AuthState } from "@/app/actions/auth";

export default function RegisterPage() {
  const [state, action, pending] = useActionState<AuthState, FormData>(register, {});

  return (
    <main>
      <h1>Create an account</h1>
      <form action={action}>
        <label>
          Name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          ASU email
          <input name="email" type="email" required pattern=".+@asu\.edu" title="Use your @asu.edu address" autoComplete="email" />
        </label>
        <label>
          Password (8 or more characters)
          <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
        </label>
        <label>
          Confirm password
          <input name="confirm" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
        </label>
        {state.error && <p role="alert">{state.error}</p>}
        <button type="submit" disabled={pending}>{pending ? "Creating account..." : "Register"}</button>
      </form>
      <p>
        Already registered? <Link href="/login">Log in</Link>
      </p>
    </main>
  );
}
