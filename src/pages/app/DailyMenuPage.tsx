import { CalendarBlank, Clock, Star } from '@phosphor-icons/react';
import { DIETARY_LABELS, type DietaryTag } from '../../types/recipe.types';
import { useDailyMenu } from '../../hooks/useDailyMenu';
import { SkeletonBlock } from '../../components/common/SkeletonBlock';
import { BasilLeavesSketch, OliveBranchSketch } from '../../components/common/BotanicalArtwork';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';

const SLOT_TITLES: Record<'breakfast' | 'lunch' | 'dinner', string> = {
  breakfast: 'Reggeli',
  lunch: 'Ebéd',
  dinner: 'Vacsora',
};

interface DailyMenuPageProps {
  userDefaultDiets: DietaryTag[];
  onOpenRecipe: (recipeId: string) => void;
}

function DailyMenuSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div key={item} className="flex gap-4 rounded-2xl border border-stone bg-card p-4">
          <SkeletonBlock className="h-28 w-28 shrink-0" />
          <div className="flex-1 space-y-3">
            <SkeletonBlock className="h-6 w-32" />
            <SkeletonBlock className="h-5 w-3/4" />
            <SkeletonBlock className="h-4 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DailyMenuPage({ userDefaultDiets, onOpenRecipe }: DailyMenuPageProps) {
  const daily = useDailyMenu();

  return (
    <section aria-labelledby="napi-menu-cim" className="relative space-y-8">
      <BasilLeavesSketch className="pointer-events-none absolute top-0 -right-4 hidden h-32 w-32 sm:block" />
      <OliveBranchSketch className="pointer-events-none absolute bottom-4 -left-6 hidden h-36 w-36 lg:block" />

      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 id="napi-menu-cim" className="heading-2 text-ink-primary">
            Napi Menü
          </h1>
          <p className="body-5 max-w-[540px] text-ink-secondary">
            A mai napra kisorsolt reggeli, ebéd és vacsora a legjobban értékelt receptekből.
          </p>
        </div>

        <span className="body-4 inline-flex items-center gap-2 rounded-full border border-stone bg-card px-4 py-2.5 text-ink-primary">
          <CalendarBlank size={18} weight="regular" aria-hidden="true" className="text-olive-action" />
          <span>Mai ajánlat · {daily.formattedDate}</span>
        </span>
      </header>

      {daily.isLoading ? (
        <DailyMenuSkeleton />
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          {daily.slots.map((entry) => (
            <article
              key={entry.slotKey}
              className="overflow-hidden rounded-2xl border border-olive-brand/45 bg-canvas transition-colors duration-300 ease-editorial hover:border-olive-action"
            >
              <button
                type="button"
                onClick={() => onOpenRecipe(entry.recipe.id)}
                className="focus-ring-aaa flex w-full items-stretch text-left"
              >
                <div className="w-32 shrink-0 bg-card sm:w-44">
                  <img
                    src={entry.recipe.imageUrl ?? FALLBACK_IMAGE}
                    alt={entry.recipe.imageAlt ?? entry.recipe.title}
                    loading="lazy"
                    className="h-full min-h-[128px] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-4 sm:p-5">
                  <div className="space-y-1">
                    <h2 className="heading-5 text-ink-primary">
                      {SLOT_TITLES[entry.slotKey]}
                    </h2>
                    <div className="flex items-center gap-0.5 text-caramel-brand" aria-hidden="true">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={14} weight="fill" />
                      ))}
                    </div>
                    <p className="body-4 text-ink-primary">{entry.recipe.title}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="caption-3 inline-flex items-center gap-1 text-ink-secondary">
                      <Clock size={14} weight="regular" aria-hidden="true" className="text-olive-action" />
                      {entry.recipe.prepMinutes} perc
                    </span>
                    {entry.recipe.availableVariations.slice(0, 2).map((diet) => (
                      <span
                        key={diet}
                        className={`caption-4 rounded-full border px-2 py-0.5 ${
                          userDefaultDiets.includes(diet)
                            ? 'border-caramel-brand bg-butter text-ink-primary'
                            : 'border-stone bg-card text-ink-secondary'
                        }`}
                      >
                        {DIETARY_LABELS[diet]}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
