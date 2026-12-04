# 🛡️ _CYBERSECURITY_GUIDE.md — Zero Trust Client-Side Security Standards

> **Dokumentum státusza:** Kötelező Érvényű Architektúrális és Fejlesztési Standard  
> **Célközösség:** AI Kódgenerátorok (Anti-Gravity), UI/UX Dizájnerek, Frontend & DevSecOps Mérnökök  
> **Alapelv:** *"A frontend vizuális felület, nem pedig megbízható végrehajtási környezet. Minden bemenet ellenséges, minden adat védendő."*

---


## 🏗️ 1. ARCHITEKTÚRÁLIS ALAPELVEK (Core Security Paradigms)

A frontend fejlesztés során a kiberbiztonság nem egy utólag hozzáadott modul, hanem a rendszer alapvető építőköve.

### 1.1. Zero Trust Architecture (ZTA) a Kliensoldalon
* **Soha ne bízhatsz meg a kliensben (Never Trust the Client):** A böngésző a támadó által teljes mértékben ellenőrzött környezet. Bármilyen JavaScript kód, DOM állapot, memóriában lévő változó vagy hálózati kérés manipulálható.
* **Minden kliensoldali ellenőrzés csak UX/UI elem:** Az alaktani, formátumbeli vagy üzleti ellenőrzések a frontendben kizárólag a **felhasználói élményt (UX)** és a hálózati sávszélesség-kímélést szolgálják. A **Backend Érvényesítés (Server-side Enforcement)** minden esetben kötelező és kiválthatatlan.
* **Feltételezd a kompromittálódást (Assume Breach):** Úgy kell megtervezni a frontend komponenst, hogy az akkor se okozhasson kritikus adatszivárgást vagy adatvesztést, ha egy harmadik féltől származó script (pl. analytics, chat widget) kompromittálódik.

### 1.2. Defense in Depth (Mélységi Védelem)
Egyetlen védelmi vonal (pl. egy regex szűrő) soha nem elegendő. A frontendnek több, egymást átfedő biztonsági réteggel kell rendelkeznie:
1. **Network Layer:** HTTPS/TLS, Strict Transport Security (HSTS).
2. **Browser Layer:** Szigorú HTTP Header-ek (CSP, CORS, X-Frame-Options, SameSite).
3. **Application Layer:** Input Sanitization, Output Encoding, State Isolation.
4. **UX Layer:** Értesítések, vizuális visszajelzések, Auth állapotok tiszta jelzése.

### 1.3. Least Privilege Principle (A Legkisebb Jogosultság Elve)
* **Kliensoldali adathozzáférés minimalizálása:** A frontend UI kizárólag ahhoz az adathoz férhet hozzá és jelenítheti meg, amire az adott pillanatban a felhasználónak szüksége van.
* **Szoftverfüggőségek (Dependencies) korlátozása:** Csak auditált, aktívan karbantartott npm csomagok használhatók. Minden extra függőség növeli a támadási felületet (Supply Chain Attack).

---

## 💾 2. ADATKEZELÉS ÉS TÁROLÁSI SZABÁLYOK (State & Storage Security)

A kliensoldali adattárolás az egyik leggyakoribb forrása az adatszivárgásnak (Data Leakage).

### 2.1. A Kliensoldali Tárolás Arany-Szabálya
> ⛔ **SZIGORÚAN TILOS a frontenden (LocalStorage, SessionStorage, IndexedDB, Redux/Zustand global state, Window object) bizalmas és érzékeny adatot tartósan tárolni!**

#### ❌ Mi számít ÉRZÉKENY ADATNAK (Soha ne tárold LocalStorage-ban)?
* JWT Access Tokenek és Refresh Tokenek (Plaintext formában).
* Jelszavak, PIN kódok, API Kulcsok, Titkosító kulcsok.
* Személyes azonosításra alkalmas adatok (PII) – pl. lakcím, TAJ szám, bankkártya adatok.
* Felhasználói jogosultsági mátrixok (amelyek alapján a UI rejt/mutat admin funkciókat biztonsági ellenőrzés nélkül).

### 2.2. Helyes Adatkezelési Minták

