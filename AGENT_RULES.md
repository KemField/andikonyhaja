# AGENT_RULES.md — Andi Konyhája PWA Működési és Fejlesztési Törvénykönyv

Ez a dokumentum az Anti-Gravity AI és minden közreműködő fejlesztő számára kötelező érvényű szabályrendszer. Tükörpéldánya a `.antigravity/rules.md` fájlban található; mindkettőt szinkronban kell tartani.

---

## 1. KÖTELEZŐ OLVASÁSI SORREND MINDEN ÚJ FELADAT ELŐTT

Mielőtt bármilyen fájlt létrehoznál vagy módosítanál, olvasd be ebben a sorrendben:
1. `AGENT_RULES.md` (ez a fájl)
2. `PROJECT_ARCHITECTURE.md` (Single Source of Truth: stack, lane, védett modulok)
3. `TASK_TRACKER.md` (aktuális mérföldkő, nyitott feladatok, changelog)
4. `design-system/MASTER.md` (színek, tipográfia, spacing, radius, animáció)
5. `security/data-map.yaml` (Stage 0 adatleltár, RLS jogosultsági mátrix)
6. Releváns referencia guide-ok a projekt gyökerében (`_WEBDEV_GUIDE.md`, `_CYBERSECURITY_GUIDE.md`, `_LANDING_PAGE_GUIDE.md`, `_ANIMATION_GUIDE.md`, `_SECURITY_AUDIT_SKILL.md`)

---

## 2. ÜZEMELTETÉSI ÉS MÓDOSÍTÁSI ALAPSZABÁLYOK

1. **Localhost és ISPConfig kompatibilitás:**
   - A projektnek azonnal futnia kell Vite dev szerveren, helyi XAMPP statikus buildként és ISPConfig `web/` mappába másolva FTP-n keresztül.
   - A Vite build kötelezően relatív útvonalakat használ (`base: './'`). Minden asset hivatkozás relatív (`./assets/...`, `./manifest.json`, `./favicon.svg`).
   - A produkciós futáshoz nem lehet kötelező Node.js szerver runtime a tárhelyen.
   - **Telepíthető PWA követelmény:** A projekt valódi letölthető PWA (`manifest.json` `192/512/maskable` PNG ikonokkal, `apple-touch-icon`, offline `sw.js`, natív `beforeinstallprompt` + iOS telepítési útmutató). Új modulok nem törhetik meg a standalone megjelenést és a safe-area margókat.
2. **Moduláris kódmódosítás:**
   - **TILOS** a teljes projektet vagy meglévő stabil modulokat újraírni.
   - Minden iterációban kizárólag a kért komponenst, hookot vagy szolgáltatást módosítsd a meglévő TypeScript interfészek épségének megőrzésével.
3. **Élő Dokumentáció:**
   - Minden kódmódosítással együtt kötelező frissíteni a `PROJECT_ARCHITECTURE.md`, `TASK_TRACKER.md` és szükség esetén az `AGENT_RULES.md` fájlokat.

---

## 3. CLEAN ARCHITECTURE ÉS KÓDOLÁSI SZABÁLYOK (`_WEBDEV_GUIDE.md`)

### 3.1 Háromrétegű Szétválasztás (Separation of Concerns / MVC)
- **MODEL (`src/types/`):** Kizárólag TypeScript `interface`, `type`, `enum` definíciók. Semmi UI, semmi JSX, semmi mellékhatás.
- **VIEW (`src/components/`, `src/pages/`):** Kizárólag JSX/HTML struktúra, Tailwind / design token stílusok és Framer Motion megjelenítés. TILOS direkt `fetch`, `axios` vagy `supabase.from(...)` hívás a UI rétegben.
- **CONTROLLER (`src/hooks/`):** Állapotkezelés (`useState`, `useEffect`, `useMemo`), üzleti logika, kliensoldali validáció, eseménykezelők. Semmi JSX/HTML.
- **SERVICES (`src/services/security/`, `src/services/api/`):** DOMPurify sanitizálás, Zod schemák, Supabase/API kliens absztrakciók.

### 3.2 Kódminőségi Korlátok
- **Max 40 soros függvény limit:** Ha egy függvény vagy komponens meghaladja a 40 sort, kötelező segédfüggvényekre vagy alkomponensekre bontani.
- **Guard Clauses:** Tilos a 3 szintnél mélyebb `if-else` egymásba ágyazás; kötelező a korai visszatérés.
- **No Magic Numbers:** Minden küszöbérték, limit és időzítés `UPPER_SNAKE_CASE` konstansban szerepeljen a fájl tetején.
- **Elnevezés:** Komponensek `PascalCase`, Hookok `useCamelCase`, logikai változók `is` / `has` / `should` előtaggal, konstansok `UPPER_SNAKE_CASE`.

---

## 4. KONFLIKTUS-FELOLDÁS ÉS DESIGN RENDSZER

