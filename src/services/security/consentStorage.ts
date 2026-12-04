import type { CookieConsentLevel } from '../../types/pwa.types';

const CONSENT_COOKIE_NAME = 'andi_cookie_consent';
const CONSENT_MAX_AGE_SECONDS = 15552000;

export function readCookieConsent(): CookieConsentLevel {
  if (typeof document === 'undefined') return null;
  const pairs = document.cookie.split(';');
  for (const pair of pairs) {
    const [rawKey, rawVal] = pair.trim().split('=');
    if (rawKey !== CONSENT_COOKIE_NAME) continue;
    if (rawVal === 'essential' || rawVal === 'all') return rawVal;
  }
  return null;
}

export function writeCookieConsent(level: Exclude<CookieConsentLevel, null>): void {
  if (typeof document === 'undefined') return;
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE_NAME}=${level}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secureFlag}`;
}
