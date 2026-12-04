import { Sun, SunDim } from '@phosphor-icons/react';
import { AccessibleErrorMessage } from '../common/AccessibleErrorMessage';

interface WakeLockToggleProps {
  isSupported: boolean;
  isActive: boolean;
  errorMessage: string;
  onToggle: () => void;
}

export function WakeLockToggle({
  isSupported,
  isActive,
  errorMessage,
  onToggle,
}: WakeLockToggleProps) {
  return (
    <div className="rounded-2xl border border-stone bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="title-4 text-ink-primary">Főzési mód (ébren tartott kijelző)</p>
          <p className="caption-2 text-ink-secondary">
            {isSupported
              ? isActive
                ? 'A kijelző nem sötétül el főzés közben.'
                : 'Kapcsold be, hogy a telefon ne zárjon le főzés közben.'
              : 'Ez a böngésző nem támogatja a Screen Wake Lock funkciót.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          disabled={!isSupported}
          aria-pressed={isActive}
          className={`button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 ${
            isActive
              ? 'border-olive-action bg-olive-action text-butter'
              : 'border-stone bg-canvas text-ink-primary hover:bg-butter'
          }`}
        >
          {isActive ? (
            <Sun size={18} weight="fill" aria-hidden="true" />
          ) : (
            <SunDim size={18} weight="regular" aria-hidden="true" />
          )}
          <span>{isActive ? 'Kijelző ébren' : 'Bekapcsolás'}</span>
        </button>
      </div>

      <AccessibleErrorMessage id="wakelock-hiba" message={errorMessage} />
    </div>
  );
}
