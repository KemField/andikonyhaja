import { useState, useRef, useEffect, useCallback } from 'react';

function checkWakeLockSupport(): boolean {
  if (typeof navigator === 'undefined') return false;
  return 'wakeLock' in navigator && Boolean(navigator.wakeLock);
}

export function useWakeLock() {
  const isSupported = checkWakeLockSupport();
  const [isActive, setIsActive] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const sentinelRef = useRef<WakeLockSentinel | null>(null);
  const shouldKeepAwakeRef = useRef<boolean>(false);

  const requestLock = useCallback(async () => {
    if (!checkWakeLockSupport()) return;
    try {
      const sentinel = await navigator.wakeLock.request('screen');
      sentinelRef.current = sentinel;
      setIsActive(true);
      setErrorMessage('');
      sentinel.addEventListener('release', () => {
        sentinelRef.current = null;
        setIsActive(false);
      });
    } catch {
      setIsActive(false);
      setErrorMessage('A képernyő ébrentartása ezen az eszközön most nem engedélyezett.');
    }
  }, []);

  const releaseLock = useCallback(async () => {
    shouldKeepAwakeRef.current = false;
    const current = sentinelRef.current;
    sentinelRef.current = null;
    if (current && !current.released) {
      await current.release().catch(() => {});
    }
    setIsActive(false);
  }, []);

  const handleToggleWakeLock = useCallback(async () => {
    if (!isSupported) return;
    if (isActive) {
      await releaseLock();
      return;
    }
    shouldKeepAwakeRef.current = true;
    await requestLock();
  }, [isSupported, isActive, releaseLock, requestLock]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && shouldKeepAwakeRef.current) {
        void requestLock();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      void releaseLock();
    };
  }, [requestLock, releaseLock]);

  return { isSupported, isActive, errorMessage, handleToggleWakeLock };
}
