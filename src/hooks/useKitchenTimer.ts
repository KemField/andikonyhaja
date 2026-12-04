import { useState, useEffect, useRef, useCallback } from 'react';

const SECONDS_PER_MINUTE = 60;
const TICK_INTERVAL_MS = 250;
const DEFAULT_TIMER_MINUTES = 10;
const MIN_TIMER_SECONDS = 60;
const MAX_TIMER_SECONDS = 7200;
const CHIME_FREQUENCY_HZ = 587.33;
const CHIME_DURATION_SECONDS = 0.45;

export function formatTimerSeconds(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / SECONDS_PER_MINUTE);
  const secs = safe % SECONDS_PER_MINUTE;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function playGentleChime(): void {
  try {
    const AudioCtx = window.AudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(CHIME_FREQUENCY_HZ, ctx.currentTime);
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + CHIME_DURATION_SECONDS);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + CHIME_DURATION_SECONDS);
  } catch {
    // A böngésző blokkolhatja a hangot felhasználói gesztus nélkül
  }
}

export function useKitchenTimer() {
  const [initialSeconds, setInitialSeconds] = useState<number>(
    DEFAULT_TIMER_MINUTES * SECONDS_PER_MINUTE
  );
  const [remainingSeconds, setRemainingSeconds] = useState<number>(
    DEFAULT_TIMER_MINUTES * SECONDS_PER_MINUTE
  );
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [activeLabel, setActiveLabel] = useState<string>('Konyhai időzítő');
  const endTimestampRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning || endTimestampRef.current === null) return;
    const intervalId = window.setInterval(() => {
      const diffMs = (endTimestampRef.current ?? 0) - Date.now();
      const nextSeconds = Math.max(0, Math.ceil(diffMs / 1000));
      setRemainingSeconds(nextSeconds);
      if (nextSeconds === 0) {
        setIsRunning(false);
        setIsFinished(true);
        endTimestampRef.current = null;
        playGentleChime();
      }
    }, TICK_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const handleStartPause = useCallback(() => {
    if (isRunning) {
      setIsRunning(false);
      endTimestampRef.current = null;
      return;
    }
    const base = remainingSeconds > 0 ? remainingSeconds : initialSeconds;
    setIsFinished(false);
    setRemainingSeconds(base);
    endTimestampRef.current = Date.now() + base * 1000;
    setIsRunning(true);
  }, [isRunning, remainingSeconds, initialSeconds]);

  const handleReset = useCallback(() => {
    setIsRunning(false);
    setIsFinished(false);
    endTimestampRef.current = null;
    setRemainingSeconds(initialSeconds);
  }, [initialSeconds]);

  const handleSetPresetMinutes = useCallback((minutes: number, label = 'Konyhai időzítő') => {
    const clamped = Math.min(MAX_TIMER_SECONDS, Math.max(MIN_TIMER_SECONDS, minutes * SECONDS_PER_MINUTE));
    setIsRunning(false);
    setIsFinished(false);
    endTimestampRef.current = null;
    setInitialSeconds(clamped);
    setRemainingSeconds(clamped);
    setActiveLabel(label);
  }, []);

  const handleStartStepTimer = useCallback((minutes: number, label: string) => {
    const clamped = Math.min(MAX_TIMER_SECONDS, Math.max(MIN_TIMER_SECONDS, minutes * SECONDS_PER_MINUTE));
    setInitialSeconds(clamped);
    setRemainingSeconds(clamped);
    setActiveLabel(label);
    setIsFinished(false);
    endTimestampRef.current = Date.now() + clamped * 1000;
    setIsRunning(true);
  }, []);

  return {
    remainingSeconds,
    formattedTime: formatTimerSeconds(remainingSeconds),
    isRunning,
    isFinished,
    activeLabel,
    handleStartPause,
    handleReset,
    handleSetPresetMinutes,
    handleStartStepTimer,
  };
}
