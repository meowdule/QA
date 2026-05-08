/** 내부 경로만 허용하는 returnTo (오픈 리다이렉트 방지) */
export function safeInternalPath(raw: string | null, fallback: string): string {
  if (!raw || raw.trim() === '') return fallback;
  try {
    const decoded = decodeURIComponent(raw.trim());
    if (!decoded.startsWith('/') || decoded.startsWith('//')) return fallback;
    if (decoded.includes('://')) return fallback;
    return decoded;
  } catch {
    return fallback;
  }
}
