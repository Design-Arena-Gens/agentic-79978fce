"use client";

import { createBrowserSupabaseClient } from "@supabase/auth-helpers-nextjs";
import { useMemo } from "react";
import { Database } from "./types";

export function useSupabaseClient() {
  return useMemo(() => createBrowserSupabaseClient<Database>(), []);
}
