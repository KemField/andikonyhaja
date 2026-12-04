import { Plus, Trash } from '@phosphor-icons/react';
import type { DraftIngredient } from '../../../types/recipeForm.types';

const INPUT_CLASS =
  'body-5 focus-ring-aaa min-h-[48px] w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-ink-primary placeholder:text-ink-secondary';

interface IngredientsEditorProps {
  ingredients: DraftIngredient[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, field: keyof DraftIngredient, value: string) => void;
}

export function IngredientsEditor({
  ingredients,
  onAdd,
  onRemove,
  onUpdate,
}: IngredientsEditorProps) {
  return (
    <fieldset className="space-y-4 rounded-3xl border border-stone bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <legend className="heading-5 text-ink-primary">Alaprecept hozzávalói</legend>
        <button
          type="button"
          onClick={onAdd}
          className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone bg-canvas px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
        >
          <Plus size={18} weight="bold" aria-hidden="true" className="text-olive-action" />
          <span>Új hozzávaló</span>
        </button>
      </div>

      <div className="space-y-3">
        {ingredients.map((item, index) => (
          <div key={item.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <label htmlFor={`ing-name-${item.id}`} className="sr-only">
                {index + 1}. hozzávaló neve
              </label>
              <input
                id={`ing-name-${item.id}`}
                type="text"
                required
                value={item.name}
                onChange={(e) => onUpdate(item.id, 'name', e.target.value)}
                placeholder="Hozzávaló neve (pl. Búzaliszt)"
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`ing-amount-${item.id}`} className="sr-only">
                Mennyiség
              </label>
              <input
                id={`ing-amount-${item.id}`}
                type="text"
                inputMode="decimal"
                required
                value={item.amount}
                onChange={(e) => onUpdate(item.id, 'amount', e.target.value)}
                placeholder="200"
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-3">
              <label htmlFor={`ing-unit-${item.id}`} className="sr-only">
                Mértékegység
              </label>
              <input
                id={`ing-unit-${item.id}`}
                type="text"
                required
                value={item.unit}
                onChange={(e) => onUpdate(item.id, 'unit', e.target.value)}
                placeholder="g / ml / db"
                className={INPUT_CLASS}
              />
            </div>
            <div className="sm:col-span-1">
              <button
                type="button"
                onClick={() => onRemove(item.id)}
                disabled={ingredients.length <= 1}
                aria-label={`${index + 1}. hozzávaló törlése`}
                className="focus-ring-aaa flex h-12 w-full items-center justify-center rounded-xl border border-stone bg-canvas text-ink-primary hover:bg-danger-bg hover:text-danger-ink disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash size={18} weight="regular" aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
