import type { ActiveDietOption, IngredientItem, Recipe } from '../../types/recipe.types';
import type {
  PendingMealDraft,
  PlannedMealEntry,
  ShoppingListItem,
  WeekdayKey,
} from '../../types/mealPlan.types';

const ROUNDING_PRECISION = 10;

const sessionMealPlan: PlannedMealEntry[] = [];
let sessionPendingDraft: PendingMealDraft | null = null;

export function getPendingMealDraft(): PendingMealDraft | null {
  return sessionPendingDraft ? { ...sessionPendingDraft } : null;
}

export function setPendingMealDraft(draft: PendingMealDraft | null): void {
  sessionPendingDraft = draft ? { ...draft } : null;
}

export function getPlannedMeals(): PlannedMealEntry[] {
  return [...sessionMealPlan];
}

export function addMealToPlan(
  entry: Omit<PlannedMealEntry, 'id'>
): PlannedMealEntry[] {
  const newEntry: PlannedMealEntry = {
    ...entry,
    id: `plan-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  };
  sessionMealPlan.push(newEntry);
  return [...sessionMealPlan];
}

export function moveMealInPlan(
  entryId: string,
  targetDay: WeekdayKey,
  targetSlot: PlannedMealEntry['slot']
): PlannedMealEntry[] {
  const target = sessionMealPlan.find((item) => item.id === entryId);
  if (target) {
    target.day = targetDay;
    target.slot = targetSlot;
  }
  return [...sessionMealPlan];
}

export function removeMealFromPlan(entryId: string): PlannedMealEntry[] {
  const index = sessionMealPlan.findIndex((item) => item.id === entryId);
  if (index !== -1) sessionMealPlan.splice(index, 1);
  return [...sessionMealPlan];
}

export function clearMealPlan(): PlannedMealEntry[] {
  sessionMealPlan.length = 0;
  return [];
}

function resolveRecipeIngredients(
  recipe: Recipe,
  diet: ActiveDietOption
): IngredientItem[] {
  if (diet === 'standard') return recipe.ingredients;
  return recipe.variations[diet]?.ingredients ?? recipe.ingredients;
}

export function buildAggregatedShoppingList(
  entries: PlannedMealEntry[],
  recipes: Recipe[],
  checkedIds: string[]
): ShoppingListItem[] {
  const recipeMap = new Map(recipes.map((recipe) => [recipe.id, recipe]));
  const totals = new Map<string, { name: string; unit: string; amount: number }>();

  for (const entry of entries) {
    const recipe = recipeMap.get(entry.recipeId);
    if (!recipe) continue;
    const ratio = entry.servings / recipe.baseServings;
    const ingredients = resolveRecipeIngredients(recipe, entry.selectedDiet);

    for (const item of ingredients) {
      const key = `${item.name.trim().toLowerCase()}|${item.unit.trim().toLowerCase()}`;
      const scaled = item.amount * ratio;
      const existing = totals.get(key);
      if (existing) {
        existing.amount += scaled;
      } else {
        totals.set(key, { name: item.name, unit: item.unit, amount: scaled });
      }
    }
  }

  return Array.from(totals.entries())
    .map(([id, data]) => ({
      id,
      name: data.name,
      unit: data.unit,
      totalAmount: Math.round(data.amount * ROUNDING_PRECISION) / ROUNDING_PRECISION,
      isChecked: checkedIds.includes(id),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, 'hu'));
}

export function formatShoppingListText(items: ShoppingListItem[]): string {
  const lines = items.map(
    (item) => `${item.isChecked ? '[x]' : '[ ]'} ${item.name}: ${item.totalAmount} ${item.unit}`
  );
  return `Andi Konyhája bevásárlólista\n${lines.join('\n')}`;
}
