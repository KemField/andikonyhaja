# TASK_TRACKER.md — Andi Konyhája PWA Fejlesztési Terv

> **Aktuális fázis:** M0–M6 összes fejlesztési mérföldkő elkészült (`v1.0.0-rc1`) — élesítés előtti külső lépések (`security/pre-launch-audit.md`): GDPR cégadatok kitöltése, Supabase RLS differenciális próba és éles HTTPS PWA telepítési teszt.

---

## Mérföldkövek

### M0 — Irányítás, Design System, Biztonság és Alap Infrastruktúra
- [x] `AGENT_RULES.md` és `.antigravity/rules.md` létrehozása
- [x] `PROJECT_ARCHITECTURE.md` létrehozása
- [x] `TASK_TRACKER.md` létrehozása
- [x] `design-system/MASTER.md` létrehozása (olaszos-editorial paletta, AAA kontraszt, B2 spacing, B3 nested radius)
- [x] `security/data-map.yaml` létrehozása (Stage 0 adatleltár és Supabase RLS policy terv)
- [x] Vite + React 18 + TypeScript + Tailwind CSS + Framer Motion + Phosphor Icons + Zod + DOMPurify alapkonfiguráció (`base: './'`, no sourcemap, console drop)
- [x] ISPConfig-kompatibilis `public/.htaccess`, `public/manifest.json` (192/512/maskable PNG ikonokkal), `public/sw.js` (offline app shell), `public/robots.txt`, `public/sitemap.xml`, `public/favicon.svg`, `public/icons/*`
- [x] Alap rétegek: `src/types/*`, `src/services/security/*`, `src/hooks/useDietaryRecipe.ts`, `src/hooks/useTaglineReveal.ts`, `src/hooks/usePwaInstall.ts`, `src/components/common/*`

### M1 — Publikus Landing Page (A6 sorrend szerint, szekciónként) & Telepíthető PWA
- [x] Landing Navigáció (`LandingNavbar.tsx`) + Skip to content link + kompakt PWA telepítő gomb
- [x] 1. Hero szekció + élő interaktív mentesítő recept előnézet (`Mindenes` / `Gluténmentes` / `Laktózmentes`, adagszám-kalkulátor, kipipálható hozzávalók)
- [x] B11 Tagline Reveal szekció (szavankénti görgetéses aktiválás, `prefers-reduced-motion` támogatás)
- [x] 2. Benefits szekció (aszimmetrikus 4 pontos editorial elrendezés)
- [x] 3. How it works szekció (3 lépéses működés + közvetlen PWA telepítő CTA)
- [x] 4. Proof szekció (ellenőrizhető specifikációk + élő eszköz PWA állapotkártya, hamis vélemények nélkül)
- [x] 5. FAQ szekció (8 kérdés és válasz, akadálymentes harmonika)
- [x] 6. Final CTA + Footer (PWA letöltési fókusz + jogi és süti beállítás linkek)
- [x] Jogi oldalak és hibakezelés: Adatkezelési tájékoztató (`PrivacyPolicyPage`), ÁSZF (`TermsPage`), GDPR `CookieConsentBanner` (`SameSite=Lax` cookie), Egyedi 404 oldal (`NotFoundPage`), `OfflineStatusBanner` és `PwaInstallGuideModal` (Android/Desktop `beforeinstallprompt` + iOS Safari útmutató)

### M2 — App Shell és 5 Elemű Navigáció
- [x] Mobil Bottom Tab Bar (`Felfedezés`, `Napi Menü`, `+ Új recept`, `Kajaterv`, `Profil`) safe-area támogatással (`BottomTabBar.tsx`, `MobileAppHeader.tsx`)
- [x] Asztali Top Navbar azonos 5 fő útvonallal és aktív oldal jelöléssel (`TopNavbar.tsx`, `AppShell.tsx`)
- [x] Kliensoldali router bővítése mind az 5 alkalmazásnézetre és PWA App Shortcuts hozzáadása (`manifest.json`)
- [x] Supabase környezeti adapter (`src/services/api/supabaseConfig.ts`, `.env.example`) és receptkatalógus szolgáltatás (`src/services/api/recipeService.ts`)
- [x] Alap alkalmazásnézetek: `DiscoverPage` (élő szűrő + Skeleton Loader), `DailyMenuPage`, `CreateRecipePage`, `PlannerPage`, `ProfilePage` (6 étrendi preferencia + PWA állapot)

