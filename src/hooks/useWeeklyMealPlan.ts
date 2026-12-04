import { useState, useEffect, useMemo, useCallback } from 'react';
import type { ActiveDietOption, DietaryTag, Recipe } from '../types/recipe.types';
import {
  MEAL_SLOT_LABELS,
  WEEKDAY_OPTIONS,
  type PendingMealDraft,
  type PlannedMealEntry,
  type WeekdayKey,
} from '../types/mealPlan.types';
import { fetchPublicRecipes } from '../services/api/recipeService';
import { sanitizePlainText } from '../services/security/sanitize';
import {
  addMealToPlan,
  buildAggregatedShoppingList,
  clearMealPlan,
  formatShoppingListText,
  getPendingMealDraft,
  getPlannedMeals,
  moveMealInPlan,
  removeMealFromPlan,
  setPendingMealDraft,
} from '../services/api/mealPlanService';

const DEFAULT_SERVINGS = 2;
const MIN_SERVINGS = 1;
const MAX_SERVINGS = 12;

export type DragPayload =
  | { kind: 'new'; draft: PendingMealDraft }
  | { kind: 'existing'; entryId: string };

function pickDefaultDietForRecipe(
  recipe: Recipe,
  userDefaultDiets: DietaryTag[]
): ActiveDietOption {
  const match = userDefaultDiets.find((diet) => recipe.availableVariations.includes(diet));
  return match ?? 'standard';
}

function createDraftFromRecipe(
  recipe: Recipe,
  userDefaultDiets: DietaryTag[]
): PendingMealDraft {
  return {
    recipeId: recipe.id,
    recipeTitle: recipe.title,
    imageUrl: recipe.imageUrl,
    selectedDiet: pickDefaultDietForRecipe(recipe, userDefaultDiets),
    servings: recipe.baseServings || DEFAULT_SERVINGS,
  };
}

function getSlotLabel(day: WeekdayKey, slot: PlannedMealEntry['slot']): string {
  const dayLabel = WEEKDAY_OPTIONS.find((item) => item.key === day)?.label ?? '';
  return `${dayLabel} (${MEAL_SLOT_LABELS[slot].toLowerCase()})`;
}

