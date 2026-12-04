import { Trash } from '@phosphor-icons/react';
import {
  DIETARY_LABELS,
  type Recipe,
} from '../../types/recipe.types';
import {
  MEAL_SLOT_LABELS,
  WEEKDAY_OPTIONS,
  type PlannedMealEntry,
  type WeekdayKey,
} from '../../types/mealPlan.types';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';
const SHORT_DAYS: Record<WeekdayKey, string> = {
  monday: 'H',
  tuesday: 'K',
  wednesday: 'Sze',
  thursday: 'Cs',
  friday: 'P',
  saturday: 'Szo',
  sunday: 'V',
};

interface WeeklyPlannerGridProps {
  entries: PlannedMealEntry[];
  recipes: Recipe[];
  onRemoveEntry: (entryId: string) => void;
  onOpenRecipe: (recipeId: string) => void;
}

export function WeeklyPlannerGrid({
  entries,
  recipes,
  onRemoveEntry,
  onOpenRecipe,
}: WeeklyPlannerGridProps) {
  const recipeMap = new Map(recipes.map((recipe) => [recipe.id, recipe]));

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-stone bg-card p-4">
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {WEEKDAY_OPTIONS.map((day) => {
            const dayEntries = entries.filter((entry) => entry.day === day.key);
            return (
              <div key={day.key} className="flex flex-col items-center gap-2 border-r border-stone/60 px-1 last:border-r-0">
                <span className="body-4 font-serif text-ink-primary">{SHORT_DAYS[day.key]}</span>
                {dayEntries.length === 0 ? (
                  <span
                    aria-label={`${day.label}: üres nap`}
                    className="flex aspect-square w-full max-w-[44px] items-center justify-center rounded-xl border border-dashed border-stone bg-canvas/70"
                  />
                ) : (
                  dayEntries.map((entry) => {
                    const img = recipeMap.get(entry.recipeId)?.imageUrl ?? FALLBACK_IMAGE;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => onOpenRecipe(entry.recipeId)}
                        aria-label={`${day.label}: ${entry.recipeTitle}`}
                        className="focus-ring-aaa aspect-square w-full max-w-[44px] overflow-hidden rounded-xl border border-olive-brand/40"
                      >
                        <img src={img} alt={entry.recipeTitle} className="h-full w-full object-cover" />
                      </button>
                    );
                  })
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="heading-5 text-ink-primary">Beütemezett fogások</h2>
        {entries.length === 0 ? (
          <p className="body-5 rounded-2xl border border-stone bg-card p-5 text-ink-secondary">
            Még nincs fogás a heti tervben. Fent válassz egy napot és receptet a hozzáadáshoz.
          </p>
        ) : (
          <ul className="space-y-3">
            {entries.map((entry) => {
              const recipe = recipeMap.get(entry.recipeId);
              const dayLabel = WEEKDAY_OPTIONS.find((d) => d.key === entry.day)?.label ?? '';
              return (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-stone bg-card p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={recipe?.imageUrl ?? FALLBACK_IMAGE}
                      alt={entry.recipeTitle}
                      className="h-14 w-14 shrink-0 rounded-xl border border-stone object-cover"
                    />
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() => onOpenRecipe(entry.recipeId)}
                        className="body-4 focus-ring-aaa rounded text-left text-ink-primary hover:underline"
                      >
                        {entry.recipeTitle}
                      </button>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="caption-4 rounded-full bg-olive-action px-2.5 py-0.5 text-butter">
                          {DIETARY_LABELS[entry.selectedDiet]}
                        </span>
                        <span className="caption-4 rounded-full bg-caramel-brand/25 px-2.5 py-0.5 text-ink-primary">
                          {dayLabel} · {MEAL_SLOT_LABELS[entry.slot]} ({entry.servings} adag)
                        </span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveEntry(entry.id)}
                    aria-label={`${entry.recipeTitle} eltávolítása`}
                    className="focus-ring-aaa flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-ink-secondary hover:bg-danger-bg hover:text-danger-ink"
                  >
                    <Trash size={18} weight="regular" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