### M3 — Recept Oldal és Mentesítő Motor
- [x] Mind a 6 mentesség támogatása (gluténmentes, laktózmentes, tejfehérjementes, tojásmentes, cukormentes, vegán) szigorúan a kézzel megadott variációk alapján (`DietarySwitcher.tsx`, `useDietaryRecipe.ts`)
- [x] Adagszám-kalkulátor (1–12 adag) és kipipálható hozzávalólista (`IngredientsSection.tsx`, `RecipeDetailPage.tsx`)
- [x] YouTube (`youtube-nocookie.com`) / Vimeo biztonságos, click-to-load videó beágyazás (`SafeVideoEmbed.tsx`)
- [x] Screen Wake Lock API hook (`useWakeLock.ts`) és vezérlő (`WakeLockToggle.tsx`) főzés közbeni képernyő ébrentartáshoz
- [x] Beépített konyhai időzítő (`useKitchenTimer.ts`, `KitchenTimerCard.tsx`) és lépésből indítható kipipálható főzési lépések (`RecipeStepsList.tsx`)

### M4 — Új Recept Feltöltő Űrlap
- [x] Strukturált recept feltöltő felület (`CreateRecipePage.tsx`, `useCreateRecipeForm.ts`, `RecipeBasicsFields.tsx`, `IngredientsEditor.tsx`, `StepsEditor.tsx`)
- [x] Kézi mentes variációk felvétele és szerkesztése (6 kategória, alapanyag-cserék + `Cserélve` jelölés + séf megjegyzés: `DietaryVariationsEditor.tsx`)
- [x] Privát / publikus láthatósági kapcsoló (privát receptek rejtve maradnak a publikus Felfedezés listából)
- [x] Szigorú Zod kliensoldali validáció (`RecipeSubmissionSchema`) és DOMPurify tisztítás (`recipeService.createRecipe`) + akadálymentes `aria-live="assertive"` hibaüzenet és hiba-rázkódás animáció

### M5 — Közösségi Réteg és Napi Menü
- [x] 1–5 csillagos recept értékelő rendszer (`RatingWidget.tsx`, `communityService.ts`, Zod `RecipeRatingSchema`, 1 felhasználó / 1 recept szavazat frissítés)
- [x] DOMPurify-jal tisztított komment szekció, saját komment törlés és jelentési állapot (`CommentSection.tsx`, `useRecipeCommunity.ts`, privát recepteknél letiltva)
- [x] Napi Menü oldal: determinisztikus napi 1 reggeli, 1 ebéd és 1 vacsora sorsolás a legjobban értékelt Top 10 publikus receptből + átlátható Top 10 merítési lista (`dailyMenuService.ts`, `useDailyMenu.ts`, `DailyMenuPage.tsx`)

### M6 — Heti Kajaterv, Bevásárlólista és Pre-Launch Audit
- [x] Heti Kajaterv (hétfőtől vasárnapig, étkezésenként választott mentességgel és adagszámmal: `PlannerPage.tsx`, `MealPlanAddForm.tsx`, `WeeklyPlannerGrid.tsx`, `useWeeklyMealPlan.ts`, gyors hozzáadás a `RecipeDetailPage`-ről `useQuickAddMealPlan.ts`)
- [x] Automatikus, mentesített és összesített bevásárlólista kipipálható és vágólapra másolható nézetben (`mealPlanService.ts`, `ShoppingListPanel.tsx`)
- [x] Vite `manualChunks` optimalizálás (minden JS csomag `< 140 kB`) és teljes Supabase RLS séma (`security/supabase-rls.sql`)
- [x] Pre-Launch 20 pontos biztonsági, SEO és WCAG AAA akadálymentességi audit jegyzőkönyv (`security/pre-launch-audit.md`); élő Supabase differenciális jogosultsági teszt és éles HTTPS próba a publikáláskor futtatandó

