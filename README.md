# Andi Konyhája — Mentes Szakácskönyv PWA

Olaszos hangulatú, reklámmentes, letölthető szakácskönyv PWA kézzel ellenőrzött mentes receptvariációkkal, napi menüvel, főzési időzítővel, Screen Wake Lock támogatással és drag & drop heti kajatervezővel.

## Helyi indítás

```bash
npm install
npm run dev
```

## Produkciós build (XAMPP / ISPConfig / GitHub Pages)

```bash
npm run build
```

A kész statikus alkalmazás a `dist/` mappába készül el relatív elérési utakkal (`base: './'`).
