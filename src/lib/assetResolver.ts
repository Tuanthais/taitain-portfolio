/**
 * GitHub Pages-compatible asset and URL helpers.
 * Uses Vite's BASE_URL so local files resolve properly on root domains
 * AND repository subpaths (e.g. https://user.github.io/taitain-portfolio/).
 */

const EXTERNAL_PROTOCOL_RE = /^(https?:|data:|blob:)/i;

export function resolveAssetUrl(rawPath?: string): string | undefined {
  if (!rawPath) return undefined;
  const trimmed = rawPath.trim();
  if (!trimmed) return undefined;

  if (EXTERNAL_PROTOCOL_RE.test(trimmed)) {
    return trimmed;
  }

  // Normalize leading './' or '/' against Vite BASE_URL
  const cleanRelative = trimmed.replace(/^\.?\//, '');
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${cleanRelative}`;
}

export function isSafeExternalUrl(rawUrl?: string): boolean {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  return /^(https?:\/\/|mailto:)/i.test(trimmed);
}

export function resolveExternalOrMailUrl(rawUrl?: string): string | undefined {
  if (!isSafeExternalUrl(rawUrl)) return undefined;
  return rawUrl!.trim();
}
