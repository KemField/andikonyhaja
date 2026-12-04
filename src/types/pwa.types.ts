export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt: () => Promise<void>;
}

export type PwaInstallStatus = 'idle' | 'accepted' | 'dismissed';

export type AppTabRouteKey =
  | 'discover'
  | 'dailyMenu'
  | 'createRecipe'
  | 'planner'
  | 'profile';

export type PublicRouteKey = 'home' | 'privacy' | 'terms';

export type AppRouteKey = PublicRouteKey | AppTabRouteKey | 'recipeDetail' | 'notFound';

export type NavigableRouteKey = Exclude<AppRouteKey, 'notFound' | 'recipeDetail'>;

export type CookieConsentLevel = 'essential' | 'all' | null;
