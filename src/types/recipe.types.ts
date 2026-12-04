export type DietaryTag =
  | 'glutenFree'
  | 'lactoseFree'
  | 'dairyFree'
  | 'eggFree'
  | 'sugarFree'
  | 'vegan';

export type ActiveDietOption = DietaryTag | 'standard';

export type MealCategory = 'breakfast' | 'lunch' | 'dinner' | 'dessert';

export const DIETARY_LABELS: Record<ActiveDietOption, string> = {
  standard: 'Mindenes',
  glutenFree: 'Gluténmentes',
  lactoseFree: 'Laktózmentes',
  dairyFree: 'Tejfehérjementes',
  eggFree: 'Tojásmentes',
  sugarFree: 'Cukormentes',
  vegan: 'Vegán',
};

export interface IngredientItem {
  id: string;
  name: string;
  amount: number;
  unit: string;
  isSwapped?: boolean;
}

export interface DietaryVariation {
  ingredients: IngredientItem[];
  chefNote: string;
}

export interface RecipeStep {
  id: string;
  instruction: string;
  timerMinutes?: number;
}

export interface Recipe {
  id: string;
  title: string;
  subtitle: string;
  imageUrl?: string;
  imageAlt?: string;
  category: MealCategory;
  prepMinutes: number;
  baseServings: number;
  isPublic: boolean;
  ingredients: IngredientItem[];
  steps?: RecipeStep[];
  availableVariations: DietaryTag[];
  variations: Partial<Record<DietaryTag, DietaryVariation>>;
  videoEmbedUrl?: string;
}

export interface RecipeComment {
  id: string;
  recipeId: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface RecipeRating {
  recipeId: string;
  averageScore: number;
  totalVotes: number;
}
