import type { ActiveDietOption, MealCategory } from './recipe.types';

export type WeekdayKey =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface PendingMealDraft {
  recipeId: string;
  recipeTitle: string;
  imageUrl?: string;
  selectedDiet: ActiveDietOption;
  servings: number;
}

export interface PlannedMealEntry {
  id: string;
  day: WeekdayKey;
  slot: Extract<MealCategory, 'breakfast' | 'lunch' | 'dinner'>;
  recipeId: string;
  recipeTitle: string;
  selectedDiet: ActiveDietOption;
  servings: number;
}

export interface ShoppingListItem {
  id: string;
  name: string;
  totalAmount: number;
  unit: string;
  isChecked: boolean;
}

export interface DailyMenuSelection {
  dateIso: string;
  breakfastRecipeId: string;
  lunchRecipeId: string;
  dinnerRecipeId: string;
}

export const WEEKDAY_OPTIONS: { key: WeekdayKey; label: string }[] = [
  { key: 'monday', label: 'Hétfő' },
  { key: 'tuesday', label: 'Kedd' },
  { key: 'wednesday', label: 'Szerda' },
  { key: 'thursday', label: 'Csütörtök' },
  { key: 'friday', label: 'Péntek' },
  { key: 'saturday', label: 'Szombat' },
  { key: 'sunday', label: 'Vasárnap' },
];

export const MEAL_SLOT_LABELS: Record<PlannedMealEntry['slot'], string> = {
  breakfast: 'Reggeli',
  lunch: 'Ebéd',
  dinner: 'Vacsora',
};
