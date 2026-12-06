import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getLocalAdminEmail } from "@/lib/local-auth";
import { createServerSupabase } from "@/lib/supabase/server";

export async function POST() {
  const localEmail = await getLocalAdminEmail();
  if (localEmail) {
    revalidatePath("/");
    return NextResponse.json({ revalidated: true });
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    return NextResponse.json({ revalidated: false }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidatePath("/");
  return NextResponse.json({ revalidated: true });
}
