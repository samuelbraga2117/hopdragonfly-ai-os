import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase client for Client Components (code that runs in the browser).
 *
 * Uses the public "anon" key, which is safe to expose: Row Level Security
 * (see supabase/schema.sql) is what actually protects the data.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
