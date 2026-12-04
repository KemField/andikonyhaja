import { DotsSixVertical, MagnifyingGlass, Minus, Plus, X } from '@phosphor-icons/react';
import {
  DIETARY_LABELS,
  type ActiveDietOption,
  type Recipe,
} from '../../types/recipe.types';
import type { PendingMealDraft } from '../../types/mealPlan.types';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';

interface DraggableRecipeTrayProps {
  searchQuery: string;
  searchMatches: Recipe[];
  activeDraft: PendingMealDraft | null;
  activeDraftRecipe: Recipe | undefined;
  onSearchChange: (value: string) => void;
  onSelectRecipe: (recipe: Recipe) => void;
  onStartDragRecipe: (recipe: Recipe) => void;
  onStartDragActiveDraft: () => void;
  onDragEnd: () => void;
  onUpdateDiet: (diet: ActiveDietOption) => void;
  onUpdateServings: (delta: number) => void;
  onClearDraft: () => void;
}

function ActiveDraftSpotlight({
  draft,
  recipe,
  onStartDrag,
  onDragEnd,
  onUpdateDiet,
  onUpdateServings,
  onClear,
}: {
  draft: PendingMealDraft;
  recipe: Recipe | undefined;
  onStartDrag: () => void;
  onDragEnd: () => void;
  onUpdateDiet: (diet: ActiveDietOption) => void;
  onUpdateServings: (delta: number) => void;
  onClear: () => void;
}) {
  const dietOptions: ActiveDietOption[] = ['standard', ...(recipe?.availableVariations ?? [])];

  return (
    <div
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = 'copyMove';
        event.dataTransfer.setData('text/plain', draft.recipeId);
        onStartDrag();
      }}
      onDragEnd={onDragEnd}
      className="cursor-grab space-y-4 overflow-hidden rounded-2xl border-2 border-olive-brand bg-butter p-4 transition-transform duration-300 ease-editorial active:cursor-grabbing active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <DotsSixVertical size={22} weight="bold" aria-hidden="true" className="shrink-0 text-olive-action" />
          <img
            src={draft.imageUrl ?? FALLBACK_IMAGE}
            alt={draft.recipeTitle}
            className="h-14 w-14 shrink-0 rounded-xl border border-caramel-brand/40 object-cover"
          />
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="caption-3 text-caramel-ink uppercase tracking-wide">
              Készen áll a behelyezésre
            </p>
            <p className="title-3 break-words font-serif font-semibold text-ink-primary">
              {draft.recipeTitle}
            </p>
            <p className="caption-2 text-ink-secondary">
              Húzd be bármelyik nap étkezéséhez, vagy koppints a kívánt helyre lent.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="Kijelölés bezárása"
          className="focus-ring-aaa flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-canvas text-ink-primary hover:bg-card"
        >
          <X size={18} weight="bold" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-caramel-brand/30 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {dietOptions.map((diet) => (
            <button
              key={diet}
              type="button"
              onClick={() => onUpdateDiet(diet)}
              aria-pressed={draft.selectedDiet === diet}
              className={`caption-3 focus-ring-aaa min-h-[40px] rounded-full border px-3 py-1 transition-colors duration-300 ease-editorial ${
                draft.selectedDiet === diet
                  ? 'border-olive-action bg-olive-action text-butter'
                  : 'border-stone bg-canvas text-ink-primary hover:bg-card'
              }`}
            >
              {DIETARY_LABELS[diet]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-full border border-stone bg-canvas p-1">
          <button
            type="button"
            onClick={() => onUpdateServings(-1)}
            aria-label="Adag csökkentése"
            className="focus-ring-aaa flex h-9 w-9 items-center justify-center rounded-full text-ink-primary hover:bg-card"
          >
            <Minus size={14} weight="bold" aria-hidden="true" />
          </button>
          <span className="caption-1 min-w-[54px] text-center tabular-nums text-ink-primary">
            {draft.servings} adag
          </span>
          <button
            type="button"
            onClick={() => onUpdateServings(1)}
            aria-label="Adag növelése"
            className="focus-ring-aaa flex h-9 w-9 items-center justify-center rounded-full text-ink-primary hover:bg-card"
          >
            <Plus size={14} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function DraggableRecipeTray({
  searchQuery,
  searchMatches,
  activeDraft,
  activeDraftRecipe,
  onSearchChange,
  onSelectRecipe,
  onStartDragRecipe,
  onStartDragActiveDraft,
  onDragEnd,
  onUpdateDiet,
  onUpdateServings,
  onClearDraft,
}: DraggableRecipeTrayProps) {
  const hasQuery = searchQuery.trim().length > 0;

  return (
    <section aria-label="Recept keresése és behelyezése" className="space-y-4 rounded-3xl border border-stone bg-card p-5">
      {activeDraft && (
        <ActiveDraftSpotlight
          draft={activeDraft}
          recipe={activeDraftRecipe}
          onStartDrag={onStartDragActiveDraft}
          onDragEnd={onDragEnd}
          onUpdateDiet={onUpdateDiet}
          onUpdateServings={onUpdateServings}
          onClear={onClearDraft}
        />
      )}

      <div className="space-y-2">
        <label htmlFor="kajaterv-recept-kereso" className="title-4 block text-ink-primary">
          Recept keresése a kajatervhez
        </label>
        <div className="relative max-w-xl">
          <MagnifyingGlass
            size={20}
            weight="regular"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-secondary"
          />
          <input
            id="kajaterv-recept-kereso"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Írj be egy receptnevet vagy alapanyagot (pl. csirke, penne, zab)..."
            className="body-5 focus-ring-aaa min-h-[48px] w-full rounded-full border border-stone bg-canvas pr-4 pl-12 text-ink-primary placeholder:text-ink-secondary"
          />
        </div>
      </div>

      {hasQuery && (
        <div className="space-y-2">
          {searchMatches.length === 0 ? (
            <p className="caption-2 text-ink-secondary">
              Nincs találat erre a keresésre. Próbálj más kulcsszót, vagy válassz a Felfedezés oldalon.
            </p>
          ) : (
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {searchMatches.map((recipe) => {
                const isSelected = activeDraft?.recipeId === recipe.id;
                return (
                  <li key={recipe.id} className="min-w-0">
                    <button
                      type="button"
                      draggable
                      onClick={() => onSelectRecipe(recipe)}
                      onDragStart={(event) => {
                        event.dataTransfer.effectAllowed = 'copyMove';
                        event.dataTransfer.setData('text/plain', recipe.id);
                        onStartDragRecipe(recipe);
                      }}
                      onDragEnd={onDragEnd}
                      aria-pressed={isSelected}
                      className={`focus-ring-aaa flex w-full cursor-grab items-center gap-3 overflow-hidden rounded-2xl border p-2.5 text-left transition-colors duration-300 ease-editorial active:cursor-grabbing ${
                        isSelected
                          ? 'border-olive-action bg-butter'
                          : 'border-stone bg-canvas hover:border-olive-brand hover:bg-butter/50'
                      }`}
                    >
                      <img
                        src={recipe.imageUrl ?? FALLBACK_IMAGE}
                        alt={recipe.imageAlt ?? recipe.title}
                        className="h-12 w-12 shrink-0 rounded-xl border border-stone object-cover"
                      />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="body-4 line-clamp-2 break-words leading-snug text-ink-primary">
                          {recipe.title}
                        </p>
                        <p className="caption-4 text-ink-secondary">{recipe.prepMinutes} perc</p>
                      </div>
                      <DotsSixVertical size={18} weight="bold" aria-hidden="true" className="shrink-0 text-olive-brand" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