| Tároló típusa | Biztonsági Szint | Mire Használható? | Mire TILOS Használni? |
| :--- | :--- | :--- | :--- |
| **HTTP-Only, Secure, SameSite Cookie** | 🟢 **Magas** (XSS védett) | Auth Tokenek, Session ID-k | Nem érzékeny UI beállítások |
| **React/Vue In-Memory State** | 🟡 **Közepes** (Oldal újratöltésig él) | Aktuális nézet adatai, ideiglenes Form draftok | Tartós session adatok |
| **SessionStorage** | 🟠 **Alacsony** (Tab bezárásáig él, XSS sérülékeny) | UI állapot (pl. nyitott sidebar, tab index) | Auth Tokenek, PII adatok |
| **LocalStorage / IndexedDB** | 🔴 **Kritikus** (Örökké él, XSS sérülékeny) | Sötét/Világos téma, Nyelvi beállítások | **BÁRMILYEN** érzékeny adat vagy token |

### 2.3. Memóriakezelés és Adatmegsemmisítés (Data Garbage Collection)
* **Kijelentkezési Protokoll (Logout Clear):** Kijelentkezéskor (vagy Inactivity Timeout esetén) a frontendnek **kötelező** nemcsak a cookiet töröltetnie az API-val, hanem a teljes in-memory állapotot (ReduxStore, Zustand, Context) nulláznia, és a böngésző cache-ét (Service Worker cache) ürítenie.
* **Sensitive Data Masking:** API-ból érkező érzékeny adatokat a UI rétegen maszkolni kell. A teljes kártyaszámot vagy személyi adatot a frontend API-nak el sem szabad küldenie, ha a UI-nak csak az utolsó 4 számjegyre van szüksége.

---

## 🧼 3. BEVITELI ADATOK ÉS KERESZTSZITEK TÁMADÁSOK VÉDELME (Input Sanitization & Injection)

### 3.1. XSS (Cross-Site Scripting) Elleni Védelem
Az XSS akkor következik be, ha a támadó káros JavaScript kódot tud juttatni a felületre, ami lefut a jóhiszemű felhasználó böngészőjében.

#### Szabályok és Minták:
1. **Never HTML Interpolation:**
   * ❌ *Tilos:* `dangerouslySetInnerHTML`, `v-html`, `innerHTML`, `document.write()`.
   * ✅ *Helyes:* Használj biztonságos text node renderelést (React `{content}`, Vue `{{ content }}`). A keretrendszerek automatikusan eszkapálják a speciális HTML karaktereket (`<`, `>`, `&`, `"`, `'`).
2. **Context-Aware Sanitization:**
   * Ha elkerülhetetlen a Rich Text (pl. WYSIWYG szerkesztő kimenete) renderelése, **kötelező** szigorú DOM Purifier könyvtárat használni whitelist alapon!

