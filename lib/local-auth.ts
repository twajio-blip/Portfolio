import crypto from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "wajio_local_admin";

function getSecret(): string {
  return process.env.ADMIN_PASSWORD || "admin123";
}

function signToken(email: string): string {
  const payload = Buffer.from(email, "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

function verifyToken(token: string): string | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  if (sig !== expected) return null;
  return Buffer.from(payload, "base64url").toString("utf8");
}

export function verifyLocalPassword(password: string): boolean {
  return password === getSecret();
}

export async function setLocalAdminCookie(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, signToken(email), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearLocalAdminCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getLocalAdminEmail(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyToken(token);
}
