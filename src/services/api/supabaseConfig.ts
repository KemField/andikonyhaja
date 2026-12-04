import { isSafeExternalUrl } from '../security/sanitize';

export interface SupabaseEnvConfig {
  url: string | null;
  anonKey: string | null;
  mode: 'configured' | 'local-preview';
}

export function getSupabaseEnvConfig(): SupabaseEnvConfig {
  const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
  const rawAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

  const isValidUrl = rawUrl.startsWith('https://') && isSafeExternalUrl(rawUrl);
  const hasAnonKey = rawAnonKey.length > 0;

  if (!isValidUrl || !hasAnonKey) {
    return { url: null, anonKey: null, mode: 'local-preview' };
  }

  return {
    url: rawUrl,
    anonKey: rawAnonKey,
    mode: 'configured',
  };
}
