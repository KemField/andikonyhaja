import { useState, useEffect } from 'react';
import type { Recipe } from '../types/recipe.types';
import { fetchRecipeById } from '../services/api/recipeService';

export function useRecipeDetail(recipeId: string | null) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!recipeId) {
      setRecipe(null);
      setIsLoading(false);
      return;
    }

    let isMounted = true;
    setIsLoading(true);
    fetchRecipeById(recipeId).then((found) => {
      if (!isMounted) return;
      setRecipe(found);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [recipeId]);

  return { recipe, isLoading };
}
