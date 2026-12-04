import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpenText, List, X } from '@phosphor-icons/react';
import { PwaInstallButton } from '../pwa/PwaInstallButton';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const LINK_STAGGER_SECONDS = 0.06;

interface NavLinkItem {
  href: string;
  label: string;
  isCurrent?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: '#hero-szekcio', label: 'Áttekintés', isCurrent: true },
  { href: '#elonyok', label: 'Előnyök' },
  { href: '#hogyan-mukodik', label: 'Működés' },
  { href: '#gyik', label: 'GYIK' },
];

interface LandingNavbarProps {
  isStandalone: boolean;
  canInstallNative: boolean;
  onInstallClick: () => void;
  onOpenApp: () => void;
}

function DesktopNavLinks({ onOpenApp }: { onOpenApp: () => void }) {
  return (
    <nav aria-label="Fő navigáció" className="hidden items-center gap-1 md:flex">
      {NAV_LINKS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-current={item.isCurrent ? 'page' : undefined}
          className={`button-sm focus-ring-aaa flex min-h-[48px] items-center rounded-lg px-3 py-2 transition-colors duration-300 ease-editorial ${
            item.isCurrent
              ? 'bg-card text-ink-primary'
              : 'text-ink-secondary hover:bg-card hover:text-ink-primary'
          }`}
        >
          {item.label}
        </a>
      ))}
      <button
        type="button"
        onClick={onOpenApp}
        className="button-sm focus-ring-aaa flex min-h-[48px] items-center rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-butter"
      >
        Recepttár
      </button>
    </nav>
  );
}

interface MobileMenuDrawerProps {
  isOpen: boolean;
  isStandalone: boolean;
  canInstallNative: boolean;
  onClose: () => void;
  onInstallClick: () => void;
  onOpenApp: () => void;
}

function MobileMenuDrawer({
  isOpen,
  isStandalone,
  canInstallNative,
  onClose,
  onInstallClick,
  onOpenApp,
}: MobileMenuDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobil-nav-panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas/95 px-6 pt-24 pb-8 backdrop-blur-md md:hidden"
        >
          <nav aria-label="Mobil navigáció" className="flex flex-col gap-3">
            {NAV_LINKS.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={item.isCurrent ? 'page' : undefined}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * LINK_STAGGER_SECONDS, ease: EDITORIAL_EASE }}
                className="heading-4 focus-ring-aaa flex min-h-[48px] items-center rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card"
              >
                {item.label}
              </motion.a>
            ))}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenApp();
              }}
              className="heading-4 focus-ring-aaa flex min-h-[48px] items-center rounded-lg px-3 py-2 text-left text-olive-action transition-colors duration-300 ease-editorial hover:bg-butter"
            >
              Recepttár megnyitása
            </button>
          </nav>
          <div className="pt-4">
            <PwaInstallButton
              isStandalone={isStandalone}
              canInstallNative={canInstallNative}
              onInstallClick={() => {
                onClose();
                onInstallClick();
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function LandingNavbar({
  isStandalone,
  canInstallNative,
  onInstallClick,
  onOpenApp,
}: LandingNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const handleToggleMenu = useCallback(() => setIsMobileMenuOpen((prev) => !prev), []);
  const handleCloseMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <>
      <a
        href="#tartalom"
        className="focus-ring-aaa sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-olive-action focus:px-4 focus:py-3 focus:text-butter"
      >
        Ugrás a fő tartalomhoz
      </a>
      <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-stone bg-canvas/90 p-2 backdrop-blur-md">
          <a
            href="#hero-szekcio"
            className="focus-ring-aaa flex min-h-[48px] items-center gap-2 rounded-lg px-3 py-2 text-ink-primary transition-colors duration-300 ease-editorial hover:bg-card"
          >
            <BookOpenText size={20} weight="regular" aria-hidden="true" className="text-olive-action" />
            <span className="title-3 font-serif font-semibold">Andi Konyhája</span>
          </a>
          <DesktopNavLinks onOpenApp={onOpenApp} />
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <PwaInstallButton
                isStandalone={isStandalone}
                canInstallNative={canInstallNative}
                variant="compact"
                onInstallClick={onInstallClick}
              />
            </div>
            <button
              type="button"
              onClick={handleToggleMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobil-nav-panel"
              aria-label={isMobileMenuOpen ? 'Menü bezárása' : 'Menü megnyitása'}
              className="focus-ring-aaa flex h-12 w-12 items-center justify-center rounded-lg border border-stone bg-card text-ink-primary transition-transform duration-300 ease-editorial active:scale-[0.98] md:hidden"
            >
              <motion.span
                animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                className="flex items-center justify-center"
              >
                {isMobileMenuOpen ? <X size={20} weight="regular" /> : <List size={20} weight="regular" />}
              </motion.span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        isStandalone={isStandalone}
        canInstallNative={canInstallNative}
        onClose={handleCloseMenu}
        onInstallClick={onInstallClick}
        onOpenApp={onOpenApp}
      />
    </>
  );
}
