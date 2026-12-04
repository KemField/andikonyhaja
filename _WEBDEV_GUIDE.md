# ANTIGRAVITY ENTERPRISE ARCHITECTURE & CLEAN CODE MASTER GUIDE

Ezt a fájlt az Anti-Gravity AI-ja számára hoztam létre kötelező érvényű programozási és építészeti törvénykönyvként. 
Minden generált fájlnak, komponensnek, hooknak és függvénynek 100%-ban meg kell felelnie az alábbiakban részletezett Production-Ready standardoknak.

---

## 1. ARCHITEKTÚRAI ALAPELVEK (ARCHITECTURAL PATTERNS)

### 1.1 Model-View-Controller / Separation of Concerns
Szigorúan tilos az üzleti logikát, az adatlekérést, az állapotkezelést és a vizuális megjelenítést egyetlen fájlba keverni. Minden kódnak az alábbi három réteg egyikébe kell tartoznia:

1. **MODEL (Adat és Típusdefiníciók):**
   - Csak és kizárólag TypeScript interface-eket, type-okat, enumat és adatboltokat (Zustand/Context) tartalmazhat.
   - Nem tartalmazhat UI logikát, sem JSX/HTML kódot.
   - Helye: `src/types/` vagy `src/store/`

2. **VIEW (UI és Megjelenítés):**
   - Kizárólag a HTML/JSX szerkezetért, a Tailwind stílusokért és a Framer Motion animációkért felel.
   - Nem indíthat direkt fetch/axios hívásokat, nem végezhet komplex matematikai vagy adat-transzformációs műveleteket.
   - Az adatokat és a funkciókat kizárólag a CONTROLLER rétegből (Custom Hookok) kaphatja meg prop-okon keresztül.
   - Helye: `src/components/`

3. **CONTROLLER (Custom Hooks & Üzleti Logika):**
   - Itt él az összes `useState`, `useEffect`, API hívás, kliensoldali szűrés, validáció és eseménykezelő (EventHandler).
   - Nem tartalmazhat semmilyen JSX/HTML kódot.
   - Egy tiszta JavaScript/TypeScript objektumot ad vissza, amit a VIEW réteg meghív és kicsomagol.
   - Helye: `src/hooks/`

---

## 2. COMPONENT ARCHITECTURE & CODING STANDARDS

### 2.1 Single Responsibility Principle (SRP)
- Egy függvény vagy komponens **CSAK EGYETLEN** feladatot láthat el.
- Ha egy komponens neve `UserCard`, akkor az csak a felhasználó adatainak megjelenítéséért felelhet. Nem kezelheti a jelszómódosító űrlap állapotát, nem validálhat email címet.
- Ha egy függvény meghaladja a **40 sort**, azt kötelező logikai rész-függvényekre vagy segédkomponensekre (Sub-components) darabolni.

### 2.2 Elnevezési Konvenciók (Naming Conventions)
- **Komponensek és Fájlok:** PascalCase (pl. `SidebarContainer.tsx`, `DashboardGrid.tsx`).
- **Custom Hookok:** `use` előtaggal kezdődő camelCase (pl. `useFetchUsers.ts`, `useAuthStatus.ts`).
- **Változók és Függvények:** camelCase (pl. `monthlyRevenue`, `calculateTotalProfit`).
- **Booleán (Logikai) változók:** Kötelező kérdező előtag használata: `is`, `has`, `should` (pl. `isLoading`, `hasActiveSubscription`, `shouldRenderModal`).
- **Konstansok és Környezeti változók:** UPPER_SNAKE_CASE (pl. `MAX_API_RETRIES`, `DEFAULT_THEME_COLOR`).

### 2.3 Clean Code & Refactoring Rules
- **No Magic Numbers:** Tilos nyers számokat használni a kódban. Minden fix értéket (időzítések, limitek, adókulcsok) konstansba kell kiszervezni a fájl tetején.
- **No Deep Nesting:** Tilos a 3-nál mélyebb `if-else` vagy `switch` egymásba ágyazás. Használj **Guard Clauses** (korai visszatérés) mintát:
```typescript
  // HIBÁS:
  if (user) {
    if (user.isActive) {
      return <Dashboard/>
    }
  }
  
  // HELYES (Guard Clause):
  if (!user) return <LoginRedirect/>;
  if (!user.isActive) return <DisabledAccountError/>;
  return <Dashboard/>;
```

---

## 3. ANTI-VIBECODING TÖRVÉNYKÖNYV (30 TILTOTT AI SABLON & TÍPUSHIBÁK)