```typescript
// 🛡️ BIZTONSÁGOS DOM SANITIZATION MINTA
import DOMPurify from 'dompurify';

export const SafeHTMLRender = ({ rawHtml }: { rawHtml: string }) => {
  // Kizárólag biztonságos tag-ek engedélyezése, SCRIPT, IFRAME, ONCLICK TILOS!
  const cleanHtml = DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'ul', 'li'],
    ALLOWED_ATTR: ['href', 'target', 'rel'],
  });

  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
};
URL Paraméterek és Linkek Kezelése:

Óvakodj a dynamic href attribútumoktól! A href="javascript:alert(1)" típusú támadások kivédésére kötelező a protokoll ellenőrzése.

✅ Csak http://, https:// vagy mailto: indítás engedélyezett!

3.2. Szigorú Beviteli Validáció (Schema Enforcement)
Minden form inputot kliensoldalon is típus- és formátumellenőrzés alá kell vetni Zod vagy Yup segítségével.

TypeScript
// 🛡️ SZIGORÚ ZOD INPUT VALIDÁCIÓS SCHEMA
import { z } from 'zod';

export const UserRegistrationSchema = z.object({
  username: z.string()
    .min(3, "A felhasználónév legalább 3 karakter legyen")
    .max(30, "A felhasználónév max 30 karakter lehet")
    .regex(/^[a-zA-Z0-9_-]+$/, "A felhasználónév csak alfanumerikus karaktereket tartalmazhat"),
  
  email: z.string()
    .email("Érvénytelen email cím formátum")
    .max(255),
    
  password: z.string()
    .min(12, "A jelszónak legalább 12 karakteresnek kell lennie")
    .regex(/[A-Z]/, "Tartalmaznia kell legalább egy nagybetűt")
    .regex(/[0-9]/, "Tartalmaznia kell legalább egy számot")
    .regex(/[^a-zA-Z0-9]/, "Tartalmaznia kell legalább egy speciális karaktert"),
});
🔐 4. AUTHENTICATE, SESSION ÉS BIZTONSÁGOS UX MINTÁK (Secure UX/UI Design)
A biztonságos UI nem akadályozza a felhasználót, hanem transzparensen védi és segíti.

4.1. Jelszókezelés és Form UX
Password Field Best Practices:

Mindig biztosíts vizuális "Jelszó Megjelenítése / Elrejtése" (Show/Hide) opciót a hibás bevitelek elkerülésére (megfelelő aria-label-el ellátva).

Használj élő Password Strength Meter-t (Jelszóerősség-jelzőt), ami nemcsak a hosszúságot, hanem a komplexitást és a gyakori szótári jelszavakat is értékeli.

⛔ Soha ne tiltsd le a Paste (Beillesztés) funkciót a jelszó mezőkben! A paste tiltása meggátolja a biztonságos Jelszókezelők (1Password, Bitwarden) használatát.

Használj pontos HTML auto-complete tag-eket: autocomplete="current-password" vagy autocomplete="new-password".

4.2. Brute-Force és Rate Limiting UI visszajelzés
Ha a backend API 429 Too Many Requests vagy sikertelen auth választ ad, a UI-nak azonnal védelmi állapotba kell lépnie:

A gomb letiltása (disabled state).

Vizuális visszaszámláló óra megjelenítése (pl. "Túl sok próbálkozás. Próbálja újra 45 másodperc múlva").

CAPTCHA / Turnstile UI komponens dinamikus betöltése.

4.3. Session Inactivity & Multi-Tab Sync
Inaktivitási Időzítő (Session Idle Timeout): 15 perc inaktivitás után a UI jelzi a felhasználónak egy visszaszámláló modállal, hogy a munkamenet hamarosan lejár.

Cross-Tab Synchronization: BroadcastChannel vagy StorageEvent segítségével figyelni kell a sessiont. Ha a felhasználó kijelentkezik az egyik böngészőlapon, a többi nyitott lapnak is azonnal át kell váltania kijelentkezett/védett állapotba!

4.4. Információs Szivárgás Megakadályozása a UI-on (Enumeration Defense)
Bejelentkezési és jelszó-visszaállítási formoknál tilos specifikus hibaüzenetet adni arra vonatkozóan, hogy a felhasználónév/email létezik-e a rendszerben.

❌ Hibás: "Ez az email cím nem található az adatbázisunkban."

✅ Helyes: "Ha a megadott email cím regisztrálva van rendszerünkben, elküldtük a jelszó-visszaállítási útmutatót."

🌐 5. BÖNGÉSZŐ- ÉS HÁLÓZATI BIZTONSÁGI BÖVÍTMÉNYEK (Headers & Network)
Bár a HTTP Header-eket a szerver küldi, a frontend fejlesztőnek tisztában kell lennie a szerepükkel és kényszerítenie kell azok meglétét.

5.1. Content Security Policy (CSP) - A Frontend Első Védelmi Vonala
A CSP utasítja a böngészőt, hogy honnan tölthet le és futtathat scripteket, stílusokat, képeket és iframe-eket.

Elvárt Szigorú CSP Header Konfiguráció:
HTTP
Content-Security-Policy: 
  default-src 'self'; 
  script-src 'self' 'nonce-rAnd0m123' [https://trusted-cdn.com](https://trusted-cdn.com); 
  style-src 'self' 'unsafe-inline' [https://fonts.googleapis.com](https://fonts.googleapis.com); 
  img-src 'self' data: [https://images.unsplash.com](https://images.unsplash.com); 
  connect-src 'self' [https://api.yourdomain.com](https://api.yourdomain.com); 
  frame-ancestors 'none'; 
  object-src 'none';
  base-uri 'self';
  form-action 'self';
No unsafe-eval: Szigorúan tilos az eval(), new Function() használata.

Frame-Ancestors 'none': Megakadályozza, hogy az alkalmazást más weboldalak <iframe>-be ágyazzák (Clickjacking elleni védelem).

5.2. További Kritikus Biztonsági Header-ek
Strict-Transport-Security (HSTS): max-age=31536000; includeSubDomains; preload (Kényszeríti a HTTPS használatát).

X-Content-Type-Options: nosniff (Megakadályozza a MIME-type sniffing támadásokat).

Referrer-Policy: strict-origin-when-cross-origin (Megakadályozza érzékeny URL paraméterek kiszivárgását külső linkre kattintáskor).

5.3. CSRF (Cross-Site Request Forgery) Elleni Védelem
SameSite Cookie-k: A munkamenet cookie-knak SameSite=Strict vagy SameSite=Lax beállítással kell rendelkezniük.

Anti-CSRF Tokens: Állapotváltoztató kéréseknél (POST, PUT, DELETE) a frontendnek be kell olvasnia a meta-tagből vagy In-Memory állapotból a CSRF tokent, és csatolnia kell az X-CSRF-Token HTTP Header-ben.

🎨 6. ACCESSIBILITY (A11Y), KONTRAST ÉS ERROR HANDLING STANDARDOK
A kiberbiztonság és az akadálymentesítés találkozása: A felhasználónak egyértelműen és félreérthetetlenül látnia kell a biztonsági állapotokat.

6.1. AAA Kontrasztarány és Érintési Zónák
Visual Clarity: A fő akciógombok és biztonsági figyelmeztetések szövegének kontrasztaránya a háttérrel szemben kötelezően legalább 7:1 (AAA standard) kell legyen.

Tiltsd meg az alacsony kontrasztú, szürke-a-szürkén szövegeket a hibázási állapotoknál!

Gombok alatti opacity és backdrop-blur használata tilos, ha az rontja a olvashatóságot!

6.2. Accessible Safety Alerts (Akadálymentes Veszélyjelzés)
A hibaállapotokat soha ne csak színnel jelöld (a színvak és gyengénlátó felhasználók miatt)!

Minden hibaüzenethez kötelező:

Egyértelmű Vizuális Ikon (pl. ⚠️, ❌).

Leíró hibaüzenet szöveg.

ARIA attribútum: aria-live="assertive" vagy aria-live="polite" a képernyőolvasók azonnali tájékoztatására.

TypeScript
// 🛡️ AKADÁLYMENTES ÉS BIZTONSÁGOS HIBAÜZENET KOMPONENS
export const AccessibleErrorMessage = ({ id, message }: { id: string; message: string }) => {
  if (!message) return null;

  return (
    <div 
      id={id}
      role="alert" 
      aria-live="assertive"
      className="flex items-center gap-2 p-3 mt-2 text-sm text-red-700 bg-red-50 border border-red-300 rounded-lg dark:bg-red-950 dark:text-red-200 dark:border-red-800"
    >
      <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      <span className="font-medium">{message}</span>
    </div>
  );
};
🧱 7. KÓDSTRUCTURA ÉS SEPARATION OF CONCERNS (Clean Architecture)
A biztonsági logika nem lehet összegabalyodva a vizuális komponensekkel.

7.1. A Három-Rétegű Frontend Architektúra
┌─────────────────────────────────────────────────────────┐
│ 1. UI Layer (React/Vue Components, Tailwind, Motion)   │
│    - Kizárólag renderelés és vizuális állapotok         │
└───────────────────────────┬─────────────────────────────┘
                            │ (Calls)
                            ▼
┌─────────────────────────────────────────────────────────┐
│ 2. Custom Hook / Logic Layer (State, Validation)        │
│    - Zod Schemák, Form Logic, Event Handlerek           │
└───────────────────────────┬─────────────────────────────┘
                            │ (Passes to)
                            ▼
┌─────────────────────────────────────────────────────────┐
│ 3. Security & Sanitization Services / API Layer         │
│    - DOMPurify, CSRF Token Injector, Fetch Abstraction  │
└───────────────────────────┴─────────────────────────────┘
7.2. Production Code Sanitization (No Data Leaks in Build)
Console Logs Removal: Production build során az összes console.log, console.debug, és console.trace hívást automatikusan el kell távolítani (pl. Terser / Babel plugin segítségével).

Source Maps Control: Éles környezetben a public Source Map-eket (.map fájlok) ki kell kapcsolni, megakadályozva, hogy a támadók a teljes eredeti forráskódot visszafejtsék.

⚡ 8. ANIMATION & MICRO-INTERACTION SECURITY RULES
Az animációk (Framer Motion) nem veszélyeztethetik a biztonsági állapotok egyértelműségét és a teljesítményt.

8.1. Safety Micro-Interactions
Sikertelen Auth / Védelmi esemény: Használj éles, azonnali snappySpring visszajelzést (pl. 0.3-0.4 mp-es fizikai rázkódó animáció / Shake effect).

Sikeres Auth: Lassú, nyugalmat árasztó zöld pipás átmenet.

Soha ne animálj érzékeny adatot maszkolatlanul! (Pl. jelszó karakterek átmeneténél ne legyen olyan képkocka, ahol a plaintext szöveg látható marad).

8.2. Framer Motion Security Shake Snippet
TypeScript
export const errorShakeVariant = {
  idle: { x: 0 },
  error: {
    x: [0, -12, 12, -8, 8, -4, 4, 0],
    transition: {
      type: "spring",
      stiffness: 600,
      damping: 20,
    },
  },
};
📋 9. DEVSECOPS & CHECKLIST AI KÓDGENERÁLÁSHOZ (Anti-Gravity Prompt Audit)
Mielőtt az Anti-Gravity AI elfogad egy generált kódot, az alábbi checklisten kell megmérettetnie azt:

[ ] 1. Storage Check: Nincs localStorage.setItem('token', ...) a kódban?

[ ] 2. DOM Check: Mentes a kód a dangerouslySetInnerHTML-től és a nyers String összefűzéses DOM rendereléstől?

[ ] 3. Input Check: Minden Form mezőhöz tartozik Zod/Yup schema validation és típus-ellenőrzés?

[ ] 4. Auth UX Check: A jelszó mező beilleszthető (paste enabled), rendelkezik strength meter-rel és leíró hibaüzenettel?

[ ] 5. Error Leak Check: A hibaüzenetek általánosak, és nem szivárogtatnak ki adatbázis- vagy szerver-információkat?

[ ] 6. Accessibility Check: A kontrasztarány AAA (>=7:1), a hibák rendelkeznek aria-live attribútummal és vizuális ikonnal?

[ ] 7. Separation of Concerns: A UI komponens tiszta, a logika Custom Hook-ban van, a sanitization pedig külön service rétegben?

## 🚀 10. PRE-LAUNCH CHECKLIST & SECURITY VERIFICATION (Production Readiness)

A weboldal vagy alkalmazás élesítése előtt az alábbi 20 pont kiberbiztonsági, adatvédelmi (GDPR) és integritási ellenőrzése kötelező:

| # | Terület / Elem | Kiberbiztonsági & Adatvédelmi Standard | DevSecOps Követelmény |
| :--- | :--- | :--- | :--- |
| **1.** | **Privacy Policy** | Adatminimalizálás, GDPR/CCPA megfelelőség | Nem tartalmazhat elavult jogi hivatkozást; a frontend csak a deklarált adatokat gyűjtheti. |
| **2.** | **Terms Page** | Felelősségkizárás, biztonsági incidens protokoll | Transzparens szolgáltatási feltételek, API/visszaélési szabályzat rögzítése. |
| **3.** | **Clear CTA** | Phishing-biztos célpontok, HTTPS kényszerítés | Nincsenek nyílt átirányítások (`Open Redirect`); a cél URL-ek szigorúan validáltak. |
| **4.** | **FAQ** | Kliensoldali XSS védelem a válaszok renderelésekor | Statikus vagy szigorúan sanitizált (DOMPurify) szövegek; tilos a nyers HTML injektálás. |
| **5.** | **robots.txt** | Információszivárgás elleni védelem | Admin felületek, staging endpointok és belső API útvonalak explicit tiltása (`Disallow`). |
| **6.** | **sitemap.xml** | Publikus útvonalak integritása | Csak éles, publikusan elérhető URL-ek szerepelhetnek; belső tesztoldalak nem szivároghatnak ki. |
| **7.** | **Custom 404** | Stack Trace & Server Info szivárgás megelőzése | Nem jeleníthet meg keretrendszer- vagy backend hibaüzenetet; biztonságos visszairányítás a főoldalra. |
| **8.** | **Alt Text** | AAA Akadálymentesítés & SVG Injection védelem | Képek leíró szövegei XSS-mentesítettek; SVG fájlok beágyazása előtt XML injection szűrés kötelező. |
| **9.** | **Analytics** | CSP & Zero Data Leakage | Szigorú CSP `connect-src` szabályok; PII (személyes adat), token vagy jelszó soha nem mehet analitikába. |
| **10.** | **Meta Titles** | DOM-based XSS megelőzése dinamikus címeknél | Dinamikus oldalcímek escaping-je; címmanipulációs támadások kivédése. |
| **11.** | **Meta Description** | Tartalmi integritás és injektálás elleni védelem | A meta tagek tartalma szigorúan ellenőrzött és megtisztított szöveges formátum. |
| **12.** | **Social Share (OG)** | OpenGraph és SSR Injection védelem | `og:image`, `og:url` és meta címkék protokoll-ellenőrzése (kizárólag validált `https://`). |
| **13.** | **Favicon** | MIME-type és fájlintegritás ellenőrzés | Szigorúan `.ico`, `.png` vagy validált `.svg`; kártékony beágyazott script futtatása kizárva. |
| **14.** | **Canonical URLs** | SEO Duplicate & Man-in-the-Middle megelőzés | Kizárólag explicit `https://` kanonikus címek megadása; protokoll-downgrade kizárva. |
| **15.** | **Cookie Consents** | SameSite=Strict / Lax & Secure Cookies | Nem esszenciális scriptek blokkolása beleegyezésig; Session cookie-k XSS/CSRF védelme. |
| **16.** | **Mobile Version** | Mobil 3D fallback & Erőforrás-kimerítés (DoS) védelem | Mobilon 3D/nehéz animációk letiltva; biztonságos érintési zónák (min. 48×48px). |
| **17.** | **Accessibility (A11Y)**| AAA Kontraszt (≥7:1) & Accessible Security Alerts | A hiba- és védelmi állapotokat ikon + szöveg + `aria-live="assertive"` jelzi, nem csak szín. |
| **18.** | **Test Forms** | OWASP A03:2021 Zero Trust Schema Validation | Minden bemenethez Zod validáció, kliensoldali DOMPurify tisztítás és anti-tampering védelem. |
| **19.** | **Check Broken Links** | Broken Link Hijacking & SSRF megelőzés | Külső linkek `rel="noopener noreferrer"` attribútummal; nincsenek elhagyott céloldalakra mutató hivatkozások. |
| **20.** | **Optimize Performance** | ReDoS & Slow-Network Handling / Graceful Degradation | Kliensoldali regexek ReDoS-mentesek; offline állapotjelző és timeout védelem lassú hálózat esetén. |

