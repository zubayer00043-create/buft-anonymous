export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? "";
export const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? "";

/** True once the Supabase project is configured (Stage 2). */
export const hasBackend = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** Design preview with sample messages. Works only in `npm run dev`; stripped from production builds. */
export const isDevPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).has("preview");
