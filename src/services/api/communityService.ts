import type { RecipeComment, RecipeRating } from '../../types/recipe.types';
import { sanitizePlainText } from '../security/sanitize';
import { RecipeCommentSchema, RecipeRatingSchema } from '../security/schemas';

export interface RecipeCommunitySnapshot {
  rating: RecipeRating;
  userVote: number | null;
  comments: (RecipeComment & { isOwn?: boolean })[];
}

export type CommunityActionResult =
  | { ok: true; snapshot: RecipeCommunitySnapshot }
  | { ok: false; errorMessage: string };

const DEFAULT_AUTHOR_LABEL = 'Konyhai vendég';
const MAX_AUTHOR_LENGTH = 40;

const sessionUserVotes = new Map<string, number>();
const sessionCommentsByRecipe = new Map<string, (RecipeComment & { isOwn?: boolean })[]>();

function buildSnapshot(recipeId: string): RecipeCommunitySnapshot {
  const userVote = sessionUserVotes.get(recipeId) ?? null;
  const comments = sessionCommentsByRecipe.get(recipeId) ?? [];
  const rating: RecipeRating = {
    recipeId,
    averageScore: userVote ?? 0,
    totalVotes: userVote ? 1 : 0,
  };
  return { rating, userVote, comments: [...comments] };
}

export function getRecipeCommunitySnapshot(recipeId: string): RecipeCommunitySnapshot {
  return buildSnapshot(recipeId);
}

export function getAllSessionRatings(): Map<string, RecipeRating> {
  const map = new Map<string, RecipeRating>();
  sessionUserVotes.forEach((score, recipeId) => {
    map.set(recipeId, { recipeId, averageScore: score, totalVotes: 1 });
  });
  return map;
}

export function submitRecipeRating(
  recipeId: string,
  score: number
): CommunityActionResult {
  const parsed = RecipeRatingSchema.safeParse({ score });
  if (!parsed.success) {
    return { ok: false, errorMessage: 'Az értékelés 1 és 5 csillag között lehet.' };
  }
  sessionUserVotes.set(recipeId, parsed.data.score);
  return { ok: true, snapshot: buildSnapshot(recipeId) };
}

export function submitRecipeComment(
  recipeId: string,
  rawAuthorName: string,
  rawBody: string
): CommunityActionResult {
  const cleanedBody = sanitizePlainText(rawBody);
  const parsed = RecipeCommentSchema.safeParse({ body: cleanedBody });
  if (!parsed.success) {
    return {
      ok: false,
      errorMessage: parsed.error.issues[0]?.message ?? 'Érvénytelen hozzászólás.',
    };
  }

  const cleanedAuthor = sanitizePlainText(rawAuthorName).slice(0, MAX_AUTHOR_LENGTH);
  const newComment: RecipeComment & { isOwn: boolean } = {
    id: `comment-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    recipeId,
    authorName: cleanedAuthor || DEFAULT_AUTHOR_LABEL,
    body: parsed.data.body,
    createdAt: new Date().toLocaleTimeString('hu-HU', { hour: '2-digit', minute: '2-digit' }),
    isOwn: true,
  };

  const existing = sessionCommentsByRecipe.get(recipeId) ?? [];
  sessionCommentsByRecipe.set(recipeId, [newComment, ...existing]);
  return { ok: true, snapshot: buildSnapshot(recipeId) };
}

export function deleteOwnComment(
  recipeId: string,
  commentId: string
): RecipeCommunitySnapshot {
  const existing = sessionCommentsByRecipe.get(recipeId) ?? [];
  const next = existing.filter((item) => !(item.id === commentId && item.isOwn));
  sessionCommentsByRecipe.set(recipeId, next);
  return buildSnapshot(recipeId);
}
