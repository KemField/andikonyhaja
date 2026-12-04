# PROJECT_ARCHITECTURE.md — Andi Konyhája (Mentes Szakácskönyv PWA)

> **Státusz:** Single Source of Truth | **Verzió:** v1.2.2 | **Utolsó frissítés:** 2026-12-04

---

## 1. Technológiai Profil és Üzemeltetési Környezet

- **Frontend Core:** React 18 + TypeScript (strict mode) + Vite 5 + Tailwind CSS 3
- **Mozgás és Ikonográfia:** Framer Motion (`prefers-reduced-motion` támogatással) + `@phosphor-icons/react`
- **Biztonság és Validáció:** Zod (kliensoldali input schema enforcement) + DOMPurify (whitelist alapú HTML/text sanitization) + Zero Trust Apache Security Headers (`public/.htaccess`)
- **PWA Képességek:** Valódi telepíthető PWA (`public/manifest.json` `display: standalone`, `192×192`, `512×512` és `maskable` PNG ikonok, `apple-touch-icon.png` 180×180 iOS-re, `usePwaInstall` natív `beforeinstallprompt` + iOS Safari útmutató modal, offline-képes `public/sw.js` Service Worker és `OfflineStatusBanner`, Screen Wake Lock API az M3-ban)
- **Architecture Lane:** **`Lane B` — Client SPA + Supabase** (PostgreSQL + Auth + Storage + Edge Function/Cron a Napi Menü Top 10 sorsolásához), szigorú szerveroldali Row Level Security (RLS) szabályokkal (`security/data-map.yaml`).
  - *Opcionális alternatív adapter:* PHP-MySQL REST API (`Lane A/PHP`) az ISPConfig tárhelyhez, ha a projekt később önálló backendre vált. A `src/services/api/` absztrakciós réteg elszigeteli a backend implementációt a UI-tól és a hookoktól.
- **Üzemeltetés és Deploy:**
  - Helyi fejlesztés: `npm run dev` (Vite dev server) vagy `npm run build` + XAMPP (`c:\xampp\htdocs\adnikonyhaja\dist`).
  - Élesítés: Statikus `dist/` tartalom közvetlen FTP másolása ISPConfig `web/` mappába (`base: './'`, relatív asset útvonalak, `public/.htaccess` másolásával). Node.js runtime nem szükséges éles tárhelyen.

---

## 2. Fájlrendszer és Felelősségi Körök (3-Rétegű Clean Architecture)

```text
/
├── AGENT_RULES.md                      # AI működési és Anti-Vibecoding szabálykönyv
├── .antigravity/
│   └── rules.md                        # AGENT_RULES.md tükörpéldány
├── PROJECT_ARCHITECTURE.md             # Központi architektúra (Single Source of Truth)
├── TASK_TRACKER.md                     # Mérföldkövek (M0-M6) és Changelog
├── design-system/
│   └── MASTER.md                       # Olaszos-editorial színek, típusok, B2 spacing, B3 radius
├── security/
│   └── data-map.yaml                   # Stage 0 adatleltár, érzékenységi mátrix és RLS terv
├── public/
│   ├── .htaccess                       # HTTPS kényszerítés, SPA fallback, CSP, HSTS, SW cache
│   ├── manifest.json                   # PWA telepítési leíró
│   ├── favicon.svg                     # Branded SVG ikon (script-mentes)
│   ├── robots.txt                      # Indexelés és belső útvonalak tiltása
│   ├── sitemap.xml                     # Publikus URL-ek térképe
│   └── sw.js                           # Service Worker (offline shell)
└── src/
    ├── types/                          # MODEL: recipe.types.ts, mealPlan.types.ts, user.types.ts
    ├── services/
    │   ├── security/                   # sanitize.ts (DOMPurify + URL guard), schemas.ts (Zod)
    │   └── api/                        # [M2+] supabaseClient.ts, recipeService.ts
    ├── data/                           # Statikus editorial előnézeti adatok (heroPreviewRecipe.ts)
    ├── hooks/                          # CONTROLLER: useDietaryRecipe.ts, useTaglineReveal.ts, [M3+] useWakeLock.ts
    ├── styles/                         # design-tokens.css (nevesített heading-1..caption-5 osztályok)
    ├── components/
    │   ├── common/                     # AccessibleErrorMessage.tsx, SkeletonBlock.tsx
    │   ├── landing/                    # LandingNavbar.tsx, HeroSection.tsx, TaglineRevealSection.tsx
    │   ├── layout/                     # [M2] BottomTabBar.tsx, TopNavbar.tsx
    │   ├── recipe/                     # [M3-M5] RecipeCard.tsx, DietarySwitcher.tsx, CommentSection.tsx
    │   └── planner/                    # [M6] WeeklyPlanner.tsx, ShoppingList.tsx
    └── pages/                          # LandingPage.tsx, [M1+] LegalPages, NotFoundPage, [M2+] App oldalak
```