---

## CHANGELOG

| Dátum | Verzió | Leírás | Érintett fájlok |
| :--- | :--- | :--- | :--- |
| 2026-12-03 | v0.1.0 | M0 irányítási fájlok, Design System, Stage 0 biztonsági adatleltár, Vite PWA alapstruktúra, `useDietaryRecipe` és `useTaglineReveal` hookok, valamint M1 Landing Navbar, Hero és Tagline Reveal szekció elkészítése. | `AGENT_RULES.md`, `.antigravity/rules.md`, `PROJECT_ARCHITECTURE.md`, `TASK_TRACKER.md`, `design-system/MASTER.md`, `security/data-map.yaml`, `public/*`, `src/types/*`, `src/services/security/*`, `src/hooks/*`, `src/components/*`, `src/pages/LandingPage.tsx` |
| 2026-12-03 | v0.2.0 | M1 befejezése és letölthető PWA réteg: PNG ikonok (`180/192/512/maskable`), frissített `manifest.json` + offline `sw.js`, `usePwaInstall` (`beforeinstallprompt` + iOS útmutató + offline érzékelés), `useAppRoute`, `useCookieConsent`, Benefits, HowItWorks, Proof, FAQ, FinalCTA, Footer, Privacy, Terms és 404 oldal. | `public/icons/*`, `public/manifest.json`, `public/sw.js`, `index.html`, `src/types/pwa.types.ts`, `src/services/security/consentStorage.ts`, `src/hooks/usePwaInstall.ts`, `src/hooks/useAppRoute.ts`, `src/hooks/useCookieConsent.ts`, `src/data/landingContent.ts`, `src/components/pwa/*`, `src/components/landing/*`, `src/components/common/CookieConsentBanner.tsx`, `src/components/common/LegalPageShell.tsx`, `src/pages/*`, `src/App.tsx` |
| 2026-12-03 | v0.3.0 | M2 App Shell és 5 elemű navigáció: safe-area mobil `BottomTabBar`, `MobileAppHeader`, asztali `TopNavbar`, `AppShell`, PWA `shortcuts` a `manifest.json`-ban, `supabaseConfig.ts` + `.env.example`, `recipeService.ts`, `useDiscoverRecipes`, `useUserDietPreferences`, valamint `DiscoverPage`, `DailyMenuPage`, `CreateRecipePage`, `PlannerPage` és `ProfilePage`. | `public/manifest.json`, `.env.example`, `src/types/pwa.types.ts`, `src/hooks/useAppRoute.ts`, `src/hooks/useDiscoverRecipes.ts`, `src/hooks/useUserDietPreferences.ts`, `src/services/api/*`, `src/data/sampleRecipes.ts`, `src/components/layout/*`, `src/components/recipe/RecipeSummaryCard.tsx`, `src/pages/app/*`, `src/App.tsx` |
| 2026-12-03 | v0.4.0 | M3 Recept Oldal és Mentesítő Motor: `#/recept/:id` útvonal, 6 mentességes `DietarySwitcher` (nem megadott variációk tiltva), `IngredientsSection`, `useWakeLock` + `WakeLockToggle`, `useKitchenTimer` + `KitchenTimerCard`, whitelistelt `SafeVideoEmbed`, kipipálható `RecipeStepsList` lépés-időzítővel és teljes `RecipeDetailPage`. | `src/types/recipe.types.ts`, `src/types/pwa.types.ts`, `src/data/*`, `src/services/api/recipeService.ts`, `src/hooks/useAppRoute.ts`, `src/hooks/useRecipeDetail.ts`, `src/hooks/useWakeLock.ts`, `src/hooks/useKitchenTimer.ts`, `src/components/recipe/*`, `src/pages/app/RecipeDetailPage.tsx`, `src/pages/app/DiscoverPage.tsx`, `src/pages/app/DailyMenuPage.tsx`, `src/App.tsx` |
| 2026-12-03 | v0.5.0 | M4 Új recept feltöltő űrlap: bővített `RecipeSubmissionSchema` (Zod v4), `recipeService.createRecipe` (DOMPurify + slug generálás + in-memory Zero Trust session tár), `useCreateRecipeForm`, `RecipeBasicsFields`, `IngredientsEditor`, `StepsEditor`, `DietaryVariationsEditor` (6 kézi mentesség + `Cserélve` jelölés + privát/publikus kapcsoló) és `CreateRecipePage`. | `src/types/recipeForm.types.ts`, `src/services/security/schemas.ts`, `src/services/api/recipeService.ts`, `src/hooks/useCreateRecipeForm.ts`, `src/components/recipe/form/*`, `src/pages/app/CreateRecipePage.tsx`, `src/App.tsx` |
| 2026-12-03 | v0.6.0 | M5 Közösségi réteg és Napi Menü Top 10 sorsolás: `communityService.ts`, `dailyMenuService.ts`, `useRecipeCommunity.ts`, `useDailyMenu.ts`, `RatingWidget.tsx`, `CommentSection.tsx`, bekötve a `RecipeDetailPage.tsx` és `DailyMenuPage.tsx` nézetekbe. | `src/services/api/communityService.ts`, `src/services/api/dailyMenuService.ts`, `src/hooks/useRecipeCommunity.ts`, `src/hooks/useDailyMenu.ts`, `src/components/recipe/RatingWidget.tsx`, `src/components/recipe/CommentSection.tsx`, `src/pages/app/RecipeDetailPage.tsx`, `src/pages/app/DailyMenuPage.tsx` |
| 2026-12-03 | v1.0.0-rc1 | M6 Heti Kajaterv, mentesített bevásárlólista, Vite `manualChunks`, tiszta réteghatárok (`useQuickAddMealPlan`, `useBackendStatus`), Supabase RLS SQL séma és 20 pontos Pre-Launch audit jegyzőkönyv. | `vite.config.ts`, `security/supabase-rls.sql`, `security/pre-launch-audit.md`, `src/types/mealPlan.types.ts`, `src/services/api/mealPlanService.ts`, `src/hooks/useWeeklyMealPlan.ts`, `src/hooks/useQuickAddMealPlan.ts`, `src/hooks/useBackendStatus.ts`, `src/components/planner/*`, `src/pages/app/PlannerPage.tsx`, `src/pages/app/RecipeDetailPage.tsx`, `src/pages/app/ProfilePage.tsx`, `src/App.tsx` |
| 2026-12-03 | v1.1.0 | 3 látványterv alapján végzett vizuális átalakítás: 6 felülnézeti ételfotó (`public/images/recipes/*.jpg`), botanikai SVG vonalrajzok, technikai státuszkártyák eltávolítása (`ProfilePage`, `ProofSection`, `CreateRecipePage`, `CommentSection`), `DailyHighlightsSection`, 2 oszlopos fotós `DiscoverPage`, fotós `DailyMenuPage`, 7 napos miniatűr `WeeklyPlannerGrid`, ételfotós `RecipeDetailPage` és eloszlás-sávos `RatingWidget`. | `public/images/recipes/*`, `src/components/common/BotanicalArtwork.tsx`, `src/components/landing/*`, `src/components/recipe/*`, `src/components/planner/WeeklyPlannerGrid.tsx`, `src/data/*`, `src/pages/*`, `src/App.tsx` |
| 2026-12-03 | v1.1.1 | Márkanév javítása **Andi Konyhája** alakra (29 fájl + SW cache `v3`), valamint a `Napi Menü` napléptetés eltávolítása: szigorúan csak a mai helyi dátumra szóló aznapi sorsolás. | `src/hooks/useDailyMenu.ts`, `src/pages/app/DailyMenuPage.tsx`, `public/sw.js`, `public/manifest.json`, `index.html`, dokumentáció |
| 2026-12-03 | v1.1.2 | Telepített PWA finomhangolás: belső `Andi Konyhája` logóhely + cím a `Felfedezés` nézetre visz (nem a landing oldalra), a `standalone` PWA közvetlenül az appban indul (`start_url: ./#/felfedezes`), és a telepítés gomb / jelvény teljesen rejtett telepített módban. | `src/components/pwa/PwaInstallButton.tsx`, `src/components/layout/TopNavbar.tsx`, `src/components/layout/MobileAppHeader.tsx`, `src/App.tsx`, `public/manifest.json`, `public/sw.js` |
| 2026-12-03 | v1.1.3 | Virágos, otthonos botanikai háttérdíszítés (`ChamomileFlowerSketch`, `WildflowerSprigSketch`, `CozyPageBackdrop`) hozzáadva az `AppShell` és a `LandingPage` alá, olvashatóság-megőrző `z-0` rétegen. | `src/components/common/BotanicalArtwork.tsx`, `src/components/layout/AppShell.tsx`, `src/pages/LandingPage.tsx`, `public/sw.js` |
| 2026-12-03 | v1.1.4 | Telepített PWA Ctrl+F5 / újratöltés védelem: minden telepített `display-mode` felismerése, hash szinkronizálás és allowlistelt utolsó belső útvonal visszaállítás (`routeMemory.ts`), hogy frissítéskor sose dobjon vissza a marketing oldalra. | `src/services/security/routeMemory.ts`, `src/hooks/usePwaInstall.ts`, `src/hooks/useAppRoute.ts`, `src/App.tsx`, `public/sw.js` |
| 2026-12-03 | v1.1.5 | PWA standalone ablak-fix: `manifest.json` visszaállítva tiszta `start_url: "./"` és `display: "standalone"` módra (`display_override` nélkül), `replaceState` eltávolítva a `useAppRoute.ts`-ből, `manifest.json` network-first a `sw.js`-ben (`v7`). | `public/manifest.json`, `public/sw.js`, `src/hooks/useAppRoute.ts` |
| 2026-12-03 | v1.1.6 | XAMPP localhost `.htaccess` javítás: HTTPS-átirányítás és HSTS kizárólag éles domainen aktív (`localhost`/`127.0.0.1` kivétellel), így elkerülhető a helyi önaláírt SSL `NET::ERR_CERT_AUTHORITY_INVALID` hiba Ctrl+F5-nél. | `public/.htaccess`, `dist/.htaccess` |
| 2026-12-03 | v1.2.0 | Drag & Drop + egyérintéses Heti Kajaterv: a receptoldali `Kajatervhez adás` gomb a kiválasztott mentességgel és adagszámmal átnavigál a `Kajaterv` húzható tálcájára (`DraggableRecipeTray.tsx`), ahonnan a 7 nap × Reggeli/Ebéd/Vacsora táblára (`WeeklyDropBoard.tsx`) bárhova behúzható vagy áthelyezhető (`moveMealInPlan`). | `src/types/mealPlan.types.ts`, `src/services/api/mealPlanService.ts`, `src/hooks/useQuickAddMealPlan.ts`, `src/hooks/useWeeklyMealPlan.ts`, `src/components/planner/DraggableRecipeTray.tsx`, `src/components/planner/WeeklyDropBoard.tsx`, `src/pages/app/PlannerPage.tsx`, `src/pages/app/RecipeDetailPage.tsx`, `src/App.tsx`, `public/sw.js` |
| 2026-12-03 | v1.2.1 | Kajaterv UI javítás: `PlannedMealChip` szövegtúlcsordulás megszüntetve (`flex-1 min-w-0 overflow-hidden` + `line-clamp-2`), vízszintes receptsor eltávolítva és 200+ receptre skálázható keresőre cserélve (`DraggableRecipeTray.tsx`, max. 5 találat). | `src/hooks/useWeeklyMealPlan.ts`, `src/components/planner/DraggableRecipeTray.tsx`, `src/components/planner/WeeklyDropBoard.tsx`, `src/pages/app/PlannerPage.tsx`, `public/sw.js` |
| 2026-12-04 | v1.2.2 | GitHub Pages automatikus deploy előkészítés: `.gitignore`, `README.md` és `.github/workflows/deploy.yml` létrehozva, helyi git repó inicializálva (`origin` → `KemField/andikonyhaja`). | `.gitignore`, `README.md`, `.github/workflows/deploy.yml` |
