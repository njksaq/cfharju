// CrossFit Harju – viikkoaikataulu ja tuntityypit.
//
// ESIMERKKIAIKATAULU: vaihda oikeaksi (tai korvaa varausjärjestelmän upotuksella).
//
// SCHEDULE: seitsemän päivää, maanantaista sunnuntaihin. Jokainen tunti on [alkamisaika, tuntityyppi]
// tai [alkamisaika, tuntityyppi, 'side'], jos tunti pidetään sivusalilla (muuten iso sali).
// Aika on muodossa 'HH:MM' (24 h). Tunnit lajitellaan ohjelmassa aikajärjestykseen,
// mutta lista on helpompi lukea, kun se on jo järjestyksessä.
// Tuntityypin pitää olla jokin alla olevan CLASS_TYPES-listan avain.
// Open Gym -vapaat ajat lasketaan automaattisesti: ne ovat ajat, jolloin salilla ei ole tuntia.
//
// CLASS_TYPES: tuntityyppien ulkoasu ja asetukset. Järjestys on sama kuin suodatinpainikkeissa.
//   color         = tuntilaatikon väri aikataulussa
//   minutes       = tunnin kesto (oletus 60)
//   page          = palvelusivu (services.js:n id), jonne tuntilaatikko linkittää (oletus 'wod')
//   label/labelEn = näytettävä nimi, jos se poikkeaa avaimesta (labelEn = englanninkielinen)
//   calendarLabel = lyhyt nimi viikkokalenterin laatikoissa
//   highlight     = korostetaan vihreällä reunalla
//   lightText     = tekstit vaalealla (tummalle taustalle sopivalle värille)

window.CFH = window.CFH || {};

window.CFH.CLASS_TYPES = {
  WOD: { color: '#D9B77E', page: 'wod' },
  HYROX: {
    color: '#46C45A',
    label: 'HYROX WOD',
    calendarLabel: 'HYROX',
    page: 'hyrox',
    highlight: true,
  },
  MamaWOD: { color: '#E8A9C1', page: 'aidit' },
  WOD80: { color: '#8FCBE0', minutes: 80, page: 'wod' },
  K60: { color: '#DAD7D0', page: 'k60' },
  Juniorit: { color: '#B9A3E3', labelEn: 'Juniors', page: 'juniorit' },
  'Open Gym': { color: '#858A8D', lightText: true },
};

window.CFH.SCHEDULE = [
  // Maanantai
  [
    ['07:00', 'WOD'],
    ['09:00', 'WOD'],
    ['10:15', 'WOD'],
    ['12:00', 'K60'],
    ['14:40', 'WOD'],
    ['15:45', 'WOD'],
    ['16:20', 'WOD', 'side'],
    ['17:00', 'WOD'],
    ['17:30', 'WOD', 'side'],
    ['18:15', 'WOD'],
    ['19:20', 'WOD'],
  ],
  // Tiistai
  [
    ['07:00', 'WOD'],
    ['09:00', 'WOD'],
    ['10:15', 'MamaWOD'],
    ['14:40', 'WOD'],
    ['15:45', 'WOD'],
    ['16:20', 'WOD', 'side'],
    ['17:00', 'WOD'],
    ['17:30', 'WOD', 'side'],
    ['18:15', 'WOD'],
    ['19:20', 'WOD'],
  ],
  // Keskiviikko
  [
    ['09:00', 'HYROX'],
    ['10:15', 'HYROX'],
    ['12:00', 'K60'],
    ['15:45', 'HYROX'],
    ['17:00', 'HYROX'],
    ['18:15', 'HYROX'],
    ['19:20', 'WOD80'],
  ],
  // Torstai
  [
    ['07:00', 'WOD'],
    ['09:00', 'WOD'],
    ['10:15', 'MamaWOD'],
    ['14:40', 'WOD'],
    ['15:45', 'WOD'],
    ['16:20', 'WOD', 'side'],
    ['17:00', 'WOD'],
    ['17:30', 'WOD', 'side'],
    ['18:15', 'WOD'],
    ['18:30', 'Juniorit', 'side'],
    ['19:20', 'WOD'],
  ],
  // Perjantai
  [
    ['07:00', 'WOD'],
    ['09:00', 'WOD'],
    ['10:15', 'WOD'],
    ['14:40', 'WOD'],
    ['15:45', 'WOD'],
    ['17:00', 'WOD'],
    ['18:15', 'WOD'],
  ],
  // Lauantai
  [
    ['09:00', 'WOD80'],
    ['10:45', 'WOD'],
    ['12:00', 'WOD'],
  ],
  // Sunnuntai
  [
    ['10:00', 'WOD80'],
    ['12:00', 'HYROX'],
    ['13:15', 'HYROX'],
  ],
];
