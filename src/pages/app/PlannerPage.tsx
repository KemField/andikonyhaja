import { Trash } from '@phosphor-icons/react';
import type { DietaryTag } from '../../types/recipe.types';
import { useWeeklyMealPlan } from '../../hooks/useWeeklyMealPlan';
import { SkeletonBlock } from '../../components/common/SkeletonBlock';
import { DraggableRecipeTray } from '../../components/planner/DraggableRecipeTray';
import { WeeklyDropBoard } from '../../components/planner/WeeklyDropBoard';
import { ShoppingListPanel } from '../../components/planner/ShoppingListPanel';

interface PlannerPageProps {
  userDefaultDiets: DietaryTag[];
  onOpenRecipe: (recipeId: string) => void;
}

export function PlannerPage({ userDefaultDiets, onOpenRecipe }: PlannerPageProps) {
  const planner = useWeeklyMealPlan(userDefaultDiets);

  return (
    <section aria-labelledby="kajaterv-cim" className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 id="kajaterv-cim" className="heading-2 text-ink-primary">
            Heti Kajaterv
          </h1>
          <p className="body-5 max-w-[620px] text-ink-secondary">
            Húzd be a recepteket a 7 nap bármelyik étkezéséhez, vagy rendezd át őket szabadon.
            A mentesített bevásárlólista azonnal frissül.
          </p>
        </div>

        {planner.entries.length > 0 && (
          <button
            type="button"
            onClick={planner.handleClearPlan}
            className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-full border border-stone bg-card px-4 py-2 text-ink-primary hover:bg-danger-bg hover:text-danger-ink"
          >
            <Trash size={18} weight="regular" aria-hidden="true" />
            <span>Terv kiürítése</span>
          </button>
        )}
      </header>

      {planner.statusMessage && (
        <p role="status" aria-live="polite" className="caption-1 rounded-2xl border border-stone bg-card px-4 py-3 text-olive-action">
          {planner.statusMessage}
        </p>
      )}

      {planner.isLoading ? (
        <SkeletonBlock className="h-44 w-full" />
      ) : (
        <DraggableRecipeTray
          searchQuery={planner.searchQuery}
          searchMatches={planner.searchMatches}
          activeDraft={planner.activeDraft}
          activeDraftRecipe={planner.activeDraftRecipe}
          onSearchChange={planner.handleSearchChange}
          onSelectRecipe={planner.handleSelectTrayRecipe}
          onStartDragRecipe={planner.handleStartDragRecipe}
          onStartDragActiveDraft={planner.handleStartDragActiveDraft}
          onDragEnd={planner.handleDragEnd}
          onUpdateDiet={planner.handleUpdateDraftDiet}
          onUpdateServings={planner.handleUpdateDraftServings}
          onClearDraft={planner.handleClearDraft}
        />
      )}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <WeeklyDropBoard
            entries={planner.entries}
            recipes={planner.recipes}
            activeDraft={planner.activeDraft}
            dragOverKey={planner.dragOverKey}
            isDragging={Boolean(planner.dragPayload)}
            onDragOverKey={planner.setDragOverKey}
            onStartDragExisting={planner.handleStartDragExisting}
            onDragEnd={planner.handleDragEnd}
            onDropOnSlot={planner.handleDropOnSlot}
            onTapSlot={planner.handleTapSlot}
            onRemoveEntry={planner.handleRemoveEntry}
            onOpenRecipe={onOpenRecipe}
          />
        </div>
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <ShoppingListPanel
            items={planner.shoppingList}
            onToggleItem={planner.handleToggleShoppingItem}
            onCopyList={planner.handleCopyShoppingList}
          />
        </div>
      </div>
    </section>
  );
}
