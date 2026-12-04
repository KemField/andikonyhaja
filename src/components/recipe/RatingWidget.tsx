import { Star } from '@phosphor-icons/react';
import type { RecipeRating } from '../../types/recipe.types';

const STAR_VALUES = [1, 2, 3, 4, 5];
const BAR_LEVELS = [5, 4, 3, 2, 1];

interface RatingWidgetProps {
  rating: RecipeRating;
  userVote: number | null;
  onRate: (score: number) => void;
}

export function RatingWidget({ rating, userVote, onRate }: RatingWidgetProps) {
  const displayScore = rating.totalVotes > 0 ? rating.averageScore.toFixed(1) : '—';

  return (
    <section aria-labelledby="ertekelesek-cim" className="space-y-5 rounded-3xl border border-stone bg-card p-6">
      <h2 id="ertekelesek-cim" className="heading-5 text-ink-primary">
        Értékelések
      </h2>

      <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
        <div className="space-y-1 sm:col-span-5">
          <p className="heading-1 tabular-nums text-ink-primary">{displayScore}</p>
          <div className="flex items-center gap-1 text-caramel-brand" aria-hidden="true">
            {STAR_VALUES.map((star) => (
              <Star
                key={star}
                size={18}
                weight={rating.averageScore >= star ? 'fill' : 'regular'}
              />
            ))}
          </div>
          <p className="caption-2 text-ink-secondary">
            {rating.totalVotes > 0
              ? `${rating.totalVotes} értékelés`
              : 'Még nincs értékelés'}
          </p>
        </div>

        <div className="space-y-2 sm:col-span-7">
          {BAR_LEVELS.map((level) => {
            const count = userVote === level ? 1 : 0;
            const widthPercent = rating.totalVotes > 0 ? (count / rating.totalVotes) * 100 : 0;
            return (
              <div key={level} className="flex items-center gap-3">
                <span className="caption-3 w-4 text-right tabular-nums text-ink-secondary">
                  {level}
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-stone/70">
                  <div
                    className="h-full rounded-full bg-olive-brand transition-all duration-300 ease-editorial"
                    style={{ width: `${widthPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-stone pt-4">
        <p className="caption-1 text-ink-secondary">Te hány csillagot adsz erre a receptre?</p>
        <div role="radiogroup" aria-label="Értékelés egytől öt csillagig" className="flex flex-wrap gap-2">
          {STAR_VALUES.map((star) => {
            const isFilled = userVote !== null && star <= userVote;
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={userVote === star}
                aria-label={`${star} csillag`}
                onClick={() => onRate(star)}
                className={`focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-full border transition-colors duration-300 ease-editorial active:scale-[0.98] ${
                  isFilled
                    ? 'border-caramel-brand bg-butter text-caramel-brand'
                    : 'border-stone bg-canvas text-ink-secondary hover:bg-butter/60 hover:text-ink-primary'
                }`}
              >
                <Star size={22} weight={isFilled ? 'fill' : 'regular'} aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
