import { Check, Leaf } from '@phosphor-icons/react';
import { DIETARY_LABELS, type DietaryTag } from '../../../types/recipe.types';
import { ALL_DIETARY_TAGS } from '../../../hooks/useUserDietPreferences';
import type { DraftIngredient, DraftVariation } from '../../../types/recipeForm.types';

const INPUT_CLASS =
  'body-5 focus-ring-aaa min-h-[48px] w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-ink-primary placeholder:text-ink-secondary';

interface DietaryVariationsEditorProps {
  availableVariations: DietaryTag[];
  variations: Partial<Record<DietaryTag, DraftVariation>>;
  onToggleVariation: (diet: DietaryTag) => void;
  onUpdateNote: (diet: DietaryTag, note: string) => void;
  onUpdateIngredient: (
    diet: DietaryTag,
    ingredientId: string,
    patch: Partial<DraftIngredient>
  ) => void;
}

function VariationPanel({
  diet,
  variation,
  onUpdateNote,
  onUpdateIngredient,
}: {
  diet: DietaryTag;
  variation: DraftVariation;
  onUpdateNote: (diet: DietaryTag, note: string) => void;
  onUpdateIngredient: (
    diet: DietaryTag,
    ingredientId: string,
    patch: Partial<DraftIngredient>
  ) => void;
}) {
  return (
    <div className="space-y-4 rounded-2xl border border-caramel-brand bg-butter/70 p-4 md:p-5">
      <div className="flex items-center gap-2 text-ink-primary">
        <Leaf size={20} weight="fill" aria-hidden="true" className="text-olive-action" />
        <h3 className="heading-6">{DIETARY_LABELS[diet]} kézi variáció</h3>
      </div>

      <div className="space-y-1">
        <label htmlFor={`note-${diet}`} className="title-4 block text-ink-primary">
          Séf megjegyzése ehhez az étrendhez
        </label>
        <input
          id={`note-${diet}`}
          type="text"
          required
          maxLength={320}
          value={variation.chefNote}
          onChange={(e) => onUpdateNote(diet, e.target.value)}
          placeholder="Mire figyelj a csere során (pl. sütési idő vagy folyadék arány)?"
          className={INPUT_CLASS}
        />
      </div>

      <div className="space-y-2">
        <p className="caption-1 text-ink-secondary">
          Módosítsd a cserélendő alapanyagokat, és jelöld be a Cserélve gombot:
        </p>
        {variation.ingredients.map((item) => (
          <div key={item.id} className="grid grid-cols-1 gap-2 sm:grid-cols-12">
            <input
              type="text"
              aria-label={`${DIETARY_LABELS[diet]} hozzávaló név`}
              value={item.name}
              onChange={(e) => onUpdateIngredient(diet, item.id, { name: e.target.value })}
              className={`${INPUT_CLASS} sm:col-span-5`}
            />
            <input
              type="text"
              inputMode="decimal"
              aria-label="Mennyiség"
              value={item.amount}
              onChange={(e) => onUpdateIngredient(diet, item.id, { amount: e.target.value })}
              className={`${INPUT_CLASS} sm:col-span-2`}
            />
            <input
              type="text"
              aria-label="Mértékegység"
              value={item.unit}
              onChange={(e) => onUpdateIngredient(diet, item.id, { unit: e.target.value })}
              className={`${INPUT_CLASS} sm:col-span-2`}
            />
            <button
              type="button"
              aria-pressed={Boolean(item.isSwapped)}
              onClick={() => onUpdateIngredient(diet, item.id, { isSwapped: !item.isSwapped })}
              className={`button-sm focus-ring-aaa min-h-[48px] rounded-xl border px-3 py-2 sm:col-span-3 ${
                item.isSwapped
                  ? 'border-olive-action bg-olive-action text-butter'
                  : 'border-stone bg-canvas text-ink-primary hover:bg-card'
              }`}
            >
              {item.isSwapped ? 'Cserélve' : 'Jelölés cserének'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DietaryVariationsEditor({
  availableVariations,
  variations,
  onToggleVariation,
  onUpdateNote,
  onUpdateIngredient,
}: DietaryVariationsEditorProps) {
  return (
    <fieldset className="space-y-5 rounded-3xl border border-stone bg-card p-6">
      <div className="space-y-1">
        <legend className="heading-5 text-ink-primary">Kézi mentes variációk</legend>
        <p className="body-6 text-ink-secondary">
          Csak azokat az étrendeket kapcsold be, amelyekhez megadod a kipróbált cseréket.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_DIETARY_TAGS.map((diet) => {
          const isEnabled = availableVariations.includes(diet);
          return (
            <button
              key={diet}
              type="button"
              aria-pressed={isEnabled}
              onClick={() => onToggleVariation(diet)}
              className={`button-sm focus-ring-aaa flex min-h-[52px] items-center justify-between gap-2 rounded-xl border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
                isEnabled
                  ? 'border-caramel-brand bg-butter text-ink-primary'
                  : 'border-stone bg-canvas text-ink-secondary hover:bg-butter/60 hover:text-ink-primary'
              }`}
            >
              <span>{DIETARY_LABELS[diet]}</span>
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                  isEnabled
                    ? 'border-olive-action bg-olive-action text-butter'
                    : 'border-stone bg-card text-transparent'
                }`}
              >
                <Check size={14} weight="bold" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        {availableVariations.map((diet) => {
          const variation = variations[diet];
          if (!variation) return null;
          return (
            <VariationPanel
              key={diet}
              diet={diet}
              variation={variation}
              onUpdateNote={onUpdateNote}
              onUpdateIngredient={onUpdateIngredient}
            />
          );
        })}
      </div>
    </fieldset>
  );
}