Az AI kódgenerátorok hajlamosak sablonos, komolytalan, "vibecoded" dizájnelemeket generálni. Az alábbi 30 elem használata **SZIGORÚAN TILOS** a projektekben:

1. **Nincsenek agresszív, természetellenes színátmenetek (Harsh Gradients):** Kerüld a rikító, mesterséges lila-kék vagy neon átmeneteket. Használj letisztult, szilárd színeket vagy visszafogott árnyalatokat.
2. **Nincs Lucide / Generic Ikon túlhasználat:** Ne tegyél minden egyes mondat, kártya vagy cím mellé felesleges Lucide ikont. Csak ott használj ikont, ahol funkcionális jelentősége van.
3. **Nincs vakító, steril hófehér kontraszt (Pure White Backgrounds):** A természetes, prémium olvashatósághoz használj enyhén tört fehéret, meleg vagy lágy szürke háttereket (`#F8F9FA`, `#F3F4F6`, `#FAFAFA`).
4. **Nincs szivárvány színezés (Rainbow Coloring):** Szigorúan tarts be egy meghatározott, max 2-3 színből álló arculati palettát. Tilos minden kártyát más színűre színezni.
5. **Nincsenek elmosott, lebegő AI árnyékok (Drop Shadows):** Kerüld a hatalmas, diffúz, lebegő árnyékokat (`shadow-2xl` minden elemen). Használj precíz határolóvonalakat (`border`) és finom, diszkrét árnyékokat.
6. **Nincs sablonos 3 funkciós kártyasor (3 Feature Cards in a Row):** Ne építs minden weboldalt a sablonos 3 egyforma kártyából. Alkalmazz aszimmetrikus, funkcionális elrendezéseket.
7. **Nincsenek emojik az üzleti/mérnöki szövegben (Emojis in copy):** Tilos az emojik (🔥, 🚀, 💡, ⚡) használata hivatalos vállalati vagy mérnöki felületeken.
8. **Nincs folyékony üveg túlzás (Liquid Glass / Glassmorphism Overkill):** Felejtsd el a túlzó `backdrop-blur` és áttetsző üveghatásokat ott, ahol a tiszta olvashatóság a cél.
9. **Nincsenek gondolatjelek a marketing szövegben (Em Dashes `—` Overuse):** Az AI ismertetőjegye a mondatonkénti gondolatjeles fogalmazás. Írj tiszta, emberi, lényegretörő mondatokat.
10. **Nincs sablonos AI betűkészlet erőltetés (Inter/Geist/Space Grotesk):** Válassz a vállalkozás karakteréhez illő, professzionális, iparági tipográfiát.
11. **Nincs színes bal oldali csík a kártyákon (Colored Left Stripe):** Ne tegyél minden kártya bal szélére egy vékony színes sávot.
12. **Nincsenek hamis ügyfélvélemények (Fake Testimonials):** Tilos kitalált neveket, generált profilképeket és sablonos értékeléseket elhelyezni.
13. **Nincs sablonos Bento Grid túlerőltetés:** Ne kényszeríts minden tartalmat Bento rácsba, ha a tartalom struktúrája táblázatos vagy listás megjelenítést kíván.
14. **Nincs terminál ablak mockup (Terminal Window):** Ne tegyél parancssor/terminál ablakot olyan oldalra, ami nem kifejezetten fejlesztői eszközről szól.
15. **Nincsenek "Nem X, hanem Y" marketing klisék ("It's not X, it's Y"):** Kerüld a hatásvadász, semmitmondó szlogeneket.
16. **Nincsenek pipás listák mindenhol (Checkmark Bullets):** Ne tegyél zöld pipát minden felsoroláselem elé.
17. **Nincs sablonos 3 árazási oszlop (3 Pricing Tiers):** B2B és egyedi gyártási oldalakon ne generálj automatikusan "Basic / Pro / Enterprise" ártáblázatot, ha egyedi ajánlatadás történik.
18. **Kötelező a valós termékbemutatás (Real Product Demos):** Illusztrációk helyett valós műszaki rajzok, képek, konkrét paraméterek és méretek kellenek.
19. **Nincsenek túlkerekített buborék formák (Pill-shaped Buttons):** Kerüld a túlzottan lekerekített, kapszula alakú gombokat (`rounded-full`) a professzionális ipari felületeken; használj modern, mérnöki lekerekítést (`rounded-lg`, `rounded-xl`).
20. **Nincs sablonos lila-fekete kombináció (Purple and Black):** Kerüld a tipikus AI-generált lila-sötétkék sötét témát.
21. **Kötelező a Skeleton Loader:** Lassú hálózat vagy adatbetöltés esetén szürke skeleton animációval jelezd a betöltést, ne ugráló vagy üres elemekkel.
22. **Nincsenek háttérben lebegő fénygömbök (Radial Orbs):** Tilos elmosott, kör alakú színfoltokat lebegtetni a háttérben.
23. **Nincsenek pontrácsok (Dot Grids):** Ne zsúfold tele a hátteret finom pontrácsokkal, ha nincs funkcionális jelentősége.
24. **Nincs Sparkles ikon mindenhol (✨ Sparkle Icons):** Ne tegyél csillogás/sparkle ikont minden cím mellé.
25. **Nincsenek ugráló/lebegő nyilak (Animated Arrows):** Kerüld a villogó, animált mutató nyilakat.
26. **KÖTELEZŐ: ÁSZF / Felhasználási Feltételek (TOS / Terms Page):** Minden publikált oldalnak rendelkeznie kell érvényes ÁSZF hivatkozással vagy oldallal.
27. **KÖTELEZŐ: Adatkezelési Tájékoztató (Privacy Policy):** GDPR és jogszabályi megfelelőség (cookie-k, űrlapok adatkezelése).
28. **Nincsenek túlzó lebegő/nagyító animációk (Excessive Hover Animations):** A gombok és kártyák ne ugorjanak vagy növekedjenek drasztikusan hoverre.
29. **Nincsenek neon színek (Neon Colors):** Kerüld a rikító ciánkék, neonzöld és neonsárga árnyalatokat a komoly üzleti dizájnban.
30. **Nincsenek jellegtelen pasztell színek (Basic Pastel Colors):** Kerüld a fakó, kontrasztszegény pasztelleket.

