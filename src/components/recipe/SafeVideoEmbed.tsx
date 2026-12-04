import { useState } from 'react';
import { PlayCircle, ShieldCheck } from '@phosphor-icons/react';
import { isAllowedVideoEmbedUrl } from '../../services/security/sanitize';

interface SafeVideoEmbedProps {
  embedUrl?: string;
  recipeTitle: string;
}

export function SafeVideoEmbed({ embedUrl, recipeTitle }: SafeVideoEmbedProps) {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  if (!embedUrl || !isAllowedVideoEmbedUrl(embedUrl)) return null;

  return (
    <section aria-label="Elkészítési videó" className="space-y-3 rounded-2xl border border-stone bg-card p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 className="heading-5 text-ink-primary">Elkészítési videó</h2>
        <span className="caption-4 inline-flex items-center gap-1 text-ink-secondary">
          <ShieldCheck size={16} weight="regular" aria-hidden="true" className="text-olive-action" />
          Ellenőrzött forrás
        </span>
      </div>

      {isLoaded ? (
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-stone bg-ink-primary">
          <iframe
            src={embedUrl}
            title={`${recipeTitle} elkészítési videó`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation"
            allow="accelerometer; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-stone bg-canvas p-5 sm:flex-row sm:items-center">
          <p className="body-5 max-w-md text-ink-secondary">
            Adatvédelmi okokból a külső YouTube vagy Vimeo lejátszó csak gombnyomásra töltődik be.
          </p>
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            className="button-sm focus-ring-aaa inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-olive-action px-5 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
          >
            <PlayCircle size={20} weight="fill" aria-hidden="true" />
            <span>Videó betöltése</span>
          </button>
        </div>
      )}
    </section>
  );
}
