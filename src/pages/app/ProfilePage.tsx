import { Check, Leaf } from '@phosphor-icons/react';
import { DIETARY_LABELS, type DietaryTag } from '../../types/recipe.types';
import { ALL_DIETARY_TAGS } from '../../hooks/useUserDietPreferences';
import { SAMPLE_RECIPES } from '../../data/sampleRecipes';
import { RecipeSummaryCard } from '../../components/recipe/RecipeSummaryCard';

interface ProfilePageProps {
  defaultDiets: DietaryTag[];
  onToggleDiet: (diet: DietaryTag) => void;
  onClearDiets: () => void;
  onOpenRecipe: (recipeId: string) => void;
}

function DietPreferenceGrid({
  defaultDiets,
  onToggleDiet,
}: {
  defaultDiets: DietaryTag[];
  onToggleDiet: (diet: DietaryTag) => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ALL_DIETARY_TAGS.map((diet) => {
        const isSelected = defaultDiets.includes(diet);
        return (
          <button
            key={diet}
            type="button"
            onClick={() => onToggleDiet(diet)}
            aria-pressed={isSelected}
            className={`button-sm focus-ring-aaa flex min-h-[52px] items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors duration-300 ease-editorial active:scale-[0.98] ${
              isSelected
                ? 'border-olive-action bg-olive-action text-butter'
                : 'border-stone bg-canvas text-ink-primary hover:bg-butter/60'
            }`}
          >
            <span>{DIETARY_LABELS[diet]}</span>
            <span
              aria-hidden="true"
              className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                isSelected
                  ? 'border-butter bg-butter text-olive-action'
                  : 'border-stone bg-card text-transparent'
              }`}
            >
              <Check size={14} weight="bold" />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ProfilePage({
  defaultDiets,
  onToggleDiet,
  onClearDiets,
  onOpenRecipe,
}: ProfilePageProps) {
  const recommended =
    defaultDiets.length === 0
      ? SAMPLE_RECIPES.slice(0, 2)
      : SAMPLE_RECIPES.filter((r) =>
          defaultDiets.some((diet) => r.availableVariations.includes(diet))
        ).slice(0, 2);

  return (
    <section aria-labelledby="profil-cim" className="space-y-8">
      <header className="space-y-3">
        <p className="caption-3 text-caramel-ink uppercase tracking-wide">Saját konyhám</p>
        <h1 id="profil-cim" className="heading-2 text-ink-primary">
          Profil és étrendi beállítások
        </h1>
        <p className="body-3 max-w-[680px] text-ink-secondary">
          Jelöld be a számodra fontos mentességeket. Minden receptoldalon automatikusan a
          hozzád illő, kézzel ellenőrzött variáció jelenik meg elsőként.
        </p>
      </header>

      <div className="space-y-4 rounded-3xl border border-stone bg-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-ink-primary">
            <Leaf size={20} weight="fill" aria-hidden="true" className="text-olive-action" />
            <h2 className="heading-5">Alapértelmezett mentességeim</h2>
          </div>
          {defaultDiets.length > 0 && (
            <button
              type="button"
              onClick={onClearDiets}
              className="button-sm focus-ring-aaa min-h-[48px] rounded-lg px-3 py-2 text-ink-secondary hover:bg-canvas hover:text-ink-primary"
            >
              Kijelölés törlése
            </button>
          )}
        </div>
        <DietPreferenceGrid defaultDiets={defaultDiets} onToggleDiet={onToggleDiet} />
      </div>

      <div className="space-y-4">
        <h2 className="heading-4 text-ink-primary">Neked válogatott receptek</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {recommended.map((recipe) => (
            <RecipeSummaryCard
              key={recipe.id}
              recipe={recipe}
              highlightedDiets={defaultDiets}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
