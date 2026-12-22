# Dětské polytrauma 2027 – návrh webu

Ukázka nového webu detskepolytrauma.cz. Úvodní stránka je `index.html`.

- Úvod (`index.html`, ve fázi „registrace otevřena“), `program.html`, `workshop.html`, `konference.html`,
  `prednasejici.html`, `prakticke-info.html`, `partneri.html`, `aktuality.html`, `archiv.html`, `o-nas.html` (O nás a kontakt).
- Úvodní stránka v dalších fázích roku (odkazy jsou dole v patičce): `pred-registraci.html`, `vyprodano.html`, `konferencni-den.html`, `po-akci.html`.
- Aktuality: každá zpráva má vlastní stránku `aktualita-….html`.
- Logo, fotky z IX. ročníku, panáčci, loga partnerů 2026 a program 2026 v PDF: složka `podklady/`.
- Animace, mobilní menu, fotogalerie, filtry a hledání: `podklady/efekty.css` a `podklady/efekty.js`. Při zapnutém „omezit pohyb“ v systému se animace nespustí.

Skutečné údaje z IX. ročníku 2026: program, přednášející, lektoři, organizační výbor, partneři, místa konání, kredity.
Archiv 2021–2025 vychází z dosavadního webu; u let 2017–2022 zatím chybí podrobnosti.
Ukázkové: termíny a ceny 2027, aktuality, texty o nás. Program 2027 se zveřejní v létě, do té doby je na webu program 2026.
Všechny stránky mají `noindex`, takže je vyhledávače nezaindexují.

## Jak je web připravený pro vyhledávače a AI
- Každá stránka má vlastní titulek, popis a náhled pro sdílení (`podklady/nahled.jpg`).
- Termíny, místa, ceny a zprávy jsou i ve strukturovaných datech (schema.org, JSON-LD).
- Obsah je přímo v HTML, fotky jsou skutečné obrázky s popisem a nic není skryté, dokud se nescrolluje.
- Písma, styly a ikony jsou součástí webu. Z cizího serveru se načte jen mapa Google, a to až po kliknutí. Web nepoužívá cookies.
- „Přidat do kalendáře“ stahuje soubory z `podklady/kalendar/` (termíny jsou označené jako předběžné).

## Úpravy
HTML se neupravuje ručně, při dalším sestavení by se změny přepsaly. Zdroje jsou mimo tento repozitář ve složce `web_build`:
- `aktuality.py`: nová zpráva = nový záznam v seznamu `ZPRAVY`.
- `prog2026.py`: program; do `SHRNUTI` lze ke každé přednášce doplnit shrnutí a prezentaci od autora.
- `dokonceni.py`: popisy stránek, termíny, ceny a místa pro strukturovaná data a kalendář.
- Sestavení `zsh sestav.sh`, kontrola `python3 -I kontrola.py`.
- Úvodní film je `web_build/video/uvodni-film-2026.mp4` (720p, 31 MB), zmenšený z originálu programem `web_build/video/zmensi.swift`. Na stránky ho vkládá `web_build/film.py`.

## Až půjde web naostro
1. Výbor potvrdí termíny, ceny a texty; ukázkové aktuality se nahradí skutečnými.
2. V `dokonceni.py` změnit `ZAKLAD` na `https://detskepolytrauma.cz/` a termíny v kalendáři z předběžných na potvrzené.
3. Odstranit `noindex, nofollow` ze všech stránek a přidat `sitemap.xml`.
4. V `robots.txt` povolit vyhledávací roboty včetně `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot` a `Claude-User`.
5. Přesměrovat staré adresy na nové (301).
6. Napojit registraci, čekací listinu, odběr novinek a dotazník (teď nikam nevedou).
