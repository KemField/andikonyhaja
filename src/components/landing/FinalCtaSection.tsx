import { motion } from 'framer-motion';
import { PwaInstallButton } from '../pwa/PwaInstallButton';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface FinalCtaSectionProps {
  isStandalone: boolean;
  canInstallNative: boolean;
  onInstallClick: () => void;
}

export function FinalCtaSection({
  isStandalone,
  canInstallNative,
  onInstallClick,
}: FinalCtaSectionProps) {
  return (
    <section
      id="telepites"
      aria-labelledby="vegsocim"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="rounded-3xl border border-stone bg-butter p-8 md:p-12"
      >
        <div className="max-w-[680px] space-y-6">
          <p className="caption-3 text-caramel-ink uppercase tracking-wide">
            Telepíthető szakácskönyv PWA
          </p>
          <h2 id="vegsocim" className="heading-2 text-ink-primary">
            Tedd ki a kezdőképernyődre, és főzz reklámok nélkül még ma.
          </h2>
          <p className="body-2 text-ink-secondary">
            Ingyenes indulás, áruház és regisztrációs kényszer nélkül kipróbálható.
            Ha mégsem használod, egyetlen érintéssel eltávolítható a készülékedről.
          </p>
          <div className="pt-2">
            <PwaInstallButton
              isStandalone={isStandalone}
              canInstallNative={canInstallNative}
              onInstallClick={onInstallClick}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
