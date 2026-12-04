import { useState, useEffect, useCallback } from 'react';
import type { AppRouteKey, NavigableRouteKey } from '../types/pwa.types';
import { readLastAppPath, writeLastAppPath } from '../services/security/routeMemory';

const RECIPE_PREFIX = '/recept/';
const DEFAULT_APP_PATH = '/felfedezes';
const SAFE_RECIPE_ID_REGEX = /^[a-z0-9-]+$/;

const ROUTE_TITLES: Record<AppRouteKey, string> = {
  home: 'Andi Konyhája | Letölthető mentes szakácskönyv PWA',
  privacy: 'Adatkezelési tájékoztató | Andi Konyhája',
  terms: 'Felhasználási feltételek | Andi Konyhája',
  discover: 'Felfedezés | Andi Konyhája',
  dailyMenu: 'Napi Menü | Andi Konyhája',
  createRecipe: 'Új recept | Andi Konyhája',
  planner: 'Heti Kajaterv | Andi Konyhája',
  profile: 'Profil és mentességek | Andi Konyhája',
  recipeDetail: 'Recept | Andi Konyhája',
  notFound: 'Az oldal nem található | Andi Konyhája',
};

const PATH_TO_ROUTE: Record<string, AppRouteKey> = {
  '/': 'home',
  '/adatvedelem': 'privacy',
  '/aszf': 'terms',
  '/felfedezes': 'discover',
  '/napi-menu': 'dailyMenu',
  '/uj-recept': 'createRecipe',
  '/kajaterv': 'planner',
  '/profil': 'profile',
};

const ROUTE_TO_PATH: Record<NavigableRouteKey, string> = {
  home: '/',
  privacy: '/adatvedelem',
  terms: '/aszf',
  discover: '/felfedezes',
  dailyMenu: '/napi-menu',
  createRecipe: '/uj-recept',
  planner: '/kajaterv',
  profile: '/profil',
};

interface ResolvedRouteState {
  route: AppRouteKey;
  recipeId: string | null;
  internalPath: string;
}

function parsePathString(rawPath: string): ResolvedRouteState {
  const cleanPath = rawPath.replace(/\/+$/, '') || '/';
  if (cleanPath.startsWith(RECIPE_PREFIX)) {
    const slug = cleanPath.slice(RECIPE_PREFIX.length);
    if (SAFE_RECIPE_ID_REGEX.test(slug)) {
      return { route: 'recipeDetail', recipeId: slug, internalPath: cleanPath };
    }
    return { route: 'notFound', recipeId: null, internalPath: '/' };
  }
  return {
    route: PATH_TO_ROUTE[cleanPath] ?? 'notFound',
    recipeId: null,
    internalPath: cleanPath,
  };
}

function resolveRouteFromLocation(isStandalone: boolean): ResolvedRouteState {
  if (typeof window === 'undefined') {
    return { route: isStandalone ? 'discover' : 'home', recipeId: null, internalPath: DEFAULT_APP_PATH };
  }
  const rawHash = window.location.hash;
  if (rawHash.startsWith('#/')) {
    const parsed = parsePathString(rawHash.slice(1));
    if (isStandalone && parsed.route === 'home') {
      return parsePathString(readLastAppPath() ?? DEFAULT_APP_PATH);
    }
    return parsed;
  }
  if (isStandalone) {
    return parsePathString(readLastAppPath() ?? DEFAULT_APP_PATH);
  }
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const direct = PATH_TO_ROUTE[pathname];
  return { route: direct ?? 'home', recipeId: null, internalPath: pathname };
}

export function useAppRoute(isStandalone: boolean) {
  const [state, setState] = useState<ResolvedRouteState>(() =>
    resolveRouteFromLocation(isStandalone)
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[state.route];
  }, [state.route]);

  useEffect(() => {
    if (state.route !== 'home' && state.route !== 'notFound') {
      writeLastAppPath(state.internalPath);
    }
  }, [state.route, state.internalPath]);

  useEffect(() => {
    const syncRoute = () => setState(resolveRouteFromLocation(isStandalone));
    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, [isStandalone]);

  const navigateTo = useCallback((target: NavigableRouteKey) => {
    const path = ROUTE_TO_PATH[target];
    writeLastAppPath(path);
    window.location.hash = `#${path}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToRecipe = useCallback((recipeId: string) => {
    if (!SAFE_RECIPE_ID_REGEX.test(recipeId)) return;
    const path = `${RECIPE_PREFIX}${recipeId}`;
    writeLastAppPath(path);
    window.location.hash = `#${path}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return {
    route: state.route,
    recipeId: state.recipeId,
    navigateTo,
    navigateToRecipe,
  };
}
