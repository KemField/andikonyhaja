import { LegalPageShell } from '../components/common/LegalPageShell';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

export function PrivacyPolicyPage({ onBackHome }: PrivacyPolicyPageProps) {
  return (
    <LegalPageShell
      eyebrow="GDPR 13. cikk szerinti tájékoztatás"
      title="Adatkezelési tájékoztató"
      updatedAt="2026. december 3."
      onBackHome={onBackHome}
    >
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">1. Az adatkezelő adatai</h2>
        <p className="body-3 text-ink-secondary">
          Szolgáltató: Andi Konyhája ({'{{adatkezelo_nev}}'}, székhely: {'{{adatkezelo_cim}}'},
          kapcsolat: {'{{adatkezelo_email}}'}). Az éles indulás előtt a végleges cégadatok
          kitöltése kötelező.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">2. Kezelt adatok köre és tárolása</h2>
        <p className="body-3 text-ink-secondary">
          A publikus nyitóoldal regisztráció és személyes adat megadása nélkül használható.
          A későbbi felhasználói fiókadatok, étrendi preferenciák és privát receptek
          kizárólag szerveroldali jogosultsági szabályokkal védett adatbázisban tárolódnak.
          Hitelesítési tokent és személyes adatot nem tárolunk böngésző helyi tárolóban.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">3. Sütik és PWA gyorsítótár</h2>
        <p className="body-3 text-ink-secondary">
          A süti hozzájárulás állapotát kizárólag a szükséges funkcionális süti rögzíti.
          A letölthető PWA Service Worker csak a felület gyors megjelenítéséhez szükséges
          statikus fájlokat tárolja a készüléken.
        </p>
      </section>
      <section className="space-y-2">
        <h2 className="heading-5 text-ink-primary">4. Érintetti jogok</h2>
        <p className="body-3 text-ink-secondary">
          Ön bármikor kérhet tájékoztatást, helyesbítést, törlést vagy adatkezelési
          korlátozást a megadott elérhetőségen, valamint panasszal élhet a NAIH felé.
        </p>
      </section>
    </LegalPageShell>
  );
}
