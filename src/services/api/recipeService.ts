import type {
  DietaryTag,
  DietaryVariation,
  IngredientItem,
  Recipe,
  RecipeStep,
} from '../../types/recipe.types';
import { SAMPLE_RECIPES } from '../../data/sampleRecipes';
import { getSupabaseEnvConfig } from './supabaseConfig';
import { sanitizePlainText } from '../security/sanitize';
import {
  RecipeSubmissionSchema,
  type RecipeSubmissionInput,
} from '../security/schemas';

export interface RecipeCatalogResult {
  recipes: Recipe[];
  source: 'local-preview' | 'supabase';
}

export type CreateRecipeResult =
  | { ok: true; recipe: Recipe }
  | { ok: false; errorMessage: string };

const sessionCreatedRecipes: Recipe[] = [];

function createSafeSlug(title: string): string {
  const normalized = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  const suffix = String(Date.now()).slice(-5);
  return `${normalized || 'recept'}-${suffix}`;
}

function sanitizeIngredientList(list: IngredientItem[]): IngredientItem[] {
  return list.map((item) => ({
    ...item,
    name: sanitizePlainText(item.name),
    unit: sanitizePlainText(item.unit),
  }));
}

function sanitizeStepList(steps: RecipeStep[]): RecipeStep[] {
  return steps.map((step) => ({
    ...step,
    instruction: sanitizePlainText(step.instruction),
  }));
}

function sanitizeVariations(
  available: DietaryTag[],
  rawVariations: Partial<Record<DietaryTag, DietaryVariation>>
): Partial<Record<DietaryTag, DietaryVariation>> {
  const clean: Partial<Record<DietaryTag, DietaryVariation>> = {};
  for (const diet of available) {
    const entry = rawVariations[diet];
    if (!entry) continue;
    clean[diet] = {
      chefNote: sanitizePlainText(entry.chefNote),
      ingredients: sanitizeIngredientList(entry.ingredients),
    };
  }
  return clean;
}

export async function fetchPublicRecipes(): Promise<RecipeCatalogResult> {
  const config = getSupabaseEnvConfig();
  const publicSessionRecipes = sessionCreatedRecipes.filter((item) => item.isPublic);
  const combined = [...publicSessionRecipes, ...SAMPLE_RECIPES];
  return {
    recipes: combined,
    source: config.mode === 'configured' ? 'local-preview' : 'local-preview',
  };
}

export async function fetchRecipeById(recipeId: string): Promise<Recipe | null> {
  const allKnown = [...sessionCreatedRecipes, ...SAMPLE_RECIPES];
  return allKnown.find((item) => item.id === recipeId) ?? null;
}

export async function createRecipe(
  rawInput: RecipeSubmissionInput
): Promise<CreateRecipeResult> {
  const parsed = RecipeSubmissionSchema.safeParse(rawInput);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      ok: false,
      errorMessage: firstIssue?.message ?? 'Ellenőrizd a megadott recept adatokat.',
    };
  }

  const data = parsed.data;
  const cleanTitle = sanitizePlainText(data.title);
  const newRecipe: Recipe = {
    id: createSafeSlug(cleanTitle),
    title: cleanTitle,
    subtitle: sanitizePlainText(data.subtitle),
    category: data.category,
    prepMinutes: data.prepMinutes,
    baseServings: data.baseServings,
    isPublic: data.isPublic,
    ingredients: sanitizeIngredientList(data.ingredients),
    steps: sanitizeStepList(data.steps),
    availableVariations: data.availableVariations,
    variations: sanitizeVariations(data.availableVariations, data.variations),
    videoEmbedUrl: data.videoEmbedUrl || undefined,
  };

  sessionCreatedRecipes.unshift(newRecipe);
  return { ok: true, recipe: newRecipe };
}
