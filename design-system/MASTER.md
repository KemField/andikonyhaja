# design-system/MASTER.md — Andi Konyhája Design System

> **Arculati irány:** Olaszos editorial szakácskönyv PWA — nyugodt, meleg, természetes papírhatású felületek, reklámmentes olvasási ritmus és WCAG AAA olvashatóság.

---

## 1. Színtokenek és Kontraszt Garancia (WCAG AAA >= 7:1)

Minden háttér sík (flat), háttér-gradient és vakító `#FFFFFF` használata tilos.

| Token név | Hex kód | Szerep | Kontraszt megjegyzés |
| :--- | :--- | :--- | :--- |
| `--color-surface-canvas` | `#F7F3EA` | Fő oldalszín (meleg pergamen krém) | Alapháttér minden nézethez |
| `--color-surface-butter` | `#FFF4C3` | Kiemelt kártya / meleg krém kiemelés | `#1F2418` szöveggel ~14.3:1 (AAA) |
| `--color-surface-stone` | `#D9D3C6` | Másodlagos felület, keret, elválasztó | `#1F2418` szöveggel ~10.6:1 (AAA) |
| `--color-surface-card` | `#EFE9DC` | Kártya felület a fő vásznon | `#1F2418` szöveggel ~12.8:1 (AAA) |
| `--color-ink-primary` | `#1F2418` | Fő szövegszín (sötét olíva-szén) | `#F7F3EA` háttéren ~14.1:1 (AAA) |
| `--color-ink-secondary` | `#3A422F` | Másodlagos szöveg, leírások | `#F7F3EA` háttéren ~9.5:1 (AAA) |
| `--color-olive-brand` | `#5B6940` | Márka olívazöld (jelvények, aktív keret, grafika) | Dekoratív és közepes kontrasztú elemek |
| `--color-olive-action` | `#3D4829` | Elsődleges CTA gomb háttér | `#FFF4C3` gombszöveggel ~8.9:1 (AAA) |
| `--color-olive-action-hover` | `#2E371E` | Elsődleges CTA hover háttér | `#FFF4C3` gombszöveggel ~11.4:1 (AAA) |
| `--color-caramel-brand` | `#B38655` | Karamell meleg akcentus (keret, részletek) | `#1F2418` szöveggel 4.8:1 (AA) |
| `--color-caramel-ink` | `#6B4C2A` | Karamell szövegszín címkékhez | `#F7F3EA` háttéren ~7.1:1 (AAA) |
| `--color-danger-bg` | `#FBEAE8` | Hibaüzenet háttér | `role="alert"` mezőkhöz |
| `--color-danger-ink` | `#7A1C1C` | Hibaüzenet szöveg és ikon | `#FBEAE8` háttéren ~8.6:1 (AAA) |
| `--color-focus-ring` | `#3D4829` | Látható fókuszgyűrű | `ring-2 ring-offset-2 ring-offset-[#F7F3EA]` |

---

## 2. Tipográfiai Rendszer (B1 + Editorial Arculat)

- **Címsor betűtípus (`--font-serif`):** `Lora` (Google Fonts, latin-ext teljes magyar ékezetkészlettel: `ő`, `ű`, `á`, `é`, `í`, `ó`, `ö`, `ú`, `ü`).
- **Törzsszöveg és UI (`--font-sans`):** `Manrope` (szerepel a `_LANDING_PAGE_GUIDE.md` B1 engedélyezett listáján, kiváló olvashatóság számoknál és mértékegységeknél).
- **Tiltások:**
  - TILOS dőlt betű (`italic`) bárhol az interfészen.
  - TILOS ultra-bold (`900` / `font-black`) súly; a maximum `600` (Semibold) vagy `700` (Bold).
  - TILOS önkényes pixelméret (`text-[19px]` stb.). Minden méret a Tailwind típus-skálára illeszkedik.
- **Tördelés:**
  - Címsorokon `text-wrap: balance`, törzsszövegen `text-wrap: pretty`.
  - Hero címsor és alcím maximális szélessége: `680px` (`max-w-[680px]`).
  - Hero H1 szöveg-gradiens (B5 egyetlen engedélyezett gradiens): balról jobbra `#1F2418` → `#3D4829`, garantált AAA kontraszt.

### Nevesített Szövegstílusok (`src/styles/design-tokens.css`)

