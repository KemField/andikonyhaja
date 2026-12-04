import { BookOpenText } from '@phosphor-icons/react';
import type { AppTabRouteKey, NavigableRouteKey } from '../../types/pwa.types';
import { APP_NAV_ITEMS, type AppNavItem } from './appNavigationItems';
import { NavIcon } from './NavIcon';
import { PwaInstallButton } from '../pwa/PwaInstallButton';

interface TopNavbarProps {
  activeRoute: AppTabRouteKey;
  isStandalone: boolean;
  canInstallNative: boolean;
  onNavigate: (route: NavigableRouteKey) => void;
  onInstallClick: () => void;
}

function getDesktopItemStyle(item: AppNavItem, isActive: boolean): string {
  if (item.isPrimaryAction) {
    return isActive
      ? 'bg-olive-hover text-butter'
      : 'bg-olive-action text-butter hover:bg-olive-hover';
  }
  if (isActive) {
    return 'bg-butter text-ink-primary';
  }
  return 'text-ink-secondary hover:bg-card hover:text-ink-primary';
}

export function TopNavbar({
  activeRoute,
  isStandalone,
  canInstallNative,
  onNavigate,
  onInstallClick,
}: TopNavbarProps) {
  return (
    <header className="sticky top-4 z-40 mx-auto hidden max-w-6xl px-4 md:block md:px-8">
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-stone bg-canvas/95 p-2 backdrop-blur-md">
        <button
          type="button"
          onClick={() => onNavigate('discover')}
          className="focus-ring-aaa flex min-h-[48px] items-center gap-2.5 rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-stone bg-card text-olive-action"
          >
            <BookOpenText size={18} weight="regular" />
          </span>
          <span className="title-3 font-serif font-semibold">Andi Konyhája</span>
        </button>

        <nav aria-label="Asztali alkalmazás navigáció" className="flex items-center gap-1">
          {APP_NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`button-sm focus-ring-aaa flex min-h-[48px] items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-300 ease-editorial active:scale-[0.98] ${getDesktopItemStyle(item, isActive)}`}
              >
                <NavIcon route={item.route} isActive={isActive} size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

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
