import { useState, useCallback } from 'react';
import type { DietaryTag } from '../types/recipe.types';

export const ALL_DIETARY_TAGS: DietaryTag[] = [
  'glutenFree',
  'lactoseFree',
  'dairyFree',
  'eggFree',
  'sugarFree',
  'vegan',
];

export function useUserDietPreferences() {
  const [defaultDiets, setDefaultDiets] = useState<DietaryTag[]>([]);

  const handleToggleDiet = useCallback((diet: DietaryTag) => {
    setDefaultDiets((prev) =>
      prev.includes(diet) ? prev.filter((item) => item !== diet) : [...prev, diet]
    );
  }, []);

  const handleClearDiets = useCallback(() => setDefaultDiets([]), []);

  return {
    defaultDiets,
    handleToggleDiet,
    handleClearDiets,
  };
}
