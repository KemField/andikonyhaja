const LAST_ROUTE_COOKIE = 'andi_last_app_route';
const MAX_AGE_SECONDS = 86400;
const ALLOWED_STATIC_PATHS = [
  '/felfedezes',
  '/napi-menu',
  '/uj-recept',
  '/kajaterv',
  '/profil',
];
const SAFE_RECIPE_PATH_REGEX = /^\/recept\/[a-z0-9-]+$/;

export function isValidAppInternalPath(rawPath: string): boolean {
  if (ALLOWED_STATIC_PATHS.includes(rawPath)) return true;
  return SAFE_RECIPE_PATH_REGEX.test(rawPath);
}

export function readLastAppPath(): string | null {
  if (typeof document === 'undefined') return null;
  const pairs = document.cookie.split(';');
  for (const pair of pairs) {
    const [rawKey, rawVal] = pair.trim().split('=');
    if (rawKey !== LAST_ROUTE_COOKIE || !rawVal) continue;
    const decoded = decodeURIComponent(rawVal);
    if (isValidAppInternalPath(decoded)) return decoded;
  }
  return null;
}

export function writeLastAppPath(path: string): void {
  if (typeof document === 'undefined' || !isValidAppInternalPath(path)) return;
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  document.cookie = `${LAST_ROUTE_COOKIE}=${encodeURIComponent(path)}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secureFlag}`;
}
