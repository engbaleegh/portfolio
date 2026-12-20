import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "__studio_session";
const MAX_AGE = 60 * 60 * 8; // 8 hours

// Signing key: AUTH_SECRET if set, otherwise derived from ADMIN_PASSWORD
// (so changing the password also signs out every old session).
async function key() {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return new TextEncoder().encode(secret);
  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("ADMIN_PASSWORD is not set");
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`portfolio-session:${password}`));
  return new Uint8Array(digest);
}

export async function createSessionToken() {
  return new SignJWT({ role: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(await key());
}

export async function verifySessionToken(token?: string) {
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, await key(), { algorithms: ["HS256"] });
    return payload.role === "owner";
  } catch {
    return false;
  }
}

export const sessionMaxAge = MAX_AGE;
