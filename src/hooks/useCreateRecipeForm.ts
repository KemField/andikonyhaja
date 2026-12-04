import { useState, useCallback, type FormEvent } from 'react';
import type { DietaryTag, IngredientItem, RecipeStep } from '../types/recipe.types';
import type {
  DraftIngredient,
  DraftStep,
  DraftVariation,
  RecipeFormState,
} from '../types/recipeForm.types';
import { createRecipe } from '../services/api/recipeService';
import type { RecipeSubmissionInput } from '../services/security/schemas';

const MAX_INGREDIENTS = 30;
const MAX_STEPS = 20;

function createUid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function createInitialFormState(): RecipeFormState {
  return {
    title: '',
    subtitle: '',
    category: 'lunch',
    prepMinutes: '25',
    baseServings: '2',
    isPublic: true,
    videoEmbedUrl: '',
    ingredients: [{ id: 'ing-1', name: '', amount: '100', unit: 'g' }],
    steps: [{ id: 'step-1', instruction: '', timerMinutes: '' }],
    availableVariations: [],
    variations: {},
  };
}

function toNumberIngredients(list: DraftIngredient[]): IngredientItem[] {
  return list.map((item) => ({
    id: item.id,
    name: item.name,
    amount: Number(item.amount.replace(',', '.')),
    unit: item.unit,
    isSwapped: item.isSwapped,
  }));
}

function toNumericSteps(list: DraftStep[]): RecipeStep[] {
  return list.map((step) => {
    const parsedTimer = step.timerMinutes.trim() ? Number(step.timerMinutes) : undefined;
    return {
      id: step.id,
      instruction: step.instruction,
      timerMinutes: parsedTimer,
    };
  });
}

function buildSubmissionPayload(form: RecipeFormState): RecipeSubmissionInput {
  const variationsPayload: RecipeSubmissionInput['variations'] = {};
  for (const diet of form.availableVariations) {
    const draft = form.variations[diet];
    if (!draft) continue;
    variationsPayload[diet] = {
      chefNote: draft.chefNote,
      ingredients: toNumberIngredients(draft.ingredients),
    };
  }
  return {
    title: form.title,
    subtitle: form.subtitle,
    category: form.category,
    prepMinutes: Number(form.prepMinutes),
    baseServings: Number(form.baseServings),
    isPublic: form.isPublic,
    videoEmbedUrl: form.videoEmbedUrl.trim() || undefined,
    ingredients: toNumberIngredients(form.ingredients),
    steps: toNumericSteps(form.steps),
    availableVariations: form.availableVariations,
    variations: variationsPayload,
  };
}

export function useCreateRecipeForm() {
  const [form, setForm] = useState<RecipeFormState>(createInitialFormState);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [createdRecipeId, setCreatedRecipeId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const updateBasicField = useCallback(
    <K extends keyof RecipeFormState>(field: K, value: RecipeFormState[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      setErrorMessage('');
    },
    []
  );

  const addIngredient = useCallback(() => {
    setForm((prev) => {
      if (prev.ingredients.length >= MAX_INGREDIENTS) return prev;
      return {
        ...prev,
        ingredients: [...prev.ingredients, { id: createUid('ing'), name: '', amount: '', unit: 'g' }],
      };
    });
  }, []);

  const removeIngredient = useCallback((id: string) => {
    setForm((prev) => {
      if (prev.ingredients.length <= 1) return prev;
      return { ...prev, ingredients: prev.ingredients.filter((item) => item.id !== id) };
    });
  }, []);

  const updateIngredient = useCallback(
    (id: string, field: keyof DraftIngredient, value: string) => {
      setForm((prev) => ({
        ...prev,
        ingredients: prev.ingredients.map((item) =>
          item.id === id ? { ...item, [field]: value } : item
        ),
      }));
    },
    []
  );

  const addStep = useCallback(() => {
    setForm((prev) => {
      if (prev.steps.length >= MAX_STEPS) return prev;
      return {
        ...prev,
        steps: [...prev.steps, { id: createUid('step'), instruction: '', timerMinutes: '' }],
      };
    });
  }, []);

  const removeStep = useCallback((id: string) => {
    setForm((prev) => {
      if (prev.steps.length <= 1) return prev;
      return { ...prev, steps: prev.steps.filter((step) => step.id !== id) };
    });
  }, []);

  const updateStep = useCallback((id: string, field: keyof DraftStep, value: string) => {
    setForm((prev) => ({
      ...prev,
      steps: prev.steps.map((step) => (step.id === id ? { ...step, [field]: value } : step)),
    }));
  }, []);

  const toggleVariation = useCallback((diet: DietaryTag) => {
    setForm((prev) => {
      const exists = prev.availableVariations.includes(diet);
      if (exists) {
        const nextVariations = { ...prev.variations };
        delete nextVariations[diet];
        return {
          ...prev,
          availableVariations: prev.availableVariations.filter((item) => item !== diet),
          variations: nextVariations,
        };
      }
      const clonedIngredients: DraftIngredient[] = prev.ingredients.map((item) => ({
        ...item,
        isSwapped: false,
      }));
      return {
        ...prev,
        availableVariations: [...prev.availableVariations, diet],
        variations: {
          ...prev.variations,
          [diet]: { chefNote: '', ingredients: clonedIngredients },
        },
      };
    });
  }, []);

  const updateVariationNote = useCallback((diet: DietaryTag, chefNote: string) => {
    setForm((prev) => {
      const existing = prev.variations[diet];
      if (!existing) return prev;
      return {
        ...prev,
        variations: { ...prev.variations, [diet]: { ...existing, chefNote } },
      };
    });
  }, []);

  const updateVariationIngredient = useCallback(
    (diet: DietaryTag, ingredientId: string, patch: Partial<DraftIngredient>) => {
      setForm((prev) => {
        const existing: DraftVariation | undefined = prev.variations[diet];
        if (!existing) return prev;
        const updated = existing.ingredients.map((item) =>
          item.id === ingredientId ? { ...item, ...patch } : item
        );
        return {
          ...prev,
          variations: { ...prev.variations, [diet]: { ...existing, ingredients: updated } },
        };
      });
    },
    []
  );

  const handleResetForm = useCallback(() => {
    setForm(createInitialFormState());
    setErrorMessage('');
    setCreatedRecipeId(null);
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent) => {
      event.preventDefault();
      setIsSubmitting(true);
      setErrorMessage('');
      const result = await createRecipe(buildSubmissionPayload(form));
      setIsSubmitting(false);
      if (!result.ok) {
        setErrorMessage(result.errorMessage);
        return;
      }
      setCreatedRecipeId(result.recipe.id);
    },
    [form]
  );

  return {
    form,
    errorMessage,
    createdRecipeId,
    isSubmitting,
    updateBasicField,
    addIngredient,
    removeIngredient,
    updateIngredient,
    addStep,
    removeStep,
    updateStep,
    toggleVariation,
    updateVariationNote,
    updateVariationIngredient,
    handleResetForm,
    handleSubmit,
  };
}
