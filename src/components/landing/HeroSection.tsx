import { motion } from 'framer-motion';
import { Clock, Leaf } from '@phosphor-icons/react';
import { HERO_PREVIEW_RECIPE } from '../../data/heroPreviewRecipe';
import { useDietaryRecipe } from '../../hooks/useDietaryRecipe';
import { DIETARY_LABELS, type ActiveDietOption } from '../../types/recipe.types';
import {
  BasilLeavesSketch,
  GarlicBulbSketch,
  OliveBranchSketch,
} from '../common/BotanicalArtwork';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const HERO_DIET_TABS: ActiveDietOption[] = ['standard', 'glutenFree', 'lactoseFree'];

interface HeroSectionProps {
  onOpenDiscover: () => void;
  onOpenPreviewRecipe: () => void;
}

export function HeroSection({ onOpenDiscover, onOpenPreviewRecipe }: HeroSectionProps) {
  const preview = useDietaryRecipe(HERO_PREVIEW_RECIPE, []);

  return (
    <section
      id="hero-szekcio"
      aria-labelledby="hero-cim"
      className="relative mx-auto max-w-6xl overflow-hidden px-4 pt-10 pb-16 md:px-8 md:pt-14 md:pb-20"
    >
      <BasilLeavesSketch className="pointer-events-none absolute top-4 -left-8 hidden h-36 w-36 lg:block" />
      <OliveBranchSketch className="pointer-events-none absolute -right-6 bottom-6 hidden h-44 w-44 lg:block" />

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="space-y-6 lg:col-span-6"
        >
          <h1 id="hero-cim" className="heading-1 hero-heading-gradient max-w-[680px]">
            Egyetlen recept,
            <br />
            minden asztalra szabva.
          </h1>

          <p className="body-2 max-w-[540px] text-ink-secondary">
            Kézzel összeállított, olaszos hangulatú mentes receptek, amelyek egyetlen
            érintéssel igazodnak az asztalnál ülők étrendjéhez.
          </p>

          <div
            id="elo-elonezet"
            role="tablist"
            aria-label="Mentes recept előnézet váltó"
            className="flex flex-wrap gap-2"
          >
            {HERO_DIET_TABS.map((diet) => {
              const isSelected = preview.activeDiet === diet;
              return (
                <button
                  key={diet}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => preview.handleSelectDiet(diet)}
                  className={`button-sm focus-ring-aaa min-h-[48px] rounded-full border px-5 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
                    isSelected
                      ? 'border-olive-action bg-olive-action text-butter'
                      : 'border-caramel-brand/60 bg-canvas text-ink-primary hover:bg-butter'
                  }`}
                >
                  {DIETARY_LABELS[diet]}
                </button>
              );
            })}
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenDiscover}
              className="button-md focus-ring-aaa inline-flex min-h-[48px] items-center justify-center rounded-full bg-olive-brand px-7 py-3 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-action active:scale-[0.98]"
            >
              Receptek felfedezése
            </button>
          </div>

          <div className="rounded-2xl border border-stone bg-card/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="title-4 text-ink-primary">{HERO_PREVIEW_RECIPE.title}</p>
              <button
                type="button"
                onClick={onOpenPreviewRecipe}
                className="caption-3 focus-ring-aaa rounded-lg px-2 py-1 text-caramel-ink underline-offset-2 hover:underline"
              >
                Teljes recept
              </button>
            </div>
            <ul className="mt-2 flex flex-wrap gap-2" aria-live="polite">
              {preview.scaledIngredients.slice(0, 4).map((item) => (
                <li
                  key={item.id}
                  className={`caption-4 rounded-lg border px-2.5 py-1 ${
                    item.isSwapped
                      ? 'border-caramel-brand bg-butter text-ink-primary'
                      : 'border-stone bg-canvas text-ink-secondary'
                  }`}
                >
                  {item.amount} {item.unit} {item.name}
                </li>
              ))}
            </ul>
            {preview.dietNote && (
              <p className="caption-2 mt-2 flex items-start gap-2 text-ink-secondary">
                <Leaf size={16} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
                <span>{preview.dietNote}</span>
              </p>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-y-4 right-0 left-12 rounded-3xl bg-caramel-brand/25"
            />
            <GarlicBulbSketch className="absolute -top-6 left-2 h-24 w-24" />
            <div className="relative p-4 md:p-6">
              <div className="relative overflow-hidden rounded-3xl border border-stone bg-card">
                <img
                  src={HERO_PREVIEW_RECIPE.imageUrl}
                  alt={HERO_PREVIEW_RECIPE.imageAlt ?? HERO_PREVIEW_RECIPE.title}
                  className="aspect-square w-full object-cover"
                />
                <span className="caption-3 absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-canvas/95 px-3 py-1.5 text-ink-primary">
                  <Clock size={14} weight="regular" aria-hidden="true" className="text-olive-action" />
                  {HERO_PREVIEW_RECIPE.prepMinutes} perc
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