export function useWeeklyMealPlan(userDefaultDiets: DietaryTag[]) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [entries, setEntries] = useState<PlannedMealEntry[]>(getPlannedMeals);
  const [activeDraft, setActiveDraft] = useState<PendingMealDraft | null>(getPendingMealDraft);
  const [dragPayload, setDragPayload] = useState<DragPayload | null>(null);
  const [dragOverKey, setDragOverKey] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [checkedItemIds, setCheckedItemIds] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>('');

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

  const handleSelectTrayRecipe = useCallback(
    (recipe: Recipe) => {
      setActiveDraft((prev) => {
        if (prev?.recipeId === recipe.id) {
          setPendingMealDraft(null);
          return null;
        }
        const next = createDraftFromRecipe(recipe, userDefaultDiets);
        setPendingMealDraft(next);
        return next;
      });
    },
    [userDefaultDiets]
  );

  const handleUpdateDraftDiet = useCallback((diet: ActiveDietOption) => {
    setActiveDraft((prev) => {
      if (!prev) return null;
      const updated = { ...prev, selectedDiet: diet };
      setPendingMealDraft(updated);
      return updated;
    });
  }, []);

  const handleUpdateDraftServings = useCallback((delta: number) => {
    setActiveDraft((prev) => {
      if (!prev) return null;
      const nextServings = Math.min(MAX_SERVINGS, Math.max(MIN_SERVINGS, prev.servings + delta));
      const updated = { ...prev, servings: nextServings };
      setPendingMealDraft(updated);
      return updated;
    });
  }, []);

  const handleClearDraft = useCallback(() => {
    setPendingMealDraft(null);
    setActiveDraft(null);
  }, []);

  const placeDraftInSlot = useCallback(
    (draft: PendingMealDraft, day: WeekdayKey, slot: PlannedMealEntry['slot']) => {
      const next = addMealToPlan({
        day,
        slot,
        recipeId: draft.recipeId,
        recipeTitle: draft.recipeTitle,
        selectedDiet: draft.selectedDiet,
        servings: draft.servings,
      });
      setEntries(next);
      setStatusMessage(`${draft.recipeTitle} bekerült: ${getSlotLabel(day, slot)}.`);
    },
    []
  );

  const handleStartDragRecipe = useCallback(
    (recipe: Recipe) => {
      const draft =
        activeDraft?.recipeId === recipe.id
          ? activeDraft
          : createDraftFromRecipe(recipe, userDefaultDiets);
      setActiveDraft(draft);
      setPendingMealDraft(draft);
      setDragPayload({ kind: 'new', draft });
    },
    [activeDraft, userDefaultDiets]
  );

  const handleStartDragActiveDraft = useCallback(() => {
    if (!activeDraft) return;
    setDragPayload({ kind: 'new', draft: activeDraft });
  }, [activeDraft]);

  const handleStartDragExisting = useCallback((entryId: string) => {
    setDragPayload({ kind: 'existing', entryId });
  }, []);

  const handleDragEnd = useCallback(() => {
    setDragPayload(null);
    setDragOverKey(null);
  }, []);

  const handleDropOnSlot = useCallback(
    (day: WeekdayKey, slot: PlannedMealEntry['slot']) => {
      if (dragPayload?.kind === 'existing') {
        setEntries(moveMealInPlan(dragPayload.entryId, day, slot));
        setStatusMessage(`Fogás áthelyezve ide: ${getSlotLabel(day, slot)}.`);
      } else if (dragPayload?.kind === 'new') {
        placeDraftInSlot(dragPayload.draft, day, slot);
      }
      setDragPayload(null);
      setDragOverKey(null);
    },
    [dragPayload, placeDraftInSlot]
  );

  const handleTapSlot = useCallback(
    (day: WeekdayKey, slot: PlannedMealEntry['slot']) => {
      if (!activeDraft) return;
      placeDraftInSlot(activeDraft, day, slot);
    },
    [activeDraft, placeDraftInSlot]
  );

  const handleRemoveEntry = useCallback((entryId: string) => {
    setEntries(removeMealFromPlan(entryId));
  }, []);

  const handleClearPlan = useCallback(() => {
    setEntries(clearMealPlan());
    setCheckedItemIds([]);
    setStatusMessage('A heti kajaterv kiürítve.');
  }, []);

  const handleToggleShoppingItem = useCallback((itemId: string) => {
    setCheckedItemIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  }, []);

  const shoppingList = useMemo(
    () => buildAggregatedShoppingList(entries, recipes, checkedItemIds),
    [entries, recipes, checkedItemIds]
  );

  const handleCopyShoppingList = useCallback(async () => {
    if (shoppingList.length === 0 || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatShoppingListText(shoppingList));
      setStatusMessage('A bevásárlólista vágólapra másolva.');
    } catch {
      setStatusMessage('A vágólapra másolás nem engedélyezett ezen a böngészőn.');
    }
  }, [shoppingList]);

  const activeDraftRecipe = useMemo(
    () => recipes.find((r) => r.id === activeDraft?.recipeId),
    [recipes, activeDraft]
  );

  const handleSearchChange = useCallback((rawValue: string) => {
    setSearchQuery(sanitizePlainText(rawValue).slice(0, 80));
  }, []);

  const searchMatches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return recipes
      .filter((recipe) =>
        `${recipe.title} ${recipe.subtitle}`.toLowerCase().includes(query)
      )
      .slice(0, 5);
  }, [recipes, searchQuery]);

  return {
    recipes,
    isLoading,
    entries,
    activeDraft,
    activeDraftRecipe,
    dragPayload,
    dragOverKey,
    searchQuery,
    searchMatches,
    shoppingList,
    statusMessage,
    setDragOverKey,
    handleSearchChange,
    handleSelectTrayRecipe,
    handleUpdateDraftDiet,
    handleUpdateDraftServings,
    handleClearDraft,
    handleStartDragRecipe,
    handleStartDragActiveDraft,
    handleStartDragExisting,
    handleDragEnd,
    handleDropOnSlot,
    handleTapSlot,
    handleRemoveEntry,
    handleClearPlan,
    handleToggleShoppingItem,
    handleCopyShoppingList,
  };
}
