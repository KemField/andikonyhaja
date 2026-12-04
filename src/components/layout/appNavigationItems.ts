import type { AppTabRouteKey } from '../../types/pwa.types';

export interface AppNavItem {
  route: AppTabRouteKey;
  label: string;
  mobileLabel: string;
  isPrimaryAction?: boolean;
}

export const APP_NAV_ITEMS: AppNavItem[] = [
  { route: 'discover', label: 'Felfedezés', mobileLabel: 'Felfedezés' },
  { route: 'dailyMenu', label: 'Napi Menü', mobileLabel: 'Napi Menü' },
  {
    route: 'createRecipe',
    label: '+ Új recept',
    mobileLabel: 'Új recept',
    isPrimaryAction: true,
  },
  { route: 'planner', label: 'Kajaterv', mobileLabel: 'Kajaterv' },
  { route: 'profile', label: 'Profil', mobileLabel: 'Profil' },
];

export function getActiveTabTitle(activeRoute: AppTabRouteKey): string {
  const found = APP_NAV_ITEMS.find((item) => item.route === activeRoute);
  return found ? found.label.replace('+ ', '') : 'Andi Konyhája';
}
