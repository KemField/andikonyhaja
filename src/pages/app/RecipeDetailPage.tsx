import { useState, useCallback } from 'react';
import { ArrowLeft, CalendarPlus, Clock, LockSimple } from '@phosphor-icons/react';
import type { DietaryTag, Recipe } from '../../types/recipe.types';
import { useRecipeDetail } from '../../hooks/useRecipeDetail';
import { useDietaryRecipe } from '../../hooks/useDietaryRecipe';
import { useWakeLock } from '../../hooks/useWakeLock';
import { useKitchenTimer } from '../../hooks/useKitchenTimer';
import { useRecipeCommunity } from '../../hooks/useRecipeCommunity';
import { useQuickAddMealPlan } from '../../hooks/useQuickAddMealPlan';
import { SkeletonBlock } from '../../components/common/SkeletonBlock';
import { DietarySwitcher } from '../../components/recipe/DietarySwitcher';
import { IngredientsSection } from '../../components/recipe/IngredientsSection';
import { WakeLockToggle } from '../../components/recipe/WakeLockToggle';
import { KitchenTimerCard } from '../../components/recipe/KitchenTimerCard';
import { SafeVideoEmbed } from '../../components/recipe/SafeVideoEmbed';
import { RecipeStepsList } from '../../components/recipe/RecipeStepsList';
import { RatingWidget } from '../../components/recipe/RatingWidget';
import { CommentSection } from '../../components/recipe/CommentSection';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';

interface RecipeDetailPageProps {
  recipeId: string | null;
  userDefaultDiets: DietaryTag[];
  onBackToDiscover: () => void;
  onGoToPlanner: () => void;
}

function RecipeDetailSkeleton() {
  return (
    <div className="space-y-6">
      <SkeletonBlock className="h-72 w-full rounded-3xl" />
      <SkeletonBlock className="h-12 w-3/4" />
      <SkeletonBlock className="h-32 w-full" />
      <SkeletonBlock className="h-64 w-full" />
    </div>
  );
}

