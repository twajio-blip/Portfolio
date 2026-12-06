import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getLocalPool } from "@/lib/db";
import { getLocalAdminEmail } from "@/lib/local-auth";
import { createServerSupabase } from "@/lib/supabase/server";
import { getPortfolioData } from "@/lib/portfolio";
import AdminDashboard from "./AdminDashboard";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

async function AdminContent() {
  const pool = getLocalPool();

  if (pool) {
    const localEmail = await getLocalAdminEmail();
    if (!localEmail) {
      redirect("/login");
    }

    const [portfolio, messagesRes] = await Promise.all([
      getPortfolioData(),
      pool
        .query("select * from public.contact_messages order by created_at desc")
        .catch(() => ({ rows: [] })),
    ]);

    return (
      <AdminDashboard
        initialData={portfolio}
        initialMessages={(messagesRes.rows as ContactMessage[]) ?? []}
        userEmail={localEmail}
        isLocalMode={true}
      />
    );
  }

  const supabase = await createServerSupabase();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [portfolio, messagesRes] = await Promise.all([
    getPortfolioData(),
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  return (
    <AdminDashboard
      initialData={portfolio}
      initialMessages={(messagesRes.data as ContactMessage[] | null) ?? []}
      userEmail={user.email ?? "Admin"}
      isLocalMode={false}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#060b10] text-sm text-white/60">
          Loading admin dashboard...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
