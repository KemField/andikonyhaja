import type { AppTabRouteKey } from '../../types/pwa.types';
import { APP_NAV_ITEMS, type AppNavItem } from './appNavigationItems';
import { NavIcon } from './NavIcon';

interface BottomTabBarProps {
  activeRoute: AppTabRouteKey;
  onSelectTab: (route: AppTabRouteKey) => void;
}

function getTabStyles(item: AppNavItem, isActive: boolean): string {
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

export function BottomTabBar({ activeRoute, onSelectTab }: BottomTabBarProps) {
  return (
    <nav
      aria-label="Mobil alsó alkalmazás navigáció"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone bg-canvas/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5 gap-1">
        {APP_NAV_ITEMS.map((item) => {
          const isActive = activeRoute === item.route;
          return (
            <li key={item.route}>
              <button
                type="button"
                onClick={() => onSelectTab(item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`focus-ring-aaa flex min-h-[56px] w-full flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-colors duration-300 ease-editorial active:scale-[0.98] ${getTabStyles(item, isActive)}`}
              >
                <NavIcon route={item.route} isActive={isActive} size={22} />
                <span className="caption-4 truncate">{item.mobileLabel}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
