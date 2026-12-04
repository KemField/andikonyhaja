import { WifiSlash } from '@phosphor-icons/react';

interface OfflineStatusBannerProps {
  isOffline: boolean;
}

export function OfflineStatusBanner({ isOffline }: OfflineStatusBannerProps) {
  if (!isOffline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-caramel-brand bg-butter px-4 py-3 text-ink-primary"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2">
        <WifiSlash size={20} weight="regular" aria-hidden="true" className="shrink-0 text-olive-action" />
        <p className="body-5">
          Offline módban vagy. A telepített alkalmazás kerete és a gyorsítótárazott tartalom továbbra is elérhető.
        </p>
      </div>
    </div>
  );
}
