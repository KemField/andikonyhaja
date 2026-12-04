import { motion } from 'framer-motion';
import { DotsSixVertical, Plus, Trash } from '@phosphor-icons/react';
import { DIETARY_LABELS, type Recipe } from '../../types/recipe.types';
import {
  MEAL_SLOT_LABELS,
  WEEKDAY_OPTIONS,
  type PendingMealDraft,
  type PlannedMealEntry,
  type WeekdayKey,
} from '../../types/mealPlan.types';

const FALLBACK_IMAGE = './images/recipes/hero-pasta.jpg';
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const MEAL_SLOTS: PlannedMealEntry['slot'][] = ['breakfast', 'lunch', 'dinner'];
const SHORT_DAYS: Record<WeekdayKey, string> = {
  monday: 'H',
  tuesday: 'K',
  wednesday: 'Sze',
  thursday: 'Cs',
  friday: 'P',
  saturday: 'Szo',
  sunday: 'V',
};

interface WeeklyDropBoardProps {
  entries: PlannedMealEntry[];
  recipes: Recipe[];
  activeDraft: PendingMealDraft | null;
  dragOverKey: string | null;
  isDragging: boolean;
  onDragOverKey: (key: string | null) => void;
  onStartDragExisting: (entryId: string) => void;
  onDragEnd: () => void;
  onDropOnSlot: (day: WeekdayKey, slot: PlannedMealEntry['slot']) => void;
  onTapSlot: (day: WeekdayKey, slot: PlannedMealEntry['slot']) => void;
  onRemoveEntry: (entryId: string) => void;
  onOpenRecipe: (recipeId: string) => void;
}

