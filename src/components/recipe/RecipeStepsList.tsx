import { Check, Timer } from '@phosphor-icons/react';
import type { RecipeStep } from '../../types/recipe.types';

interface RecipeStepsListProps {
  steps: RecipeStep[];
  completedStepIds: string[];
  onToggleStep: (stepId: string) => void;
  onStartStepTimer: (minutes: number, label: string) => void;
}

export function RecipeStepsList({
  steps,
  completedStepIds,
  onToggleStep,
  onStartStepTimer,
}: RecipeStepsListProps) {
  if (steps.length === 0) return null;

  return (
    <section aria-labelledby="elkeszites-cim" className="space-y-4">
      <h2 id="elkeszites-cim" className="heading-4 text-ink-primary">
        Elkészítés lépésről lépésre
      </h2>
      <ol className="space-y-3">
        {steps.map((step, index) => {
          const isDone = completedStepIds.includes(step.id);
          return (
            <li key={step.id} className="rounded-2xl border border-stone bg-card p-4">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => onToggleStep(step.id)}
                  aria-pressed={isDone}
                  aria-label={`${index + 1}. lépés megjelölése készként`}
                  className={`focus-ring-aaa flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ease-editorial active:scale-[0.98] ${
                    isDone
                      ? 'border-olive-action bg-olive-action text-butter'
                      : 'border-stone bg-canvas text-ink-primary hover:bg-butter'
                  }`}
                >
                  {isDone ? <Check size={18} weight="bold" aria-hidden="true" /> : <span className="body-4">{index + 1}</span>}
                </button>
                <div className="flex-1 space-y-3 pt-1">
                  <p className={`body-3 ${isDone ? 'text-ink-secondary line-through' : 'text-ink-primary'}`}>
                    {step.instruction}
                  </p>
                  {step.timerMinutes && (
                    <button
                      type="button"
                      onClick={() => onStartStepTimer(step.timerMinutes ?? 5, `${index + 1}. lépés időzítő`)}
                      className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-caramel-brand bg-butter px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-canvas active:scale-[0.98]"
                    >
                      <Timer size={18} weight="regular" aria-hidden="true" className="text-olive-action" />
                      <span>Időzítő indítása ({step.timerMinutes} perc)</span>
                    </button>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
