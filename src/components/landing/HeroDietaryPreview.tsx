import { Clock, Minus, Plus, Leaf } from '@phosphor-icons/react';
import { HERO_PREVIEW_RECIPE } from '../../data/heroPreviewRecipe';
import { useDietaryRecipe } from '../../hooks/useDietaryRecipe';
import { DIETARY_LABELS, type ActiveDietOption } from '../../types/recipe.types';
import { HeroIngredientRow } from './HeroIngredientRow';

const PREVIEW_DIET_TABS: ActiveDietOption[] = ['standard', 'glutenFree', 'lactoseFree'];

function PreviewCardHeader() {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div className="space-y-1">
        <p className="caption-3 text-caramel-ink uppercase tracking-wide">Élő recept előnézet</p>
        <h2 className="heading-5 text-ink-primary">{HERO_PREVIEW_RECIPE.title}</h2>
        <p className="body-6 text-ink-secondary">{HERO_PREVIEW_RECIPE.subtitle}</p>
      </div>
      <div className="flex items-center gap-2 rounded-lg border border-stone bg-canvas px-3 py-2 text-ink-primary">
        <Clock size={16} weight="regular" aria-hidden="true" className="text-olive-action" />
        <span className="caption-1 tabular-nums">{HERO_PREVIEW_RECIPE.prepMinutes} perc</span>
      </div>
    </div>
  );
}

interface DietSwitcherBarProps {
  activeDiet: ActiveDietOption;
  onSelect: (diet: ActiveDietOption) => void;
}

function DietSwitcherBar({ activeDiet, onSelect }: DietSwitcherBarProps) {
  return (
    <div
      role="tablist"
      aria-label="Mentes recept variáció választó"
      className="grid grid-cols-3 gap-1 rounded-xl border border-stone bg-canvas p-1"
    >
      {PREVIEW_DIET_TABS.map((diet) => {
        const isSelected = activeDiet === diet;
        return (
          <button
            key={diet}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelect(diet)}
            className={`button-sm focus-ring-aaa min-h-[48px] rounded-lg px-2 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
              isSelected
                ? 'bg-olive-action text-butter'
                : 'text-ink-secondary hover:bg-card hover:text-ink-primary'
            }`}
          >
            {DIETARY_LABELS[diet]}
          </button>
        );
      })}
    </div>
  );
}

interface ServingsControlProps {
  servings: number;
  minServings: number;
  maxServings: number;
  onChange: (delta: number) => void;
}

function ServingsControl({ servings, minServings, maxServings, onChange }: ServingsControlProps) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-stone bg-canvas p-1">
      <button
        type="button"
        onClick={() => onChange(-1)}
        disabled={servings <= minServings}
        aria-label="Adagszám csökkentése"
        className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-lg text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus size={18} weight="bold" aria-hidden="true" />
      </button>
      <span className="body-4 min-w-[64px] text-center tabular-nums text-ink-primary">
        {servings} adag
      </span>
      <button
        type="button"
        onClick={() => onChange(1)}
        disabled={servings >= maxServings}
        aria-label="Adagszám növelése"
        className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-lg text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Plus size={18} weight="bold" aria-hidden="true" />
      </button>
    </div>
  );
}

export function HeroDietaryPreview() {
  const recipeState = useDietaryRecipe(HERO_PREVIEW_RECIPE, []);

  return (
    <article
      id="elo-elonezet"
      aria-label="Élő mentesítő recept előnézet"
      className="rounded-3xl border border-stone bg-card p-4 md:p-6"
    >
      <PreviewCardHeader />
      <div className="mt-6 space-y-4">
        <DietSwitcherBar activeDiet={recipeState.activeDiet} onSelect={recipeState.handleSelectDiet} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="title-4 text-ink-primary">Hozzávalók (kipipálható lista)</p>
          <ServingsControl
            servings={recipeState.servings}
            minServings={recipeState.minServings}
            maxServings={recipeState.maxServings}
            onChange={recipeState.handleServingsChange}
          />
        </div>
        <ul className="space-y-2" aria-live="polite">
          {recipeState.scaledIngredients.map((item) => (
            <HeroIngredientRow
              key={item.id}
              item={item}
              isChecked={recipeState.checkedIds.includes(item.id)}
              onToggle={recipeState.handleToggleIngredient}
            />
          ))}
        </ul>
        {recipeState.dietNote && (
          <div className="flex items-start gap-3 rounded-lg border border-caramel-brand bg-butter p-3 text-ink-primary">
            <Leaf size={20} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
            <p className="body-6 text-ink-primary">{recipeState.dietNote}</p>
          </div>
        )}
      </div>
    </article>
  );
}