function PlannedMealChip({
  entry,
  imageUrl,
  onStartDrag,
  onDragEnd,
  onRemove,
  onOpen,
}: {
  entry: PlannedMealEntry;
  imageUrl: string;
  onStartDrag: () => void;
  onDragEnd: () => void;
  onRemove: () => void;
  onOpen: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
      draggable
      onDragStart={(event) => {
        const dragEvent = event as unknown as React.DragEvent<HTMLDivElement>;
        if (dragEvent.dataTransfer) {
          dragEvent.dataTransfer.effectAllowed = 'move';
          dragEvent.dataTransfer.setData('text/plain', entry.id);
        }
        onStartDrag();
      }}
      onDragEnd={onDragEnd}
      className="flex w-full cursor-grab items-center justify-between gap-2 overflow-hidden rounded-xl border border-olive-brand/40 bg-canvas p-2.5 transition-colors duration-300 ease-editorial hover:border-olive-action active:cursor-grabbing"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden">
        <DotsSixVertical size={16} weight="bold" aria-hidden="true" className="shrink-0 text-olive-brand" />
        <img
          src={imageUrl}
          alt={entry.recipeTitle}
          className="h-10 w-10 shrink-0 rounded-lg border border-stone object-cover"
        />
        <div className="min-w-0 flex-1">
          <button
            type="button"
            onClick={onOpen}
            className="caption-1 focus-ring-aaa line-clamp-2 w-full break-words rounded text-left font-semibold leading-snug text-ink-primary hover:underline"
          >
            {entry.recipeTitle}
          </button>
          <p className="caption-5 truncate text-ink-secondary">
            {DIETARY_LABELS[entry.selectedDiet]} · {entry.servings} adag
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`${entry.recipeTitle} eltávolítása`}
        className="focus-ring-aaa flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-ink-secondary hover:bg-danger-bg hover:text-danger-ink"
      >
        <Trash size={16} weight="regular" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

function WeekOverviewStrip({
  entries,
  recipeMap,
  onOpenRecipe,
}: {
  entries: PlannedMealEntry[];
  recipeMap: Map<string, Recipe>;
  onOpenRecipe: (recipeId: string) => void;
}) {
  return (
    <div className="rounded-3xl border border-stone bg-card p-4">
      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {WEEKDAY_OPTIONS.map((day) => {
          const dayEntries = entries.filter((entry) => entry.day === day.key);
          return (
            <div key={day.key} className="flex flex-col items-center gap-2 border-r border-stone/60 px-1 last:border-r-0">
              <span className="body-4 font-serif text-ink-primary">{SHORT_DAYS[day.key]}</span>
              {dayEntries.length === 0 ? (
                <span className="flex aspect-square w-full max-w-[42px] rounded-xl border border-dashed border-stone bg-canvas/70" />
              ) : (
                dayEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => onOpenRecipe(entry.recipeId)}
                    aria-label={`${day.label}: ${entry.recipeTitle}`}
                    className="focus-ring-aaa aspect-square w-full max-w-[42px] overflow-hidden rounded-xl border border-olive-brand/40"
                  >
                    <img
                      src={recipeMap.get(entry.recipeId)?.imageUrl ?? FALLBACK_IMAGE}
                      alt={entry.recipeTitle}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WeeklyDropBoard({
  entries,
  recipes,
  activeDraft,
  dragOverKey,
  isDragging,
  onDragOverKey,
  onStartDragExisting,
  onDragEnd,
  onDropOnSlot,
  onTapSlot,
  onRemoveEntry,
  onOpenRecipe,
}: WeeklyDropBoardProps) {
  const recipeMap = new Map(recipes.map((recipe) => [recipe.id, recipe]));

  return (
    <div className="space-y-6">
      <WeekOverviewStrip entries={entries} recipeMap={recipeMap} onOpenRecipe={onOpenRecipe} />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {WEEKDAY_OPTIONS.map((day) => (
          <article key={day.key} className="space-y-3 rounded-3xl border border-stone bg-card p-4">
            <h3 className="heading-6 font-serif text-ink-primary">{day.label}</h3>

            <div className="space-y-2.5">
              {MEAL_SLOTS.map((slot) => {
                const slotKey = `${day.key}:${slot}`;
                const isOver = dragOverKey === slotKey;
                const slotEntries = entries.filter(
                  (entry) => entry.day === day.key && entry.slot === slot
                );

                return (
                  <div
                    key={slotKey}
                    onDragOver={(event) => {
                      event.preventDefault();
                      event.dataTransfer.dropEffect = 'move';
                      if (dragOverKey !== slotKey) onDragOverKey(slotKey);
                    }}
                    onDragLeave={() => {
                      if (dragOverKey === slotKey) onDragOverKey(null);
                    }}
                    onDrop={(event) => {
                      event.preventDefault();
                      onDropOnSlot(day.key, slot);
                    }}
                    className={`space-y-2 rounded-2xl border p-3 transition-all duration-300 ease-editorial ${
                      isOver
                        ? 'scale-[1.01] border-2 border-olive-action bg-butter'
                        : isDragging
                          ? 'border-dashed border-olive-brand/60 bg-canvas/90'
                          : 'border-stone bg-canvas/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="caption-3 text-caramel-ink uppercase tracking-wide">
                        {MEAL_SLOT_LABELS[slot]}
                      </span>
                      {isOver ? (
                        <span className="caption-4 rounded-full bg-olive-action px-2.5 py-0.5 text-butter">
                          Engedd el ide
                        </span>
                      ) : (
                        activeDraft && (
                          <button
                            type="button"
                            onClick={() => onTapSlot(day.key, slot)}
                            className="caption-4 focus-ring-aaa inline-flex min-h-[36px] items-center gap-1 rounded-full border border-olive-brand/40 bg-butter px-2.5 py-1 text-ink-primary hover:bg-olive-action hover:text-butter"
                          >
                            <Plus size={12} weight="bold" aria-hidden="true" />
                            <span>Ide teszem</span>
                          </button>
                        )
                      )}
                    </div>

                    {slotEntries.length === 0 ? (
                      <button
                        type="button"
                        disabled={!activeDraft}
                        onClick={() => onTapSlot(day.key, slot)}
                        className={`caption-4 focus-ring-aaa w-full rounded-xl border border-dashed py-2.5 text-center transition-colors duration-300 ease-editorial ${
                          activeDraft
                            ? 'border-olive-brand/50 bg-butter/40 text-ink-primary hover:bg-butter'
                            : 'cursor-default border-stone text-ink-secondary/80'
                        }`}
                      >
                        {activeDraft ? 'Húzd ide vagy koppints a behelyezéshez' : 'Húzz ide egy receptet'}
                      </button>
                    ) : (
                      <div className="space-y-2">
                        {slotEntries.map((entry) => (
                          <PlannedMealChip
                            key={entry.id}
                            entry={entry}
                            imageUrl={recipeMap.get(entry.recipeId)?.imageUrl ?? FALLBACK_IMAGE}
                            onStartDrag={() => onStartDragExisting(entry.id)}
                            onDragEnd={onDragEnd}
                            onRemove={() => onRemoveEntry(entry.id)}
                            onOpen={() => onOpenRecipe(entry.recipeId)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
