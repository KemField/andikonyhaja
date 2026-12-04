# .antigravity/rules.md — Andi Konyhája PWA Működési Szabályzat (Tükör)

> Ez a fájl a projekt gyökerében lévő `AGENT_RULES.md` aktív Anti-Gravity szabálytükre. Minden módosításkor tartsd szinkronban az `AGENT_RULES.md` fájllal.

## Kötelező olvasási sorrend minden új task előtt
1. `AGENT_RULES.md`
2. `PROJECT_ARCHITECTURE.md`
3. `TASK_TRACKER.md`
4. `design-system/MASTER.md`
5. `security/data-map.yaml`

## Kötelező üzemeltetési szabályok
- **Localhost és ISPConfig kompatibilitás:** Relatív asset útvonalak (`base: './'`), statikus build FTP-vel közvetlenül másolható `web/` mappába, Node szerver runtime nélkül.
- **Telepíthető PWA szabvány:** Kötelező a `192/512/maskable` PNG ikonok, `apple-touch-icon`, offline `sw.js`, natív `beforeinstallprompt` + iOS útmutató megőrzése minden új nézetnél.
- **Moduláris módosítás:** Soha ne írd újra a teljes projektet; csak a kért komponenst/modult módosítsd.
- **Élő dokumentáció:** Minden kódváltoztatással frissítsd a `PROJECT_ARCHITECTURE.md`, `TASK_TRACKER.md` és szükség esetén az `AGENT_RULES.md` fájlokat.

## Clean Architecture & Kódminőség (`_WEBDEV_GUIDE.md`)
- 3-rétegű elválasztás: `src/types/` (Model) → `src/hooks/` (Controller) → `src/services/` (Security/API) → `src/components/` (View).
- Direkt `fetch` / `supabase.from()` UI komponensben TILOS.
- Max 40 sor / függvény, Guard Clause minta (max 3 beágyazási szint), No Magic Numbers.

## Arculat, Konfliktus-feloldás és Anti-Vibecoding
- Olaszos editorial paletta: `#F7F3EA`, `#FFF4C3`, `#5B6940`, `#3D4829` (AAA CTA), `#B38655`, `#6B4C2A`, `#D9D3C6`, `#1F2418` (`>= 7:1` AAA kontraszt).
- Tipográfia: `Lora` serif címsorok + `Manrope` sans törzsszöveg; nincs `italic`, nincs `900` súly, csak Tailwind type scale és nevesített osztályok (`heading-1`..`caption-5`).
- Ikonok: kizárólag `@phosphor-icons/react`.
- Kötelező B2 spacing tábla, B3 nested radius (`inner = outer - gap`), B7 `cubic-bezier(0.22, 1, 0.36, 1)` görbe, B9 teljes interaktív állapotkészlet és B11 Tagline Reveal szekció.
- A 30 Anti-Vibecoding szabály szigorúan érvényes: nincs `#FFFFFF` háttér, nincs háttér-gradient, nincs radial orb, nincs ugráló nyíl, nincs emoji, nincs gondolatjel/kötőjel a marketing szövegben, nincs hamis testimonial, kötelező Skeleton Loader.

## Zero Trust Biztonság (`_CYBERSECURITY_GUIDE.md` + `_SECURITY_AUDIT_SKILL.md`)
- TILOS token vagy PII tárolása `localStorage`-ban.
- Kötelező Zod validáció + DOMPurify tisztítás minden bemenetnél és kommentnél.
- Kötelező `role="alert"` + `aria-live="assertive"` + ikon hibaüzeneteknél.
- Lane B (SPA + Supabase) esetén minden táblán kötelező az RLS és a differenciális jogosultsági teszt.
- Soha ne mondd, hogy „biztonságos”; nevezd meg, mely ellenőrzés futott le és mi maradt ki.
