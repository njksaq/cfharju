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
  schedule: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR97BNXAIrlQKUNB_9UcAQYygprSQDJpBnouJdllR7sYNHm8kOdP43VgqAIfWKFwQdg7xSmwvjYFbEY/pub?gid=2026555757&single=true&output=csv', // Aikataulu-välilehti
  prices: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR97BNXAIrlQKUNB_9UcAQYygprSQDJpBnouJdllR7sYNHm8kOdP43VgqAIfWKFwQdg7xSmwvjYFbEY/pub?gid=709037129&single=true&output=csv', // Hinnasto-välilehti
  announcement: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR97BNXAIrlQKUNB_9UcAQYygprSQDJpBnouJdllR7sYNHm8kOdP43VgqAIfWKFwQdg7xSmwvjYFbEY/pub?gid=305816041&single=true&output=csv', // Tiedote-välilehti (valinnainen)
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

  // CSV -> rivit (listoja)
  function parseRows(text) {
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
    return rows.map((r) => r.map((v) => v.trim()));
  }
  // CSV -> rivit, joissa ensimmäinen rivi on avaimina (hinnasto, tiedote)
  function parseCSV(text) {
    const rows = parseRows(text);
    if (!rows.length) return [];
    const head = rows[0].map(norm);
    return rows
      .slice(1)
      .filter((r) => r.some((v) => v !== ''))
      .map((r) => {
        const o = {};
        head.forEach((h, i) => {
          if (h) o[h] = r[i] || '';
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

  // Aikataulu-välilehden asettelu: päivät vierekkäin. Rivi 1: päivän nimi (yhdistetty solu, joten
  // CSV:ssä vain ensimmäisessä sarakkeessa). Rivi 2: "Iso sali: aika", "Iso sali: tunti",
  // "Sivusali: aika", "Sivusali: tunti". Alla jokaisessa sarakeparissa yksi tunti per rivi.
  function buildSchedule(rows) {
    const typeByKey = {};
    Object.keys(CFH.CLASS_TYPES).forEach((t) => (typeByKey[norm(t)] = t));
    const week = [[], [], [], [], [], [], []];
    if (rows.length < 3) return null;
    let day;
    const dayOf = rows[0].map((c) => {
      if (c) day = DAYS[norm(c).slice(0, 2)];
      return day;
    });
    let count = 0;
    rows[1].forEach((label, j) => {
      const key = norm(label);
      if (!/^(aika|alkaa|time|start)|(aika|alkaa|time|start)$/.test(key) || dayOf[j] === undefined) return;
      const side = /sivu|side/.test(key) ? 'side' : undefined;
      rows.slice(2).forEach((r) => {
        const start = parseTime(r[j]);
        const type = typeByKey[norm(r[j + 1])];
        if (!start || !type) return; // tyhjä tai tuntematon solu ohitetaan
        week[dayOf[j]].push([start, type, side]);
        count++;
      });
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
        photo: pick(r, 'kuva', 'photo', 'image'), // valinnainen: avain content/site.js → PHOTOS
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
        photo: p.photo || undefined,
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
      return BUILDERS[key](key === 'schedule' ? parseRows(csv) : parseCSV(csv));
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
