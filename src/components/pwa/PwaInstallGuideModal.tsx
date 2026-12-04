import { useEffect } from 'react';
import { X, Export, PlusSquare, DeviceMobile, Desktop } from '@phosphor-icons/react';

interface PwaInstallGuideModalProps {
  isOpen: boolean;
  isIosSafari: boolean;
  onClose: () => void;
}

function ModalHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="space-y-1">
        <p className="caption-3 text-caramel-ink uppercase tracking-wide">
          Letölthető PWA alkalmazás
        </p>
        <h2 id="pwa-telepites-cim" className="heading-5 text-ink-primary">
          Alkalmazás telepítése a készülékedre
        </h2>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Telepítési útmutató bezárása"
        className="focus-ring-aaa flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-stone bg-canvas text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter active:scale-[0.98]"
      >
        <X size={20} weight="regular" aria-hidden="true" />
      </button>
    </div>
  );
}

function IosStepsContent() {
  return (
    <ol className="space-y-3">
      <li className="flex items-start gap-3 rounded-lg border border-stone bg-canvas p-3">
        <Export size={20} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
        <p className="body-5 text-ink-primary">
          1. Koppints a Safari alsó sávjában található Megosztás gombra.
        </p>
      </li>
      <li className="flex items-start gap-3 rounded-lg border border-stone bg-canvas p-3">
        <PlusSquare size={20} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
        <p className="body-5 text-ink-primary">
          2. Görgess lejjebb, majd válaszd a Hozzáadás a főképernyőhöz opciót és koppints a Hozzáadás gombra.
        </p>
      </li>
    </ol>
  );
}

function GeneralBrowserStepsContent() {
  return (
    <ol className="space-y-3">
      <li className="flex items-start gap-3 rounded-lg border border-stone bg-canvas p-3">
        <DeviceMobile size={20} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
        <p className="body-5 text-ink-primary">
          Android telefonon (Chrome vagy Edge): nyisd meg a böngésző jobb felső menüjét, és válaszd az Alkalmazás telepítése menüpontot.
        </p>
      </li>
      <li className="flex items-start gap-3 rounded-lg border border-stone bg-canvas p-3">
        <Desktop size={20} weight="regular" aria-hidden="true" className="mt-0.5 shrink-0 text-olive-action" />
        <p className="body-5 text-ink-primary">
          Asztali Chrome vagy Edge böngészőben: kattints a címsor jobb szélén megjelenő telepítés ikonra, hogy önálló ablakban fusson.
        </p>
      </li>
    </ol>
  );
}

export function PwaInstallGuideModal({
  isOpen,
  isIosSafari,
  onClose,
}: PwaInstallGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-telepites-cim"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/55 p-4"
    >
      <div className="w-full max-w-lg rounded-3xl border border-stone bg-card p-6">
        <ModalHeader onClose={onClose} />
        <p className="body-6 mt-3 mb-4 text-ink-secondary">
          Az Andi Konyhája böngészőből közvetlenül letölthető alkalmazásként működik, áruház nélkül, saját ikonnal és offline nyitóképernyővel.
        </p>
        {isIosSafari ? <IosStepsContent /> : <GeneralBrowserStepsContent />}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="button-sm focus-ring-aaa min-h-[48px] rounded-xl bg-olive-action px-6 py-2 text-butter transition-colors duration-300 ease-editorial hover:bg-olive-hover active:scale-[0.98]"
          >
            Rendben, értem
          </button>
        </div>
      </div>
    </div>
  );
}
