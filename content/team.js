// CrossFit Harju – valmentajakortit (Meistä-sivu).
//
// HUOM: neljä ensimmäistä ovat oikeita nimiä (tekstit ovat esimerkkejä, tarkista), loput kuusi
// ovat keksittyjä esimerkkejä, jotka korvataan oikeilla valmentajilla.
//   i      = nimikirjaimet (näkyvät, kunnes kuva on lisätty)
//   role   = [rooli suomeksi, rooli englanniksi]. Roolin "Perustaja" ja "Fysioterapeutti"
//            saavat korttiin omat värinsä.
//   focus  = [erikoisala FI, EN]    bio = [esittely FI, EN]    certs = koulutukset
//   photo  = [kuvavinkki FI, EN]

window.CFH = window.CFH || {};
window.CFH.TEAM = [
  {
    i: 'OH',
    n: 'Oliver Hurrell',
    role: ['Perustaja', 'Founder'],
    focus: ['Head coach · CrossFit', 'Head coach · CrossFit'],
    bio: [
      'Toinen Harjun perustajista ja salin päävalmentaja. Oliver rakentaa ohjelmoinnin ja huolehtii, että jokainen tunti on turvallinen ja tehokas – tasosta riippumatta.',
      'Co-founder and head coach. Oliver builds the programming and makes sure every class is safe and effective, whatever your level.',
    ],
    certs: ['CrossFit Level 2', 'Liikunnanohjaaja (AMK)', 'Ensiapu EA1'],
    photo: [
      'Muotokuva salilla, kädet puuskassa tankotelineen edessä.',
      'Portrait in the gym, arms crossed in front of the rig.',
    ],
  },
  {
    i: 'MM',
    n: 'Martti Myllynen',
    role: ['Perustaja', 'Founder'],
    focus: ['Voima & olympianostot', 'Strength & Olympic lifting'],
    bio: [
      'Harjun treenikontin isä. Martti on salin voimamies ja nostotekniikan nikkari, jonka tunneilla kehitystä mitataan kiloissa ja hymyissä.',
      'The father of the Harju training container. Martti is the gym’s strength guy and lifting-technique nerd.',
    ],
    certs: ['CrossFit Level 2', 'Painonnostovalmentaja I', 'Personal trainer'],
    photo: [
      'Martti tangon kanssa kesken tempauksen, liike pysäytettynä.',
      'Martti mid-snatch with a barbell, motion frozen.',
    ],
  },
  {
    i: 'G',
    n: 'Giovanna',
    role: ['Perustaja', 'Founder'],
    focus: ['Yhteisö & aloittajat', 'Community & beginners'],
    bio: [
      'Harjun yhteisön sydän. Giovanna vastaa aloittajien ensiaskeleista ja tapahtumista – ja varmistaa, ettei kukaan treenaa yksin.',
      'The heart of the Harju community. Giovanna runs the beginner path and events, and makes sure no one trains alone.',
    ],
    certs: ['CrossFit Level 1', 'Personal trainer', 'Ravintovalmentaja'],
    photo: [
      'Giovanna nauramassa ryhmän keskellä tunnin jälkeen.',
      'Giovanna laughing in the middle of the group after class.',
    ],
  },
  {
    i: 'LH',
    n: 'Lauri Hentunen',
    role: ['Fysioterapeutti', 'Physio'],
    focus: ['Liikkuvuus & kehonhuolto', 'Mobility & recovery'],
    bio: [
      'Kokenut ammattilainen ja fysioterapeutti, mukana valmennustiimissä alusta asti. Lauri auttaa treenaamaan kipeitä paikkoja kiertäen ja palaamaan vammoista turvallisesti.',
      'An experienced pro and physiotherapist, on the team since day one. Lauri helps you train around niggles and return from injury safely.',
    ],
    certs: ['Fysioterapeutti (AMK)', 'CrossFit Level 1', 'Urheilufysioterapia'],
    photo: [
      'Lauri ohjaamassa liikkuvuusharjoitusta matolla.',
      'Lauri guiding a mobility drill on the mat.',
    ],
  },
  {
    i: 'AK',
    n: 'Aino Koskinen',
    role: ['Valmentaja', 'Coach'],
    focus: ['HYROX & kestävyys', 'HYROX & conditioning'],
    bio: [
      'Kolmen HYROX-kisan konkari ja salin kestävyysguru. Ainon tunneilla opitaan tahdittamaan, vaihtamaan asemalta toiselle tehokkaasti ja nauttimaan juoksusta.',
      'A three-time HYROX racer and the gym’s endurance guru. Aino teaches pacing and fast station transitions.',
    ],
    certs: ['HYROX Coach', 'CrossFit Level 1', 'Juoksuvalmentaja'],
    photo: [
      'Aino kelkan kanssa vauhdissa, liike-epäterävyys sallittu.',
      'Aino pushing the sled at speed, motion blur welcome.',
    ],
  },
  {
    i: 'JL',
    n: 'Jenna Laine',
    role: ['Valmentaja', 'Coach'],
    focus: ['Äidit & K60', 'Moms & K60'],
    bio: [
      'Jenna vetää Äidit- ja K60-ryhmiä lämmöllä ja kärsivällisyydellä. Hänen tunneillaan jokainen liike sovitetaan kehoon ja elämäntilanteeseen.',
      'Jenna leads the Moms and K60 groups with warmth and patience, fitting every movement to your body and life.',
    ],
    certs: ['Liikuntaneuvoja', 'Pre- & postnatal coach', 'CrossFit Level 1'],
    photo: [
      'Jenna ohjaamassa K60-ryhmää, kaikki hymyilevät.',
      'Jenna coaching the K60 group, everyone smiling.',
    ],
  },
  {
    i: 'MS',
    n: 'Mikko Saarinen',
    role: ['Valmentaja', 'Coach'],
    focus: ['Voimistelu', 'Gymnastics'],
    bio: [
      'Entinen telinevoimistelija, joka saa leuanvedot ja käsilläseisonnat tuntumaan mahdollisilta. Mikko pilkkoo vaikeat liikkeet pieniksi progressioiksi.',
      'A former gymnast who makes pull-ups and handstands feel possible, breaking hard skills into small progressions.',
    ],
    certs: ['CrossFit Level 2', 'CrossFit Gymnastics', 'Liikunnanohjaaja'],
    photo: [
      'Mikko käsilläseisonnassa salin seinää vasten.',
      'Mikko in a handstand against the gym wall.',
    ],
  },
  {
    i: 'TV',
    n: 'Tero Virtanen',
    role: ['Valmentaja', 'Coach'],
    focus: ['Painonnosto', 'Weightlifting'],
    bio: [
      'Tero vetää painonnostotunnit ja tekniikkaklinikat. Hänen silmänsä löytää sen yhden pienen korjauksen, joka nostaa ennätyksiä.',
      'Tero runs the weightlifting classes and technique clinics, spotting the one small fix that lifts your PR.',
    ],
    certs: ['Painonnostovalmentaja II', 'CrossFit Level 1', 'Personal trainer'],
    photo: [
      'Lähikuva Teron käsistä ja magnesiumista tangolla.',
      'Close-up of Tero’s chalked hands on the bar.',
    ],
  },
  {
    i: 'EN',
    n: 'Emma Nieminen',
    role: ['Valmentaja', 'Coach'],
    focus: ['Juniorit', 'Juniors'],
    bio: [
      'Emma tekee junioritreeneistä leikkimielisiä ja turvallisia. Tavoitteena liikunnan ilo, monipuoliset taidot ja hyvä porukka.',
      'Emma keeps junior classes playful and safe – the goal is joy of movement, versatile skills and good friends.',
    ],
    certs: ['Liikunnanohjaaja (AMK)', 'CrossFit Kids', 'Ensiapu EA1'],
    photo: [
      'Emma ja juniorit yläfemmassa treenin päätteeksi.',
      'Emma and the juniors high-fiving after class.',
    ],
  },
  {
    i: 'SK',
    n: 'Sami Korhonen',
    role: ['Valmentaja', 'Coach'],
    focus: ['Aamutunnit & aloittajat', 'Morning classes & beginners'],
    bio: [
      'Aamuvirkku, joka vetää klo 6.30 tunnit hymyssä suin. Sami ohjaa myös aloitusjaksoja ja tekee ensimmäisistä viikoista helppoja.',
      'An early bird who leads the 6:30 classes with a smile and runs the beginner foundations.',
    ],
    certs: ['CrossFit Level 1', 'Personal trainer', 'Ravintovalmentaja'],
    photo: [
      'Sami aamutunnilla, aamuauringon valo ikkunoista.',
      'Sami at a morning class, sunrise light through the windows.',
    ],
  },
];
