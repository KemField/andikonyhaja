import type { AppTabRouteKey, NavigableRouteKey } from '../../types/pwa.types';
import { OfflineStatusBanner } from '../pwa/OfflineStatusBanner';
import { CozyPageBackdrop } from '../common/BotanicalArtwork';
import { TopNavbar } from './TopNavbar';
import { MobileAppHeader } from './MobileAppHeader';
import { BottomTabBar } from './BottomTabBar';

interface AppShellProps {
  activeRoute: AppTabRouteKey;
  isStandalone: boolean;
  canInstallNative: boolean;
  isOffline: boolean;
  onNavigate: (route: NavigableRouteKey) => void;
  onInstallClick: () => void;
  children: React.ReactNode;
}

export function AppShell({
  activeRoute,
  isStandalone,
  canInstallNative,
  isOffline,
  onNavigate,
  onInstallClick,
  children,
}: AppShellProps) {
  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary">
      <CozyPageBackdrop />
      <a
        href="#tartalom"
        className="focus-ring-aaa sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-olive-action focus:px-4 focus:py-3 focus:text-butter"
      >
        Ugrás a fő tartalomhoz
      </a>
      <OfflineStatusBanner isOffline={isOffline} />
      <TopNavbar
        activeRoute={activeRoute}
        isStandalone={isStandalone}
        canInstallNative={canInstallNative}
        onNavigate={onNavigate}
        onInstallClick={onInstallClick}
      />
      <MobileAppHeader
        activeRoute={activeRoute}
        isStandalone={isStandalone}
        canInstallNative={canInstallNative}
        onNavigate={onNavigate}
        onInstallClick={onInstallClick}
      />
      <main id="tartalom" className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-28 md:px-8 md:pt-10 md:pb-16">
        {children}
      </main>
      <BottomTabBar activeRoute={activeRoute} onSelectTab={onNavigate} />
    </div>
  );
}
