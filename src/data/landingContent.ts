export interface BenefitItem {
  id: string;
  code: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  detail: string;
}

export interface ProofSpecItem {
  id: string;
  metric: string;
  label: string;
  explanation: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const LANDING_BENEFITS: BenefitItem[] = [
  {
    id: 'hand-verified-variations',
    code: '01',
    title: 'Kézzel ellenőrzött mentes variációk',
    description:
      'Minden gluténmentes, laktózmentes, tejfehérjementes, tojásmentes, cukormentes vagy vegán változatot a recept szerzője rögzít. Ha egy fogásnál csak két variáció működik jól a konyhában, kizárólag az a kettő kapcsolható be.',
  },
  {
    id: 'installable-pwa',
    code: '02',
    title: 'Letölthető alkalmazás telefonra és gépre',
    description:
      'Egyetlen érintéssel kiteheted a kezdőképernyődre alkalmazásáruház nélkül. Saját ikonnal, teljes képernyős főzési nézettel indul, és gyenge hálózaton is megtartja az alapfelületet.',
  },
  {
    id: 'calm-cooking-surface',
    code: '03',
    title: 'Nyugodt, reklámmentes konyhai nézet',
    description:
      'Meleg pergamen háttér, nagy kontrasztú tipográfia és felugró hirdetések nélküli elrendezés. A hozzávalókat főzés közben kipipálhatod, a képernyőt pedig nem kell lisztes kézzel újra feloldanod.',
  },
  {
    id: 'weekly-plan-shopping',
    code: '04',
    title: 'Pontos adagok és mentes bevásárlólista',
    description:
      'Egytől tizenkét adagig automatikusan átszámol minden mennyiséget. A heti kajatervbe tett ételekből a kiválasztott mentesség szerint összeadott bevásárlólista készül.',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    id: 'step-install',
    stepNumber: '01',
    title: 'Töltsd le a kezdőképernyődre',
    description:
      'Nyisd meg a böngésződben, és telepítsd PWA alkalmazásként Androidon, iPhone készüléken vagy asztali gépen.',
    detail: 'Áruház, nagy tárhelyigény és felesleges engedélykérések nélkül.',
  },
  {
    id: 'step-switch',
    stepNumber: '02',
    title: 'Kapcsold be a saját mentességedet',
    description:
      'Válassz a recepthez kézzel megadott étrendi variációk közül, és állítsd be, hány főre főzöl.',
    detail: 'A cserélt hozzávalók kiemelve, séf megjegyzéssel együtt jelennek meg.',
  },
  {
    id: 'step-cook',
    stepNumber: '03',
    title: 'Főzz nyugodtan és tervezd meg a hetet',
    description:
      'Pipáld ki a lépéseket, használd a beépített időzítőt, vagy tedd el a fogást a heti menübe és a bevásárlólistába.',
    detail: 'Minden adat védett hozzáféréssel, reklámkövetők nélkül működik.',
  },
];

export const PRODUCT_PROOF_SPECS: ProofSpecItem[] = [
  {
    id: 'spec-diets',
    metric: '6 étrend',
    label: 'Kézzel rögzített mentességi kategória',
    explanation: 'Gluténmentes, laktózmentes, tejfehérjementes, tojásmentes, cukormentes és vegán.',
  },
  {
    id: 'spec-servings',
    metric: '1 és 12 között',
    label: 'Azonnali adagszám számítás',
    explanation: 'Minden hozzávaló tizedes pontossággal igazodik a választott adagszámhoz.',
  },
  {
    id: 'spec-ads',
    metric: '0 reklámsáv',
    label: 'Tiszta olvasási környezet',
    explanation: 'Nincsenek felugró videók, ugráló bannerek vagy figyelmet elterelő hirdetések.',
  },
  {
    id: 'spec-pwa',
    metric: 'PWA telepítés',
    label: 'Önálló alkalmazás ablak',
    explanation: 'Böngészőből közvetlenül letölthető Android, iOS és asztali környezetbe is.',
  },
];

export const LANDING_FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'faq-install-how',
    question: 'Hogyan tölthetem le az Andi Konyháját a telefonomra?',
    answer:
      'Az alkalmazás modern PWA szabványra épül. Androidon és asztali Chrome vagy Edge böngészőben kattints az Alkalmazás telepítése gombra, és a rendszer közvetlenül a kezdőképernyődre helyezi. iPhone vagy iPad Safari böngészőben koppints a Megosztás gombra, majd válaszd a Hozzáadás a főképernyőhöz pontot.',
  },
  {
    id: 'faq-offline',
    question: 'Működik az alkalmazás gyenge konyhai térerő mellett is?',
    answer:
      'Igen. A beépített Service Worker a készüléken tárolja az alkalmazás alapfelületét és stílusait, így a telepített ikonról akkor is azonnal elindul, ha átmenetileg megszakad a kapcsolat. Offline állapotban egyértelmű jelzést kapsz a képernyő tetején.',
  },
  {
    id: 'faq-manual-variations',
    question: 'Miért nem érhető el minden recepthez mind a hat mentesség?',
    answer:
      'A biztonságos és ízletes végeredmény érdekében nem használunk automatikus alapanyag tippelést. Egy mentes gomb csak akkor aktív, ha a recept készítője kézzel megadta a kipróbált helyettesítéseket és az elkészítési megjegyzést.',
  },
  {
    id: 'faq-wake-lock',
    question: 'Elsötétül a telefon kijelzője főzés közben?',
    answer:
      'A receptoldal beépített Screen Wake Lock támogatást kap, így főzési módban a képernyő mindaddig ébren marad, amíg be nem fejezed az ételt vagy ki nem kapcsolod a módot.',
  },
  {
    id: 'faq-private-recipes',
    question: 'Tudok saját, csak magamnak látható családi recepteket is menteni?',
    answer:
      'Igen. Új recept feltöltésekor eldöntheted, hogy publikus legyen a közösség számára, vagy privát maradjon. A privát recepteket szerveroldali jogosultsági szabályok védik, más felhasználók nem férhetnek hozzájuk.',
  },
  {
    id: 'faq-daily-menu',
    question: 'Hogyan áll össze a Napi Menü ajánló?',
    answer:
      'A Napi Menü minden nap automatikusan sorsol egy reggelit, egy ebédet és egy vacsorát az előző nap tíz legjobban értékelt publikus receptje közül.',
  },
  {
    id: 'faq-security',
    question: 'Hogyan véditek a fiókomat és a megadott adataimat?',
    answer:
      'Az alkalmazás nem tárol jelszavakat, munkamenet tokeneket vagy személyes adatokat a böngésző helyi tárolójában. Minden beküldött recept és hozzászólás szigorú szerkezetellenőrzésen és XSS elleni tisztításon halad át.',
  },
  {
    id: 'faq-uninstall',
    question: 'Bármikor eltávolíthatom a telepített alkalmazást?',
    answer:
      'Igen. A kezdőképernyőre telepített Andi Konyhája ikon ugyanúgy egyetlen mozdulattal törölhető, mint bármely más alkalmazás, anélkül hogy felesleges háttérfájlokat hagyna a készüléken.',
  },
];
