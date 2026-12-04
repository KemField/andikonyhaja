import { useCallback } from 'react';
import type { ActiveDietOption, Recipe } from '../types/recipe.types';
import { setPendingMealDraft } from '../services/api/mealPlanService';

export function useQuickAddMealPlan(
  recipe: Recipe,
  activeDiet: ActiveDietOption,
  servings: number,
  onGoToPlanner: () => void
) {
  const handleAddToWeeklyPlan = useCallback(() => {
    setPendingMealDraft({
      recipeId: recipe.id,
      recipeTitle: recipe.title,
      imageUrl: recipe.imageUrl,
      selectedDiet: activeDiet,
      servings,
    });
    onGoToPlanner();
  }, [recipe, activeDiet, servings, onGoToPlanner]);

  return { handleAddToWeeklyPlan };
}
