import { BookOpenText } from '@phosphor-icons/react';
import type { AppTabRouteKey, NavigableRouteKey } from '../../types/pwa.types';
import { PwaInstallButton } from '../pwa/PwaInstallButton';

interface MobileAppHeaderProps {
  activeRoute: AppTabRouteKey;
  isStandalone: boolean;
  canInstallNative: boolean;
  onNavigate: (route: NavigableRouteKey) => void;
  onInstallClick: () => void;
}

export function MobileAppHeader({
  isStandalone,
  canInstallNative,
  onNavigate,
  onInstallClick,
}: MobileAppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone bg-canvas/95 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('discover')}
          className="focus-ring-aaa flex min-h-[48px] items-center gap-2.5 rounded-lg px-2 py-1 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone bg-card text-olive-action"
          >
            <BookOpenText size={18} weight="regular" />
          </span>
          <span className="title-2 font-serif font-semibold">Andi Konyhája</span>
        </button>

        {!isStandalone && (
          <PwaInstallButton
            isStandalone={isStandalone}
            canInstallNative={canInstallNative}
            variant="compact"
            onInstallClick={onInstallClick}
          />
        )}
      </div>
    </header>
  );
}
