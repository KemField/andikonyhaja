import { Plus, Trash } from '@phosphor-icons/react';
import type { DraftStep } from '../../../types/recipeForm.types';

const INPUT_CLASS =
  'body-5 focus-ring-aaa min-h-[48px] w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-ink-primary placeholder:text-ink-secondary';

interface StepsEditorProps {
  steps: DraftStep[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof DraftStep, value: string) => void;
}

export function StepsEditor({ steps, onAdd, onRemove, onUpdate }: StepsEditorProps) {
  return (
    <fieldset className="space-y-4 rounded-3xl border border-stone bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <legend className="heading-5 text-ink-primary">Elkészítési lépések</legend>
        <button
          type="button"
          onClick={onAdd}
          className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
        >
          <Plus size={18} weight="bold" aria-hidden="true" className="text-olive-action" />
          <span>Új lépés</span>
        </button>
      </div>

      <ol className="space-y-3">
        {steps.map((step, index) => (
          <li key={step.id} className="space-y-2 rounded-2xl border border-stone bg-canvas/70 p-4">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={`step-text-${step.id}`} className="title-4 text-ink-primary">
                {index + 1}. lépés leírása
              </label>
              <button
                type="button"
                onClick={() => onRemove(step.id)}
                disabled={steps.length <= 1}
                aria-label={`${index + 1}. lépés törlése`}
                className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-xl border border-stone bg-canvas text-ink-primary hover:bg-danger-bg hover:text-danger-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
            <textarea
              id={`step-text-${step.id}`}
              rows={2}
              required
              maxLength={500}
              value={step.instruction}
              onChange={(e) => onUpdate(step.id, 'instruction', e.target.value)}
              placeholder="Írd le közérthetően az aktuális konyhai műveletet"
              className="body-5 focus-ring-aaa w-full rounded-xl border border-stone bg-canvas p-3 text-ink-primary placeholder:text-ink-secondary"
            />
            <div className="max-w-xs space-y-1">
              <label htmlFor={`step-timer-${step.id}`} className="caption-2 block text-ink-secondary">
                Opcionális időzítő ehhez a lépéshez (perc)
              </label>
              <input
                id={`step-timer-${step.id}`}
                type="number"
                min={1}
                max={240}
                value={step.timerMinutes}
                onChange={(e) => onUpdate(step.id, 'timerMinutes', e.target.value)}
                placeholder="Például: 10"
                className={INPUT_CLASS}
              />
            </div>
          </li>
        ))}
      </ol>
    </fieldset>
  );
}
