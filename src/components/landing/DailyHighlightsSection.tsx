import { motion } from 'framer-motion';
import { Clock, Star } from '@phosphor-icons/react';
import { SAMPLE_RECIPES } from '../../data/sampleRecipes';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const PREVIEW_DAYS = ['H', 'K', 'Sze', 'Cs', 'P'];

interface DailyHighlightsSectionProps {
  onOpenRecipe: (recipeId: string) => void;
  onOpenPlanner: () => void;
}

export function DailyHighlightsSection({
  onOpenRecipe,
  onOpenPlanner,
}: DailyHighlightsSectionProps) {
  const featured = SAMPLE_RECIPES[1] ?? SAMPLE_RECIPES[0];
  const weekThumbs = SAMPLE_RECIPES.slice(0, 5);

  return (
    <section
      aria-labelledby="napi-kiemeltek-cim"
      className="mx-auto max-w-6xl px-4 pb-16 md:px-8 md:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="space-y-6"
      >
        <h2 id="napi-kiemeltek-cim" className="heading-3 text-ink-primary">
          Napi Kiemeltek
        </h2>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="flex flex-col gap-5 rounded-3xl border border-stone bg-card p-5 sm:flex-row sm:items-center lg:col-span-6">
            <div className="relative shrink-0 overflow-hidden rounded-2xl border border-stone sm:w-44">
              <img
                src={featured.imageUrl}
                alt={featured.imageAlt ?? featured.title}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
              <span className="caption-4 absolute top-2.5 left-2.5 rounded-full bg-canvas/95 px-2.5 py-1 text-ink-primary">
                {featured.prepMinutes} perc
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <p className="caption-3 text-caramel-ink uppercase tracking-wide">A nap fogása</p>
                <h3 className="heading-5 text-ink-primary">{featured.title}</h3>
                <p className="body-6 text-ink-secondary">{featured.subtitle}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="caption-3 inline-flex items-center gap-1.5 rounded-full bg-olive-action px-3 py-1.5 text-butter">
                  <Clock size={14} weight="regular" aria-hidden="true" />
                  {featured.prepMinutes} perc
                </span>
                <button
                  type="button"
                  onClick={() => onOpenRecipe(featured.id)}
                  className="button-sm focus-ring-aaa inline-flex min-h-[48px] items-center gap-1 rounded-xl px-3 py-2 text-ink-primary hover:bg-butter"
                >
                  <Star size={16} weight="fill" aria-hidden="true" className="text-caramel-brand" />
                  <span>Megnyitás</span>
                </button>
              </div>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-5 rounded-3xl border border-stone bg-card p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="heading-5 text-ink-primary">Heti Kajaterv előnézet</h3>
              <button
                type="button"
                onClick={onOpenPlanner}
                className="button-sm focus-ring-aaa min-h-[48px] rounded-xl px-3 py-2 text-caramel-ink hover:bg-butter"
              >
                Tervező megnyitása
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {PREVIEW_DAYS.map((day, index) => {
                const dish = weekThumbs[index % weekThumbs.length];
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={onOpenPlanner}
                    className="focus-ring-aaa flex flex-col items-center gap-2 rounded-2xl border border-stone bg-canvas p-2 transition-colors duration-300 ease-editorial hover:border-olive-brand hover:bg-butter/60"
                  >
                    <span className="caption-3 text-ink-primary">{day}</span>
                    <img
                      src={dish.imageUrl}
                      alt={dish.imageAlt ?? dish.title}
                      loading="lazy"
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
}
