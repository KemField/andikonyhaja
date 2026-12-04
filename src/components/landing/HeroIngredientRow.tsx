import { Check } from '@phosphor-icons/react';
import type { IngredientItem } from '../../types/recipe.types';

interface HeroIngredientRowProps {
  item: IngredientItem;
  isChecked: boolean;
  onToggle: (id: string) => void;
}

export function HeroIngredientRow({ item, isChecked, onToggle }: HeroIngredientRowProps) {
  const rowSurface = item.isSwapped ? 'border-caramel-brand bg-butter' : 'border-stone bg-canvas';
  const checkboxClass = isChecked
    ? 'border-olive-action bg-olive-action text-butter'
    : 'border-olive-brand bg-canvas text-transparent';

  return (
    <li>
      <button
        type="button"
        onClick={() => onToggle(item.id)}
        aria-pressed={isChecked}
        className={`focus-ring-aaa flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors duration-300 ease-editorial active:scale-[0.98] ${rowSurface}`}
      >
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-300 ease-editorial ${checkboxClass}`}
          >
            <Check size={14} weight="bold" />
          </span>
          <span className={`body-5 ${isChecked ? 'text-ink-secondary line-through' : 'text-ink-primary'}`}>
            {item.name}
          </span>
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {item.isSwapped && (
            <span className="caption-3 rounded-md border border-caramel-brand bg-canvas px-2 py-0.5 text-caramel-ink">
              Cserélve
            </span>
          )}
          <span className="body-4 tabular-nums text-ink-primary">
            {item.amount} {item.unit}
          </span>
        </span>
      </button>
    </li>
  );
}
