/**
 * The single source of truth for the public origin.
 * Set NEXT_PUBLIC_SITE_URL (local .env or Vercel env vars) and every canonical /
 * Open Graph / Twitter URL follows. Never hardcode the domain anywhere else.
 */
const FALLBACK_SITE_URL = "https://satr.eg";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || FALLBACK_SITE_URL).replace(
  /\/+$/,
  "",
);

export const absoluteUrl = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
