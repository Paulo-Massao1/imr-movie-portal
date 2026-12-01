/**
 * Author: Paulo Massao
 * Date: November 27, 2026
 * This module creates the Supabase client used by movie data operations.
 * Its inputs are the public project URL and publishable key from the environment.
 * It processes public database requests with the official Supabase JavaScript client.
 * Its output is a typed client that can safely access the public database schema.
 */

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database.types";

export function createClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );
}