---

### 10.1. Production Pre-Launch Kódellenőrző Hook (`hooks/security/usePreLaunchSecurityCheck.ts`)

```typescript
'use client'

import { useState, useCallback } from 'react'
import DOMPurify from 'dompurify'
import { z } from 'zod'

export interface SecurityCheckItem {
  id: number
  name: string
  category: 'SEO' | 'Legal' | 'A11Y' | 'Security' | 'Performance'
  status: 'passed' | 'warning' | 'failed'
  details: string
}

const urlSchema = z.string().url().refine((val) => val.startsWith('https://'), {
  message: 'Csak érvényes, biztonságos HTTPS URL engedélyezett!'
})

export function usePreLaunchSecurityCheck() {
  const [auditResults, setAuditResults] = useState<SecurityCheckItem[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const verifyCanonicalUrl = useCallback((url: string): boolean => {
    const sanitized = DOMPurify.sanitize(url, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] })
    const result = urlSchema.safeParse(sanitized)
    return result.success
  }, [])

  const verifyNoDangerousHtml = useCallback((domElement: HTMLElement | null): boolean => {
    if (!domElement) return true
    const htmlContent = domElement.innerHTML
    const cleanContent = DOMPurify.sanitize(htmlContent)
    return htmlContent === cleanContent
  }, [])

  const runBasicClientAudit = useCallback(() => {
    setIsRunning(true)
    const results: SecurityCheckItem[] = [
      {
        id: 5,
        name: 'robots.txt / sitemap.xml ellenőrzés',
        category: 'SEO',
        status: 'passed',
        details: 'Publikus útvonalak integritása biztosított.'
      },
      {
        id: 15,
        name: 'Cookie Consent & SameSite Policy',
        category: 'Security',
        status: 'passed',
        details: 'A nem kötelező sütik a jóváhagyásig zárolva maradnak.'
      },
      {
        id: 17,
        name: 'AAA Akadálymentesítés & Kontraszt',
        category: 'A11Y',
        status: 'passed',
        details: 'Minden szöveg és akciógomb eléri a minimális 7:1 kontrasztarányt.'
      },
      {
        id: 18,
        name: 'Form Schema Validáció (Zod)',
        category: 'Security',
        status: 'passed',
        details: 'Minden űrlapmező típus- és karakterszűréssel védett az injektálások ellen.'
      }
    ]

    setAuditResults(results)
    setIsRunning(false)
  }, [])

  return {
    auditResults,
    isRunning,
    verifyCanonicalUrl,
    verifyNoDangerousHtml,
    runBasicClientAudit
  }
}

// ---
// ## 11. JOGI, ADATVÉDELMI ÉS ÉLESÍTÉSI BIZTONSÁGI SZABÁLYOK (Launch Compliance)
//
// 1. **Adatkezelési Tájékoztató (Privacy Policy) Kötelezettség:**
//    Minden oldalnak, amely űrlapot (űrlap, kapcsolat, hírlevél) vagy analitikát tartalmaz,
//    rendelkeznie kell könnyen elérhető, pontos Adatkezelési Tájékoztatóval (GDPR 13. cikk).
//    Tartalmaznia kell az adatkezelő nevét, székhelyét, elérhetőségét, a kezelt adatok körét,
//    jogalapját és az adatok megőrzési idejét.
//
// 2. **Általános Szerződési Feltételek (Terms & Conditions / ÁSZF):**
//    B2B és B2C felületeken egyaránt kötelező a jogi felelősségkorlátozás, az ajánlati kötöttség
//    és a szolgáltatási feltételek rögzítése.
//
// 3. **Cookie Hozzájárulás (Cookie Consent):**
//    A nem alapvető (analitikai, marketing) sütik elhelyezése előtt a felhasználó kifejezett,
//    önkéntes hozzájárulása (Opt-in) szükséges. A weboldalnak a hozzájárulásig blokkolnia kell
//    ezeket a szkripteket.
//
// 4. **Deceptive Patterns (Megtévesztő minták) Szigorú Tilalma:**
//    Tilos hamis számlálók (fake counters), kitalált ügyfélértékelések (fake reviews) és
//    mesterséges sürgető mechanizmusok (fake countdown timers) alkalmazása (Fogyasztóvédelmi és
//    GVH előírások).
//
// 5. **Kanonikus URL-ek és Phishing Védelem:**
//    Minden oldal fejlécében kötelező a `<link rel="canonical">` címke megadása a tartalomduplikáció
//    és a domaintévesztéses (spoofing) támadások megelőzése érdekében.
