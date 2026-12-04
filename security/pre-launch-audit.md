# security/pre-launch-audit.md — 20 Pontos Pre-Launch Biztonsági, SEO és A11Y Audit

> **Projekt:** Andi Konyhája PWA (`v1.0.0-rc1`) | **Dátum:** 2026-12-03 | **Architecture Lane:** `Lane B` (Client SPA + Supabase RLS)
> **Audit elv (`_SECURITY_AUDIT_SKILL.md`):** Ez a jelentés kizárólag a ténylegesen ellenőrzött tételeket jelöli `PASSED`-ként, és nyíltan listázza a még élesítés előtti manuális/élő ellenőrzéseket.

---

## 20 Pontos Élesítési Ellenőrzőlista (`_CYBERSECURITY_GUIDE.md` §10 + `_WEBDEV_GUIDE.md` §4)

| # | Terület | Státusz | Ellenőrzött tény / Megjegyzés |
| :--- | :--- | :--- | :--- |
| 1 | **Adatkezelési Tájékoztató (Privacy)** | `ACTION REQUIRED (Élesítés előtt)` | `PrivacyPolicyPage.tsx` elérhető a láblécből és a süti sávból; a `{{adatkezelo_nev}}`, `{{adatkezelo_cim}}`, `{{adatkezelo_email}}` mezőket valós cégadatokra kell cserélni élesítés előtt. |
| 2 | **ÁSZF (Terms Page)** | `PASSED (Kód)` | `TermsPage.tsx` elérhető, tartalmazza az allergén felelősségkorlátozást és a közösségi tartalmi szabályokat. |
| 3 | **Egyértelmű CTA** | `PASSED (Kód)` | Hero 1 elsődleges CTA (`#elo-elonezet`), PWA telepítési CTA-k (`PwaInstallButton`), nyílt átirányítás nélkül. |
| 4 | **FAQ szekció** | `PASSED (Kód)` | 8 pontos akadálymentes harmonika (`FaqSection.tsx`), statikus szöveggel, nyers HTML injektálás nélkül. |
| 5 | **robots.txt** | `PASSED (Build)` | `dist/robots.txt` jelen van; tiltja a `/admin/`, `/api/`, `/staging/`, `/profil/` útvonalakat és hivatkozik a sitemapre. |
| 6 | **sitemap.xml** | `PASSED (Build)` | `dist/sitemap.xml` jelen van, kizárólag publikus HTTPS URL-lel. |
| 7 | **Egyedi 404 oldal** | `PASSED (Kód)` | `NotFoundPage.tsx` stack trace és belső hiba szivárgása nélkül, egyértelmű vissza gombbal. |
| 8 | **Alt címkék és SVG integritás** | `PASSED (Kód)` | Dekoratív ikonokon `aria-hidden="true"`, interaktív gombokon leíró `aria-label`, `public/favicon.svg` script-mentes. |
| 9 | **Analytics & Zero Leakage** | `PASSED (Kód)` | Harmadik feles követő szkript nincs bekötve; CSP `connect-src` csak `'self'` és `https://*.supabase.co`. |
| 10 | **Meta Címek (`<title>`)** | `PASSED (Kód)` | `useAppRoute.ts` kizárólag fix, belső szótárból állítja a `document.title`-t (DOM-XSS kizárva). |
| 11 | **Meta Leírások** | `PASSED (Build)` | `index.html` tartalmazza a tiszta magyar `<meta name="description">` leírást. |
| 12 | **Social Share (Open Graph)** | `PASSED (Build)` | `og:title`, `og:description`, `og:type`, `og:url` (`https://`), `og:locale` beállítva. |
| 13 | **Favicon és PWA Ikonok** | `PASSED (Build)` | `favicon.svg` + `180/192/512/maskable` PNG ikonok a `dist/icons/` mappában. |
| 14 | **Kanonikus URL** | `PASSED (Build)` | `<link rel="canonical" href="https://andikonyhaja.hu/" />` HTTPS protokollal megadva. |
| 15 | **Süti Hozzájárulás (Cookie Consent)** | `PASSED (Kód)` | `CookieConsentBanner.tsx` + `consentStorage.ts` (`SameSite=Lax`, HTTPS esetén `; Secure`), `localStorage` használat nélkül. |
| 16 | **Mobilbarát + PWA Standalone** | `PASSED (Kód) / PENDING LIVE 390px` | Safe-area `BottomTabBar`, `>= 48×48px` touch targetek, 3D/nehéz animációk nélkül; élő 390px böngészős ellenőrzés élesítés előtt javasolt. |
| 17 | **WCAG AAA Akadálymentesség** | `PASSED (Token/Kód)` | `>= 7:1` kontrasztú paletta (`#1F2418` / `#F7F3EA`, `#FFF4C3` / `#3D4829`), `aria-live="assertive"` hibaüzenetek ikonnal, `MotionConfig reducedMotion="user"`. |
| 18 | **Űrlap Validáció (Zod + DOMPurify)** | `PASSED (Kód)` | `RecipeSubmissionSchema`, `RecipeCommentSchema`, `RecipeRatingSchema` + `sanitizePlainText` minden bevitelre; `0` `dangerouslySetInnerHTML` találat. |
| 19 | **Linkek Integritása** | `PASSED (Kód)` | Nincs `#` halott link; videó embedek szigorúan `youtube-nocookie.com` / `player.vimeo.com` whitelisthez és `sandbox`-hoz kötve. |
| 20 | **Teljesítmény és Offline Degradáció** | `PASSED (Build)` | Vite `manualChunks` aktív (minden JS csomag `< 140 kB`), `sourcemap: false`, `console.*` eltávolítva, offline `sw.js` + `OfflineStatusBanner` aktív. |

---

## Kötelező Élesítés Előtti Lépések (Ami még NEM futott élő környezeten)

1. **GDPR adatok véglegesítése:** a `src/pages/PrivacyPolicyPage.tsx` fájlban lévő `{{adatkezelo_nev}}`, `{{adatkezelo_cim}}`, `{{adatkezelo_email}}` helyőrzők cseréje.
2. **Supabase RLS élesítés és differenciális teszt (`security/supabase-rls.sql`):**
   - A séma lefuttatása a Supabase projektben.
   - Két tesztfiókkal (`User A`, `User B`) és anonim (`publishable/anon`) kulccsal visszamérni, hogy `User A` privát receptjeit és heti kajatervét `User B` és anonim kérés **0 sorral** kapja vissza.
3. **ISPConfig éles fejléc- és PWA próba:** a `dist/` feltöltése után HTTPS alatt ellenőrizni a `public/.htaccess` CSP/HSTS fejléceit, valamint valós Android és iOS készüléken a telepítést, a Screen Wake Lockot és az időzítő hangját.