---

## 3. Adatmodell Áttekintés (`src/types/`)

1. **Recept (`Recipe`) és Kézi Mentes Variációk (`DietaryVariation`):**
   - 6 támogatott mentességi kategória: `glutenFree`, `lactoseFree`, `dairyFree`, `eggFree`, `sugarFree`, `vegan`.
   - **Kritikus üzleti szabály:** Egy receptnél CSAK azok a mentes variációk aktiválhatók, amelyeket a szerző kézzel rögzített és szerepelnek a `recipe.availableVariations` tömbben. Automatikus alapanyag-helyettesítő találgatás nincs.
   - Tartalmazza az alap adagszámot (`baseServings`), a skálázható hozzávalókat (`IngredientItem`), elkészítési lépéseket, opcionális YouTube/Vimeo embed azonosítót (szigorúan whitelistelt domainről), és láthatósági kapcsolót (`isPublic`).
2. **Felhasználói Profil és Allergének (`UserProfile`):**
   - Megjelenítendő név, alapértelmezett étrendi preferenciák (`defaultDiets`), mentett receptek. PII (email) kizárólag a szerveroldali auth rendszerben él, kliensoldali `localStorage`-ba nem kerül.
3. **Értékelések és Kommentek (`RecipeRating`, `RecipeComment`):**
   - 1 és 5 közötti egész értékelés (`rating`), DOMPurify-jal tisztított szöveges komment (`body`), időbélyeg.
4. **Napi Menü Sorsolás (`DailyMenuSelection`):**
   - Napi 1 reggeli, 1 ebéd és 1 vacsora az előző napi Top 10 legjobban értékelt publikus receptből (szerveroldali Edge Function / Cron job).
5. **Heti Kajaterv és Bevásárlólista (`WeeklyMealPlan`, `ShoppingListItem`):**
   - Hét napjaira osztott étkezések kiválasztott mentességi variációval és adagszámmal, amelyből automatikusan összesített, mentesített bevásárlólista képződik.

---

## 4. Komponensek Közötti Adatátadás

- **Szigorú irány:** `UI (View)` → `Custom Hook (Controller)` → `Security / API Service`.
- A UI komponensek nem ismerik a Supabase SDK-t és nem végeznek közvetlen hálózati hívást.
- A `useDietaryRecipe` hook kezeli az aktív mentesség kiválasztását (Guard Clause: csak `availableVariations` engedélyezett) és az adagszám arányos skálázását (`1..12` adag).

---

## 5. Biztonsági és Teljesítmény Házirend

- **Zero Trust Storage:** Érzékeny adat vagy token `localStorage`-ba írása tilos.
- **Input & Output Defense:** Minden beküldött adat Zod validáción + DOMPurify tisztításon halad át.
- **Build Hardening:** `vite.config.ts` letiltja a production source mapeket (`sourcemap: false`) és törli a `console.*` / `debugger` hívásokat buildkor.
- **Akadálymentesség:** Minimum `7:1` AAA kontraszt az elsődleges szövegeken és CTA gombokon, `>= 48x48px` érintési felületek, `aria-live="assertive"` hibaüzenetek, `prefers-reduced-motion` támogatás.

---

## 6. Védett Modulok („Ne nyúlj hozzá” lista)

Az alábbi fájlokat későbbi körökben TILOS teljes egészében újraírni; csak célzott, auditált bővítés engedélyezett:
- `public/.htaccess`
- `src/services/security/sanitize.ts`
- `src/services/security/schemas.ts`
- `design-system/MASTER.md`
- `security/data-map.yaml`

---

## 7. Architektúra Changelog

