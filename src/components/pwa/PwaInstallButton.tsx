import { DownloadSimple } from '@phosphor-icons/react';

interface PwaInstallButtonProps {
  isStandalone: boolean;
  canInstallNative: boolean;
  variant?: 'primary' | 'compact';
  onInstallClick: () => void;
}

export function PwaInstallButton({
  isStandalone,
  canInstallNative,
  variant = 'primary',
  onInstallClick,
}: PwaInstallButtonProps) {
  if (isStandalone) return null;

  const label =
    variant === 'compact'
      ? 'Telepítés'
      : canInstallNative
        ? 'Alkalmazás letöltése most'
        : 'Alkalmazás telepítése';

  const sizeClass =
    variant === 'compact'
      ? 'button-sm rounded-lg px-3 py-2'
      : 'button-md rounded-xl px-6 py-3';

  return (
    <button
      type="button"
      onClick={onInstallClick}
      className={`focus-ring-aaa inline-flex min-h-[48px] items-center justify-center gap-2 bg-olive-action text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98] ${sizeClass}`}
    >
      <DownloadSimple size={20} weight="bold" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
