import { motion } from 'framer-motion';
import { CheckCircle, FloppyDisk } from '@phosphor-icons/react';
import { useCreateRecipeForm } from '../../hooks/useCreateRecipeForm';
import { AccessibleErrorMessage } from '../../components/common/AccessibleErrorMessage';
import { RecipeBasicsFields } from '../../components/recipe/form/RecipeBasicsFields';
import { IngredientsEditor } from '../../components/recipe/form/IngredientsEditor';
import { StepsEditor } from '../../components/recipe/form/StepsEditor';
import { DietaryVariationsEditor } from '../../components/recipe/form/DietaryVariationsEditor';

const ERROR_SHAKE_VARIANT = {
  idle: { x: 0 },
  error: {
    x: [0, -10, 10, -6, 6, 0],
    transition: { type: 'spring' as const, stiffness: 520, damping: 24 },
  },
};

interface CreateRecipePageProps {
  onOpenRecipe: (recipeId: string) => void;
}

function RecipeCreatedBanner({
  recipeId,
  onOpenRecipe,
  onReset,
}: {
  recipeId: string;
  onOpenRecipe: (id: string) => void;
  onReset: () => void;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-4 rounded-3xl border border-caramel-brand bg-butter p-6"
    >
      <div className="flex items-start gap-3">
        <CheckCircle size={24} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
        <div className="space-y-1">
          <h2 className="heading-5 text-ink-primary">A recept sikeresen elmentve</h2>
          <p className="body-5 text-ink-secondary">
            A recepted és a megadott mentes variációk máris megnyithatók a konyhádban.
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onOpenRecipe(recipeId)}
          className="button-sm focus-ring-aaa min-h-[48px] rounded-xl bg-olive-action px-5 py-2 text-butter hover:bg-olive-hover active:scale-[0.98]"
        >
          Recept megnyitása
        </button>
        <button
          type="button"
          onClick={onReset}
          className="button-sm focus-ring-aaa min-h-[48px] rounded-xl border border-stone bg-canvas px-5 py-2 text-ink-primary hover:bg-card active:scale-[0.98]"
        >
          Újabb recept feltöltése
        </button>
      </div>
    </div>
  );
}

export function CreateRecipePage({ onOpenRecipe }: CreateRecipePageProps) {
  const editor = useCreateRecipeForm();

  return (
    <section aria-labelledby="uj-recept-cim" className="mx-auto max-w-4xl space-y-8">
      <header className="space-y-3">
        <p className="caption-3 text-caramel-ink uppercase tracking-wide">
          Saját konyhai gyűjtemény
        </p>
        <h1 id="uj-recept-cim" className="heading-2 text-ink-primary">
          Új recept feltöltése
        </h1>
        <p className="body-3 max-w-[680px] text-ink-secondary">
          Add meg az alapreceptet, majd kapcsold be azokat a mentes variációkat,
          amelyekhez kipróbált alapanyag cserét is rögzítesz.
        </p>
      </header>

      {editor.createdRecipeId ? (
        <RecipeCreatedBanner
          recipeId={editor.createdRecipeId}
          onOpenRecipe={onOpenRecipe}
          onReset={editor.handleResetForm}
        />
      ) : (
        <form onSubmit={editor.handleSubmit} noValidate className="space-y-6">
          <RecipeBasicsFields form={editor.form} onUpdate={editor.updateBasicField} />
          <IngredientsEditor
            ingredients={editor.form.ingredients}
            onAdd={editor.addIngredient}
            onRemove={editor.removeIngredient}
            onUpdate={editor.updateIngredient}
          />
          <StepsEditor
            steps={editor.form.steps}
            onAdd={editor.addStep}
            onRemove={editor.removeStep}
            onUpdate={editor.updateStep}
          />
          <DietaryVariationsEditor
            availableVariations={editor.form.availableVariations}
            variations={editor.form.variations}
            onToggleVariation={editor.toggleVariation}
            onUpdateNote={editor.updateVariationNote}
            onUpdateIngredient={editor.updateVariationIngredient}
          />

          <motion.div
            variants={ERROR_SHAKE_VARIANT}
            animate={editor.errorMessage ? 'error' : 'idle'}
          >
            <AccessibleErrorMessage id="recept-urlap-hiba" message={editor.errorMessage} />
          </motion.div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={editor.handleResetForm}
              className="button-sm focus-ring-aaa min-h-[48px] rounded-xl border border-stone bg-card px-5 py-2 text-ink-primary hover:bg-butter active:scale-[0.98]"
            >
              Űrlap kiürítése
            </button>
            <button
              type="submit"
              disabled={editor.isSubmitting}
              className="button-md focus-ring-aaa inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-olive-action px-6 py-3 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98] disabled:opacity-50"
            >
              <FloppyDisk size={20} weight="bold" aria-hidden="true" />
              <span>{editor.isSubmitting ? 'Mentés folyamatban...' : 'Recept mentése'}</span>
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
