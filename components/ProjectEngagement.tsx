"use client";

import Link from "next/link";
import { useActionState } from "react";
import { addComment, toggleUpvote, type ProjectFormState } from "@/app/actions/projects";

export function UpvoteButton({ projectId, count, upvoted, signedIn }: { projectId: number; count: number; upvoted: boolean; signedIn: boolean }) {
  return signedIn ? <form action={toggleUpvote}><input type="hidden" name="projectId" value={projectId}/><button type="submit" aria-pressed={upvoted} className="flex flex-col items-center rounded-lg border border-gray-300 bg-white px-5 py-2 hover:border-maroon hover:text-maroon"><span className="text-lg">{upvoted ? "▲" : "△"}</span><span className="text-sm font-semibold">{count} {upvoted ? "Upvoted" : "Upvote"}</span></button></form> : <Link href="/login" className="flex flex-col items-center rounded-lg border border-gray-300 bg-white px-5 py-2 no-underline"><span className="text-lg">△</span><span className="text-sm font-semibold">{count} Upvotes</span></Link>;
}

export function CommentForm({ projectId, signedIn }: { projectId: number; signedIn: boolean }) {
  const action = addComment.bind(null, projectId);
  const [state, formAction, pending] = useActionState<ProjectFormState, FormData>(action, {});
  if (!signedIn) return <p className="mb-5 text-sm"> <Link href="/login">Log in</Link> to leave a comment.</p>;
  return <form action={formAction} className="mb-5"><label className="sr-only" htmlFor="comment-body">Comment</label><textarea id="comment-body" name="body" required minLength={2} maxLength={2000} rows={3} placeholder="Share a helpful comment…" className="w-full rounded-md border border-gray-300 p-3 text-sm"/>{state.error && <p role="alert" className="mt-2 text-sm text-red-700">{state.error}</p>}{state.success && <p role="status" className="mt-2 text-sm text-green-700">Comment posted.</p>}<button type="submit" disabled={pending} className="mt-2">{pending ? "Posting…" : "Post comment"}</button></form>;
}
