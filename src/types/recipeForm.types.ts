import type { DietaryTag, MealCategory } from './recipe.types';

export interface DraftIngredient {
  id: string;
  name: string;
  amount: string;
  unit: string;
  isSwapped?: boolean;
}

export interface DraftStep {
  id: string;
  instruction: string;
  timerMinutes: string;
}

export interface DraftVariation {
  chefNote: string;
  ingredients: DraftIngredient[];
}

export interface RecipeFormState {
  title: string;
  subtitle: string;
  category: MealCategory;
  prepMinutes: string;
  baseServings: string;
  isPublic: boolean;
  videoEmbedUrl: string;
  ingredients: DraftIngredient[];
  steps: DraftStep[];
  availableVariations: DietaryTag[];
  variations: Partial<Record<DietaryTag, DraftVariation>>;
}
