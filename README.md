# Dětské polytrauma 2027 – návrh webu

Ukázka nového webu detskepolytrauma.cz. Úvodní stránka je `index.html`.

- Úvod (`index.html`, ve fázi „registrace otevřena“), `program.html`, `workshop.html`, `konference.html`,
  `prednasejici.html`, `prakticke-info.html`, `partneri.html`, `aktuality.html`, `archiv.html`, `o-nas.html` (O nás a kontakt).
- Úvodní stránka v dalších fázích roku (odkazy jsou dole v patičce): `pred-registraci.html`, `vyprodano.html`, `konferencni-den.html`, `po-akci.html`.
- Logo, fotky z IX. ročníku, panáčci, loga partnerů 2026 a program 2026 v PDF: složka `podklady/`.
- Animace, mobilní menu, fotogalerie, filtry a hledání: `podklady/efekty.css` a `podklady/efekty.js`. Při zapnutém „omezit pohyb“ v systému se animace nespustí.

Skutečné údaje z IX. ročníku 2026: program, přednášející, lektoři, organizační výbor, partneři, místa konání, kredity.
Archiv 2021–2025 vychází z dosavadního webu; u let 2017–2022 zatím chybí podrobnosti.
Ukázkové: termíny a ceny 2027, aktuality, texty o nás. Program 2027 se doplní v létě.
Všechny stránky mají `noindex`, takže je vyhledávače nezaindexují.

## Zveřejnění na GitHub Pages
1. Na github.com založte nový repozitář (např. `dp-web-2027`).
2. „uploading an existing file“ → přetáhněte **obsah** této složky (soubory i složku `podklady`).
   Skrytý soubor `.nojekyll` zobrazíte ve Finderu zkratkou Cmd+Shift+.
3. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)` → Save.
4. Za 1–2 minuty bude web na `https://<uživatel>.github.io/dp-web-2027/`.