- **[v0.1.0 — 2026-12-03]:** Rendszerkövetelmények, olaszos-editorial design rendszer, Agent szabálykönyv, Stage 0 adatleltár (`security/data-map.yaml`), Vite PWA alapstruktúra, `useDietaryRecipe` motor, valamint a Publikus Landing Page Hero és Tagline Reveal szekciók létrehozva.
- **[v0.2.0 — 2026-12-03]:** Valódi letölthető PWA réteg (180/192/512/maskable PNG ikonok, `manifest.json`, offline `sw.js`, `usePwaInstall`, `PwaInstallButton`, `PwaInstallGuideModal`, `OfflineStatusBanner`), M1 teljes Publikus Landing Page (`Benefits`, `HowItWorks`, `Proof`, `FAQ`, `FinalCTA`, `LandingFooter`), GDPR `CookieConsentBanner` (`SameSite=Lax` cookie), valamint `PrivacyPolicyPage`, `TermsPage` és `NotFoundPage` elkészült.
- **[v0.3.0 — 2026-12-03]:** M2 App Shell és 5 elemű navigáció (`BottomTabBar`, `TopNavbar`, `MobileAppHeader`, `AppShell`), PWA `shortcuts`, `supabaseConfig.ts` + `.env.example`, `recipeService.ts`, `DiscoverPage` (élő szűrés + Skeleton Loader), `DailyMenuPage`, `CreateRecipePage`, `PlannerPage` és `ProfilePage` elkészült.
- **[v0.4.0 — 2026-12-03]:** M3 Recept Oldal és Mentesítő Motor (`RecipeDetailPage`, 6 mentességes `DietarySwitcher`, `IngredientsSection`, `useWakeLock` + `WakeLockToggle`, `useKitchenTimer` + `KitchenTimerCard`, `SafeVideoEmbed`, `RecipeStepsList`) elkészült.
- **[v0.5.0 — 2026-12-03]:** M4 Új recept feltöltő űrlap (`useCreateRecipeForm`, `RecipeBasicsFields`, `IngredientsEditor`, `StepsEditor`, `DietaryVariationsEditor`, `CreateRecipePage`, Zod `RecipeSubmissionSchema` és `recipeService.createRecipe` DOMPurify tisztítással) elkészült.
- **[v0.6.0 — 2026-12-03]:** M5 Közösségi réteg (`communityService`, `useRecipeCommunity`, `RatingWidget`, `CommentSection`) és Napi Menü Top 10 sorsolás (`dailyMenuService`, `useDailyMenu`, `DailyMenuPage`) elkészült.
- **[v1.0.0-rc1 — 2026-12-03]:** M6 Heti Kajaterv (`mealPlanService`, `useWeeklyMealPlan`, `MealPlanAddForm`, `WeeklyPlannerGrid`, `ShoppingListPanel`, `PlannerPage`), receptoldali gyors kajaterv-hozzáadás (`useQuickAddMealPlan`), Vite `manualChunks` optimalizálás, Supabase RLS séma (`security/supabase-rls.sql`) és 20 pontos Pre-Launch audit (`security/pre-launch-audit.md`) elkészült.
- **[v1.1.0 — 2026-12-03]:** Látványterv-igazítás és vizuális finomhangolás: 6 optimalizált (`800×800px`) olaszos felülnézeti ételfotó (`public/images/recipes/`), botanikai vonalrajzok (`BotanicalArtwork.tsx`), technikai/fejlesztői státuszkártyák eltávolítása a teljes felhasználói felületről, fotós `HeroSection` + `DailyHighlightsSection`, 2 oszlopos fotós `DiscoverPage`, fotós `DailyMenuPage`, 7 napos miniatűr sávos `WeeklyPlannerGrid` és teljes szélességű ételfotós `RecipeDetailPage` + csillag-eloszlásos `RatingWidget`.
- **[v1.1.1 — 2026-12-03]:** Márkanév egységesítése **Andi Konyhája** alakra, és a `Napi Menü` szigorúan aznapi (helyi dátumhoz kötött, léptetés nélküli) sorsolásra rögzítése.
- **[v1.1.2 — 2026-12-03]:** Telepített PWA finomhangolás: belső `Andi Konyhája` logóhely + cím a `Felfedezés` nézetre visz (nem a landingre), a `standalone` PWA közvetlenül az appban indul (`start_url: ./#/felfedezes`), és a telepítés gomb / jelvény teljesen rejtett telepített módban.
- **[v1.1.3 — 2026-12-03]:** Virágos botanikai háttérréteg (`ChamomileFlowerSketch`, `WildflowerSprigSketch`, `CozyPageBackdrop`) az `AppShell` és `LandingPage` alatt.
- **[v1.1.4 — 2026-12-03]:** Telepített PWA Ctrl+F5 / újratöltés védelem (`routeMemory.ts`, bővített `display-mode` felismerés és hash szinkronizálás).
- **[v1.1.5 — 2026-12-03]:** PWA standalone ablak-fix (`manifest.json` tiszta `start_url: "./"`, `display_override` és `replaceState` eltávolítva, `sw.js` `v7`).
- **[v1.1.6 — 2026-12-03]:** XAMPP localhost `.htaccess` kivétel a HTTPS/HSTS kényszerítés alól (éles ISPConfig domainen továbbra is 100%-ban kötelező HTTPS + HSTS).
- **[v1.2.0 — 2026-12-03]:** Interaktív Drag & Drop + egyérintéses 7 napos Heti Kajaterv (`DraggableRecipeTray`, `WeeklyDropBoard`, `moveMealInPlan`, receptoldali `Kajatervhez adás` közvetlen tálca-átadás).
- **[v1.2.1 — 2026-12-03]:** Kajaterv kártya-túlcsordulás javítása (`line-clamp-2` + `min-w-0 flex-1`) és a vízszintes görgetősáv cseréje skálázható keresőre (`max 5` húzható találat).
