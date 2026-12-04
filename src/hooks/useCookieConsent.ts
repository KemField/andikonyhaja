import { useState, useCallback } from 'react';
import type { CookieConsentLevel } from '../types/pwa.types';
import { readCookieConsent, writeCookieConsent } from '../services/security/consentStorage';

export function useCookieConsent() {
  const [consent, setConsent] = useState<CookieConsentLevel>(readCookieConsent);
  const [isBannerForcedOpen, setIsBannerForcedOpen] = useState<boolean>(false);

  const handleSaveConsent = useCallback((level: Exclude<CookieConsentLevel, null>) => {
    writeCookieConsent(level);
    setConsent(level);
    setIsBannerForcedOpen(false);
  }, []);

  const handleOpenSettings = useCallback(() => {
    setIsBannerForcedOpen(true);
  }, []);

  const isBannerVisible = consent === null || isBannerForcedOpen;

  return {
    consent,
    isBannerVisible,
    handleSaveConsent,
    handleOpenSettings,
  };
}
