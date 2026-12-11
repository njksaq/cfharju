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
  formUrl: '',

  // 2) Kenttien tunnisteet (entry.NNNNNNNNN). Löytyvät Formsin "Hae esitäytetty linkki" -toiminnolla,
  //    ks. README.
  entries: {
    name: 'entry.0000000001',
    email: 'entry.0000000002',
    phone: 'entry.0000000003',
    topic: 'entry.0000000004',
    message: 'entry.0000000005',
    lang: 'entry.0000000006', // valinnainen: lomakkeen kieli (fi/en). Tyhjä '' = ei lähetetä.
  },

  // 3) Näytetään virheviestissä, jos lähetys ei onnistu. Tämä on tarkoituksella julkinen
  //    yleisosoite (sama kuin 'email' yllä), ei ilmoitusten vastaanottaja.
  fallbackEmail: 'crossfitharju@gmail.com',

  // 4) Aiheet pudotusvalikossa. "value" lähetetään taulukkoon (pidä ennallaan, ja tee Formsiin
  //    täsmälleen samat vaihtoehdot), "fi"/"en" ovat sivulla näkyvät tekstit.
  topics: [
    { value: 'Kokeilutunti', fi: 'Kokeilutunti / Varaa maksuton tapaaminen', en: 'Trial class / Book a free intro' },
    { value: 'Hinnat ja jäsenyydet', fi: 'Hinnat ja jäsenyydet', en: 'Prices and memberships' },
    { value: 'Aikataulu', fi: 'Aikataulu', en: 'Schedule' },
    { value: 'Yritysasiakkaat ja ryhmät', fi: 'Yritysasiakkaat ja ryhmät', en: 'Companies and groups' },
    { value: 'Palaute', fi: 'Palaute', en: 'Feedback' },
    { value: 'Muu', fi: 'Muu', en: 'Other' },
  ],
  // Aloita-sivulla esivalittu aihe (value). '' = ei esivalintaa.
  startTopic: 'Kokeilutunti',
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
    src: './assets/valmennus-leuanveto.jpg', pos: '50% 35%',
    fi: 'Valmentaja seuraa vierestä, kun treenaaja tekee leuanvetoa salin telineellä',
    en: 'A coach watching as an athlete does a pull-up on the rig',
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
    src: './assets/ohjelma-leuanveto-rigi.jpg', pos: '50% 8%',
    fi: 'Treenaaja tekee leuanvetoa painovyö ja ketju vyötäröllä CrossFit Harjun rigillä',
    en: 'An athlete doing a weighted pull-up on the rig at CrossFit Harju',
  },
  yritykset: {
    src: './assets/yritykset-selfie-ryhma.jpg', pos: '50% 50%',
    fi: 'Valmentaja ottaa selfien ison treenaajajoukon kanssa salilla',
    en: 'A coach taking a selfie with a big group of members at the gym',
  },
  nurmiryhma: {
    src: './assets/aloita-nurmi-ryhma.jpg', pos: '50% 15%',
    fi: 'Treenaajat jonossa aurinkoisella ulkokentällä, valmentaja ohjeistaa ryhmää',
    en: 'A group of athletes lined up on the sunny outdoor turf as the coach gives instructions',
  },
  talvipyora: {
    src: './assets/talvikisat-pyora-nainen.jpg', pos: '50% 35%',
    fi: 'Hymyilevä treenaaja polkee ilmapyörää talvikisoissa, taustalla muut kannustavat',
    en: 'A smiling athlete on the air bike at the winter competition while others cheer in the background',
  },
  assaultbike: {
    src: './assets/assault-bike-hymy.jpg', pos: '50% 35%',
    fi: 'Hattupäinen treenaaja hymyilee ilmapyörän päällä CrossFit Harjun salilla',
    en: 'A smiling athlete in a bucket hat on the air bike at CrossFit Harju',
  },
  seinapallo: {
    src: './assets/seinapallo-nainen.jpg', pos: '50% 75%',
    fi: 'Treenaajat heittävät seinäpalloja salin seinää vasten',
    en: 'Athletes throwing wall balls against the gym wall',
  },
  koira: {
    src: './assets/koira-selfie.jpg', pos: '50% 30%',
    fi: 'Hymyilevä treenaaja ja salin koira selfiessä',
    en: 'A smiling member and the gym dog in a selfie',
  },
  hintaLight: {
    src: './assets/jasenyys-light-nurmi-pyora.jpg', pos: '50% 25%',
    fi: 'Treenaaja polkee ilmapyörää ulkona nurmella aurinkoisena päivänä',
    en: 'An athlete on the air bike outdoors on the turf on a sunny day',
  },
  hintaUnlimited: {
    src: './assets/jasenyys-unlimited-punnerrus.jpg', pos: '50% 18%',
    fi: 'Treenaaja tekee punnerruksia salin lattialla talvikisoissa',
    en: 'An athlete doing push-ups on the gym floor at the winter competition',
  },
};
