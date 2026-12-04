import { motion } from 'framer-motion';
import { PRODUCT_PROOF_SPECS, type ProofSpecItem } from '../../data/landingContent';
import { BasilLeavesSketch } from '../common/BotanicalArtwork';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function SpecCard({ spec }: { spec: ProofSpecItem }) {
  return (
    <div className="rounded-2xl border border-stone bg-card p-6">
      <p className="heading-4 text-olive-action">{spec.metric}</p>
      <p className="title-3 mt-2 text-ink-primary">{spec.label}</p>
      <p className="body-6 mt-2 text-ink-secondary">{spec.explanation}</p>
    </div>
  );
}

export function ProofSection() {
  return (
    <section
      id="garanciak"
      aria-labelledby="garanciak-cim"
      className="relative mx-auto max-w-6xl overflow-hidden px-4 py-16 md:px-8 md:py-24"
    >
      <BasilLeavesSketch className="absolute -right-6 bottom-6 hidden h-36 w-36 md:block" />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="space-y-10"
      >
        <div className="space-y-3">
          <p className="caption-3 text-caramel-ink uppercase tracking-wide">
            Tiszta konyhai alapelvek
          </p>
          <h2 id="garanciak-cim" className="heading-3 max-w-[680px] text-ink-primary">
            Átlátható működés, kitalált vélemények és felesleges sallangok nélkül.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {PRODUCT_PROOF_SPECS.map((spec) => (
              <SpecCard key={spec.id} spec={spec} />
            ))}
          </div>
          <figure className="overflow-hidden rounded-3xl border border-stone bg-card lg:col-span-4">
            <img
              src="./images/recipes/lemon-almond-cake.jpg"
              alt="Citromos mandulás sütemény friss rozmaringgal kézműves kőtányéron"
              loading="lazy"
              className="h-full min-h-[260px] w-full object-cover"
            />
          </figure>
        </div>
      </motion.div>
    </section>
  );
}
