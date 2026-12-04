import { useState, useMemo, useCallback } from 'react';
import type {
  ActiveDietOption,
  DietaryTag,
  IngredientItem,
  Recipe,
} from '../types/recipe.types';

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 12;
const ROUNDING_PRECISION = 10;

function scaleIngredients(
  list: IngredientItem[],
  servings: number,
  baseServings: number
): IngredientItem[] {
  const ratio = servings / baseServings;
  return list.map((item) => ({
    ...item,
    amount: Math.round(item.amount * ratio * ROUNDING_PRECISION) / ROUNDING_PRECISION,
  }));
}

function resolveInitialDiet(
  available: DietaryTag[],
  defaults: DietaryTag[]
): ActiveDietOption {
  const match = defaults.find((diet) => available.includes(diet));
  return match ?? 'standard';
}

function toggleListId(ids: string[], targetId: string): string[] {
  if (ids.includes(targetId)) return ids.filter((id) => id !== targetId);
  return [...ids, targetId];
}

export function useDietaryRecipe(recipe: Recipe, userDefaultDiets: DietaryTag[]) {
  const initialDiet = useMemo(
    () => resolveInitialDiet(recipe.availableVariations, userDefaultDiets),
    [recipe.availableVariations, userDefaultDiets]
  );
  const [activeDiet, setActiveDiet] = useState<ActiveDietOption>(initialDiet);
  const [servings, setServings] = useState<number>(recipe.baseServings);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  const handleSelectDiet = useCallback(
    (diet: ActiveDietOption) => {
      if (diet !== 'standard' && !recipe.availableVariations.includes(diet)) return;
      setActiveDiet(diet);
    },
    [recipe.availableVariations]
  );

  const handleServingsChange = useCallback((delta: number) => {
    setServings((prev) => Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, prev + delta)));
  }, []);

  const handleToggleIngredient = useCallback((ingredientId: string) => {
    setCheckedIds((prev) => toggleListId(prev, ingredientId));
  }, []);

  const scaledIngredients = useMemo<IngredientItem[]>(() => {
    const activeList =
      activeDiet === 'standard'
        ? recipe.ingredients
        : recipe.variations[activeDiet]?.ingredients ?? recipe.ingredients;
    return scaleIngredients(activeList, servings, recipe.baseServings);
  }, [recipe, activeDiet, servings]);

  const dietNote =
    activeDiet === 'standard' ? null : recipe.variations[activeDiet]?.chefNote ?? null;

  return {
    activeDiet,
    servings,
    minServings: MIN_SERVINGS,
    maxServings: MAX_SERVINGS,
    availableVariations: recipe.availableVariations,
    scaledIngredients,
    checkedIds,
    dietNote,
    handleSelectDiet,
    handleServingsChange,
    handleToggleIngredient,
  };
}
