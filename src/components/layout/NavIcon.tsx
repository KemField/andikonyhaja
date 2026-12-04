import {
  CalendarCheck,
  Compass,
  PlusCircle,
  SunHorizon,
  UserCircle,
} from '@phosphor-icons/react';
import type { AppTabRouteKey } from '../../types/pwa.types';

interface NavIconProps {
  route: AppTabRouteKey;
  isActive: boolean;
  size?: number;
}

export function NavIcon({ route, isActive, size = 22 }: NavIconProps) {
  const weight = isActive ? 'fill' : 'regular';

  if (route === 'discover') {
    return <Compass size={size} weight={weight} aria-hidden="true" />;
  }
  if (route === 'dailyMenu') {
    return <SunHorizon size={size} weight={weight} aria-hidden="true" />;
  }
  if (route === 'createRecipe') {
    return <PlusCircle size={size} weight={weight} aria-hidden="true" />;
  }
  if (route === 'planner') {
    return <CalendarCheck size={size} weight={weight} aria-hidden="true" />;
  }
  return <UserCircle size={size} weight={weight} aria-hidden="true" />;
}
