import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim() ?? "";
const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
  "";

const getProjectRefFromLegacyKey = (key: string) => {
  const payload = key.split(".")[1];
  if (!payload) return null;
  try {
    const decoded = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
    const ref: unknown = JSON.parse(decoded).ref;
    return typeof ref === "string" ? ref : null;
  } catch {
    return null;
  }
};

const parsedSupabaseUrl = (() => {
  try {
    return new URL(SUPABASE_URL);
  } catch {
    return null;
  }
})();
const validSupabaseUrl = parsedSupabaseUrl?.protocol === "https:" ||
  (parsedSupabaseUrl?.protocol === "http:" &&
    ["localhost", "127.0.0.1"].includes(parsedSupabaseUrl.hostname));
const urlProjectRef = parsedSupabaseUrl?.hostname.endsWith(".supabase.co")
  ? parsedSupabaseUrl.hostname.slice(0, -".supabase.co".length)
  : null;
const keyProjectRef = getProjectRefFromLegacyKey(SUPABASE_KEY);

export const supabaseConfigError = !SUPABASE_URL || !SUPABASE_KEY
  ? "Supabase is not configured. Add the project URL and public key to the hosting environment."
  : !validSupabaseUrl
    ? "VITE_SUPABASE_URL must be a valid HTTPS Supabase project URL."
    : urlProjectRef && keyProjectRef && urlProjectRef !== keyProjectRef
      ? "The Supabase URL and public key belong to different projects. Use matching values from the same Supabase project."
      : null;

export const supabase =
  !supabaseConfigError
    ? createClient<Database>(SUPABASE_URL, SUPABASE_KEY, {
        auth: {
          storage: typeof localStorage === "undefined" ? undefined : localStorage,
          persistSession: true,
          autoRefreshToken: true,
        },
      })
    : null;