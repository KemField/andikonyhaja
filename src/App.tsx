import { MotionConfig } from 'framer-motion';
import type { AppTabRouteKey, NavigableRouteKey } from './types/pwa.types';
import type { DietaryTag } from './types/recipe.types';
import { useAppRoute } from './hooks/useAppRoute';
import { usePwaInstall } from './hooks/usePwaInstall';
import { useCookieConsent } from './hooks/useCookieConsent';
import { useUserDietPreferences } from './hooks/useUserDietPreferences';
import { LandingPage } from './pages/LandingPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AppShell } from './components/layout/AppShell';
import { DiscoverPage } from './pages/app/DiscoverPage';
import { DailyMenuPage } from './pages/app/DailyMenuPage';
import { CreateRecipePage } from './pages/app/CreateRecipePage';
import { PlannerPage } from './pages/app/PlannerPage';
import { ProfilePage } from './pages/app/ProfilePage';
import { RecipeDetailPage } from './pages/app/RecipeDetailPage';
import { PwaInstallGuideModal } from './components/pwa/PwaInstallGuideModal';
import { CookieConsentBanner } from './components/common/CookieConsentBanner';

const APP_TAB_ROUTES: AppTabRouteKey[] = [
  'discover',
  'dailyMenu',
  'createRecipe',
  'planner',
  'profile',
];

function isAppTabRoute(route: string): route is AppTabRouteKey {
  return APP_TAB_ROUTES.includes(route as AppTabRouteKey);
}

interface AppTabContentProps {
  activeRoute: AppTabRouteKey | 'recipeDetail';
  recipeId: string | null;
  defaultDiets: DietaryTag[];
  isStandalone: boolean;
  canInstallNative: boolean;
  onToggleDiet: (diet: DietaryTag) => void;
  onClearDiets: () => void;
  onNavigate: (route: NavigableRouteKey) => void;
  onOpenRecipe: (recipeId: string) => void;
  onInstallClick: () => void;
}

function AppTabContent(props: AppTabContentProps) {
  if (props.activeRoute === 'recipeDetail') {
    return (
      <RecipeDetailPage
        recipeId={props.recipeId}
        userDefaultDiets={props.defaultDiets}
        onBackToDiscover={() => props.onNavigate('discover')}
        onGoToPlanner={() => props.onNavigate('planner')}
      />
    );
  }
  if (props.activeRoute === 'discover') {
    return (
      <DiscoverPage
        userDefaultDiets={props.defaultDiets}
        onOpenRecipe={props.onOpenRecipe}
      />
    );
  }
  if (props.activeRoute === 'dailyMenu') {
    return (
      <DailyMenuPage
        userDefaultDiets={props.defaultDiets}
        onOpenRecipe={props.onOpenRecipe}
      />
    );
  }
  if (props.activeRoute === 'createRecipe') {
    return <CreateRecipePage onOpenRecipe={props.onOpenRecipe} />;
  }
  if (props.activeRoute === 'planner') {
    return (
      <PlannerPage
        userDefaultDiets={props.defaultDiets}
        onOpenRecipe={props.onOpenRecipe}
      />
    );
  }
  return (
    <ProfilePage
      defaultDiets={props.defaultDiets}
      onToggleDiet={props.onToggleDiet}
      onClearDiets={props.onClearDiets}
      onOpenRecipe={props.onOpenRecipe}
    />
  );
}

export function App() {
  const pwa = usePwaInstall();
  const { route, recipeId, navigateTo, navigateToRecipe } = useAppRoute(pwa.isStandalone);
  const cookie = useCookieConsent();
  const dietPrefs = useUserDietPreferences();
  const handleBackHome = () => navigateTo(pwa.isStandalone ? 'discover' : 'home');
  const effectiveRoute = pwa.isStandalone && route === 'home' ? 'discover' : route;
  const isShellView = isAppTabRoute(effectiveRoute) || effectiveRoute === 'recipeDetail';
  const activeShellTab: AppTabRouteKey = isAppTabRoute(effectiveRoute)
    ? effectiveRoute
    : 'discover';

  return (
    <MotionConfig reducedMotion="user">
      {effectiveRoute === 'home' && (
        <LandingPage
          isStandalone={pwa.isStandalone}
          canInstallNative={pwa.canInstallNative}
          isOffline={pwa.isOffline}
          onInstallClick={pwa.handleInstallClick}
          onNavigate={navigateTo}
          onOpenRecipe={navigateToRecipe}
          onOpenCookieSettings={cookie.handleOpenSettings}
        />
      )}
      {isShellView && (
        <AppShell
          activeRoute={activeShellTab}
          isStandalone={pwa.isStandalone}
          canInstallNative={pwa.canInstallNative}
          isOffline={pwa.isOffline}
          onNavigate={navigateTo}
          onInstallClick={pwa.handleInstallClick}
        >
          <AppTabContent
            activeRoute={effectiveRoute === 'recipeDetail' ? 'recipeDetail' : activeShellTab}
            recipeId={recipeId}
            defaultDiets={dietPrefs.defaultDiets}
            isStandalone={pwa.isStandalone}
            canInstallNative={pwa.canInstallNative}
            onToggleDiet={dietPrefs.handleToggleDiet}
            onClearDiets={dietPrefs.handleClearDiets}
            onNavigate={navigateTo}
            onOpenRecipe={navigateToRecipe}
            onInstallClick={pwa.handleInstallClick}
          />
        </AppShell>
      )}
      {effectiveRoute === 'privacy' && <PrivacyPolicyPage onBackHome={handleBackHome} />}
      {effectiveRoute === 'terms' && <TermsPage onBackHome={handleBackHome} />}
      {effectiveRoute === 'notFound' && <NotFoundPage onBackHome={handleBackHome} />}

      <PwaInstallGuideModal
        isOpen={pwa.isGuideOpen}
        isIosSafari={pwa.isIosSafari}
        onClose={pwa.handleCloseGuide}
      />
      <CookieConsentBanner
        isVisible={cookie.isBannerVisible}
        onSave={cookie.handleSaveConsent}
        onNavigate={navigateTo}
      />
    </MotionConfig>
  );
}

export default App;