A felhasználói **olaszos editorial arculat** felülírja a `_LANDING_PAGE_GUIDE.md` alapértelmezett font- és színpaletta-preferenciáját az alábbi szigorú keretek között:
- **Arculati színpaletta:** Meleg krém háttér (`#F7F3EA`, `#FFF4C3`), olívazöld (`#5B6940` és AAA akciógomb `#3D4829`), karamell (`#B38655`, AAA szöveg `#6B4C2A`), bézs (`#D9D3C6`), sötét olíva-szén szöveg (`#1F2418` a `>= 7:1` WCAG AAA kontraszthoz).
- **Tipográfia:** Editorial serif címsorok (`Lora`, teljes magyar ékezet-támogatással) + tiszta sans törzsszöveg (`Manrope`). TILOS dőlt betű (`italic`) és ultra-bold (`900`/`black`) használata. Minden méret a Tailwind típus-skálára esik, nevesített osztályokkal (`heading-1`..`caption-5`).
- **Ikonkészlet:** Kizárólag Phosphor Icons (`@phosphor-icons/react`), egységes vonalvastagsággal.
- **Kötelező `_LANDING_PAGE_GUIDE.md` szabályok (nem írhatók felül):**
  - **B2 Spacing tábla:** Csak a `0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96px` értékek.
  - **B3 Nested Radius képlet:** `inner = outer - gap`, ha `gap < 32px` és az eredmény `> 2px`.
  - **B7 Motion görbe:** `cubic-bezier(0.22, 1, 0.36, 1)`, csak `transform` és `opacity` animálható, kötelező `prefers-reduced-motion` tiszteletben tartása.
  - **B9 Teljes interaktív állapotkészlet:** Hover, Active (`scale(0.98)`), Focus (látható AAA fókuszgyűrű), Loading (Skeleton Loader), Empty, Error (inline + `aria-live="assertive"`).
  - **B11 Tagline Reveal szekció:** Kötelező külön nagy tipográfiai szekció, legalább 2 sorral, szavankénti görgetéses aktiválással (`IntersectionObserver` / `requestAnimationFrame` throttle).

---

## 5. A 30 ANTI-VIBECODING TILTÁS

1. Nincs agresszív, természetellenes színátmenet (háttéren semmilyen gradient nincs).
2. Nincs felesleges ikon-túlhasználat; ikon csak funkcionális szerepben jelenhet meg.
3. Nincs vakító `#FFFFFF` alapháttér; meleg krém (`#F7F3EA`) az alapszín.
4. Nincs szivárvány színezés; szigorú 3-4 tónusos editorial paletta.
5. Nincsenek elmosott, óriási lebegő árnyékok (`shadow-2xl`); precíz, teljes körbefutó `border` vonalak.
6. Nincs sablonos 3 egyforma funkciós kártyasor.
7. Nincsenek emojik a UI-ban és a szövegekben.
8. Nincs túlzott glassmorphism / olvashatóságot rontó `backdrop-blur`.
9. Nincsenek gondolatjelek (`—`) és szövegközi kötőjelek (`-`) a marketing szövegekben.
10. Nincs sablonos Inter/Roboto/Arial/Space Grotesk tipográfia.
11. Nincs kártya bal oldalára tett színes sáv (a border körbefut vagy nincs).
12. Nincsenek kitalált ügyfélvélemények, hamis nevek vagy kitalált statisztikák.
13. Nincs kényszerített Bento Grid.
14. Nincs fejlesztői terminál ablak mockup.
15. Nincsenek „Nem X, hanem Y” marketing klisék.
16. Nincsenek zöld pipás felsorolások mindenhol.
17. Nincs sablonos 3 oszlopos árazási tábla.
18. Kötelező a valós termékbemutatás (élő mentesítő recept-előnézet).
19. Nincsenek túlkerekített kapszula gombok (`rounded-full`) az elsődleges UI vezérlőkön; editorial `rounded-lg` / `rounded-xl` és nested radius szabály.
20. Nincs lila-fekete AI sötét téma.
21. Kötelező a Skeleton Loader adatbetöltésnél.
22. Nincsenek háttérben lebegő fénygömbök (Radial Orbs).
23. Nincsenek dekoratív pontrácsok (Dot Grids).
24. Nincs csillogás/sparkle ikon minden cím mellett.
25. Nincsenek ugráló, animált nyilak.
26. Kötelező az ÁSZF / Felhasználási feltételek link és oldal.
27. Kötelező az Adatkezelési tájékoztató (GDPR) link és oldal.
28. Nincsenek túlzó hover nagyító/ugráló animációk.
29. Nincsenek neon színek.
30. Nincsenek kontrasztszegény, jellegtelen pasztellek.

---

## 6. ZERO TRUST BIZTONSÁGI ÉS AUDIT SZABÁLYOK (`_CYBERSECURITY_GUIDE.md` + `_SECURITY_AUDIT_SKILL.md`)

1. **Tárolási tilalom:** TILOS auth tokent, jelszót, API kulcsot vagy PII adatot `localStorage` vagy `sessionStorage` tárolóban tartani.
2. **XSS és Injektálás elleni védelem:** TILOS nyers `dangerouslySetInnerHTML`, `innerHTML` vagy `eval()` használata. Minden felhasználói bemenet és komment kötelezően Zod validáción és DOMPurify tisztításon megy át (`src/services/security/`). Külső URL-eknél csak `http://`, `https://`, `mailto:` protokoll engedélyezett.
3. **Akadálymentes hibaüzenetek:** Minden hiba- és biztonsági visszajelzés `role="alert"` + `aria-live="assertive"` attribútummal, Phosphor ikonnal és `>= 7:1` AAA kontraszttal jelenik meg.
4. **Architecture Lane & RLS (Lane B):** Client SPA + Supabase architektúra esetén minden táblán kötelező a Row Level Security (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY`) és a `security/data-map.yaml` szerinti policy-k differenciális tesztelése (tulajdonos / másik felhasználó / anonim).
5. **Őszinte Audit Elv:** Soha ne jelentsd ki, hogy „az alkalmazás biztonságos”. Nevezd meg pontosan, mely ellenőrzések futottak le és mentek át, és sorold fel expliciten, mi nem került még ellenőrzésre. Mindig a hiányzó kontrollt (pl. RLS) jelentsd, ne a publikus anon kulcs jelenlétét.
6. **Production Build Sanitization:** Éles buildben a `console.log`/`console.debug` hívások eltávolítása és a publikus `.map` source mapek tiltása kötelező (`vite.config.ts`).
