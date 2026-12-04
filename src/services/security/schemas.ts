import { z } from 'zod';
import { isAllowedVideoEmbedUrl } from './sanitize';

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 12;
const MIN_TITLE_LENGTH = 3;
const MAX_TITLE_LENGTH = 120;
const MAX_COMMENT_LENGTH = 800;
const MIN_RATING = 1;
const MAX_RATING = 5;

export const DietaryTagSchema = z.enum([
  'glutenFree',
  'lactoseFree',
  'dairyFree',
  'eggFree',
  'sugarFree',
  'vegan',
]);

export const MealCategorySchema = z.enum(['breakfast', 'lunch', 'dinner', 'dessert']);

export const IngredientInputSchema = z.object({
  id: z.string().min(1).max(64),
  name: z.string().trim().min(2, 'Add meg a hozzávaló nevét').max(100),
  amount: z.number().positive('A mennyiség legyen pozitív szám').max(10000),
  unit: z.string().trim().min(1, 'Add meg a mértékegységet').max(24),
  isSwapped: z.boolean().optional(),
});

export const RecipeStepInputSchema = z.object({
  id: z.string().min(1).max(64),
  instruction: z.string().trim().min(5, 'Írj rövid leírást a lépéshez').max(500),
  timerMinutes: z.number().int().min(1).max(240).optional(),
});

export const DietaryVariationInputSchema = z.object({
  chefNote: z
    .string()
    .trim()
    .min(5, 'Adj meg rövid konyhai megjegyzést a mentes variációhoz')
    .max(320),
  ingredients: z.array(IngredientInputSchema).min(1, 'Legalább egy hozzávaló szükséges'),
});

export const RecipeSubmissionSchema = z.object({
  title: z
    .string()
    .trim()
    .min(MIN_TITLE_LENGTH, 'A recept címe legalább 3 karakter legyen')
    .max(MAX_TITLE_LENGTH, 'A recept címe legfeljebb 120 karakter lehet'),
  subtitle: z
    .string()
    .trim()
    .min(5, 'Adj meg legalább 5 karakteres rövid leírást')
    .max(240, 'A rövid leírás legfeljebb 240 karakter lehet'),
  category: MealCategorySchema,
  baseServings: z.number().int().min(MIN_SERVINGS).max(MAX_SERVINGS),
  prepMinutes: z.number().int().min(1, 'Az elkészítési idő legalább 1 perc legyen').max(720),
  isPublic: z.boolean(),
  ingredients: z.array(IngredientInputSchema).min(1, 'Legalább egy hozzávaló szükséges'),
  steps: z.array(RecipeStepInputSchema).min(1, 'Legalább egy elkészítési lépés szükséges'),
  availableVariations: z.array(DietaryTagSchema),
  variations: z.partialRecord(DietaryTagSchema, DietaryVariationInputSchema),
  videoEmbedUrl: z
    .string()
    .trim()
    .optional()
    .refine(
      (value) => !value || isAllowedVideoEmbedUrl(value),
      'Csak biztonságos YouTube (youtube-nocookie.com) vagy Vimeo beágyazási link engedélyezett'
    ),
});

export const RecipeCommentSchema = z.object({
  body: z
    .string()
    .trim()
    .min(2, 'A hozzászólás túl rövid')
    .max(MAX_COMMENT_LENGTH, 'A hozzászólás legfeljebb 800 karakter lehet'),
});

export const RecipeRatingSchema = z.object({
  score: z.number().int().min(MIN_RATING).max(MAX_RATING),
});

export type RecipeSubmissionInput = z.infer<typeof RecipeSubmissionSchema>;
