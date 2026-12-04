import { useState, useEffect, useCallback } from 'react';
import { fetchDailyMenu, type DailyMenuResult } from '../services/api/dailyMenuService';

function getTodayLocalIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatHungarianDate(dateIso: string): string {
  const parsed = new Date(`${dateIso}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateIso;
  return parsed.toLocaleDateString('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function useDailyMenu() {
  const todayIso = getTodayLocalIso();
  const [menu, setMenu] = useState<DailyMenuResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadTodayMenu = useCallback(async () => {
    setIsLoading(true);
    const result = await fetchDailyMenu(todayIso);
    setMenu(result);
    setIsLoading(false);
  }, [todayIso]);

  useEffect(() => {
    void loadTodayMenu();
  }, [loadTodayMenu]);

  return {
    dateIso: todayIso,
    formattedDate: formatHungarianDate(todayIso),
    slots: menu?.slots ?? [],
    topTenPool: menu?.topTenPool ?? [],
    isLoading,
  };
}
