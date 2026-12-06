import { NextResponse } from "next/server";
import { isLocalPostgresConfigured } from "@/lib/db";
import {
  clearLocalAdminCookie,
  setLocalAdminCookie,
  verifyLocalPassword,
} from "@/lib/local-auth";

export async function GET() {
  return NextResponse.json({ localMode: isLocalPostgresConfigured });
}

export async function POST(request: Request) {
  if (!isLocalPostgresConfigured) {
    return NextResponse.json(
      { error: "Local PostgreSQL mode is not enabled." },
      { status: 400 }
    );
  }

  try {
    const body = await request.json();
    const email =
      typeof body?.email === "string" && body.email.trim()
        ? body.email.trim()
        : "admin@local";
    const password = typeof body?.password === "string" ? body.password : "";

    if (!verifyLocalPassword(password)) {
      return NextResponse.json(
        { error: "Invalid local admin password." },
        { status: 401 }
      );
    }

    await setLocalAdminCookie(email);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  await clearLocalAdminCookie();
  return NextResponse.json({ success: true });
}
