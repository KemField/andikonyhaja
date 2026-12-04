import { motion } from 'framer-motion';
import { LANDING_BENEFITS, type BenefitItem } from '../../data/landingContent';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function BenefitRow({ item }: { item: BenefitItem }) {
  return (
    <li className="border-t border-stone py-6 first:border-t-0 first:pt-0">
      <div className="flex items-baseline gap-4">
        <span className="caption-3 shrink-0 font-serif text-caramel-ink">{item.code}</span>
        <div className="space-y-2">
          <h3 className="heading-5 text-ink-primary">{item.title}</h3>
          <p className="body-3 max-w-[560px] text-ink-secondary">{item.description}</p>
        </div>
      </div>
    </li>
  );
}

export function BenefitsSection() {
  return (
    <section
      id="elonyok"
      aria-labelledby="elonyok-cim"
      className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
      >
        <div className="space-y-4 lg:col-span-5">
          <p className="caption-3 text-caramel-ink uppercase tracking-wide">
            Főzés közbeni előnyök
          </p>
          <h2 id="elonyok-cim" className="heading-3 max-w-[460px] text-ink-primary">
            Minden apró részlet a nyugodt konyhai használatot szolgálja.
          </h2>
          <p className="body-3 max-w-[460px] text-ink-secondary">
            Nem kell külön weboldalakat böngészned egyetlen gluténmentes vagy laktózmentes
            helyettesítésért. Az alaprecept és a kipróbált mentes változatok egy helyen élnek.
          </p>
        </div>

        <ol className="lg:col-span-7">
          {LANDING_BENEFITS.map((item) => (
            <BenefitRow key={item.id} item={item} />
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
