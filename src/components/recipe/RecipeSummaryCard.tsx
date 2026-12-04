import { Clock, Star } from '@phosphor-icons/react';
import {
  DIETARY_LABELS,
  type DietaryTag,
  type Recipe,
} from '../../types/recipe.types';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';

interface RecipeSummaryCardProps {
  recipe: Recipe;
  highlightedDiets: DietaryTag[];
  onOpenRecipe?: (recipeId: string) => void;
}

export function RecipeSummaryCard({
  recipe,
  highlightedDiets,
  onOpenRecipe,
}: RecipeSummaryCardProps) {
  const imageSrc = recipe.imageUrl ?? FALLBACK_IMAGE;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-olive-brand/35 bg-canvas transition-colors duration-300 ease-editorial hover:border-olive-action">
      <button
        type="button"
        onClick={() => onOpenRecipe?.(recipe.id)}
        className="focus-ring-aaa flex h-full flex-col text-left"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-card">
          <img
            src={imageSrc}
            alt={recipe.imageAlt ?? recipe.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.03]"
          />
          <span className="caption-4 absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-canvas/95 px-2.5 py-1 tabular-nums text-ink-primary">
            <Clock size={12} weight="regular" aria-hidden="true" className="text-olive-action" />
            {recipe.prepMinutes} perc
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-0.5 text-caramel-brand" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={13} weight="fill" />
              ))}
            </div>
            <h2 className="heading-6 text-ink-primary">{recipe.title}</h2>
            <p className="caption-2 line-clamp-2 text-ink-secondary">{recipe.subtitle}</p>
          </div>

          <ul aria-label="Elérhető kézi mentes variációk" className="flex flex-wrap gap-1.5 pt-1">
            {recipe.availableVariations.slice(0, 3).map((diet) => {
              const isMatched = highlightedDiets.includes(diet);
              return (
                <li
                  key={diet}
                  className={`caption-4 rounded-full border px-2 py-0.5 ${
                    isMatched
                      ? 'border-caramel-brand bg-butter text-ink-primary'
                      : 'border-stone bg-card text-ink-secondary'
                  }`}
                >
                  {DIETARY_LABELS[diet]}
                </li>
              );
            })}
          </ul>
        </div>
      </button>
    </article>
  );
}
