// Dětské polytrauma – animace a dynamické prvky. Bez skriptu zůstane stránka celá čitelná.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const klid = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bezDiakritiky = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Jednou zavolá akci, jakmile se prvek dostane nad spodní okraj okna (o `rezerva` px). Počítá se z polohy, ne přes
  // IntersectionObserver: ten při rychlém posunu nebo skoku na kotvu prvek vynechá a karta by zůstala neviditelná.
  let cekajici = [];
  const zkontroluj = () => { cekajici = cekajici.filter(([p, akce, rezerva]) => p.getBoundingClientRect().top > innerHeight - rezerva || void akce(p)); };
  const azBudeVidet = (prvky, akce, rezerva) => cekajici.push(...prvky.map(p => [p, akce, rezerva]));
  addEventListener('scroll', zkontroluj, { passive: true });
  addEventListener('resize', zkontroluj);
  addEventListener('beforeprint', () => { cekajici.forEach(([p, akce]) => akce(p)); cekajici = []; });
  // rozměry se měří, až když je stránka celá načtená
  const poRozvrzeni = fn => document.readyState === 'complete' ? fn() : addEventListener('load', fn);

  // --- mapa: z Googlu se načte až po kliknutí (bez skriptu je to obyčejný odkaz do Google Map)
  $$('a.fx-mapa[data-mapa]').forEach(a => a.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const m = document.createElement('iframe');
    m.className = [...a.classList].filter(c => /^(w-|h-|border|rounded)/.test(c)).join(' ');
    m.title = a.dataset.nazev; m.src = a.dataset.mapa;
    a.replaceWith(m); m.focus();
  }));

  // --- hlavička a mobilní menu
  const hlava = $('header'), nav = hlava && $('nav', hlava);
  if (nav) {
    const stin = () => hlava.classList.toggle('fx-posun', scrollY > 8);
    addEventListener('scroll', stin, { passive: true }); stin();
    const menu = el('nav', { className: 'fx-menu', id: 'fx-menu' });
    menu.setAttribute('aria-label', 'Mobilní navigace');
    $$('a', nav).forEach(a => {
      const b = el('a', { href: a.getAttribute('href'), textContent: a.textContent });
      if (a.hasAttribute('aria-current')) b.setAttribute('aria-current', 'page');
      menu.append(b);
    });
    menu.append(el('a', { href: 'o-nas.html', textContent: 'O nás a kontakt' }));
    const btn = el('button', { type: 'button', className: 'fx-menu-btn' }, el('i'), el('i'), el('i'));
    btn.setAttribute('aria-controls', 'fx-menu');
    const prepni = ano => {
      menu.classList.toggle('fx-otevrene', ano);
      btn.setAttribute('aria-expanded', ano);
      btn.setAttribute('aria-label', ano ? 'Zavřít menu' : 'Otevřít menu');
    };
    prepni(false);
    btn.onclick = () => prepni(btn.getAttribute('aria-expanded') !== 'true');
    menu.addEventListener('click', e => e.target.closest('a') && prepni(false));
    document.addEventListener('click', e => hlava.contains(e.target) || prepni(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('fx-otevrene')) { prepni(false); btn.focus(); } });
    (nav.nextElementSibling || nav.parentElement).append(btn);
    hlava.append(menu);
    hlava.classList.add('fx-js');
  }

  // --- náplast: přilepení a odpočet dní do konference
  const naplast = $('main section .-rotate-3, main section .rotate-\\[-2deg\\]');
  if (naplast) {
    naplast.classList.add('fx-naplast');
    const terminy = $$('div', naplast).filter(d => !d.children.length && /^\d.*\d{4}$/.test(d.textContent.trim()));
    const posledni = terminy.at(-1), m = posledni?.textContent.match(/(\d+)\. (\d+)\. (\d{4})\s*$/);
    if (m) {
      const dnes = new Date(), dni = Math.round((Date.UTC(m[3], m[2] - 1, m[1]) - Date.UTC(dnes.getFullYear(), dnes.getMonth(), dnes.getDate())) / 864e5);
      const text = dni === 0 ? 'právě dnes' : dni === 1 ? 'už zítra' : dni < 5 ? `za ${dni} dny` : `za ${dni} dní`;
      if (dni >= 0) (posledni.nextElementSibling || posledni).after(el('span', { className: 'fx-odpocet', textContent: text }));
    }
  }

  // --- řetězec péče
  const cara = $$('main div[aria-hidden]').find(d => d.className.includes('h-2.5') && d.className.includes('top-10'));
  if (cara && !klid) {
    const retez = cara.parentElement;
    cara.classList.add('fx-cara');
    $$('.w-20.h-20', retez).forEach((k, i) => { k.classList.add('fx-krok'); k.style.setProperty('--fx-i', i); });
    retez.classList.add('fx-retez');
    azBudeVidet([retez], r => r.classList.add('fx-hotovo'), 140);
  }

  // --- panáčci
  const panacci = $$('[style*="panacci/"]');
  panacci.forEach(p => {
    p.classList.add('fx-panacek');
    if (klid) return;
    const zakyvej = () => p.classList.add('fx-kyve');
    p.addEventListener('pointerenter', zakyvej); p.addEventListener('click', zakyvej);
    p.addEventListener('animationend', () => p.classList.remove('fx-kyve'));
  });
  if (!klid) poRozvrzeni(() => {
    panacci.filter(p => p.getBoundingClientRect().top > innerHeight).forEach(p => {
      p.classList.add('fx-schovany');
      azBudeVidet([p], x => x.classList.remove('fx-schovany'), 60);
    });

    // --- karty: jen ty, které jsou po načtení pod okrajem okna
    const karty = $$('main .grid > *').filter(k => !k.closest('.fx-retez, .fx-hotovo, form, details') && !k.parentElement.closest('.fx-karta')
      && !k.matches('.fx-panacek, aside') && (k.matches('.foto') || getComputedStyle(k).position === 'static') && k.getBoundingClientRect().height < innerHeight * 1.2
      && k.getBoundingClientRect().top > innerHeight && (k.classList.add('fx-karta'), true));
    karty.forEach(k => {
      const stejnyRadek = [...k.parentElement.children].filter(s => Math.abs(s.offsetTop - k.offsetTop) < 4);
      k.style.setProperty('--fx-d', Math.min(stejnyRadek.indexOf(k), 4) * 80 + 'ms');
      k.classList.add('fx-ceka');
      k.addEventListener('transitionend', e => { if (e.target === k && e.propertyName === 'translate') k.classList.remove('fx-karta'); });
    });
    azBudeVidet(karty, k => k.classList.remove('fx-ceka'), 40);
    new ResizeObserver(zkontroluj).observe(document.body);
    zkontroluj();
  });

  // --- film: přehraje se v okně přes stránku, stahuje se až po kliknutí (bez skriptu odkaz otevře samotné video)
  const filmy = $$('a[href$=".mp4"]');
  if (filmy.length && 'showModal' in HTMLDialogElement.prototype) {
    const video = el('video', { controls: true, playsInline: true, preload: 'none' });
    const zavri = el('button', { type: 'button', className: 'fx-zavrit' });
    zavri.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    zavri.setAttribute('aria-label', 'Zavřít film');
    const kino = el('dialog', { className: 'fx-prohlizec fx-kino' }, el('figure', {}, video), el('p', { textContent: 'Úvodní film IX. ročníku' }), zavri);
    kino.setAttribute('aria-label', 'Úvodní film IX. ročníku');
    zavri.addEventListener('click', () => kino.close());
    kino.addEventListener('click', e => { if (e.target.matches('dialog, figure')) kino.close(); });
    kino.addEventListener('close', () => video.pause());
    document.body.append(kino);
    filmy.forEach(a => a.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (!video.src) video.src = a.href;
      kino.showModal();
      video.play().catch(() => {});
    }));
  }

  // --- fotogalerie
  const obr = f => $('.foto-img', f);
  const fotky = $$('main .foto.border-2').filter(f => f.children.length === 1 && !f.closest('a'));
  if (fotky.length && 'showModal' in HTMLDialogElement.prototype) {
    let i = 0;
    const TVARY = { close: 'M6 6l12 12M18 6L6 18', chevron_left: 'M15 5l-7 7 7 7', chevron_right: 'M9 5l7 7-7 7' };
    const ikona = n => { const o = el('span', { ariaHidden: 'true' }); o.innerHTML = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${TVARY[n]}"/></svg>`; return o; };
    const img = el('img'), popis = el('p');
    popis.setAttribute('aria-live', 'polite');
    const tlacitko = (cls, jmeno, ic, fn) => { const b = el('button', { type: 'button', className: cls, onclick: fn }, ikona(ic)); b.setAttribute('aria-label', jmeno); return b; };
    const ukaz = (n, smer = 0) => {
      i = (n + fotky.length) % fotky.length;
      const nazev = obr(fotky[i]).alt;
      img.src = obr(fotky[i]).getAttribute('src'); img.alt = nazev;
      img.style.setProperty('--fx-smer', smer * 48 + 'px');
      img.classList.remove('fx-nova'); void img.offsetWidth; img.classList.add('fx-nova');
      popis.replaceChildren(nazev, ...(fotky.length > 1 ? [el('span', { textContent: `${i + 1} z ${fotky.length}` })] : []));
    };
    const okno = el('dialog', { className: 'fx-prohlizec' }, el('figure', {}, img), popis, tlacitko('fx-zavrit', 'Zavřít', 'close', () => okno.close()));
    okno.setAttribute('aria-label', 'Prohlížeč fotografií');
    if (fotky.length > 1) okno.append(tlacitko('fx-zpet', 'Předchozí fotka', 'chevron_left', () => ukaz(i - 1, -1)), tlacitko('fx-dal', 'Další fotka', 'chevron_right', () => ukaz(i + 1, 1)));
    okno.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ukaz(i - 1, -1); if (e.key === 'ArrowRight') ukaz(i + 1, 1); });
    okno.addEventListener('click', e => { if (e.target.matches('dialog, figure')) okno.close(); });
    let x0 = null;
    okno.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
    okno.addEventListener('touchend', e => { const d = x0 === null ? 0 : e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) ukaz(i - Math.sign(d), -Math.sign(d)); }, { passive: true });
    document.body.append(okno);
    fotky.forEach((f, n) => {
      f.classList.add('fx-foto'); f.tabIndex = 0;
      f.setAttribute('role', 'button');
      f.setAttribute('aria-label', 'Zvětšit fotku: ' + obr(f).alt);
      const otevri = () => { ukaz(n); okno.showModal(); };
      f.addEventListener('click', otevri);
      f.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); otevri(); } });
    });
  }

  // --- program: odkaz na blok ho rovnou rozbalí, lišta ukazuje, kde právě jsem
  const cipy = $$('main a[href^="#"].rounded-full').filter(a => a.closest('.sticky'));
  if (cipy.length) {
    const rozbal = () => { const c = document.getElementById(location.hash.slice(1)); if (c?.matches('details')) c.open = true; };
    cipy.forEach(a => a.addEventListener('click', () => { const c = document.getElementById(a.hash.slice(1)); if (c?.matches('details')) c.open = true; }));
    addEventListener('hashchange', rozbal); rozbal();
    const lista = cipy[0].parentElement; lista.classList.add('fx-lista');
    let minule = -2;
    const cile = cipy.map(a => document.getElementById(a.hash.slice(1)));
    const oznac = () => {
      const kde = cile.findLastIndex(c => c && c.getBoundingClientRect().top < 260);
      if (kde === minule) return;
      minule = kde;
      if (kde >= 0) lista.scrollTo({ left: cipy[kde].offsetLeft - lista.clientWidth / 2 + cipy[kde].offsetWidth / 2, behavior: klid ? 'auto' : 'smooth' });
      cipy.forEach((a, n) => { a.classList.toggle('fx-cip-aktivni', n === kde); n === kde ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', oznac, { passive: true }); oznac();
  }

  // --- aktuality: filtrování podle štítku
  const filtry = $$('main section button[type=button].rounded-full').filter(b => !b.closest('dialog'));
  if (filtry.length && filtry[0].textContent.trim() === 'Vše') {
    const zpravy = $$('main article'), [zap, vyp] = [filtry[0].className, filtry[1].className];
    let hotovo = false;
    const nic = el('p', { className: 'fx-nic', textContent: 'V této kategorii zatím žádná aktualita není.', hidden: true });
    nic.setAttribute('role', 'status');
    zpravy[0].before(nic);
    const vyber = b => {
      const co = b.textContent.trim();
      filtry.forEach(x => { x.className = x === b ? zap : vyp; x.setAttribute('aria-pressed', x === b); });
      let n = 0;
      zpravy.forEach(z => {
        const ano = co === 'Vše' || $$('span', z).some(s => s.textContent.trim() === co);
        z.classList.toggle('fx-skryto', !ano);
        z.classList.remove('fx-objevit');
        if (!ano) return;
        n++; z.classList.remove('fx-ceka');
        if (hotovo) { void z.offsetWidth; z.classList.add('fx-objevit'); }
      });
      nic.hidden = n > 0;
      hotovo = true;
    };
    filtry.forEach(b => { b.onclick = () => vyber(b); });
    vyber(filtry[0]);
  }

  // --- přednášející: hledání podle jména, pracoviště i tématu
  const mrizka = document.body.dataset.stranka === 'prednasejici' && $('main article')?.parentElement;
  if (mrizka) {
    const lide = $$('article', mrizka).map(k => [k, bezDiakritiky(k.innerText)]);
    const pole = el('input', { type: 'search', id: 'fx-hledej', placeholder: 'Jméno, pracoviště nebo téma', autocomplete: 'off' });
    pole.setAttribute('aria-label', 'Hledat přednášejícího');
    const pocet = el('output'); pocet.setAttribute('for', 'fx-hledej');
    const hledej = () => {
      const slova = bezDiakritiky(pole.value).split(/\s+/).filter(Boolean);
      let n = 0;
      lide.forEach(([k, t]) => { const ano = slova.every(s => t.includes(s)); k.classList.toggle('fx-skryto', !ano); if (ano) n++; });
      zkontroluj();
      pocet.textContent = !slova.length ? '' : n ? `Nalezeno: ${n}` : 'Nikoho jsme nenašli. Zkuste jiné slovo.';
    };
    pole.addEventListener('input', hledej);
    mrizka.before(el('div', { className: 'fx-hledat', role: 'search' }, pole, pocet));
  }
})();