---

## 4. 20 PONTOS ÉLESÍTÉSI ELLENŐRZŐLISTA (LAUNCH CHECKLIST)

Mielőtt egy weboldalt átadsz vagy élesítesz, kötelező ellenőrizni a következő 20 pontot:

1. **Adatkezelési Tájékoztató (Privacy Policy):** Elérhető, részletezi az adatok kezelését és a jogalapokat.
2. **Általános Szerződési Feltételek (Terms Page / ÁSZF):** Elérhető a láblécből vagy menüből.
3. **Egyértelmű CTA (Clear Call to Action):** A látogató számára azonnal egyértelmű, mi a következő lépés (pl. hívás, üzenetküldés).
4. **Gyakori Kérdések (FAQ Section):** Megválaszolja a legfontosabb ügyfélkérdéseket (szállítás, garancia, méretek).
5. **robots.txt:** Létezik, engedélyezi az indexelést és hivatkozik a sitemapre.
6. **sitemap.xml:** Helyesen generált XML oldaltérkép a keresőmotorok számára.
7. **Egyedi 404-es oldal (Custom 404):** Felhasználóbarát hibaoldal visszairányító linkkel.
8. **Alt címkék képeknél (Alt Text):** Minden `<img>` elem rendelkezik informatív `alt` attribútummal.
9. **Analytics felkészültség:** Tiszta kód, felkészítve analitikai szkript (GA4, Plausible) beillesztésére.
10. **Meta Címek (Meta Titles):** Egyedi, releváns `<title>` kulcsszavakkal minden oldalon.
11. **Meta Leírások (Meta Descriptions):** Tömör, informatív `<meta name="description">` összefoglaló.
12. **Közösségi megosztási címkék (Social Share / Open Graph):** `og:title`, `og:description`, `og:image`.
13. **Oldal Favicon:** Érvényes favicon megjelenítés minden böngészőlapon.
14. **Kanonikus URL-ek (Canonical URLs):** Duplikáció elleni `<link rel="canonical">` megadás.
15. **Süti tájékoztató és hozzájárulás (Cookie Consent):** Érvényes cookie banner a jogszabályoknak megfelelően.
16. **Mobilbarát kialakítás (Mobile Version):** Tesztelt, törésmentes megjelenés minden képernyőszélességen.
17. **Akadálymentesség (Accessibility / WCAG):** Megfelelő kontraszt, billentyűzetes navigáció, ARIA címkék.
18. **Működő és tesztelt űrlapok (Tested Forms):** Hibaüzenetek és sikeres visszajelzés működik.
19. **Törött linkek kizárása (Check Broken Links):** Minden belső horgony (`#`) és külső link érvényes céllal bír.
20. **Teljesítményoptimalizálás (Optimize Performance):** Tömörített CSS/JS csomagok, gyors betöltés, Gzip támogatás.