| CSS Osztály | Tailwind Skála | Méret / Sormagasság | Súly | Betűcsalád |
| :--- | :--- | :--- | :--- | :--- |
| `.heading-1` | `text-6xl` (mobilon `text-4xl`) | 60 / 60 (mobil 36 / 40) | 600 | Serif (`Lora`) |
| `.heading-2` | `text-5xl` (mobilon `text-3xl`) | 48 / 48 (mobil 30 / 36) | 600 | Serif (`Lora`) |
| `.heading-3` | `text-4xl` (mobilon `text-2xl`) | 36 / 40 (mobil 24 / 32) | 600 | Serif (`Lora`) |
| `.heading-4` | `text-3xl` | 30 / 36 | 600 | Serif (`Lora`) |
| `.heading-5` | `text-2xl` | 24 / 32 | 600 | Serif (`Lora`) |
| `.heading-6` | `text-xl` | 20 / 28 | 600 | Serif (`Lora`) |
| `.title-1` | `text-xl` | 20 / 28 | 500 | Sans (`Manrope`) |
| `.title-2` | `text-lg` | 18 / 28 | 500 | Sans (`Manrope`) |
| `.title-3` | `text-base` | 16 / 24 | 500 | Sans (`Manrope`) |
| `.title-4` | `text-sm` | 14 / 20 | 500 | Sans (`Manrope`) |
| `.title-5` | `text-xs` | 12 / 16 | 500 | Sans (`Manrope`) |
| `.body-1` | `text-base` | 16 / 24 | 600 | Sans (`Manrope`) |
| `.body-2` | `text-base` | 16 / 24 | 500 | Sans (`Manrope`) |
| `.body-3` | `text-base` | 16 / 24 | 400 | Sans (`Manrope`) |
| `.body-4` | `text-sm` | 14 / 20 | 600 | Sans (`Manrope`) |
| `.body-5` | `text-sm` | 14 / 20 | 500 | Sans (`Manrope`) |
| `.body-6` | `text-sm` | 14 / 20 | 400 | Sans (`Manrope`) |
| `.button-lg` | `text-lg` | 18 / 28 | 600 | Sans (`Manrope`) |
| `.button-md` | `text-base` | 16 / 24 | 600 | Sans (`Manrope`) |
| `.button-sm` | `text-sm` | 14 / 20 | 600 | Sans (`Manrope`) |
| `.button-xsm` | `text-xs` | 12 / 16 | 600 | Sans (`Manrope`) |
| `.caption-1` | `text-sm` | 14 / 20 | 500 | Sans (`Manrope`) |
| `.caption-2` | `text-sm` | 14 / 20 | 400 | Sans (`Manrope`) |
| `.caption-3` | `text-xs` | 12 / 16 | 600 | Sans (`Manrope`) |
| `.caption-4` | `text-xs` | 12 / 16 | 500 | Sans (`Manrope`) |
| `.caption-5` | `text-xs` | 12 / 16 | 400 | Sans (`Manrope`) |

---

## 3. Spacing Skála (B2 — Kizárólag ezek az értékek)

| Token | Érték | Tailwind osztály |
| :--- | :--- | :--- |
| `Spacing-0` | `0px` | `0` |
| `Spacing-25` | `2px` | `0.5` |
| `Spacing-50` | `4px` | `1` |
| `Spacing-75` | `8px` | `2` |
| `Spacing-100` | `12px` | `3` |
| `Spacing-200` | `16px` | `4` |
| `Spacing-300` | `24px` | `6` |
| `Spacing-400` | `32px` | `8` |
| `Spacing-500` | `40px` | `10` |
| `Spacing-600` | `48px` | `12` |
| `Spacing-700` | `64px` | `16` |
| `Spacing-800` | `80px` | `20` |
| `Spacing-900` | `96px` | `24` |

- **Fő gombok belső margója:** `py-2 px-3` (8px / 12px) minimum, vagy `min-h-[48px] px-6` a 48x48px mobil touch-target teljesítéséhez.

---

## 4. Sarokkerekítés és Nested Radius Szabály (B3)

Kizárólag Tailwind radius értékek (`rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`).
- **Képlet (`gap < 32px` esetén):** `innerRadius = outerRadius - gap` (ha az eredmény `> 2px`).
- **Példák a projektben:**
  - Külső receptkártya `rounded-3xl` (24px) + `p-4` (16px) → belső kártya `rounded-lg` (8px).
  - Váltósáv keret `rounded-xl` (12px) + `p-1` (4px) → belső gomb `rounded-lg` (8px).
  - Külső konténer `rounded-2xl` (16px) + `p-2` (8px) → belső elem `rounded-lg` (8px).
- **Keretek (B4):** Egy kártya kerete minden oldalon körbefut (`border border-[#D9D3C6]`), egyoldali színes csík tilos.

---

## 5. Ikon Standardok (B6 + `_ANIMATION_GUIDE.md`)

- **Könyvtár:** `@phosphor-icons/react` (kizárólagos).
- **Vonalstílus:** Alapértelmezett `weight="regular"` navigációban és szöveg mellett, `weight="fill"` aktív állapotoknál.
- **Méretek:** `16px` (`icon-sm`), `20px` (`icon-md`), `24px` (`icon-lg`).
- **Akadálymentesség:** Dekoratív ikonokon `aria-hidden="true"`, önálló ikongombokon kötelező leíró `aria-label` és legalább `48x48px` érintési zóna.

---

## 6. Motion és `prefers-reduced-motion` (B7 + B11)

- **Alap görbe:** `cubic-bezier(0.22, 1, 0.36, 1)` (`duration-500` elrendezés/pozíció változáshoz, `duration-300` szín/opacitás hoverhez, soha 200ms alatt).
- **Animálható tulajdonságok:** Kizárólag `transform` és `opacity`.
- **Interaktív állapotok (B9):**
  - Hover: finom háttér- vagy keretszín eltolás (`duration-300`).
  - Active: `active:scale-[0.98]`.
  - Focus: látható `focus-visible:ring-2 focus-visible:ring-[#3D4829] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA]`.
  - Loading: strukturált Skeleton Loader (`SkeletonBlock`).
  - Empty & Error: komponált üres állapot és `role="alert"` + `aria-live="assertive"` inline hibaüzenet.
- **Tagline Reveal (B11):** Szavak `0.3` opacitásról egyenként lépnek `1.0` telítettségre olvasási sorrendben görgetéskor (`requestAnimationFrame`-mel szabályozva), `prefers-reduced-motion: reduce` esetén azonnal `1.0` opacitással jelennek meg mozgás nélkül.
