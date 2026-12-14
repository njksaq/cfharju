// CrossFit Harju – sivuston yleiset tiedot: yhteystiedot, linkit ja kuvat.
//
// Tämä on paikka, josta muutetaan puhelinnumerot, sähköposti, osoite, somelinkit ja kuvatiedostot.
// Muutokset päivittyvät automaattisesti yläpalkkiin, alatunnisteeseen ja Yhteystiedot-sivulle.
//
// HUOM: <head>-osiossa (index.html) on lisäksi hakukoneille tarkoitettu JSON-LD-merkintä, jossa
// samat yhteystiedot ovat vielä kerran. Päivitä se samalla, jos yhteystiedot muuttuvat.

window.CFH = window.CFH || {};

window.CFH.SITE = {
  name: 'CrossFit Harju',
  legalName: 'Harju Athletics Oy',

  email: 'crossfitharju@gmail.com',

  address: {
    street: 'Onkapannu 2',
    postalCode: '40700',
    city: 'Jyväskylä',
  },
  // "Avaa Google Mapsissa" -painikkeen ja Reittiohjeet-laatan linkki (salin oma Maps-linkki).
  mapsUrl: 'https://maps.app.goo.gl/djcmGDG2wP9nLYAR6',
  // Yhteystiedot-sivun kartta (Google Maps -upotus, ei API-avainta). Hakusana, jolla kartta
  // keskitetään. Jos haluat tarkan pinnin, korvaa osoitteella tai koordinaateilla,
  // esim. '62.2426,25.7473' (lat,lng).
  mapsEmbedQuery: 'CrossFit Harju, Onkapannu 2, 40700 Jyväskylä',

  // Puhelinnumerot. "display" näytetään sivulla, "tel" on soittolinkki (kansainvälinen muoto).
  // Ensimmäinen numero näkyy myös alatunnisteessa ja "Soita"-laatassa.
  phones: [
    { name: 'Oliver Hurrell', display: '045 313 6889', tel: '+358453136889' },
    { name: 'Martti Myllynen', display: '044 201 5743', tel: '+358442015743' },
  ],

  // Somelinkit. Tyhjä merkkijono ('') = linkkiä ei ole vielä: kuvake näkyy himmennettynä
  // eikä sitä voi klikata. Kun lisäät osoitteen, kuvakkeesta tulee toimiva linkki.
  // WhatsAppiin käy esimerkiksi 'https://wa.me/358453136889'.
  social: {
    instagram: 'https://www.instagram.com/crossfitharju',
    facebook: 'https://www.facebook.com/crossfitharju',
    whatsapp: '',
  },

  // Muita ulkoisia linkkejä.
  links: {
    shop: 'https://holvi.com/shop/crossfitharju/', // verkkokauppa (jäsenyydet ja liittyminen)
    blog: 'https://www.crossfitharju.com/blogi',
    privacy: 'https://www.crossfitharju.com/tietosuojaseloste',
  },
};

