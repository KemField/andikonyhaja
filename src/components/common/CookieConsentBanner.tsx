import { Cookie } from '@phosphor-icons/react';
import type { CookieConsentLevel, NavigableRouteKey } from '../../types/pwa.types';

interface CookieConsentBannerProps {
  isVisible: boolean;
  onSave: (level: Exclude<CookieConsentLevel, null>) => void;
  onNavigate: (route: NavigableRouteKey) => void;
}

export function CookieConsentBanner({
  isVisible,
  onSave,
  onNavigate,
}: CookieConsentBannerProps) {
  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Süti beállítások"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-4xl rounded-2xl border border-stone bg-card p-4 md:p-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <Cookie size={24} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
          <div className="space-y-1">
            <p className="title-4 text-ink-primary">Süti hozzájárulás és adatvédelem</p>
            <p className="body-6 max-w-[540px] text-ink-secondary">
              Alapértelmezésben csak a működéshez szükséges beállításokat használjuk. Részletek az{' '}
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="focus-ring-aaa rounded underline text-ink-primary hover:text-olive-action"
              >
                Adatkezelési tájékoztatóban
              </button>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSave('essential')}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-xl border border-stone bg-canvas px-4 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
          >
            Csak szükséges
          </button>
          <button
            type="button"
            onClick={() => onSave('all')}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-xl bg-olive-action px-4 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
          >
            Összes elfogadása
          </button>
        </div>
      </div>
    </aside>
  );
}
