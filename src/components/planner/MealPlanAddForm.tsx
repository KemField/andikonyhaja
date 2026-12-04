import { PlusCircle } from '@phosphor-icons/react';
import {
  DIETARY_LABELS,
  type ActiveDietOption,
  type Recipe,
} from '../../types/recipe.types';
import {
  MEAL_SLOT_LABELS,
  WEEKDAY_OPTIONS,
  type PlannedMealEntry,
  type WeekdayKey,
} from '../../types/mealPlan.types';

const SELECT_CLASS =
  'body-5 focus-ring-aaa min-h-[48px] w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-ink-primary';

interface MealPlanAddFormProps {
  recipes: Recipe[];
  selectedDay: WeekdayKey;
  selectedSlot: PlannedMealEntry['slot'];
  selectedRecipe: Recipe | undefined;
  selectedRecipeId: string;
  selectedDiet: ActiveDietOption;
  servings: number;
  onSelectDay: (day: WeekdayKey) => void;
  onSelectSlot: (slot: PlannedMealEntry['slot']) => void;
  onSelectRecipe: (recipeId: string) => void;
  onSelectDiet: (diet: ActiveDietOption) => void;
  onChangeServings: (servings: number) => void;
  onAdd: () => void;
}

export function MealPlanAddForm({
  recipes,
  selectedDay,
  selectedSlot,
  selectedRecipe,
  selectedRecipeId,
  selectedDiet,
  servings,
  onSelectDay,
  onSelectSlot,
  onSelectRecipe,
  onSelectDiet,
  onChangeServings,
  onAdd,
}: MealPlanAddFormProps) {
  const dietOptions: ActiveDietOption[] = [
    'standard',
    ...(selectedRecipe?.availableVariations ?? []),
  ];

  return (
    <div className="space-y-4 rounded-3xl border border-stone bg-card p-6">
      <h2 className="heading-5 text-ink-primary">Fogás hozzáadása a heti tervhez</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-1">
          <label htmlFor="terv-nap" className="caption-1 block text-ink-secondary">
            Nap
          </label>
          <select
            id="terv-nap"
            value={selectedDay}
            onChange={(e) => onSelectDay(e.target.value as WeekdayKey)}
            className={SELECT_CLASS}
          >
            {WEEKDAY_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="terv-etkezes" className="caption-1 block text-ink-secondary">
            Étkezés
          </label>
          <select
            id="terv-etkezes"
            value={selectedSlot}
            onChange={(e) => onSelectSlot(e.target.value as PlannedMealEntry['slot'])}
            className={SELECT_CLASS}
          >
            {(Object.keys(MEAL_SLOT_LABELS) as PlannedMealEntry['slot'][]).map((slot) => (
              <option key={slot} value={slot}>
                {MEAL_SLOT_LABELS[slot]}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1 lg:col-span-2">
          <label htmlFor="terv-recept" className="caption-1 block text-ink-secondary">
            Recept
          </label>
          <select
            id="terv-recept"
            value={selectedRecipeId}
            onChange={(e) => onSelectRecipe(e.target.value)}
            className={SELECT_CLASS}
          >
            {recipes.map((recipe) => (
              <option key={recipe.id} value={recipe.id}>
                {recipe.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="terv-mentes" className="caption-1 block text-ink-secondary">
            Mentesség
          </label>
          <select
            id="terv-mentes"
            value={selectedDiet}
            onChange={(e) => onSelectDiet(e.target.value as ActiveDietOption)}
            className={SELECT_CLASS}
          >
            {dietOptions.map((diet) => (
              <option key={diet} value={diet}>
                {DIETARY_LABELS[diet]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-3">
          <label htmlFor="terv-adag" className="caption-1 text-ink-secondary">
            Adagszám:
          </label>
          <input
            id="terv-adag"
            type="number"
            min={1}
            max={12}
            value={servings}
            onChange={(e) => onChangeServings(Number(e.target.value) || 1)}
            className="body-4 focus-ring-aaa min-h-[48px] w-24 rounded-xl border border-stone bg-canvas px-3 py-2 tabular-nums text-ink-primary"
          />
        </div>

        <button
          type="button"
          onClick={onAdd}
          disabled={!selectedRecipe}
          className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-olive-action px-5 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98] disabled:opacity-45"
        >
          <PlusCircle size={20} weight="fill" aria-hidden="true" />
          <span>Hozzáadás a naphoz</span>
        </button>
      </div>
    </div>
  );
}