// ─── Yhteydenottolomake ──────────────────────────────────────────────────────
// Lomake lähettää vastaukset taustalla Google Forms -lomakkeelle, josta ne päätyvät
// Google Sheets -taulukkoon. Vastaanottajan sähköposti EI ole tässä (julkisessa koodissa),
// vaan Forms/Sheets-puolella (Apps Script tai Forms-ilmoitukset), ks. README: "Yhteydenottolomake".
window.CFH.FORM = {
  // 1) Google Formsin lähetysosoite: avaa lomakkeesi lomakelinkki, vaihda lopusta /viewform
  //    muotoon /formResponse. Esim. 'https://docs.google.com/forms/d/e/1FAIpQLS.../formResponse'
  //    Tyhjä = DEMO-tila: lomake näyttää kiitosviestin mutta ei lähetä mitään.
  formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSezUPkEQiM9WS8Bl-iM8Q6-SLf_Dp6lNAV4LgzTfjh-MAHO_Q/formResponse',

  // 2) Kenttien tunnisteet (entry.NNNNNNNNN). Löytyvät Formsin "Hae esitäytetty linkki" -toiminnolla,
  //    ks. README.
  entries: {
    name: 'entry.514723533',
    phone: 'entry.1822412030',
    email: 'entry.1948100437',
    topic: 'entry.912730770', // Formsissa lyhyt vastaus: lähetetään aiheen `value` (esim. 'Kokeilutunti')
    message: 'entry.765743509',
    lang: '', // valinnainen: lomakkeen kieli (fi/en). Tyhjä '' = ei lähetetä (Formsissa ei ole Kieli-kysymystä).
  },

  // 3) Näytetään virheviestissä, jos lähetys ei onnistu. Tämä on tarkoituksella julkinen
  //    yleisosoite (sama kuin 'email' yllä), ei ilmoitusten vastaanottaja.
  fallbackEmail: 'crossfitharju@gmail.com',

  // 4) Aiheet pudotusvalikossa. "ex" = viestikentän harmaa esimerkkiteksti (placeholder) aiheen valinnan jälkeen; kenttä pysyy tyhjänä. "value" lähetetään taulukkoon (pidä ennallaan, ja tee Formsiin
  //    täsmälleen samat vaihtoehdot), "fi"/"en" ovat sivulla näkyvät tekstit.
  topics: [
    { value: 'Kokeilutunti', id: 'kokeilu', fi: 'Kokeilutunti / Varaa maksuton tapaaminen', en: 'Trial class / Book a free intro', ex: { fi: 'Hei, haluaisin varata ilmaisen aloitustapaamisen. Sopisiko tiistai-ilta?', en: 'Hi, I’d like to book a free intro session. Would Tuesday evening work?' } },
    { value: 'Drop-in-tunti', id: 'dropin', fi: 'Drop-in-tunti', en: 'Drop-in class', ex: { fi: 'Hei, haluaisin tulla drop in -tunnille lauantaina klo 10.45.', en: 'Hi, I’d like to come to a drop-in class on Saturday at 10:45.' } },
    { value: 'Hinnat ja jäsenyydet', id: 'hinnat', fi: 'Hinnat ja jäsenyydet', en: 'Prices and memberships', ex: { fi: 'Hei, mikä jäsenyys sopisi, jos treenaisin 2–3 kertaa viikossa? Onko opiskelija-alennusta?', en: 'Hi, which membership would suit me if I train 2–3 times a week? Is there a student discount?' } },
    { value: 'Aikataulu', id: 'aikataulu', fi: 'Aikataulu', en: 'Schedule', ex: { fi: 'Hei, mihin aikaan on aamutunteja arkisin ja onko sunnuntaisin tunteja?', en: 'Hi, what time are the morning classes on weekdays, and are there classes on Sundays?' } },
    { value: 'Yritysasiakkaat ja ryhmät', id: 'yritykset', fi: 'Yritykset ja yksityistilaisuudet', en: 'Companies and private events', ex: { fi: 'Hei, haluaisimme järjestää työporukalle yhteisen treenin noin 15 hengelle toukokuussa.', en: 'Hi, we’d like to organise a team workout for about 15 colleagues in May.' } },
    { value: 'Palaute', id: 'palaute', fi: 'Palaute', en: 'Feedback', ex: { fi: 'Hei, haluan antaa palautetta tiistain tunnista: ', en: 'Hi, I’d like to give feedback on Tuesday’s class: ' } },
    { value: 'Muu', id: 'muu', fi: 'Muu', en: 'Other', ex: { fi: 'Hei, haluaisin kysyä …', en: 'Hi, I’d like to ask about …' } },
  ],
  // Aloita-sivulla esivalittu aihe (value). '' = ei esivalintaa: aihe valitaan vasta, kun käyttäjä tulee
  // polkua pitkin (linkki #/aloita?aihe=<id>) tai valitsee sen itse.
  startTopic: '',
};

// Kuvat. Vaihda kuva korvaamalla tiedosto assets/-kansiossa samalla nimellä (helpoin tapa)
// tai osoita avain uuteen tiedostoon. Kuvat ovat kooltaan noin 1200–1600 px leveitä.
//
// HUOM: logo (assets/logo.png) sekä etusivun hero- ja aloituskuvat on kirjoitettu suoraan
// index.html:n <img>-tageihin, koska selain hakee ne ennen kuin tämä tiedosto ehtii vaikuttaa.
// Jos vaihdat näiden tiedostonimiä, muuta ne myös index.html:ssä (hae tiedostonimellä).
window.CFH.IMAGES = {
  hero: './assets/yhteisokuva.jpg', // etusivun iso kuva: koko yhteisö salilla
  training: './assets/treeni-naiset.jpg', // treenaajat tervehtimässä toisiaan
  coaching: './assets/valmennus-taulu.jpg', // valmentaja ohjeistaa taulun ääressä
  gym: './assets/sali-rento.jpg', // rento tunnelma salilla
  coaches: './assets/valmentajat.jpg', // perustajat yhdessä (ei vielä käytössä sivulla)
};

