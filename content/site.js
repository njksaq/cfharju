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
  // Reittiohjeet-laatan linkki (Google Maps -haku).
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=CrossFit+Harju+Onkapannu+2+Jyv%C3%A4skyl%C3%A4',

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
