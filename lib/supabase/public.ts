import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from "./config";

/**
 * Cookie-free public client for reading public portfolio tables.
 * Safe from `next/headers` so it works with Next.js Cache Components.
 */
export function createPublicSupabase() {
  if (!isSupabaseConfigured) return null;
  return createClient(supabaseUrl, supabaseAnonKey);
}
