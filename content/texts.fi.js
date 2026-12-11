// CrossFit Harju – suomenkieliset tekstit.
//
// Muokkaa tekstejä suoraan tästä tiedostosta. Englanninkieliset vastineet ovat tiedostossa
// texts.en.js, ja avainten pitää olla samat molemmissa tiedostoissa.
// Aikataulu, palvelut, valmentajat ja yhteystiedot ovat omissa tiedostoissaan (ks. README.md).

window.CFH = window.CFH || {};
window.CFH.TEXTS = window.CFH.TEXTS || {};
window.CFH.TEXTS.fi = {
  // ─── Yleiset tekstit ja päävalikko
  home: 'Etusivu',
  book: 'Varaa ilmainen tapaaminen',
  introShort: 'Tutustu ilmaiseksi',
  free: 'Maksuton',
  nav: {
    aloita: 'Aloita',
    tunnit: 'Tunnit',
    palvelut: 'Palvelut',
    hinnasto: 'Hinnasto',
    meista: 'Meistä',
    yhteys: 'Yhteystiedot',
  },

  // ─── Etusivu: hero (iso kuva ja pääotsikko)
  heroEyebrow: 'CrossFit · HYROX · Jyväskylä',
  heroH1a: 'Tervetuloa',
  heroH1b: 'Harjulle',
  heroSub:
    'Ammattivalmentajat, tiivis porukka ja treenit, jotka skaalataan juuri sinun tasollesi. Iällä tai kuntotasolla ei ole väliä.',
  heroCta1: 'Olen uusi – aloita tästä',
  heroCta2: 'Hyppää suoraan jäseneksi',
  heroAlt: 'CrossFit Harjun treenaajat yhteiskuvassa salilla Jyväskylässä',
  startAlt: 'Valmentaja ohjaa treenaajia CrossFit Harjulla',

  // ─── Etusivu: "Mistä haluat aloittaa?" -kortit
  pathsEyebrow: 'Löydä oma tapasi',
  pathsH: 'Mistä haluat aloittaa?',
  pathNew: 'Olen uusi',
  pathNewSub: 'Aloitustapaaminen valmentajan kanssa – ei aiempaa kokemusta tarvita.',
  pathPro: 'Treenaan jo CrossFitiä',
  pathProSub: 'Hyppää suoraan WOD-tunneille',
  pathMore: 'Muut palvelut',
  pathMoreSub: 'Drop-in, Juniorit, Äidit, K60, ohjelmat ja ravintovalmennus',

  // ─── Etusivu: "Tänään salilla" (seuraavat tunnit)
  todayEyebrow: 'Tänään salilla',
  todayH: 'Tule treenaamaan tänään',
  todayDropin: 'Drop-in-vieraat ovat tervetulleita tunneille – ilmoita tulostasi etukäteen.',
  todayDropinL: 'Lue lisää drop-inistä →',
  fullWeek: 'Koko viikon aikataulu →',
  nextLbl: 'Seuraava tunti',
  tomorrow: 'huomenna',

  // ─── Arvot (etusivu ja Meistä-sivu). Kukin arvo: [otsikko, teksti]
  valuesEyebrow: 'Arvomme',
  valuesH: 'Enemmän kuin sali',
  values: [
    [
      'Yhteisöllisyys',
      'Meillä opit tuntemaan muut treenaajat nimeltä. Järjestämme säännöllisesti illanviettoja, kilpailuja ja erikoistreenejä.',
    ],
    [
      'Ammattimaisuus',
      'Valmentajamme ovat liikunta-alan ammattilaisia – fysioterapeutteja ja personal trainereita. Palvelu on aina treenaajalähtöistä.',
    ],
  ],

  // ─── Hinnasto: jäsenyydet, alennusten selitykset ja verkkokauppa
  pricesEyebrow: 'Hinnasto',
  pricesH: 'Selkeät jäsenyydet',
  perMonth: '/kk',
  popular: 'Suosituin',
  choose: 'Valitse',
  allPrices: 'Koko hinnasto →',
  redLbl: 'alennettu',
  discH: 'Alennettu hinta',
  discNote:
    'Koskee opiskelijoita ja eläkeläisiä. Näytä voimassa oleva opiskelija- tai eläkeläiskortti ensimmäisellä käynnillä.',
  discNote2:
    'Alennus ei yhdisty muihin tarjouksiin. Liittyminen ja maksut verkkokaupassa – kysy rohkeasti salilta, jos jokin askarruttaa.',
  shopEyebrow: 'Verkkokauppa',
  shopH: 'Workshopit, tapahtumat ja lahjakortit',
  shop: 'Kaikki tuotteet ↗',
  shopItems: [
    {
      tag: 'Workshopit',
      h: 'Syvenny yhteen taitoon',
      d: 'Pienryhmissä pidettävät 2–3 tunnin workshopit, joissa keskitytään yhteen aiheeseen kerrallaan.',
      list: [
        'Olympianostot ja tekniikka',
        'Voimistelu: kipping ja käsilläseisonta',
        'Liikkuvuus ja kehonhuolto',
      ],
      p: '20–45 €',
      cta: 'Katso workshopit',
    },
    {
      tag: 'Tapahtumat',
      h: 'Kisat ja yhteiset illat',
      d: 'Salin omat kisat kaikille tasoille, RX- ja skaalatut sarjat – ja tietenkin yhteinen hengailu päälle.',
      list: ['Pikkujoulukisat (parikisa)', 'HYROX-simulaatio ajanotolla', 'Salin oma Open-sarja'],
      p: '15–50 €',
      cta: 'Ilmoittaudu',
    },
    {
      tag: 'Lahjakortit',
      h: 'Anna lahjaksi treeniä',
      d: 'Lahjakortti käy jäsenyyksiin, workshopeihin ja tapahtumiin. Voimassa 12 kk.',
      list: ['Vapaavalintainen summa', 'Aloituspaketti uudelle treenaajalle'],
      p: 'alk. 20 €',
      cta: 'Osta lahjakortti',
    },
    {
      tag: 'Muut palvelut',
      h: 'Ohjelmat ja valmennus',
      d: 'Lisäpalvelut jäsenyyden rinnalle – tai kokonaan omana palvelunaan.',
      list: [
        'Kotitreeni- ja kilpaurheilijaohjelmat',
        'Henkilökohtainen ohjelma ja ravintovalmennus',
        'Yritysten ja ryhmien yksityisvuorot',
      ],
      p: 'alk. 9 €/kk',
      cta: 'Katso palvelut',
    },
  ],
  prices: [
    {
      name: 'Light',
      price: 89,
      reducedPrice: 76,
      description: 'Paras hinta-laatusuhde – säännöllistä treeniä edullisesti.',
      monthly: true,
    },
    {
      name: 'Unlimited',
      price: 104,
      reducedPrice: 90,
      description: 'Rajattomasti tunteja kuukaudessa.',
      monthly: true,
    },
  ],

  // ─── Lainaukset jäseniltä (karuselli etusivulla)
  quotesEyebrow: 'Treenaajilta',
  quotesH: 'Mitä jäsenet sanovat',
  prevQ: 'Edellinen lainaus',
  nextQ: 'Seuraava lainaus',
  quotes: [
    'Treeneissä käy eri taustoilla ja taidolla porukkaa laidasta laitaan. Salilla on kannustava ja hyvä yhdessä tekemisen meininki!',
    'Treeneihin tullessa on joskus ihan väsynyt olo, kotiin lähdön hetkellä tunnelma on toisenlainen; iloinen ja energinen!',
    'Koen saavani hyvää valmennusta ja treenit on kivoja tehdä. Tykkään, kun meillä on tiivis poppoo salilla.',
    'CrossFit Harju on saanut ensimmäistä kertaa ikinä mulle aidon liikkumisen ilon! Kiitos siitä.',
  ],

  // ─── Alasivujen otsikot: sivu: [murupolku, otsikko, johdantoteksti]
  pages: {
    aloita: [
      'Aloita',
      'Aloita CrossFit Jyväskylässä',
      'Aloittaminen tapahtuu henkilökohtaisen tapaamisen kautta. Et tarvitse aiempaa kokemusta – valmentaja skaalaa jokaisen liikkeen sinulle sopivaksi.',
    ],
    tunnit: [
      'Tunnit',
      'Tunnit ja aikataulu',
      'WOD-tunti kestää 60 minuuttia ja sisältää ohjeistuksen, lämmittelyn sekä voima-, taito- tai kestävyysosion omalle tasollesi.',
    ],
    palvelut: [
      'Palvelut',
      'Treeniä jokaiseen elämänvaiheeseen',
      'WOD-tuntien lisäksi meiltä löytyy HYROX, ryhmät junioreille, äideille ja yli 60-vuotiaille sekä henkilökohtaista valmennusta.',
    ],
    hinnasto: [
      'Hinnasto',
      'Jäsenyydet ja hinnat',
      'Valitse treenimäärääsi sopiva jäsenyys. Ei piilokuluja – liittyminen onnistuu verkkokaupassa.',
    ],
    meista: [
      'Meistä',
      'Yhteisöllinen CrossFit-sali Jyväskylässä',
      'CrossFit Harju tarjoaa laadukasta valmennusta ammattivalmentajien johdolla yhteisöllisessä ja kansainvälisessä porukassa Savelassa, lähellä keskustaa.',
    ],
    yhteys: [
      'Yhteystiedot',
      'Ota yhteyttä',
      'Mietityttääkö aloittaminen, tunnit tai jäsenyys? Valitse itsellesi helpoin tapa – kerromme mielellämme lisää.',
    ],
  },

  // ─── Aloita-sivu: aloituspaketit ja vaiheet
  startH: 'Valitse itsellesi sopiva aloitus',
  startSub: 'Kaikki alkaa ilmaisella 15 min tapaamisella, jossa valitaan vaihtoehto yhdessä.',
  startFit: 'Sopii sinulle, jos',
  startUnsure: 'Etkö ole varma?',
  startUnsureL: 'Varaa ilmainen 15 min tapaaminen',
  startUnsureT: ', niin mietitään yhdessä.',
  starts: [
    {
      title: 'Uuden harrastajan paketti',
      badge: 'Suosituin uusille',
      subtitle: '3 PT-tapaamista + 1 kk jäsenyys',
      suitableFor: 'CrossFit on sinulle uutta ja haluat oppia perusliikkeet rauhassa.',
      bullets: [
        '3 henkilökohtaista valmennusta',
        'Perusliikkeet ja tekniikka',
        '1 kk jäsenyys ryhmätunneille',
      ],
      buttonText: 'Varaa tapaaminen',
      buttonHref: '#lomake',
      price: '229 €',
      unit: 'kertamaksu',
    },
    {
      title: 'Suoraan jäseneksi',
      badge: '',
      subtitle: 'Light tai Unlimited',
      suitableFor: 'sinulla on jo CrossFit-kokemusta.',
      bullets: ['Suoraan ryhmätunneille', 'Valitse sopiva jäsenyys', 'Ei aloitusmaksua'],
      buttonText: 'Katso jäsenyydet',
      buttonHref: '#/hinnasto',
      price: 'alk. 89 €',
      unit: '/kk',
    },
  ],
  stepsH: 'Näin aloitat kolmessa askeleessa',
  steps: [
    [
      'Ilmainen 15 min tapaaminen',
      'Kartoitetaan tavoitteesi ja sinulle sopiva tapa aloittaa. Varaa lomakkeella tai soita.',
    ],
    ['Valitse aloitus', 'Uuden harrastajan paketti tai suoraan jäseneksi – päätetään yhdessä.'],
    ['Mukaan tunneille', 'Treenaat porukassa – liikkeet skaalataan aina tasollesi.'],
  ],
  whoH: 'Kenelle?',
  who: [
    'Täysin uusille liikkujille',
    'Kuntoilijoille, jotka kaipaavat valmennusta ja porukkaa',
    'Kokeneille, jotka haluavat kehittyä',
  ],

  // ─── Yhteydenottolomake
  formH: 'Varaa maksuton tapaaminen',
  formHC: 'Lähetä meille viesti',
  fName: 'Nimi',
  fEmail: 'Sähköposti',
  fPhone: 'Puhelin',
  fMsg: 'Kerro lyhyesti tavoitteistasi',
  fSend: 'Lähetä',
  fThanks: 'Kiitos! Otamme sinuun yhteyttä pian.',
  fTopic: 'Aihe',
  fTopicPick: 'Valitse aihe',
  fPhoneOpt: 'Puhelin (valinnainen)',
  fTopicReq: 'Valitse aihe ennen lähettämistä.',
  fMsgPh: 'Kirjoita viestisi tähän',
  fMsgC: 'Viesti',
  fSending: 'Lähetetään…',
  fErr: 'Lähetys ei onnistunut. Yritä uudelleen tai kirjoita osoitteeseen',
  fRetry: 'Yritä uudelleen',
  fAgain: 'Lähetä uusi viesti',
  mapTitle: 'Löydät meidät Savelasta',
  mapBtn: 'Avaa Google Mapsissa',
  dirBtn: 'Reittiohjeet',
  mapIframe: 'CrossFit Harjun sijainti Google Mapsissa',

  // ─── Tunnit-sivu: tuntityypit (korttilista)
  classesH: 'Tuntityypit',
  classes: [
    {
      type: 'WOD',
      title: 'WOD',
      duration: '60 min',
      description: 'Lämmittely, tekniikka ja päivän treeni: voimaa, kestävyyttä ja voimistelua.',
      note: 'Vaatii lajikokemuksen tai aloituspaketin.',
      image: 'hero',
      pageHref: '',
      linkText: '',
    },
    {
      type: 'HYROX',
      title: 'HYROX WOD',
      duration: '60 min',
      description: 'Pidempi HYROX-harjoitus: juoksua ja toiminnallisia asemia kisan tapaan.',
      note: '',
      image: 'gym',
      pageHref: '#/palvelut/hyrox',
      linkText: 'Lue lisää',
    },
    {
      type: 'WOD80',
      title: 'WOD80',
      duration: '80 min',
      description: 'Pidempi WOD, jossa enemmän aikaa taitotreenille ja tekniikalle.',
      note: '',
      image: 'training',
      pageHref: '',
      linkText: '',
    },
    {
      type: 'Open Gym',
      title: 'Open Gym',
      duration: 'Jäsenille',
      description: 'Vapaata treeniä tuntien ulkopuolella omaan tahtiin.',
      note: '',
      image: 'coaches',
      pageHref: '#viikko-og',
      linkText: 'Katso vapaat ajat',
    },
  ],

  // ─── Viikkoaikataulun tekstit (aikataulun tunnit ovat tiedostossa schedule.js)
  schedH: 'Viikkoaikataulu',
  mainHall: 'Iso sali',
  sideHall: 'Sivusali',
  wholeFree: 'Koko sali vapaana',
  bothHalls: 'Iso sali + sivusali',
  freeLbl: 'vapaana',
  allDay: 'Koko päivän vapaa',
  sideFreeDay: 'Ei tunteja – vapaana koko päivän (Open Gym)',
  mainShort: 'Iso',
  sideShort: 'Sivu',
  ogShort: 'Open Gym',
  sideFree: 'Sivusali vapaa',
  bothFree: 'Molemmat salit vapaina',
  mainFree: 'Iso sali vapaa',
  mainFreeDay: 'Ei tunteja – vapaana koko päivän (Open Gym)',
  ogCheck: 'Tarkista yksityisvuorot vielä WODconnectista.',
  bookA: 'Jäsenet varaavat WODconnectissa.',
  bookB: 'Uusi? Varaa maksuton tutustuminen',
  all: 'Kaikki',
  days: ['Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'Su'],
  noClasses: 'Ei tunteja tällä suodattimella.',

  // ─── Palvelusivujen yhteiset tekstit (palvelujen omat tekstit: services.js)
  benefitsH: 'Mitä saat',
  otherSvc: 'Katso myös:',

  // ─── Meistä: tarina ja aikajana
  storyEyebrow: 'Meidän tarina',
  storyH: 'Kontista Savelaan – sali, joka rakennettiin yhdessä',
  storyLead: [
    'CrossFit Harju syntyi ennen kaikkea halusta luoda Jyväskylään oma, uniikki ja yhteisöllinen sali, jota johtavat ammattivalmentajat. Perustajat Oliver, Martti ja Giovanna olivat kaikki haaveilleet omasta CrossFit-salista jo pitkään – ja keväällä 2022 haave toteutui.',
    'Alusta asti tärkeintä on ollut, että jokainen tuntee olonsa tervetulleeksi: ensikertalainen ja kokenut treenaaja treenaavat samalla tunnilla, ja valmentaja tuntee molemmat nimeltä. Liikkeet skaalataan jokaiselle sopiviksi, ja kehitystä seurataan yhdessä.',
    'Matka pienestä treenikontista moderniin saliin Savelassa on tehty porukalla. Jokainen uusi jäsen, valmentaja ja yhteinen treeni on vienyt Harjua askeleen eteenpäin – ja tarina jatkuu.',
  ],
  storyStats: [
    { v: '2021', l: 'ensimmäiset treenit kontilla' },
    { v: '2022', l: 'CrossFit Harju avattiin' },
    { v: '2024', l: 'Harju 2.0 Savelassa' },
  ],
  storyPhotoKey: 'tarina', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
  storyPhoto:
    'Perustajat Oliver, Martti ja Giovanna yhdessä salilla, mieluiten vanhan treenikontin tai Savelan uuden salin edessä.',
  photoTip: 'Kuvaehdotus',
  tlEyebrow: 'Aikajana',
  tlH: 'Harjun vuodet',
  timeline: [
    {
      y: '2021',
      s: 'Kesä',
      photo: 'kontti',
      h: 'Harjun treenikontti',
      d: 'Kaikki alkoi Martin perustamasta Harjun treenikontista. Kesällä 2021 kontilla treenattiin ulkona: rautaa, kahvakuulia ja hyvää porukkaa raikkaassa ilmassa. Nopeasti kävi selväksi, että tällaiselle treenille on Jyväskylässä kysyntää.',
      p: 'Treenikontti kesällä, porukka treenaamassa ulkona. Vanha kuva tai kännykkäkuva toimii hyvin – aitous on tässä plussaa.',
    },
    {
      y: '2021',
      s: 'Syksy',
      photo: 'seppala',
      h: 'Sisätilat Seppälässä',
      d: 'Ulkotreeneille tarvittiin talveksi katto pään päälle. Syksyllä 2021 toiminta jatkui pienimuotoisesti sisätiloissa Seppälässä, ja ensimmäiset vakiotreenaajat löysivät tiensä mukaan.',
      p: 'Seppälän ensimmäinen sali: pieni tila, muutama laite ja ensimmäiset vakiotreenaajat.',
    },
    {
      y: '2022',
      s: 'Kevät',
      photo: 'avajaiset',
      h: 'CrossFit Harju avaa ovensa',
      d: 'Kun Oliver ja Giovanna tulivat mukaan, haave omasta CrossFit-salista toteutui. CrossFit Harju avattiin keväällä 2022 samoihin tiloihin Seppälään, ja ensimmäinen virallinen WOD-tunti vedettiin täydellä porukalla.',
      p: 'Avajaispäivä tai ensimmäinen virallinen WOD: perustajat ja ensimmäiset jäsenet ryhmäkuvassa.',
    },
    {
      y: '2022',
      s: 'Valmennustiimi',
      photo: 'valmennus',
      h: 'Ammattilaiset mukaan heti alusta',
      d: 'Heti alusta asti valmennustiimiin saatiin mukaan kokenut ammattilainen ja fysioterapeutti Lauri Hentunen. Ammattitaitoinen valmennus ja turvallinen tekniikka ovat siitä lähtien olleet Harjun kivijalka.',
      p: 'Lauri ohjaamassa tekniikkaa tai liikkuvuutta – valmentaja ja treenaaja samassa kuvassa.',
    },
    {
      y: '2024',
      s: 'Harju 2.0',
      photo: 'savela',
      h: 'Muutto Savelaan',
      d: 'Vuonna 2024 oli seuraavan askeleen aika: CrossFit Harju 2.0 siirtyi Savelaan uusiin ja moderneihin tiloihin. Lisää neliöitä, lisää laitteita ja enemmän tilaa yhteisille treeneille ja tapahtumille.',
      p: 'Savelan sali ennen ja jälkeen: tyhjä halli vs. valmis sali täynnä treenaajia.',
    },
    {
      y: 'Nyt',
      s: 'Tänään',
      photo: 'nyt',
      h: 'Kasvava tiimi ja HYROX',
      d: 'Uusien tilojen myötä myös valmentajien tarve kasvoi, ja tiimiin on saatu useita uusia vahvistuksia. Nykyään salilla treenaa CrossFitin lisäksi HYROX-porukka, juniorit, äidit ja K60-ryhmä – ja yhteisö kasvaa yhä.',
      p: 'Tuore koko porukan yhteiskuva Savelan salilla, esimerkiksi kisapäivän tai pikkujoulujen jälkeen.',
    },
  ],

  // ─── Meistä: valmentajat (valmentajakortit ovat tiedostossa team.js)
  teamEyebrow: 'Meet the team',
  certsH: 'Koulutukset',
  teamTeaserH: 'Kuka vetää tuntisi?',
  teamTeaserSub: '10 valmentajaa – fysioterapeutista painonnostovalmentajaan ja HYROX-konkariin.',
  teamTeaserBtn: 'Tutustu valmennustiimiin',
  swipe: 'Pyyhkäise nähdäksesi koko tiimin →',
  coachesH: 'Valmentajamme',
  coachesSub:
    'Kymmenen valmentajaa, yksi tavoite: tehdä treenistäsi kehittävää, turvallista ja hauskaa. Tiimissä on liikunta-alan ammattilaisia, fysioterapeutti ja eri lajien osaajia – voimasta ja voimistelusta HYROXiin ja junioreihin.',
  coach: 'Valmentaja',
  careersH: 'Meille töihin?',
  careersSub: 'Etsimme ajoittain uusia valmentajia. Lähetä vapaamuotoinen hakemus.',
  careersBtn: 'Lähetä hakemus →',

  // ─── Yhteystiedot-sivu (puhelinnumerot ja osoite: site.js)
  hours: 'Puhelin arkisin klo 8–16',
  tiles: {
    call: 'Soita',
    callSub: 'Nopein tapa sopia tutustuminen',
    mail: 'Sähköposti',
    mailSub: 'Pidempi kysymys? Kirjoita, vastaamme pian',
    igSub: 'Slidaa DM:iin tai kurkkaa treenifiilikset',
    waSub: 'Laita viesti, vastaamme yleensä saman päivän aikana',
  },

  // ─── Usein kysytyt kysymykset
  faqH: 'Usein kysytyt kysymykset',

  // ─── Sivun alaosan kutsu toimintaan ja alatunniste
  ctaH: 'Valmis ensimmäiseen treeniin?',
  ctaSub: 'Varaa maksuton tapaaminen – käydään yhdessä läpi tavoitteesi ja sinulle sopiva aloitus.',
  ft: {
    privacy: 'Tietosuojaseloste',
    licCf: 'Lisensoitu CrossFit-affiliate',
    licHx: 'Lisensoitu HYROX-sali',
    tm: 'CrossFit® ja HYROX® ovat omistajiensa rekisteröityjä tavaramerkkejä.',
    blog: 'Blogi',
    shop: 'Verkkokauppa',
  },

  // ─── UKK-kysymykset sivuittain: sivu: [[kysymys, vastaus], ...]
  faq: {
    home: [
      [
        'Sopiiko CrossFit aloittelijalle?',
        'Sopii. Jokainen liike skaalataan omalle tasollesi, ja aloitus tapahtuu henkilökohtaisen tapaamisen kautta valmentajan kanssa.',
      ],
      [
        'Missä CrossFit Harju sijaitsee?',
        'Salimme on Jyväskylän Savelassa osoitteessa Onkapannu 2, 40700 Jyväskylä, lähellä keskustaa.',
      ],
      [
        'Paljonko CrossFit Harjun jäsenyys maksaa?',
        'Light-jäsenyys maksaa 89 €/kk ja Unlimited 104 €/kk. Alennetut hinnat ovat 76 € ja 90 €.',
      ],
      [
        'Onko CrossFit Harju lisensoitu CrossFit- ja HYROX-sali?',
        'On. CrossFit Harju on lisensoitu CrossFit-affiliate ja lisensoitu HYROX Training Club.',
      ],
    ],
    aloita: [
      [
        'Tarvitsenko aiempaa kokemusta?',
        'Et tarvitse. Aloitusjaksolla opettelemme perusliikkeet turvallisesti ennen ryhmätunteja.',
      ],
      [
        'Mitä otan mukaan ensimmäiselle kerralle?',
        'Treenivaatteet, sisäkengät ja juomapullon. Muut välineet löytyvät salilta.',
      ],
      [
        'Voinko liittyä suoraan, jos olen jo treenannut CrossFitiä?',
        'Voit. Jos CrossFit-harjoittelu on sinulle tuttua, voit liittyä jäseneksi suoraan verkkokaupassa.',
      ],
    ],
    tunnit: [
      [
        'Kuinka pitkä WOD-tunti on?',
        'WOD-tunti kestää 60 minuuttia ja sisältää ohjeistuksen, lämmittelyn sekä voima-, taito- tai kestävyysosion.',
      ],
      [
        'Miten varaan tunnin?',
        'Jäsenet varaavat tunnit varausjärjestelmässä. Uutena aloitat varaamalla maksuttoman tapaamisen.',
      ],
      [
        'Mikä on HYROX?',
        'HYROX on kuntokilpailu, jossa yhdistyvät juoksu ja kahdeksan toiminnallista asemaa. CrossFit Harjulla on omia HYROX-tunteja.',
      ],
      [
        'Voinko tulla drop-in-treenaajaksi?',
        'Voit. Jos treenaat CrossFitiä toisella salilla, olet tervetullut drop-in-tunneille. Ilmoita tulostasi etukäteen sähköpostilla tai puhelimitse.',
      ],
    ],
    palvelut: [
      [
        'Mitä palveluita CrossFit Harjulla on?',
        'WOD- ja HYROX-tunnit, drop-in, Juniorit, Äidit, K60, henkilökohtainen treeniohjelma, ravintovalmennus sekä yritysten ja ryhmien yksityisvuorot.',
      ],
    ],
    palvelu: [
      [
        'Voinko tulla kokeilemaan?',
        'Voit. Ota yhteyttä, niin sovitaan sinulle sopiva aika tutustua.',
      ],
      [
        'Tarvitsenko aiempaa kokemusta?',
        'Et tarvitse. Valmentaja huomioi jokaisen tason ja skaalaa harjoitteet sopiviksi.',
      ],
    ],
    hinnasto: [
      [
        'Mikä jäsenyys sopii minulle?',
        'Light on suosituin ja edullisin tapa treenata säännöllisesti. Unlimited sopii, jos treenaat lähes päivittäin.',
      ],
      [
        'Miten liityn jäseneksi?',
        'Liittyminen onnistuu verkkokaupassamme. Uutena aloita varaamalla maksuton tapaaminen.',
      ],
      [
        'Kuka saa alennetun hinnan?',
        'Alennettu hinta koskee opiskelijoita ja eläkeläisiä. Näytä voimassa oleva opiskelija- tai eläkeläiskortti ensimmäisellä käynnillä.',
      ],
    ],
    meista: [
      [
        'Keitä CrossFit Harjun valmentajat ovat?',
        'Valmentajamme ovat liikunta-alan ammattilaisia: fysioterapeutteja ja personal trainereita. Kaikilla on liikunta-alan koulutus.',
      ],
      [
        'Saako valmennusta englanniksi?',
        'Saa. CrossFit Harju on kansainvälinen sali, ja valmennusta saa myös englanniksi.',
      ],
    ],
    yhteys: [
      [
        'Milloin teihin saa yhteyden?',
        'Puhelimitse arkisin klo 8–16. Sähköpostiin vastaamme mahdollisimman pian.',
      ],
      ['Mikä yritys ylläpitää CrossFit Harjua?', 'CrossFit Harjua ylläpitää Harju Athletics Oy.'],
    ],
  },

  // ─── Hakukonetiedot sivuittain: sivu: [selaimen otsikko, kuvaus]
  seo: {
    home: [
      'CrossFit Jyväskylä – valmennettua treeniä yhdessä | CrossFit Harju',
      'Yhteisöllinen CrossFit-sali Jyväskylän Savelassa. Ammattivalmentajat, WOD- ja HYROX-tunnit kaikille tasoille. Varaa ilmainen tutustuminen.',
    ],
    aloita: [
      'Aloita CrossFit Jyväskylässä – maksuton tapaaminen | CrossFit Harju',
      'Aloita CrossFit ilman aiempaa kokemusta. Maksuton tapaaminen, aloitusjakso ja ammattivalmentajat Jyväskylässä.',
    ],
    tunnit: [
      'Tunnit ja aikataulu – WOD ja HYROX Jyväskylä | CrossFit Harju',
      'Katso CrossFit Harjun viikkoaikataulu: 60 minuutin WOD-tunnit, HYROX ja Open Gym Jyväskylän Savelassa.',
    ],
    palvelut: [
      'Palvelut – HYROX, juniorit, äidit, K60 | CrossFit Harju',
      'Treeniä jokaiseen elämänvaiheeseen: HYROX, Juniorit, Äidit, K60, treeniohjelmat, ravintovalmennus ja yritysvuorot.',
    ],
    hinnasto: [
      'Hinnasto – CrossFit-jäsenyys alk. 89 €/kk | CrossFit Harju',
      'Light 89 €/kk ja Unlimited 104 €/kk. Selkeät CrossFit-jäsenyydet Jyväskylässä.',
    ],
    meista: [
      'Meistä ja valmentajat | CrossFit Harju Jyväskylä',
      'Yhteisöllinen ja kansainvälinen CrossFit-sali Jyväskylässä. Valmentajina fysioterapeutteja ja personal trainereita.',
    ],
    yhteys: [
      'Yhteystiedot – Onkapannu 2, Jyväskylä | CrossFit Harju',
      'CrossFit Harju, Onkapannu 2, 40700 Jyväskylä. Puhelin 045 313 6889, crossfitharju@gmail.com.',
    ],
  },
};
