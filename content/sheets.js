// CrossFit Harju – Google Sheets -yhteys (aikataulu, hinnasto, tiedote).
//
// Sivu lukee aikataulun, hinnat ja tiedotteen Google Sheetsistä aina latautuessaan.
// Jos luku epäonnistuu (ei verkkoa, osoite tyhjä tai taulukko rikki), sivu käyttää
// content/schedule.js:n ja content/texts.*.js:n tietoja varalla.
//
// ASETUS: liitä alle kunkin välilehden CSV-julkaisuosoite.
//   Sheets: Tiedosto > Jaa > Julkaise verkkoon > valitse välilehti, muoto "CSV" > Julkaise.
//   Tee sama jokaiselle kolmelle välilehdelle. Tyhjä osoite = välilehteä ei lueta.
// Ohje taulukon muokkaukseen on README.md:ssä ja taulukon "Ohje"-välilehdellä.

window.CFH = window.CFH || {};

window.CFH.SHEETS = {
  schedule: '', // Aikataulu-välilehti
  prices: '', // Hinnasto-välilehti
  announcement: '', // Tiedote-välilehti (valinnainen)
  timeoutMs: 6000, // kuinka kauan luetaan ennen kuin luovutetaan
};

(function () {
  const CFH = window.CFH;
  const CACHE_KEY = 'cfh-sheets-v1';

  // ─── CSV ──────────────────────────────────────────────────────────────────
  // Palauttaa rivit, joissa otsikkorivi on avaimina (otsikot normalisoidaan: pienet kirjaimet,
  // ei ääkkösiä, ei välilyöntejä).
  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]/g, '');

  function parseCSV(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"' && text[i + 1] === '"') {
          cell += '"';
          i++;
        } else if (c === '"') quoted = false;
        else cell += c;
      } else if (c === '"') quoted = true;
      else if (c === ',') {
        row.push(cell);
        cell = '';
      } else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell);
        rows.push(row);
        row = [];
        cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) {
      row.push(cell);
      rows.push(row);
    }
    if (!rows.length) return [];
    const head = rows[0].map(norm);
    return rows
      .slice(1)
      .filter((r) => r.some((v) => v.trim() !== ''))
      .map((r) => {
        const o = {};
        head.forEach((h, i) => {
          if (h) o[h] = (r[i] || '').trim();
        });
        return o;
      });
  }
  // Ensimmäinen arvo, jonka sarakkeen nimi on jokin annetuista.
  const pick = (row, ...names) => {
    for (const n of names) if (row[n]) return row[n];
    return '';
  };

  // ─── Aikataulu ────────────────────────────────────────────────────────────
  const DAYS = { ma: 0, mo: 0, ti: 1, tu: 1, ke: 2, we: 2, to: 3, th: 3, pe: 4, fr: 4, la: 5, sa: 5, su: 6 };
  const parseTime = (s) => {
    const m = /(\d{1,2})\s*[:.]\s*(\d{2})/.exec(s || '');
    if (!m) return null;
    let h = +m[1];
    // 12 tunnin kello (esim. "1:00 PM", jos taulukon kieli on englanti)
    if (/pm/i.test(s) && h < 12) h += 12;
    if (/am/i.test(s) && h === 12) h = 0;
    const min = +m[2];
    if (h > 23 || min > 59) return null;
    return String(h).padStart(2, '0') + ':' + String(min).padStart(2, '0');
  };
  const toMin = (hhmm) => +hhmm.slice(0, 2) * 60 + +hhmm.slice(3);

  function buildSchedule(rows) {
    const types = Object.keys(CFH.CLASS_TYPES);
    const typeByKey = {};
    types.forEach((t) => (typeByKey[norm(t)] = t));
    const week = [[], [], [], [], [], [], []];
    let count = 0;
    rows.forEach((r) => {
      const day = DAYS[norm(pick(r, 'paiva', 'day')).slice(0, 2)];
      const start = parseTime(pick(r, 'alkaa', 'start'));
      const type = typeByKey[norm(pick(r, 'tunti', 'class'))];
      if (day === undefined || !start || !type) return; // tuntematon rivi ohitetaan
      const end = parseTime(pick(r, 'loppuu', 'end'));
      const len = end && toMin(end) > toMin(start) ? toMin(end) - toMin(start) : 0;
      const side = /sivu|side/i.test(pick(r, 'sali', 'hall')) ? 'side' : undefined;
      // [alku, tyyppi, 'side'|undefined, kesto minuutteina (0 = tyypin oletus), valmentaja]
      week[day].push([start, type, side, len || undefined, pick(r, 'valmentaja', 'coach') || undefined]);
      count++;
    });
    return count ? week : null;
  }

  // ─── Hinnasto ─────────────────────────────────────────────────────────────
  const num = (s) => {
    const n = parseFloat(String(s || '').replace(/[^\d.,]/g, '').replace(',', '.'));
    return isNaN(n) ? null : n;
  };
  function buildPrices(rows) {
    const items = rows
      .map((r, i) => ({
        i,
        order: num(pick(r, 'jarjestys', 'order')),
        name: pick(r, 'jasenyys', 'name'),
        nameEn: pick(r, 'jasenyysen', 'nameen'),
        price: num(pick(r, 'hinta', 'price')),
        reduced: num(pick(r, 'alennettu', 'alennettuhinta', 'reduced')),
        monthly: /kk|kuu|month/i.test(pick(r, 'jakso', 'period')),
        d: pick(r, 'kuvaus', 'description'),
        dEn: pick(r, 'kuvausen', 'descriptionen'),
      }))
      .filter((p) => p.name && p.price !== null);
    if (!items.length) return null;
    items.sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9) || a.i - b.i);
    const make = (lang) =>
      items.map((p) => ({
        name: (lang === 'en' && p.nameEn) || p.name,
        price: p.price,
        reducedPrice: p.reduced === null ? undefined : p.reduced,
        description: (lang === 'en' && p.dEn) || p.d,
        monthly: p.monthly,
      }));
    return { fi: make('fi'), en: make('en') };
  }

  // ─── Tiedote ──────────────────────────────────────────────────────────────
  // Päivä muodossa 2026-12-24 (suositus), 24.12.2026 tai 24/12/2026.
  function parseDate(s) {
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s || '');
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = /^(\d{1,2})[./](\d{1,2})[./](\d{4})/.exec(s || '');
    return m ? new Date(+m[3], +m[2] - 1, +m[1]) : null;
  }
  // Valitaan ensimmäinen rivi, joka on voimassa tänään (alku- ja loppupäivä mukaan lukien).
  function buildAnnouncement(rows) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (const r of rows) {
      const fi = pick(r, 'teksti', 'text');
      if (!fi) continue;
      const from = parseDate(pick(r, 'alkaa', 'start'));
      const to = parseDate(pick(r, 'paattyy', 'loppuu', 'end'));
      if ((from && today < from) || (to && today > to)) continue;
      return { fi, en: pick(r, 'tekstien', 'texten') || fi };
    }
    return null;
  }

  // ─── Käyttöönotto ─────────────────────────────────────────────────────────
  const BUILDERS = {
    schedule(rows) {
      const week = buildSchedule(rows);
      if (week) CFH.SCHEDULE = week;
      return !!week;
    },
    prices(rows) {
      const p = buildPrices(rows);
      if (p) {
        CFH.TEXTS.fi.prices = p.fi;
        CFH.TEXTS.en.prices = p.en;
      }
      return !!p;
    },
    announcement(rows) {
      CFH.ANNOUNCEMENT = buildAnnouncement(rows); // null = ei tiedotetta tänään
      return true;
    },
  };

  const apply = (key, csv) => {
    try {
      return BUILDERS[key](parseCSV(csv));
    } catch (e) {
      console.warn('[CFH] Sheets-tieto ' + key + ' ei kelvannut, käytetään varalla olevaa', e);
      return false;
    }
  };

  // 1) Edellisellä kerralla haettu data heti (ei välähdystä), 2) tuore data taustalla.
  let cache = {};
  try {
    cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
  } catch (e) {}
  Object.keys(BUILDERS).forEach((k) => CFH.SHEETS[k] && cache[k] && apply(k, cache[k]));

  CFH.refreshFromSheets = function () {
    const cfg = CFH.SHEETS;
    Object.keys(BUILDERS).forEach((key) => {
      if (!cfg[key]) return;
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = setTimeout(() => ctl && ctl.abort(), cfg.timeoutMs || 6000);
      fetch(cfg[key], ctl ? { signal: ctl.signal } : undefined)
        .then((res) => {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.text();
        })
        .then((csv) => {
          clearTimeout(timer);
          if (!apply(key, csv)) return;
          cache[key] = csv;
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
          } catch (e) {}
          if (typeof CFH.onData === 'function') CFH.onData();
        })
        .catch((e) => {
          clearTimeout(timer);
          console.warn('[CFH] Sheetsin luku epäonnistui (' + key + '), käytetään varalla olevaa', e);
        });
    });
  };
})();
