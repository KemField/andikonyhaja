import type { MealCategory, Recipe, RecipeRating } from '../../types/recipe.types';
import { fetchPublicRecipes } from './recipeService';
import { getAllSessionRatings } from './communityService';

const TOP_POOL_LIMIT = 10;

export interface DailyMenuSlot {
  slotKey: Extract<MealCategory, 'breakfast' | 'lunch' | 'dinner'>;
  slotLabel: string;
  recipe: Recipe;
  rating: RecipeRating | null;
}

export interface DailyMenuResult {
  dateIso: string;
  slots: DailyMenuSlot[];
  topTenPool: { recipe: Recipe; rating: RecipeRating | null }[];
}

function hashDateSeed(dateIso: string, salt: string): number {
  const source = `${dateIso}:${salt}`;
  let hash = 0;
  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) % 1000003;
  }
  return Math.abs(hash);
}

function rankTopTenPublicRecipes(
  recipes: Recipe[],
  ratingsMap: Map<string, RecipeRating>
): { recipe: Recipe; rating: RecipeRating | null }[] {
  return recipes
    .filter((recipe) => recipe.isPublic)
    .map((recipe) => ({
      recipe,
      rating: ratingsMap.get(recipe.id) ?? null,
    }))
    .sort((a, b) => (b.rating?.averageScore ?? 0) - (a.rating?.averageScore ?? 0))
    .slice(0, TOP_POOL_LIMIT);
}

function pickSlotRecipe(
  pool: { recipe: Recipe; rating: RecipeRating | null }[],
  category: Extract<MealCategory, 'breakfast' | 'lunch' | 'dinner'>,
  dateIso: string
): { recipe: Recipe; rating: RecipeRating | null } | null {
  if (pool.length === 0) return null;
  const categoryMatches = pool.filter((item) => item.recipe.category === category);
  const candidates = categoryMatches.length > 0 ? categoryMatches : pool;
  const chosenIndex = hashDateSeed(dateIso, category) % candidates.length;
  return candidates[chosenIndex] ?? candidates[0];
}

export async function fetchDailyMenu(dateIso?: string): Promise<DailyMenuResult> {
  const targetDate = dateIso ?? new Date().toISOString().slice(0, 10);
  const catalog = await fetchPublicRecipes();
  const ratingsMap = getAllSessionRatings();
  const topTenPool = rankTopTenPublicRecipes(catalog.recipes, ratingsMap);

  const slotConfigs: { key: Extract<MealCategory, 'breakfast' | 'lunch' | 'dinner'>; label: string }[] = [
    { key: 'breakfast', label: 'Reggeli sorsolás' },
    { key: 'lunch', label: 'Ebéd sorsolás' },
    { key: 'dinner', label: 'Vacsora sorsolás' },
  ];

  const slots: DailyMenuSlot[] = [];
  for (const config of slotConfigs) {
    const picked = pickSlotRecipe(topTenPool, config.key, targetDate);
    if (!picked) continue;
    slots.push({
      slotKey: config.key,
      slotLabel: config.label,
      recipe: picked.recipe,
      rating: picked.rating,
    });
  }

  return { dateIso: targetDate, slots, topTenPool };
}
