import type { NavigableRouteKey } from '../types/pwa.types';
import { HERO_PREVIEW_RECIPE } from '../data/heroPreviewRecipe';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { DailyHighlightsSection } from '../components/landing/DailyHighlightsSection';
import { TaglineRevealSection } from '../components/landing/TaglineRevealSection';
import { BenefitsSection } from '../components/landing/BenefitsSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { ProofSection } from '../components/landing/ProofSection';
import { FaqSection } from '../components/landing/FaqSection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { LandingFooter } from '../components/landing/LandingFooter';
import { OfflineStatusBanner } from '../components/pwa/OfflineStatusBanner';
import { CozyPageBackdrop } from '../components/common/BotanicalArtwork';

interface LandingPageProps {
  isStandalone: boolean;
  canInstallNative: boolean;
  isOffline: boolean;
  onInstallClick: () => void;
  onNavigate: (route: NavigableRouteKey) => void;
  onOpenRecipe: (recipeId: string) => void;
  onOpenCookieSettings: () => void;
}

export function LandingPage({
  isStandalone,
  canInstallNative,
  isOffline,
  onInstallClick,
  onNavigate,
  onOpenRecipe,
  onOpenCookieSettings,
}: LandingPageProps) {
  return (
    <div className="relative min-h-screen bg-canvas text-ink-primary">
      <CozyPageBackdrop />
      <OfflineStatusBanner isOffline={isOffline} />
      <LandingNavbar
        isStandalone={isStandalone}
        canInstallNative={canInstallNative}
        onInstallClick={onInstallClick}
        onOpenApp={() => onNavigate('discover')}
      />
      <main id="tartalom" className="relative z-10">
        <HeroSection
          onOpenDiscover={() => onNavigate('discover')}
          onOpenPreviewRecipe={() => onOpenRecipe(HERO_PREVIEW_RECIPE.id)}
        />
        <DailyHighlightsSection
          onOpenRecipe={onOpenRecipe}
          onOpenPlanner={() => onNavigate('planner')}
        />
        <TaglineRevealSection />
        <BenefitsSection />
        <HowItWorksSection
          isStandalone={isStandalone}
          canInstallNative={canInstallNative}
          onInstallClick={onInstallClick}
        />
        <ProofSection />
        <FaqSection />
        <FinalCtaSection
          isStandalone={isStandalone}
          canInstallNative={canInstallNative}
          onInstallClick={onInstallClick}
        />
      </main>
      <LandingFooter
        onNavigate={onNavigate}
        onOpenCookieSettings={onOpenCookieSettings}
      />
    </div>
  );
}
