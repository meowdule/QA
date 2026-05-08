/** Matches `vite.config.ts` `base` (leading slash, no trailing slash). */
export function routerBasename(): string | undefined {
  const normalized = import.meta.env.BASE_URL.replace(/\/$/, '');
  return normalized === '' ? undefined : normalized;
}
