import { useMemo } from 'react';
import { useTaglineReveal } from '../../hooks/useTaglineReveal';

const TAGLINE_TEXT =
  'Egyetlen közös ebéd, hat különböző étrendre felkészítve. Reklámok és találgatás helyett kézzel kipróbált mentes arányok várnak minden oldalon.';

export function TaglineRevealSection() {
  const words = useMemo(() => TAGLINE_TEXT.split(' '), []);
  const { containerRef, activeWordCount, isReducedMotion } = useTaglineReveal(words.length);

  return (
    <section
      id="filozofia"
      ref={containerRef}
      aria-label="Konyhai szemléletünk"
      className="border-y border-stone bg-card py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <p className="caption-3 mb-6 text-caramel-ink uppercase tracking-wide">
          Miért jött létre az Andi Konyhája
        </p>
        <p className="heading-2 max-w-[680px] text-ink-primary">
          {words.map((word, index) => {
            const isWordActive = isReducedMotion || index < activeWordCount;
            return (
              <span
                key={`${word}-${index}`}
                className={`inline-block transition-opacity duration-500 ease-editorial ${
                  isWordActive ? 'opacity-100' : 'opacity-30'
                }`}
              >
                {word}
                {index < words.length - 1 ? '\u00A0' : ''}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
