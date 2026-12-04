import { DIETARY_LABELS, type ActiveDietOption, type DietaryTag } from '../../types/recipe.types';
import { ALL_DIETARY_TAGS } from '../../hooks/useUserDietPreferences';

const ALL_SWITCHER_OPTIONS: ActiveDietOption[] = ['standard', ...ALL_DIETARY_TAGS];

interface DietarySwitcherProps {
  activeDiet: ActiveDietOption;
  availableVariations: DietaryTag[];
  onSelectDiet: (diet: ActiveDietOption) => void;
}

function getButtonClass(isSelected: boolean, isAvailable: boolean): string {
  if (!isAvailable) {
    return 'cursor-not-allowed border-stone/70 bg-canvas/50 text-ink-secondary opacity-45';
  }
  if (isSelected) {
    return 'border-olive-action bg-olive-action text-butter';
  }
  return 'border-stone bg-canvas text-ink-primary hover:bg-butter';
}

export function DietarySwitcher({
  activeDiet,
  availableVariations,
  onSelectDiet,
}: DietarySwitcherProps) {
  return (
    <div className="space-y-3 rounded-2xl border border-stone bg-card p-4 md:p-6">
      <div className="space-y-1">
        <p className="caption-3 text-caramel-ink uppercase tracking-wide">
          Kézzel ellenőrzött mentességek
        </p>
        <p className="body-6 text-ink-secondary">
          Csak az aktív gombokhoz tartozik kipróbált receptvariáció. A halványított
          étrendekhez a szerző nem adott meg cserét.
        </p>
      </div>

      <div role="tablist" aria-label="Recept mentességi variációk" className="flex flex-wrap gap-2">
        {ALL_SWITCHER_OPTIONS.map((option) => {
          const isAvailable = option === 'standard' || availableVariations.includes(option);
          const isSelected = activeDiet === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-disabled={!isAvailable}
              disabled={!isAvailable}
              onClick={() => onSelectDiet(option)}
              className={`button-sm focus-ring-aaa min-h-[48px] rounded-xl border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${getButtonClass(isSelected, isAvailable)}`}
            >
              {DIETARY_LABELS[option]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