function LoadedRecipeDetail({
  recipe,
  userDefaultDiets,
  onBackToDiscover,
  onGoToPlanner,
}: {
  recipe: Recipe;
  userDefaultDiets: DietaryTag[];
  onBackToDiscover: () => void;
  onGoToPlanner: () => void;
}) {
  const dietary = useDietaryRecipe(recipe, userDefaultDiets);
  const wakeLock = useWakeLock();
  const timer = useKitchenTimer();
  const community = useRecipeCommunity(recipe.id, recipe.isPublic);
  const { handleAddToWeeklyPlan } = useQuickAddMealPlan(
    recipe,
    dietary.activeDiet,
    dietary.servings,
    onGoToPlanner
  );
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);

  const handleToggleStep = useCallback((stepId: string) => {
    setCompletedStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  }, []);

  return (
    <article className="space-y-8">
      <header className="space-y-0">
        <div className="relative h-64 w-full overflow-hidden rounded-3xl border border-stone bg-card sm:h-80 md:h-96">
          <img
            src={recipe.imageUrl ?? FALLBACK_IMAGE}
            alt={recipe.imageAlt ?? recipe.title}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onBackToDiscover}
            aria-label="Vissza a Felfedezéshez"
            className="focus-ring-aaa absolute top-4 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-canvas/95 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
          >
            <ArrowLeft size={20} weight="bold" aria-hidden="true" />
          </button>
          <span className="caption-1 absolute right-4 bottom-12 inline-flex items-center gap-1.5 rounded-full bg-canvas/95 px-3.5 py-1.5 tabular-nums text-ink-primary">
            <Clock size={16} weight="regular" aria-hidden="true" className="text-olive-action" />
            {recipe.prepMinutes} perc
          </span>
        </div>

        <div className="relative z-10 -mt-8 space-y-5 rounded-3xl border border-stone bg-canvas p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <h1 className="heading-2 max-w-[680px] text-ink-primary">{recipe.title}</h1>
              <p className="body-3 max-w-[640px] text-ink-secondary">{recipe.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={handleAddToWeeklyPlan}
              className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-full bg-olive-action px-5 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
            >
              <CalendarPlus size={18} weight="regular" aria-hidden="true" />
              <span>Kajatervhez adás</span>
            </button>
          </div>
        </div>
      </header>

      <DietarySwitcher
        activeDiet={dietary.activeDiet}
        availableVariations={dietary.availableVariations}
        onSelectDiet={dietary.handleSelectDiet}
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <IngredientsSection
            servings={dietary.servings}
            minServings={dietary.minServings}
            maxServings={dietary.maxServings}
            ingredients={dietary.scaledIngredients}
            checkedIds={dietary.checkedIds}
            dietNote={dietary.dietNote}
            onServingsChange={dietary.handleServingsChange}
            onToggleIngredient={dietary.handleToggleIngredient}
          />
          <WakeLockToggle
            isSupported={wakeLock.isSupported}
            isActive={wakeLock.isActive}
            errorMessage={wakeLock.errorMessage}
            onToggle={wakeLock.handleToggleWakeLock}
          />
          <KitchenTimerCard
            formattedTime={timer.formattedTime}
            isRunning={timer.isRunning}
            isFinished={timer.isFinished}
            activeLabel={timer.activeLabel}
            onStartPause={timer.handleStartPause}
            onReset={timer.handleReset}
            onSelectPreset={timer.handleSetPresetMinutes}
          />
        </div>

        <div className="space-y-8 lg:col-span-7">
          <RecipeStepsList
            steps={recipe.steps ?? []}
            completedStepIds={completedStepIds}
            onToggleStep={handleToggleStep}
            onStartStepTimer={timer.handleStartStepTimer}
          />
          <SafeVideoEmbed embedUrl={recipe.videoEmbedUrl} recipeTitle={recipe.title} />

          {recipe.isPublic ? (
            <div className="space-y-6">
              <RatingWidget
                rating={community.rating}
                userVote={community.userVote}
                onRate={community.handleRate}
              />
              <CommentSection
                comments={community.comments}
                authorName={community.authorName}
                commentBody={community.commentBody}
                errorMessage={community.errorMessage}
                statusMessage={community.statusMessage}
                reportedIds={community.reportedIds}
                onAuthorChange={community.setAuthorName}
                onBodyChange={community.setCommentBody}
                onSubmit={community.handleSubmitComment}
                onDeleteOwn={community.handleDeleteComment}
                onReport={community.handleReportComment}
              />
            </div>
          ) : (
            <div className="flex items-start gap-3 rounded-2xl border border-stone bg-card p-5 text-ink-secondary">
              <LockSimple size={20} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
              <p className="body-5">
                Ez egy privát családi recept, ezért a nyilvános értékelés és véleményezés ki van kapcsolva.
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function RecipeDetailPage({
  recipeId,
  userDefaultDiets,
  onBackToDiscover,
  onGoToPlanner,
}: RecipeDetailPageProps) {
  const { recipe, isLoading } = useRecipeDetail(recipeId);

  if (isLoading) return <RecipeDetailSkeleton />;
  if (!recipe) {
    return (
      <div className="space-y-4 rounded-3xl border border-stone bg-card p-8 text-center">
        <h1 className="heading-4 text-ink-primary">A keresett recept nem található</h1>
        <p className="body-3 text-ink-secondary">
          Lehet, hogy a recept privát vagy időközben eltávolításra került.
        </p>
        <button
          type="button"
          onClick={onBackToDiscover}
          className="button-sm focus-ring-aaa min-h-[48px] rounded-full bg-olive-action px-6 py-2 text-butter hover:bg-olive-hover active:scale-[0.98]"
        >
          Vissza a recepttárhoz
        </button>
      </div>
    );
  }

  return (
    <LoadedRecipeDetail
      recipe={recipe}
      userDefaultDiets={userDefaultDiets}
      onBackToDiscover={onBackToDiscover}
      onGoToPlanner={onGoToPlanner}
    />
  );
}