// Valokuvat Meistä-sivun aikajanalle, tarinakuvaan ja palvelusivuille. Avainta käytetään
// tiedostoissa services.js (palvelun `photo`) ja texts.fi.js / texts.en.js (aikajanan `photo`, `storyPhoto`).
//   src = tiedosto   pos = kuvan rajaus (CSS object-position, "x% y%": mikä kohta pysyy näkyvissä,
//   kun kuva leikataan laatikkoon)   fi / en = kuvaus ruudunlukijoille ja hakukoneille (alt-teksti)
// Jos paikalle ei ole kuvaa (avain puuttuu), sivulla näkyy "Kuvaehdotus"-paikkamerkki.
window.CFH.PHOTOS = {
  kontti: {
    src: './assets/kontti-ulkotreeni.jpg', pos: '50% 60%',
    fi: 'Harjun treenikontti ja ulkotreenialue: kontin ovet auki, painoja ja soutulaite nurmella',
    en: 'The Harju training container and outdoor area: doors open, weights and a rower on the turf',
  },
  seppala: {
    src: './assets/sali-seppala-soutulaite-2022.jpg', pos: '50% 50%',
    fi: 'Valmentajat ja treenaajat salilla soutulaitteen ja laatikkohyllyn äärellä, taustalla ajastin',
    en: 'Coaches and athletes at the gym by the rower and the box shelves, a timer on the wall',
  },
  avajaiset: {
    src: './assets/yhteiskuva-pikkujoulukisat-2022.jpg', pos: '50% 40%',
    fi: 'Iso joukko treenaajia yhteiskuvassa salilla pikkujoulukisoissa 2022',
    en: 'A big group of members in a team photo at the gym, Christmas party competition 2022',
  },
  valmennus: {
    src: './assets/valmennustiimi-2022.jpg', pos: '50% 20%',
    fi: 'Valmennustiimi 2022: neljä valmentajaa vihreissä CrossFit Harju -paidoissa käsi toistensa harteilla valkoisen tiiliseinän edessä',
    en: 'The 2022 coaching team: four coaches in green CrossFit Harju t-shirts with arms around each other in front of a white brick wall',
  },
  savela: {
    src: './assets/yhteiskuva-tiimikisat-2024.jpg', pos: '50% 40%',
    fi: 'Treenaajat yhteiskuvassa Savelan salilla tiimikisoissa tammikuussa 2024',
    en: 'Members in a group photo at the new Savela gym, team competition January 2024',
  },
  nyt: {
    src: './assets/yhteiskuva-talvikisat-2026.jpg', pos: '50% 50%',
    fi: 'Värikkäisiin paitoihin pukeutunut koko porukka yhteiskuvassa talvikisoissa 2026',
    en: 'The whole community in colourful shirts in a group photo at the winter competition 2026',
  },
  tarina: {
    src: './assets/yhteiso-nauru.jpg', pos: '50% 40%',
    fi: 'Kaksi treenaajaa nauramassa yhdessä salin lattialla treenin jälkeen',
    en: 'Two members laughing together on the gym floor after a workout',
  },
  wod: {
    src: './assets/wod-hiekkasakki.jpg', pos: '50% 45%',
    fi: 'Kolme treenaajaa nostaa yhdessä raskasta hiekkasäkkiä salin lattialla',
    en: 'Three athletes lifting a heavy sandbag together on the gym floor',
  },
  hyrox: {
    src: './assets/hyrox-juoksu-levypaino.jpg', pos: '50% 50%',
    fi: 'Treenaajat juoksevat ulkona levypaino kädessä',
    en: 'Athletes running outdoors carrying a weight plate',
  },
  dropin: {
    src: './assets/dropin-kattely.jpg', pos: '50% 30%',
    fi: 'Treenaajat kättelevät ja kannustavat toisiaan salilla ennen treeniä',
    en: 'Athletes shaking hands and cheering each other on at the gym before a workout',
  },
  ohjelma: {
    src: './assets/ohjelma-leuanveto-rigi.jpg', pos: '50% 12%',
    fi: 'Treenaaja tekee leuanvetoa painovyö ja ketju vyötäröllä CrossFit Harjun rigillä',
    en: 'An athlete doing a weighted pull-up on the rig at CrossFit Harju',
  },
  // Logo palvelukuvana (palvelut ilman omaa kuvaa): fit 'contain' = ei rajata, bg = taustaväri
  logo: {
    src: './assets/logo-vaalea.png', pos: '50% 50%', fit: 'contain', bg: 'linear-gradient(160deg,#1E4A2E,#1C1F21)', pad: '9%',
    fi: 'CrossFit Harjun logo: karhu vuorten edessä ja teksti CrossFit Harju, est. 2022',
    en: 'CrossFit Harju logo: a bear in front of mountains and the text CrossFit Harju, est. 2022',
  },
  yritykset: {
    src: './assets/yritykset-selfie-ryhma.jpg', pos: '50% 50%',
    fi: 'Valmentaja ottaa selfien ison treenaajajoukon kanssa salilla',
    en: 'A coach taking a selfie with a big group of members at the gym',
  },
};
