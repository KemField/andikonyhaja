import { useState, useEffect, useCallback } from 'react';
import type { BeforeInstallPromptEvent, PwaInstallStatus } from '../types/pwa.types';

const INSTALLED_DISPLAY_QUERIES = [
  '(display-mode: standalone)',
  '(display-mode: minimal-ui)',
  '(display-mode: window-controls-overlay)',
  '(display-mode: fullscreen)',
];

function detectStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const matchesDisplayMode = INSTALLED_DISPLAY_QUERIES.some(
    (query) => window.matchMedia(query).matches
  );
  const iosNavigator = navigator as Navigator & { standalone?: boolean };
  return matchesDisplayMode || Boolean(iosNavigator.standalone);
}

function detectIosSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent;
  const isIosDevice = /iPad|iPhone|iPod/.test(ua);
  const isSafariEngine = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIosDevice && isSafariEngine;
}

function useOnlineState(): boolean {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOffline;
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isStandalone, setIsStandalone] = useState<boolean>(detectStandaloneMode);
  const [installStatus, setInstallStatus] = useState<PwaInstallStatus>('idle');
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const isOffline = useOnlineState();
  const isIosSafari = detectIosSafari();

  useEffect(() => {
    const mediaQueries = INSTALLED_DISPLAY_QUERIES.map((q) => window.matchMedia(q));
    const syncStandalone = () => setIsStandalone(detectStandaloneMode());
    mediaQueries.forEach((mq) => mq.addEventListener('change', syncStandalone));

    const handleBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setIsStandalone(true);
      setDeferredPrompt(null);
      setInstallStatus('accepted');
      setIsGuideOpen(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);
    return () => {
      mediaQueries.forEach((mq) => mq.removeEventListener('change', syncStandalone));
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallClick = useCallback(async () => {
    if (isStandalone) return;
    if (!deferredPrompt) {
      setIsGuideOpen(true);
      return;
    }
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setInstallStatus(choice.outcome);
    if (choice.outcome === 'accepted') setDeferredPrompt(null);
  }, [deferredPrompt, isStandalone]);

  const handleCloseGuide = useCallback(() => setIsGuideOpen(false), []);

  return {
    canInstallNative: Boolean(deferredPrompt),
    isStandalone,
    isIosSafari,
    isOffline,
    installStatus,
    isGuideOpen,
    handleInstallClick,
    handleCloseGuide,
  };
}
