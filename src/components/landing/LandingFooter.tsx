import { BookOpenText } from '@phosphor-icons/react';
import type { NavigableRouteKey } from '../../types/pwa.types';

interface LandingFooterProps {
  onNavigate: (route: NavigableRouteKey) => void;
  onOpenCookieSettings: () => void;
}

export function LandingFooter({ onNavigate, onOpenCookieSettings }: LandingFooterProps) {
  return (
    <footer className="border-t border-stone bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-ink-primary">
            <BookOpenText size={20} weight="regular" aria-hidden="true" className="text-olive-action" />
            <span className="title-3 font-serif font-semibold">Andi Konyhája</span>
          </div>
          <p className="caption-2 text-ink-secondary">
            Letölthető mentes szakácskönyv PWA, kézzel ellenőrzött receptvariációkkal.
          </p>
        </div>

        <nav aria-label="Lábléc jogi és beállítási hivatkozások" className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-canvas"
          >
            Recepttár
          </button>
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-canvas"
          >
            Adatkezelési tájékoztató
          </button>
          <button
            type="button"
            onClick={() => onNavigate('terms')}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-canvas"
          >
            Felhasználási feltételek
          </button>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-canvas"
          >
            Süti beállítások
          </button>
        </nav>
      </div>
    </footer>
  );
}
