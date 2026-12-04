import { LegalPageShell } from '../components/common/LegalPageShell';

interface TermsPageProps {
  onBackHome: () => void;
}

export function TermsPage({ onBackHome }: TermsPageProps) {
  return (
    <LegalPageShell
      eyebrow="Általános Szerződési Feltételek"
      title="Felhasználási feltételek"
      updatedAt="2026. december 3."
      onBackHome={onBackHome}
    >
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">1. A szolgáltatás célja</h2>
        <p className="body-3 text-ink-secondary">
          Az Andi Konyhája egy letölthető receptkezelő és heti étkezéstervező PWA alkalmazás,
          amely kézzel megadott étrendi variációkkal segíti a mindennapi főzést.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">2. Allergén és egészségügyi felelősségkorlátozás</h2>
        <p className="body-3 text-ink-secondary">
          A receptek és mentes variációk tájékoztató konyhai útmutatók. Súlyos ételallergia
          vagy orvosi diéta esetén a felhasznált alapanyagok csomagolásán szereplő allergén
          jelölések ellenőrzése minden esetben a felhasználó felelőssége.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">3. Közösségi tartalmak és biztonság</h2>
        <p className="body-3 text-ink-secondary">
          A felhasználók által feltöltött receptek és hozzászólások automatikus biztonsági
          szűrésen esnek át. Tilos kártékony kód, jogsértő tartalom vagy megtévesztő
          allergén jelölés közzététele.
        </p>
      </section>
    </LegalPageShell>
  );
}
