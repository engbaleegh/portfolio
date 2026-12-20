import "server-only";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "./session";

export async function isOwner() {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

/** Use at the top of every dashboard page and server action. Unauthenticated visitors get a plain 404. */
export async function requireOwner() {
  if (!(await isOwner())) notFound();
}
