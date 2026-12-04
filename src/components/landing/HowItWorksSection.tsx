import { motion } from 'framer-motion';
import { CookingPot, DeviceMobile, SlidersHorizontal } from '@phosphor-icons/react';
import { HOW_IT_WORKS_STEPS, type HowItWorksStep } from '../../data/landingContent';
import { PwaInstallButton } from '../pwa/PwaInstallButton';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface HowItWorksSectionProps {
  isStandalone: boolean;
  canInstallNative: boolean;
  onInstallClick: () => void;
}

function StepIcon({ stepId }: { stepId: string }) {
  if (stepId === 'step-install') {
    return <DeviceMobile size={24} weight="regular" aria-hidden="true" className="text-olive-action" />;
  }
  if (stepId === 'step-switch') {
    return <SlidersHorizontal size={24} weight="regular" aria-hidden="true" className="text-olive-action" />;
  }
  return <CookingPot size={24} weight="regular" aria-hidden="true" className="text-olive-action" />;
}

function StepCard({ step }: { step: HowItWorksStep }) {
  return (
    <li className="flex flex-col justify-between gap-4 rounded-2xl border border-stone bg-canvas p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-stone bg-card">
            <StepIcon stepId={step.id} />
          </span>
          <span className="caption-3 font-serif text-caramel-ink">{step.stepNumber}</span>
        </div>
        <h3 className="heading-6 text-ink-primary">{step.title}</h3>
        <p className="body-5 text-ink-secondary">{step.description}</p>
      </div>
      <p className="caption-2 border-t border-stone pt-3 text-ink-secondary">{step.detail}</p>
    </li>
  );
}

export function HowItWorksSection({
  isStandalone,
  canInstallNative,
  onInstallClick,
}: HowItWorksSectionProps) {
  return (
    <section
      id="hogyan-mukodik"
      aria-labelledby="hogyan-mukodik-cim"
      className="border-y border-stone bg-card py-16 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="mx-auto max-w-6xl space-y-10 px-4 md:px-8"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="caption-3 text-caramel-ink uppercase tracking-wide">
              Három egyszerű lépés
            </p>
            <h2 id="hogyan-mukodik-cim" className="heading-3 max-w-[540px] text-ink-primary">
              A letöltéstől a kész vacsoráig felesleges kerülők nélkül.
            </h2>
          </div>
          <PwaInstallButton
            isStandalone={isStandalone}
            canInstallNative={canInstallNative}
            onInstallClick={onInstallClick}
          />
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <StepCard key={step.id} step={step} />
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
