"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Database, Lock, LogIn } from "lucide-react";
import { createBrowserSupabase } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("twajio@gmail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [localMode, setLocalMode] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/auth/local")
      .then((res) => res.json())
      .then((data) => setLocalMode(Boolean(data.localMode)))
      .catch(() => setLocalMode(false));
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (localMode) {
        const res = await fetch("/api/auth/local", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Invalid password.");
          setLoading(false);
          return;
        }
        router.push("/admin");
        router.refresh();
        return;
      }

      const supabase = createBrowserSupabase();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        setLoading(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to sign in.");
      setLoading(false);
    }
  }

  const canSignIn = Boolean(localMode || isSupabaseConfigured);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#060b10] px-5 py-12 text-white">
      <div className="w-full max-w-md rounded-2xl border border-emerald-400/25 bg-[#071215]/90 p-8 shadow-[0_0_50px_rgba(16,185,129,0.12)] backdrop-blur-xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs text-white/55 transition hover:text-emerald-300"
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>

        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <Lock size={18} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Admin Sign In</h1>
            <p className="text-xs text-white/55">
              Manage your portfolio content
            </p>
          </div>
        </div>

        {localMode && (
          <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs text-emerald-200">
            <Database size={15} className="shrink-0 text-emerald-300" />
            <span>
              Offline <strong>Local PostgreSQL</strong> mode active. Use{" "}
              <code className="font-mono">ADMIN_PASSWORD</code> from{" "}
              <code className="font-mono">.env.local</code> (default:{" "}
              <code className="font-mono">admin123</code>).
            </span>
          </div>
        )}

        {localMode === false && !isSupabaseConfigured && (
          <div className="mb-5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs leading-5 text-amber-200">
            Neither <code className="font-mono">DATABASE_URL</code> nor Supabase
            keys are set in <code className="font-mono">.env.local</code>.
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/70">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/70">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/60 focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading || localMode === null || !canSignIn}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-[#06110f] transition hover:bg-emerald-300 disabled:opacity-50"
          >
            <LogIn size={16} />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
