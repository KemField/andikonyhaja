import { MagnifyingGlass, FunnelSimple } from '@phosphor-icons/react';
import { DIETARY_LABELS, type DietaryTag } from '../../types/recipe.types';
import { ALL_DIETARY_TAGS } from '../../hooks/useUserDietPreferences';
import {
  useDiscoverRecipes,
  type DietFilterValue,
} from '../../hooks/useDiscoverRecipes';
import { RecipeSummaryCard } from '../../components/recipe/RecipeSummaryCard';
import { SkeletonBlock } from '../../components/common/SkeletonBlock';
import { OliveBranchSketch } from '../../components/common/BotanicalArtwork';

interface DiscoverPageProps {
  userDefaultDiets: DietaryTag[];
  onOpenRecipe: (recipeId: string) => void;
}

function DiscoverSkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
      {[1, 2, 3, 4].map((index) => (
        <div key={index} className="space-y-3 rounded-2xl border border-stone bg-card p-3">
          <SkeletonBlock className="aspect-square w-full" />
          <SkeletonBlock className="h-5 w-3/4" />
          <SkeletonBlock className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

function DietFilterRow({
  selectedDiet,
  onSelect,
}: {
  selectedDiet: DietFilterValue;
  onSelect: (value: DietFilterValue) => void;
}) {
  const options: DietFilterValue[] = ['all', ...ALL_DIETARY_TAGS];

  return (
    <div
      role="group"
      aria-label="Szűrés mentesség szerint"
      className="flex gap-2 overflow-x-auto pb-1"
    >
      {options.map((option, index) => {
        const isActive = selectedDiet === option;
        const label = option === 'all' ? 'Összes' : DIETARY_LABELS[option];
        const inactiveTone =
          index % 2 === 1
            ? 'border-caramel-brand/60 bg-caramel-brand/15 text-ink-primary hover:bg-caramel-brand/25'
            : 'border-olive-brand/40 bg-card text-ink-primary hover:bg-butter';

        return (
          <button
            key={option}
            type="button"
            onClick={() => onSelect(option)}
            aria-pressed={isActive}
            className={`button-sm focus-ring-aaa min-h-[44px] shrink-0 rounded-full border px-4 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${
              isActive ? 'border-olive-action bg-olive-action text-butter' : inactiveTone
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function DiscoverPage({ userDefaultDiets, onOpenRecipe }: DiscoverPageProps) {
  const discover = useDiscoverRecipes();

  return (
    <section aria-labelledby="felfedezes-cim" className="relative space-y-6">
      <OliveBranchSketch className="pointer-events-none absolute -top-4 -right-4 hidden h-32 w-32 sm:block" />

      <header className="space-y-2">
        <h1 id="felfedezes-cim" className="heading-2 text-ink-primary">
          Felfedezés
        </h1>
        <p className="body-5 max-w-[560px] text-ink-secondary">
          Kézzel ellenőrzött mentes receptek, tiszta fotókkal és pontos arányokkal.
        </p>
      </header>

      <div className="space-y-4">
        <label htmlFor="recept-kereso" className="sr-only">
          Keresés receptek között
        </label>
        <div className="relative max-w-xl">
          <MagnifyingGlass
            size={20}
            weight="regular"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-secondary"
          />
          <input
            id="recept-kereso"
            type="search"
            value={discover.searchQuery}
            onChange={(event) => discover.handleSearchChange(event.target.value)}
            placeholder="Inspirálódj, keress fogásra..."
            className="body-3 focus-ring-aaa min-h-[48px] w-full rounded-full border border-stone bg-canvas pr-4 pl-12 text-ink-primary placeholder:text-ink-secondary"
          />
        </div>
        <DietFilterRow selectedDiet={discover.selectedDiet} onSelect={discover.setSelectedDiet} />
      </div>

      {discover.isLoading ? (
        <DiscoverSkeletonGrid />
      ) : discover.filteredRecipes.length === 0 ? (
        <div className="space-y-4 rounded-3xl border border-stone bg-card p-8 text-center">
          <FunnelSimple size={28} weight="regular" aria-hidden="true" className="mx-auto text-olive-action" />
          <p className="heading-5 text-ink-primary">Nincs a szűrésnek megfelelő recept</p>
          <p className="body-5 mx-auto max-w-md text-ink-secondary">
            Próbálj más kulcsszót, vagy állítsd vissza a mentességi szűrőt.
          </p>
          <button
            type="button"
            onClick={discover.handleResetFilters}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-full bg-olive-action px-6 py-2 text-butter hover:bg-olive-hover active:scale-[0.98]"
          >
            Szűrők törlése
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {discover.filteredRecipes.map((recipe) => (
            <RecipeSummaryCard
              key={recipe.id}
              recipe={recipe}
              highlightedDiets={userDefaultDiets}
              onOpenRecipe={onOpenRecipe}
            />
          ))}
        </div>
      )}
    </section>
  );
}
