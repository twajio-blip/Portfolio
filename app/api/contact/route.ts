import { NextResponse } from "next/server";
import { getLocalPool } from "@/lib/db";
import { createPublicSupabase } from "@/lib/supabase/public";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message =
      typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const pool = getLocalPool();
    if (pool) {
      await pool.query(
        "insert into public.contact_messages (name, email, message) values ($1, $2, $3)",
        [name, email, message]
      );
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const supabase = createPublicSupabase();
    if (!supabase) {
      return NextResponse.json(
        {
          error:
            "Contact backend is not configured yet. Add DATABASE_URL or Supabase keys to .env.local.",
        },
        { status: 503 }
      );
    }

    const { error } = await supabase
      .from("contact_messages")
      .insert([{ name, email, message }]);

    if (error) {
      return NextResponse.json(
        { error: "Could not save message. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
