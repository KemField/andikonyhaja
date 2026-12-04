import { useState, useEffect, useMemo, useCallback } from 'react';
import type { DietaryTag, Recipe } from '../types/recipe.types';
import { fetchPublicRecipes } from '../services/api/recipeService';
import { sanitizePlainText } from '../services/security/sanitize';

const MAX_SEARCH_LENGTH = 80;

export type DietFilterValue = 'all' | DietaryTag;

function matchesRecipeFilter(
  recipe: Recipe,
  query: string,
  dietFilter: DietFilterValue
): boolean {
  if (dietFilter !== 'all' && !recipe.availableVariations.includes(dietFilter)) {
    return false;
  }
  if (!query) return true;
  const haystack = `${recipe.title} ${recipe.subtitle}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function useDiscoverRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDiet, setSelectedDiet] = useState<DietFilterValue>('all');

  useEffect(() => {
    let isMounted = true;
    fetchPublicRecipes().then((result) => {
      if (!isMounted) return;
      setRecipes(result.recipes);
      setIsLoading(false);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearchChange = useCallback((rawInput: string) => {
    const cleaned = sanitizePlainText(rawInput).slice(0, MAX_SEARCH_LENGTH);
    setSearchQuery(cleaned);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedDiet('all');
  }, []);

  const filteredRecipes = useMemo(
    () => recipes.filter((recipe) => matchesRecipeFilter(recipe, searchQuery, selectedDiet)),
    [recipes, searchQuery, selectedDiet]
  );

  return {
    isLoading,
    searchQuery,
    selectedDiet,
    filteredRecipes,
    setSelectedDiet,
    handleSearchChange,
    handleResetFilters,
  };
}
