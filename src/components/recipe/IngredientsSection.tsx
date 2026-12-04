import { Leaf, Minus, Plus } from '@phosphor-icons/react';
import type { IngredientItem } from '../../types/recipe.types';
import { HeroIngredientRow } from '../landing/HeroIngredientRow';

interface IngredientsSectionProps {
  servings: number;
  minServings: number;
  maxServings: number;
  ingredients: IngredientItem[];
  checkedIds: string[];
  dietNote: string | null;
  onServingsChange: (delta: number) => void;
  onToggleIngredient: (id: string) => void;
}

export function IngredientsSection({
  servings,
  minServings,
  maxServings,
  ingredients,
  checkedIds,
  dietNote,
  onServingsChange,
  onToggleIngredient,
}: IngredientsSectionProps) {
  return (
    <section aria-labelledby="hozzavalok-cim" className="space-y-4 rounded-2xl border border-stone bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="hozzavalok-cim" className="heading-4 text-ink-primary">
          Hozzávalók
        </h2>
        <div className="flex items-center gap-2 rounded-xl border border-stone bg-canvas p-1">
          <button
            type="button"
            onClick={() => onServingsChange(-1)}
            disabled={servings <= minServings}
            aria-label="Adagszám csökkentése"
            className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-lg text-ink-primary hover:bg-card active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={18} weight="bold" aria-hidden="true" />
          </button>
          <span className="body-4 min-w-[64px] text-center tabular-nums text-ink-primary">
            {servings} adag
          </span>
          <button
            type="button"
            onClick={() => onServingsChange(1)}
            disabled={servings >= maxServings}
            aria-label="Adagszám növelése"
            className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-lg text-ink-primary hover:bg-card active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={18} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul className="space-y-2" aria-live="polite">
        {ingredients.map((item) => (
          <HeroIngredientRow
            key={item.id}
            item={item}
            isChecked={checkedIds.includes(item.id)}
            onToggle={onToggleIngredient}
          />
        ))}
      </ul>

      {dietNote && (
        <div className="flex items-start gap-3 rounded-xl border border-caramel-brand bg-butter p-4 text-ink-primary">
          <Leaf size={20} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
          <p className="body-5 text-ink-primary">{dietNote}</p>
        </div>
      )}
    </section>
  );
}
