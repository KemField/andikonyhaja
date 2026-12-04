import { useMemo } from 'react';
import { getSupabaseEnvConfig } from '../services/api/supabaseConfig';

export function useBackendStatus() {
  return useMemo(() => getSupabaseEnvConfig().mode, []);
}
