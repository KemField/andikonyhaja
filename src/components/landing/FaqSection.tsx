import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CaretDown } from '@phosphor-icons/react';
import { LANDING_FAQ_ITEMS, type FaqEntry } from '../../data/landingContent';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface FaqItemRowProps {
  entry: FaqEntry;
  isExpanded: boolean;
  onToggle: (id: string) => void;
}

function FaqItemRow({ entry, isExpanded, onToggle }: FaqItemRowProps) {
  const panelId = `faq-valasz-${entry.id}`;

  return (
    <div className="border-t border-stone first:border-t-0">
      <h3>
        <button
          type="button"
          onClick={() => onToggle(entry.id)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
          className="focus-ring-aaa flex min-h-[56px] w-full items-center justify-between gap-4 rounded-lg py-4 text-left text-ink-primary transition-colors duration-300 ease-editorial hover:text-olive-action"
        >
          <span className="title-2">{entry.question}</span>
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="flex shrink-0 items-center justify-center text-olive-action"
          >
            <CaretDown size={20} weight="bold" aria-hidden="true" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="pb-5"
          >
            <p className="body-3 max-w-[680px] text-ink-secondary">{entry.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(LANDING_FAQ_ITEMS[0]?.id ?? null);

  const handleToggle = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  return (
    <section
      id="gyik"
      aria-labelledby="gyik-cim"
      className="border-t border-stone bg-card py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <div className="mb-10 space-y-3">
          <p className="caption-3 text-caramel-ink uppercase tracking-wide">
            Gyakori kérdések
          </p>
          <h2 id="gyik-cim" className="heading-3 max-w-[680px] text-ink-primary">
            Minden fontos tudnivaló a telepítésről és a mentes receptekről.
          </h2>
        </div>

        <div className="rounded-3xl border border-stone bg-canvas px-6 py-2">
          {LANDING_FAQ_ITEMS.map((entry) => (
            <FaqItemRow
              key={entry.id}
              entry={entry}
              isExpanded={openId === entry.id}
              onToggle={handleToggle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
