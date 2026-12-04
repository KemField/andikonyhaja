import DOMPurify from 'dompurify';

const ALLOWED_SAFE_PROTOCOLS = ['https:', 'http:', 'mailto:'];
const ALLOWED_VIDEO_HOSTS = ['www.youtube-nocookie.com', 'player.vimeo.com'];
const SAFE_RICH_TAGS = ['b', 'strong', 'p', 'ul', 'li'];

export function sanitizePlainText(rawValue: string): string {
  if (!rawValue) return '';
  return DOMPurify.sanitize(rawValue, {
    ALLOWED_TAGS: [],
    ALLOWED_ATTR: [],
  }).trim();
}

export function sanitizeRichText(rawHtml: string): string {
  if (!rawHtml) return '';
  return DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: SAFE_RICH_TAGS,
    ALLOWED_ATTR: [],
  }).trim();
}

export function isSafeExternalUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    return ALLOWED_SAFE_PROTOCOLS.includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function isAllowedVideoEmbedUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_VIDEO_HOSTS.includes(parsed.hostname);
  } catch {
    return false;
  }
}
