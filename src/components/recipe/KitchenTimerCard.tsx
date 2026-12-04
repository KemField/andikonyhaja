import { ArrowCounterClockwise, BellRinging, Pause, Play, Timer } from '@phosphor-icons/react';

const PRESET_MINUTES = [5, 10, 15, 25];

interface KitchenTimerCardProps {
  formattedTime: string;
  isRunning: boolean;
  isFinished: boolean;
  activeLabel: string;
  onStartPause: () => void;
  onReset: () => void;
  onSelectPreset: (minutes: number) => void;
}

export function KitchenTimerCard({
  formattedTime,
  isRunning,
  isFinished,
  activeLabel,
  onStartPause,
  onReset,
  onSelectPreset,
}: KitchenTimerCardProps) {
  return (
    <aside aria-label="Beépített konyhai időzítő" className="space-y-4 rounded-2xl border border-stone bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-ink-primary">
          <Timer size={20} weight="regular" aria-hidden="true" className="text-olive-action" />
          <h2 className="title-3">{activeLabel}</h2>
        </div>
        <span className="heading-3 tabular-nums text-ink-primary">{formattedTime}</span>
      </div>

      {isFinished && (
        <div
          role="status"
          aria-live="assertive"
          className="flex items-center gap-2 rounded-lg border border-caramel-brand bg-butter p-3 text-ink-primary"
        >
          <BellRinging size={20} weight="fill" aria-hidden="true" className="shrink-0 text-olive-action" />
          <span className="body-4">Lejárt az időzítő. Ellenőrizd az ételt!</span>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {PRESET_MINUTES.map((mins) => (
          <button
            key={mins}
            type="button"
            onClick={() => onSelectPreset(mins)}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-xl border border-stone bg-canvas px-3 py-2 tabular-nums text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
          >
            {mins} perc
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onStartPause}
          className="button-sm focus-ring-aaa inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-olive-action px-4 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
        >
          {isRunning ? <Pause size={18} weight="fill" aria-hidden="true" /> : <Play size={18} weight="fill" aria-hidden="true" />}
          <span>{isRunning ? 'Szünet' : 'Indítás'}</span>
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-label="Időzítő visszaállítása"
          className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
        >
          <ArrowCounterClockwise size={18} weight="regular" aria-hidden="true" />
          <span>Alaphelyzet</span>
        </button>
      </div>
    </aside>
  );
}
