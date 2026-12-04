import { Globe, LockSimple } from '@phosphor-icons/react';
import type { MealCategory } from '../../../types/recipe.types';
import type { RecipeFormState } from '../../../types/recipeForm.types';

const CATEGORY_OPTIONS: { value: MealCategory; label: string }[] = [
  { value: 'breakfast', label: 'Reggeli' },
  { value: 'lunch', label: 'Ebéd' },
  { value: 'dinner', label: 'Vacsora' },
  { value: 'dessert', label: 'Desszert' },
];

const INPUT_CLASS =
  'body-3 focus-ring-aaa min-h-[48px] w-full rounded-xl border border-stone bg-canvas px-4 py-2 text-ink-primary placeholder:text-ink-secondary';

interface RecipeBasicsFieldsProps {
  form: RecipeFormState;
  onUpdate: <K extends keyof RecipeFormState>(field: K, value: RecipeFormState[K]) => void;
}

function VisibilityToggle({
  isPublic,
  onChange,
}: {
  isPublic: boolean;
  onChange: (nextValue: boolean) => void;
}) {
  return (
    <div role="group" aria-label="Recept láthatósága" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <button
        type="button"
        onClick={() => onChange(true)}
        aria-pressed={isPublic}
        className={`button-sm focus-ring-aaa flex min-h-[52px] items-center justify-center gap-2 rounded-xl border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
          isPublic
            ? 'border-olive-action bg-olive-action text-butter'
            : 'border-stone bg-canvas text-ink-primary hover:bg-butter'
        }`}
      >
        <Globe size={18} weight="regular" aria-hidden="true" />
        <span>Publikus recept</span>
      </button>
      <button
        type="button"
        onClick={() => onChange(false)}
        aria-pressed={!isPublic}
        className={`button-sm focus-ring-aaa flex min-h-[52px] items-center justify-center gap-2 rounded-xl border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
          !isPublic
            ? 'border-olive-action bg-olive-action text-butter'
            : 'border-stone bg-canvas text-ink-primary hover:bg-butter'
        }`}
      >
        <LockSimple size={18} weight="regular" aria-hidden="true" />
        <span>Privát családi recept</span>
      </button>
    </div>
  );
}

export function RecipeBasicsFields({ form, onUpdate }: RecipeBasicsFieldsProps) {
  return (
    <fieldset className="space-y-5 rounded-3xl border border-stone bg-card p-6">
      <legend className="heading-5 text-ink-primary">Alapadatok és láthatóság</legend>

      <div className="space-y-2">
        <label htmlFor="recept-cim" className="title-4 block text-ink-primary">
          Recept címe
        </label>
        <input
          id="recept-cim"
          type="text"
          required
          maxLength={120}
          value={form.title}
          onChange={(e) => onUpdate('title', e.target.value)}
          placeholder="Például: Bazsalikomos cukkinikrémleves pirított magvakkal"
          className={INPUT_CLASS}
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="recept-leiras" className="title-4 block text-ink-primary">
          Rövid kedvcsináló leírás
        </label>
        <input
          id="recept-leiras"
          type="text"
          required
          maxLength={240}
          value={form.subtitle}
          onChange={(e) => onUpdate('subtitle', e.target.value)}
          placeholder="Egy rövid mondat az ízvilágról vagy az alkalomról"
          className={INPUT_CLASS}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <label htmlFor="recept-kategoria" className="title-4 block text-ink-primary">
            Étkezés típusa
          </label>
          <select
            id="recept-kategoria"
            value={form.category}
            onChange={(e) => onUpdate('category', e.target.value as MealCategory)}
            className={INPUT_CLASS}
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="recept-ido" className="title-4 block text-ink-primary">
            Elkészítési idő (perc)
          </label>
          <input
            id="recept-ido"
            type="number"
            min={1}
            max={720}
            required
            value={form.prepMinutes}
            onChange={(e) => onUpdate('prepMinutes', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="recept-adag" className="title-4 block text-ink-primary">
            Alap adagszám (1 és 12 között)
          </label>
          <input
            id="recept-adag"
            type="number"
            min={1}
            max={12}
            required
            value={form.baseServings}
            onChange={(e) => onUpdate('baseServings', e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="recept-video" className="title-4 block text-ink-primary">
          Opcionális YouTube vagy Vimeo beágyazási link
        </label>
        <input
          id="recept-video"
          type="url"
          value={form.videoEmbedUrl}
          onChange={(e) => onUpdate('videoEmbedUrl', e.target.value)}
          placeholder="https://www.youtube-nocookie.com/embed/..."
          className={INPUT_CLASS}
        />
      </div>

      <div className="space-y-2">
        <p className="title-4 text-ink-primary">Láthatóság beállítása</p>
        <VisibilityToggle isPublic={form.isPublic} onChange={(val) => onUpdate('isPublic', val)} />
      </div>
    </fieldset>
  );
}
