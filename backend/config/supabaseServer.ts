import supabaseAdmin from "@/lib/supabase/admin";

// Intentionally widened until generated Supabase Database types are added (`supabase gen types`).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const supabaseServer = supabaseAdmin as any;

export default supabaseServer;
