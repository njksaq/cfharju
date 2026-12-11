# CrossFit Harju – verkkosivusto

CrossFit Harjun (Jyväskylä) uusi verkkosivusto. Tällä hetkellä kyseessä on **klikattava prototyyppi** pitchiä varten: sivusto on valmis näytettäväksi, mutta osa sisällöstä (aikataulu, valmentajat, lainaukset) on esimerkkejä, jotka korvataan oikeilla tiedoilla.

Sivusto on **staattinen**: ei palvelinta, tietokantaa eikä rakennusvaihetta (build). Tiedostot voi avata, muokata tekstieditorilla ja viedä sellaisenaan mille tahansa staattiselle hostille.

- Julkaistu prototyyppi: https://njksaq.github.io/cfharju/
- Aikataulu, hinnat ja tiedote tulevat Google Sheetsistä (ks. [Google Sheets](#google-sheets-aikataulu-hinnasto-ja-tiedote)).
- Sivuja on 7: etusivu, Aloita, Tunnit, Palvelut (+ yksittäiset palvelut), Hinnasto, Meistä ja Yhteystiedot. Kieli on suomi tai englanti.
- Hakukoneilta sivu on toistaiseksi piilotettu (`noindex`, ks. [Julkaisu](#julkaisu-ja-siirto-pysyvälle-hostille)).

## Sisällys

1. [Pikaohje: mitä muokkaan?](#pikaohje-mitä-muokkaan)
2. [Kansiorakenne](#kansiorakenne)
3. [Sivuston ajaminen omalla koneella](#sivuston-ajaminen-omalla-koneella)
4. [Sisällön muokkaus](#sisällön-muokkaus)
   - [Aikataulu ja tuntityypit](#aikataulu-ja-tuntityypit)
   - [Hinnat ja jäsenyydet](#hinnat-ja-jäsenyydet)
   - [Tekstit (suomi ja englanti)](#tekstit-suomi-ja-englanti)
   - [Palvelut](#palvelut)
   - [Valmentajat](#valmentajat)
   - [Yhteystiedot, osoite ja linkit](#yhteystiedot-osoite-ja-linkit)
   - [Somelinkit ja WhatsApp](#somelinkit-ja-whatsapp)
   - [Kuvat](#kuvat)
   - [Värit ja fontit](#värit-ja-fontit)
5. [Miten sivu toimii](#miten-sivu-toimii)
6. [Yhteydenottolomake ja kartta](#yhteydenottolomake-ja-kartta)
7. [Julkaisu ja siirto pysyvälle hostille](#julkaisu-ja-siirto-pysyvälle-hostille)
8. [Työtapa: muutokset pull requestilla](#työtapa-muutokset-pull-requestilla)
9. [Koodikäytännöt](#koodikäytännöt)
10. [Ongelmatilanteet](#ongelmatilanteet)

---

## Pikaohje: mitä muokkaan?

| Haluan muuttaa… | Muokkaa tiedostoa | Kohta |
| --- | --- | --- |
| tuntien aikoja, uusi tunti, poistettu tunti | **Google Sheets** (Aikataulu-välilehti), ks. [Google Sheets](#google-sheets-aikataulu-hinnasto-ja-tiedote) | – |
| tiedote sivun yläreunaan | **Google Sheets** (Tiedote-välilehti) | – |
| tuntityypin väriä, kestoa tai nimeä | `content/schedule.js` | `CLASS_TYPES` |
| jäsenyyksien hintoja | **Google Sheets** (Hinnasto-välilehti) | – |
| varalla olevaa aikataulua tai hintoja (jos Sheets ei lataudu) | `content/schedule.js`, `content/texts.*.js` | `SCHEDULE`, `prices` |
| sivun tekstiä (otsikot, esittelyt, UKK) | `content/texts.fi.js` ja `texts.en.js` | ks. otsikkokommentit |
| palvelun (WOD, HYROX, Juniorit…) esittelyä | `content/services.js` | palvelun `fi`/`en` |
| valmentajia | `content/team.js` | `TEAM` |
| puhelinta, sähköpostia, osoitetta | `content/site.js` | `SITE` |
| Instagram-, Facebook- tai WhatsApp-linkkiä | `content/site.js` | `SITE.social` |
| verkkokaupan linkkiä | `content/site.js` | `SITE.links.shop` |
| kuvia | `assets/` | ks. [Kuvat](#kuvat) |
| ulkoasua, asettelua, värejä | `index.html` | `x-dc`-pohja |
| sivun toimintaa (aikataulun laskenta, kieli) | `index.html` | skripti tiedoston lopussa |

Sisältö on tarkoituksella erotettu ulkoasusta: **tavallisiin muutoksiin riittää kansio `content/`**, eikä `index.html`:ää tarvitse avata.

## Kansiorakenne

```
cfharju/
├── index.html          Sivun pohja (ulkoasu) ja logiikka (skripti tiedoston lopussa)
├── content/            Muokattava sisältö – tänne tehdään lähes kaikki muutokset
│   ├── site.js         Yhteystiedot, somelinkit, verkkokauppa- ja tietosuojalinkki, kuvien polut
│   ├── schedule.js     Viikkoaikataulu ja tuntityypit (värit, kestot)
│   ├── services.js     Palvelut (WOD, HYROX, Drop-in, Juniorit, Äidit, K60 ym.)
│   ├── team.js         Valmentajakortit (Meistä-sivu)
│   ├── texts.fi.js     Kaikki suomenkieliset tekstit ja hinnat
│   └── texts.en.js     Samat englanniksi (avaimet samat kuin suomessa)
├── assets/             Kuvat ja logo
├── support.js          Pohjan ajoympäristö (x-dc) – ÄLÄ MUOKKAA, ks. alla
├── vendor/             React ja React DOM (ajoympäristön tarvitsemat) – ÄLÄ MUOKKAA
├── .nojekyll           Kertoo GitHub Pagesille, ettei tiedostoja käsitellä Jekyllillä
└── README.md           Tämä tiedosto
```

`support.js` ja `vendor/` ovat valmista, ulkopuolista ajoympäristökoodia (pakattua), jolla `index.html`:n pohja muuttuu sivuksi. Ne on tarkoitus jättää rauhaan.

## Sivuston ajaminen omalla koneella

Sivu on pelkkiä tiedostoja, mutta selain estää skriptit, jos sivun avaa suoraan tiedostona (`file://`). Käynnistä siksi pieni paikallinen palvelin kansion juuressa:

```sh
python3 -m http.server 8000
```

ja avaa http://localhost:8000. (Muukin staattinen palvelin kelpaa, esim. `npx serve`.) Tallenna muutos ja lataa sivu uudelleen. Jos muutos ei näy, kokeile kovaa päivitystä (Ctrl/Cmd + Shift + R), ks. [Ongelmatilanteet](#ongelmatilanteet).

## Sisällön muokkaus

Kaikki `content/`-tiedostot ovat tavallista JavaScriptiä, ja jokaisen alussa on kommentti, joka selittää rakenteen. Muista:

- Tekstit ovat lainausmerkeissä `'...'`. Jos tekstissä on heittomerkki, kirjoita se `’` (kaareva) tai laita ennen sitä kenoviiva: `\'`.
- Rivien lopussa on pilkut. Jos poistat tai lisäät rivin, tarkista pilkut ja sulut: puuttuva pilkku tai sulku rikkoo koko sivun.
- Tallennuksen jälkeen avaa sivu ja katso, että se latautuu. Virhe näkyy selaimen konsolissa (F12 → Console).

### Google Sheets: aikataulu, hinnasto ja tiedote

Aikataulu, jäsenyyshinnat ja tiedote luetaan Google Sheets -taulukosta (pohja: `CrossFit-Harju-sivuston-taulukko.xlsx`, jossa on myös suomenkielinen Ohje-välilehti). Sivu lukee taulukon aina latautuessaan, joten muutos näkyy sivulla muutamassa minuutissa. Jos luku epäonnistuu (ei verkkoa, osoite tyhjä, taulukko rikki), sivu näyttää varalla `content/schedule.js`:n aikataulun ja `content/texts.*.js`:n hinnat. Sivu ei siis voi mennä rikki taulukon takia.

**Käyttöönotto (kerran):**

1. Lataa `CrossFit-Harju-sivuston-taulukko.xlsx` Google Driveen ja avaa se Google Sheetsillä (Avaa > Google Sheets). Tarkista, että taulukon kieli on Suomi (Tiedosto > Asetukset).
2. Julkaise jokainen kolmesta välilehdestä erikseen: Tiedosto > Jaa > Julkaise verkkoon > valitse välilehti (esim. Aikataulu), muoto **CSV** > Julkaise. Kopioi osoite.
3. Liitä osoitteet tiedostoon `content/sheets.js` kohtaan `window.CFH.SHEETS` (`schedule`, `prices`, `announcement`). Tyhjä osoite = välilehteä ei lueta, ja sivu käyttää varalla olevaa sisältöä.
4. Tee muutos pull requestilla (ks. [Työtapa](#työtapa-muutokset-pull-requestilla)). Tämän jälkeen sivun sisältöä muokataan pelkästään taulukossa.

**Päivittäinen muokkaus:** muokkaa taulukkoa. Ei koodia, ei pull requesteja. Muokkausoikeus on niillä, joille taulukko on jaettu (Jaa-painike).

| Välilehti | Sarakkeet | Huomioita |
| --- | --- | --- |
| Aikataulu | Päivät vierekkäin (ma–su). Jokaisella päivällä 4 saraketta: Iso sali aika + tunti, Sivusali aika + tunti | Yksi tunti = yksi rivi, aika muodossa `07:00`, tunti pudotusvalikosta (väri tulee itsestään). Rivien järjestyksellä ei ole väliä. Tunnin kesto tulee tuntityypistä. Open Gym -ajat lasketaan itse. |
| Hinnasto | Jäsenyys, Hinta, Alennettu, Jakso, Kuvaus, Järjestys, Jäsenyys (EN), Kuvaus (EN) | Ensimmäinen järjestyksessä korostetaan. Alennettu tyhjänä = ei näytetä. EN-sarakkeet valinnaisia. Valinnainen sarake **Kuva**: `PHOTOS`-avain (esim. `hintaLight`), jos haluat kortille toisen kuvan. |
| Tiedote | Teksti, Alkaa, Päättyy, Teksti (EN) | Päivä muodossa `2026-12-24`. Tiedote näkyy sivun yläreunassa vain Alkaa–Päättyy-välillä (päivät mukaan lukien), ja sen voi sulkea ruksista. |

- Uusi tuntityyppi (esim. uusi tuntinimi) lisätään edelleen `content/schedule.js`:n `CLASS_TYPES`-listaan, ja samalla pudotusvalikon arvoihin taulukossa (Tiedot > Tietojen vahvistus). Tuntematon tunti ohitetaan sivulla.
- Hinnat näytetään vain sivulla: ne eivät päivity Holvin verkkokauppaan. Jos hinnat ovat Holvissa, ne pitää päivittää sinne erikseen.
- **Eivät tule taulukosta:** UKK-vastausten ja hakukuvauksen hintamaininnat (`texts.*.js`), etusivun palvelukorttien hinnat ja Aloita-sivun aloituspaketit. Ne muokataan koodissa.
- Sivu muistaa viimeksi haetun taulukon selaimessa (`localStorage`, avain `cfh-sheets-v1`), jotta aikataulu ei välähdä vanhana. Tuore data haetaan aina taustalla.

### Aikataulu ja tuntityypit (varalla oleva aikataulu)

Tiedosto: `content/schedule.js`. Tämä on **varalla käytettävä aikataulu**: jos `content/sheets.js`:ssä on Aikataulu-osoite ja luku onnistuu, taulukon aikataulu syrjäyttää tämän. `CLASS_TYPES` (värit, kestot) on aina tässä tiedostossa.

Tiedosto: `content/schedule.js`.

`SCHEDULE` on seitsemän päivää maanantaista sunnuntaihin. Jokainen tunti on `['alkamisaika', 'tuntityyppi']`, ja sivusalin tunti on `['alkamisaika', 'tuntityyppi', 'side']`:

```js
['17:00', 'WOD'],            // iso sali
['16:20', 'WOD', 'side'],    // sivusali
['12:00', 'K60'],
```

- Aika on muotoa `'HH:MM'` (24 tuntia, esim. `'07:00'`). Sivu lajittelee tunnit itse aikajärjestykseen.
- Tuntityypin pitää löytyä listasta `CLASS_TYPES` (WOD, HYROX, MamaWOD, WOD80, K60, Juniorit, Open Gym).
- Uusi tuntityyppi: lisää rivi `CLASS_TYPES`-listaan. Asetukset: `color` (väri), `minutes` (kesto, oletus 60), `page` (mille palvelusivulle tunti linkittää, oletus `'wod'`), `label`/`labelEn` (nimi, jos eri kuin avain), `calendarLabel` (lyhyt nimi kalenterissa), `highlight` (vihreä reunus), `lightText` (vaalea teksti tummalle värille). Tuntityyppi ilmestyy suodatinpainikkeisiin ja selitteeseen automaattisesti listan järjestyksessä.
- **Open Gym** -ajat lasketaan itse: ne ovat ajat, jolloin salilla ei ole tuntia (vähintään 30 min väli).
- Sivu näyttää viikkokalenterin (leveillä näytöillä) tai yhden päivän listan (puhelimella). Molemmat käyttävät samaa `SCHEDULE`-listaa.
- Aikataulu on tällä hetkellä **esimerkki**. Oikea aikataulu voidaan myöhemmin hakea varausjärjestelmästä (esim. WODconnect) sen sijaan, että se kirjoitetaan käsin.

### Hinnat ja jäsenyydet (varalla olevat hinnat)

Hinnat luetaan ensisijaisesti Google Sheetsistä (ks. yllä). Varalla olevat hinnat ovat tekstitiedostoissa, kohdassa `prices`, sekä `texts.fi.js` että `texts.en.js`:

```js
prices: [
  { name: 'Light', price: 89, reducedPrice: 76, description: '…', monthly: true },
  …
],
```

- `price` = normaalihinta, `reducedPrice` = alennettu hinta, `monthly: true` lisää hinnan perään `/kk`.
- Ensimmäinen jäsenyys korostetaan kortissa (vihreä tausta).
- **Muuta hinta molempiin kielitiedostoihin**, ettei kielten välille jää eroa.
- Aloituspaketit (Aloita-sivu) ovat samoissa tiedostoissa kohdassa `starts`, ja niiden hinnat kohdassa `price`.
- "Valitse"-painikkeet vievät verkkokauppaan (`SITE.links.shop`, ks. alla).

### Tekstit (suomi ja englanti)

Tiedostot `content/texts.fi.js` ja `content/texts.en.js`. Tiedostojen sisällä on otsikkokommentit (`// ─── Etusivu: hero …`), jotka kertovat, mihin sivun kohtaan tekstit kuuluvat. Etsi muutettava teksti selaamalla otsikoita tai hakemalla editorilla tekstin alkua.

- Suomi on pääversio ja englanti sen käännös. **Avainten (vasemman puolen nimien) pitää olla samat** molemmissa tiedostoissa, vain tekstit eroavat.
- `faq` = usein kysytyt kysymykset sivuittain (`[kysymys, vastaus]`).
- `seo` = selaimen välilehden otsikko ja hakukonekuvaus sivuittain (`[otsikko, kuvaus]`). Pidä kuvaus noin 155 merkin mittaisena.
- Kieli valitaan ensimmäisellä käynnillä selaimen kielen mukaan (suomi → suomi, muuten englanti). Käyttäjän valinta tallentuu selaimeen (`localStorage`, avain `cfh-lang`), ja kielen voi vaihtaa alatunnisteen linkistä sekä mobiilivalikosta.

### Palvelut

Tiedosto: `content/services.js`. Jokaisella palvelulla on `id` (näkyy osoitteessa `#/palvelut/<id>`), kuva (`img`: avain tiedostosta `site.js`) sekä suomen- ja englanninkieliset tekstit (`fi`, `en`): nimi, otsikko, lyhyt ja pitkä kuvaus, "Mitä saat" -lista (`ben`) ja tietotaulukko (`facts`). Palvelut näkyvät samassa järjestyksessä kuin tiedostossa.

Uusi palvelu: kopioi olemassa oleva lohko, anna uusi `id` ja vaihda tekstit molemmille kielille. Jos haluat tuntityypin linkittyvän siihen, aseta tuntityypin `page` samaksi kuin palvelun `id` (`schedule.js`).

### Valmentajat

Tiedosto: `content/team.js`. Neljä ensimmäistä korttia ovat oikeita henkilöitä (tekstit esimerkkejä, tarkistettava), loput kuusi ovat keksittyjä esimerkkejä. Kenttien selitykset ovat tiedoston alussa. Henkilön kuva ei ole vielä käytössä: kortissa näkyy nimikirjaimet ja kuvavinkki, kunnes oikea kuva lisätään.

### Yhteystiedot, osoite ja linkit

Tiedosto: `content/site.js`, olio `SITE`.

| Kenttä | Mihin vaikuttaa |
| --- | --- |
| `email` | sähköposti: yhteystiedot-sivu, alatunniste, "Kirjoita"-laatta |
| `address`, `mapsUrl` | osoite ja "Avaa Google Mapsissa" -painikkeen linkki |
| `phones` | puhelinnumerot. Ensimmäinen näkyy alatunnisteessa ja "Soita"-laatassa. `display` on näytettävä muoto, `tel` kansainvälinen (`+358…`) |
| `legalName` | yrityksen nimi (alatunniste, yhteystiedot) |
| `links.shop` | verkkokauppa/jäsenyyden osto |
| `links.blog`, `links.privacy` | blogi ja tietosuojaseloste (alatunniste) |

> **Huom:** `index.html`:n alussa on hakukoneille tarkoitettu JSON-LD-merkintä (`<script type="application/ld+json">`), jossa nimi, puhelin, sähköposti, osoite ja somelinkit ovat vielä kerran. Päivitä se samalla, jos yhteystiedot muuttuvat.

### Somelinkit ja WhatsApp

`SITE.social` sisältää `instagram`, `facebook` ja `whatsapp`. Linkit näkyvät kuvakkeina yläpalkissa, mobiilivalikossa, alatunnisteessa ja Yhteystiedot-sivulla.

- **Tyhjä linkki (`''`)** = kuvake näkyy himmeänä eikä ole klikattava. WhatsApp on nyt tässä tilassa.
- Kun lisäät osoitteen, esimerkiksi `whatsapp: 'https://wa.me/358453136889'`, yläpalkin, valikon ja alatunnisteen kuvakkeet muuttuvat toimiviksi linkeiksi.
- Yhteystiedot-sivun WhatsApp-laatta (Instagramin vieressä) seuraa samaa linkkiä: tyhjänä laatta on himmeä, linkin kanssa se avaa WhatsAppin. Laatan teksti on `tiles.waSub` tiedostoissa `texts.*.js`.

### Kuvat

Kuvat ovat kansiossa `assets/`, ja nimet kertovat sisällön:

| Tiedosto | Missä käytössä |
| --- | --- |
| `logo.png` | yläpalkki, valikko, alatunniste, välilehden ikoni |
| `yhteisokuva.jpg` | etusivun iso kuva ja WOD-palvelu |
| `treeni-naiset.jpg` | arvot (Yhteisöllisyys), palvelut |
| `valmennus-taulu.jpg` | arvot (Ammattimaisuus) |
| `sali-rento.jpg` | ei käytössä tällä hetkellä (vara) |
| `valmentajat.jpg` | perustajien yhteiskuva (ei vielä käytössä) |
| `kontti-ulkotreeni.jpg` | Meistä: aikajana 2021 kesä (treenikontti) |
| `sali-seppala-soutulaite-2022.jpg` | Meistä: aikajana 2021 syksy (Seppälä) |
| `yhteiskuva-pikkujoulukisat-2022.jpg` | Meistä: aikajana 2022 kevät (avajaiset) |
| `valmennus-leuanveto.jpg` | Meistä: aikajana 2022 valmennustiimi |
| `yhteiskuva-tiimikisat-2024.jpg` | Meistä: aikajana 2024 (Savela) |
| `yhteiskuva-talvikisat-2026.jpg` | Meistä: aikajana "Nyt" |
| `yhteiso-nauru.jpg` | Meistä: tarinan iso kuva |
| `wod-hiekkasakki.jpg`, `hyrox-juoksu-levypaino.jpg`, `dropin-kattely.jpg`, `ohjelma-leuanveto-rigi.jpg`, `yritykset-selfie-ryhma.jpg` | palvelukortit ja palvelusivut (WOD, HYROX, Drop-in, Oma ohjelma, Yritykset) |
| `dropin-kattely.jpg` | myös etusivun iso "Olen uusi" -laatta |
| `hyrox-juoksu-levypaino.jpg` | myös etusivun HYROX-polku |
| `assault-bike-hymy.jpg`, `seinapallo-nainen.jpg` | etusivun polut ("Treenaan jo CrossFitiä", "Muut palvelut") |
| `aloita-nurmi-ryhma.jpg`, `talvikisat-pyora-nainen.jpg` | Aloita-sivun aloituskortit (Uuden harrastajan paketti, Suoraan jäseneksi) |
| `koira-selfie.jpg` | Aloita-sivun "Kenelle?" -kuva |
| `jasenyys-light-nurmi-pyora.jpg`, `jasenyys-unlimited-punnerrus.jpg` | Hinnaston Light- ja Unlimited-kortit (etusivu ja Hinnasto) |

**Valokuvat (`PHOTOS`):** Meistä-sivun ja palveluiden kuvat on määritelty `content/site.js`:n `PHOTOS`-listassa (tiedosto, rajaus `pos` ja alt-tekstit FI/EN). Palvelun kuva liitetään `services.js`:ssä rivillä `photo: '...'`, aikajanan kuva `texts.*.js`:ssä rivillä `photo: '...'` ja tarinakuva rivillä `storyPhotoKey`. **Hinnaston kortit:** kuva valitaan jäsenyyden nimen mukaan (`Light` → `hintaLight`, `Unlimited` → `hintaUnlimited`, ks. `PRICE_PHOTOS` index.html:ssä), tai jäsenyyden `photo`-avaimella (`texts.*.js`) / taulukon Kuva-sarakkeella. Jos kuvaa ei löydy, kortti näytetään ilman kuvaa. Kun rivin poistaa, sivulle palaa "Kuvaehdotus"-paikkamerkki. Uudet kuvat on pakattu (pitkä sivu enintään 1600 px, ~140–300 kt, metatiedot poistettu); käyttämättä jäi muutama talvikisojen pystykuva.

**Helpoin tapa vaihtaa kuva:** korvaa tiedosto samannimisellä (sama nimi, sama tyyppi) ja päivitä välimuistinumero (ks. [Ongelmatilanteet](#ongelmatilanteet)). Kuvien avaimet ovat `content/site.js`:ssä (`IMAGES`). Logo sekä etusivun hero- ja aloituskuva on kirjoitettu suoraan `index.html`:n `<img>`-tageihin (selain hakee ne ennen skriptejä), joten jos vaihdat näiden *tiedostonimiä*, hae vanha nimi `index.html`:stä ja muuta se. Pidä kuvat noin 1200–1600 px leveinä ja pakattuina (alle ~200 kt, `yhteisokuva.jpg` on suurin).

Kuvapaikat, joissa lukee "Kuvavinkki", ovat paikkoja, joihin oikea kuva lisätään myöhemmin.

### Värit ja fontit

- Värit on määritelty `index.html`:n skriptin alussa (`ACCENT`, `GOLD`, `BG`, `CARD` jne.), ja samat arvot on kirjoitettu pohjan CSS:ään. Vaihda siis väri molemmista (hae hex-koodia, esim. `#46C45A`).
- Tuntityyppien värit ovat `content/schedule.js`:ssä (`CLASS_TYPES`).
- Fontit (Montserrat, Open Sans) ladataan Google Fontsista `index.html`:n `<helmet>`-osiossa.

Perusvärit: tausta `#1C1F21`, kortti `#272B2E`, brändin vihreä `#1E4A2E`, kulta `#D9B77E`, korostus `#46C45A` (hover `#7ED98A`).

## Miten sivu toimii

`index.html` koostuu kolmesta osasta:

1. **`<head>`** – otsikko, hakukonetiedot ja skriptit. Skriptien **järjestys on tärkeä**: ensin React, sitten `content/`-tiedostot (jotka tallentavat sisällön yhteen globaaliin `window.CFH`-olioon) ja lopuksi `support.js`.
2. **`<x-dc>`-pohja** – ulkoasu HTML:nä. Kaksoisaaltosulkeet `{{ nimi }}` tuovat arvon skriptistä, `<sc-if value="{{ ehto }}">` näyttää osion ehdolla ja `<sc-for list="{{ lista }}" as="x">` toistaa listan. Osiot on merkitty HTML-kommenteilla (`<!-- ── ETUSIVU … ── -->`), ja jokainen sivu on oma `<sc-if>`-lohkonsa.
3. **Skripti** (`<script type="text/x-dc" data-dc-script>` tiedoston lopussa) – logiikka. Se lukee sisällön `window.CFH`-oliosta ja laskee pohjan arvot. Rakenne:
   - *Sisältö ja värit* – tuonti `content/`-tiedostoista ja värivakiot
   - *Aikataulun apufunktiot* – tuntien kestot, Open Gym -vapaat ajat, kalenterin mittakaava
   - `Component` – reititys (`#/sivu`), kielen tunnistus ja vaihto, hakukonetiedot (otsikko, kuvaus, UKK-data)
   - `renderVals()` – kokoaa pohjan arvot osissa: `navigationVals`, `scheduleVals`, `pricingVals`, `aboutVals`, `startVals`, `faqVals`, `quoteVals`, `formVals` ym. Jokainen osa palauttaa yhden sivun alueen arvot, ja nimet pohjassa ovat samat kuin palautetuissa avaimissa.

Osoitteet ovat muotoa `#/sivu` (esim. `#/tunnit`, `#/palvelut/hyrox`), joten sivu toimii millä tahansa staattisella hostilla ilman palvelinasetuksia.

**Yhteydenottolomake:** lähettää vastaukset taustalla Google Formsiin (ks. [Yhteydenottolomake ja kartta](#yhteydenottolomake-ja-kartta)). Kunnes `formUrl` on asetettu `content/site.js`:ssä, lomake on demo-tilassa: se näyttää kiitosviestin mutta ei lähetä mitään.

## Yhteydenottolomake ja kartta

### Kartta
Yhteystiedot-sivun kartta on Googlen upotettu kartta (iframe, ei API-avainta, ladataan vasta kun sivu avataan). Asetukset ovat `content/site.js`:ssä:
- `mapsUrl`: salin oma Maps-linkki, jonka "Avaa Google Mapsissa" -painike avaa. Viereinen "Reittiohjeet"-painike avaa Google Mapsin valmiiksi reittiohjeisiin: määränpää tulee `mapsEmbedQuery`-hakusanasta, lähtöpiste on käyttäjän oma sijainti.
- `mapsEmbedQuery`: hakusana, jolla upotettu kartta keskitetään (oletus osoite). Jos haluat tarkan pinnin salin kohdalle, avaa sali Google Mapsissa, kopioi osoiterivin koordinaatit (esim. `62.24,25.74`) ja liitä ne tähän.

### Lomake: miten se toimii
Lomake on sivun oma (lasinen) lomake, joka lähettää vastaukset taustalla Google Formsin `formResponse`-osoitteeseen. Vastaukset kertyvät Formsin Sheets-taulukkoon. Kentät: nimi, sähköposti, puhelin (valinnainen), aihe (pudotusvalikko), viesti, sekä piilotettu roskapostikenttä (honeypot). Onnistumisesta näytetään kiitos, virheestä (esim. ei verkkoyhteyttä) virheviesti, jossa on varasähköposti.

Aiheet ja kaikki asetukset ovat `content/site.js`:n kohdassa `window.CFH.FORM` (aiheiden suomi- ja englanninkieliset nimet, `startTopic` = Aloita-sivulla esivalittu aihe).

### Google Formin luonti (kerran)
1. Luo uusi Google Form (forms.google.com). Lisää kentät tässä järjestyksessä ja **tarkalleen näillä tyypeillä**:
   | Kysymys | Tyyppi | Pakollinen |
   |---|---|---|
   | Nimi | Lyhyt vastaus | kyllä |
   | Sähköposti | Lyhyt vastaus | kyllä |
   | Puhelin | Lyhyt vastaus | ei |
   | Aihe | Avattava valikko | kyllä |
   | Viesti | Kappale | kyllä |
   | Kieli | Lyhyt vastaus | ei (valinnainen, `lang`) |
2. **Aihe-valikon vaihtoehdot** tekstinä täsmälleen: `Kokeilutunti`, `Hinnat ja jäsenyydet`, `Aikataulu`, `Yritysasiakkaat ja ryhmät`, `Palaute`, `Muu`. Ne ovat `FORM.topics[].value`-arvot. Jos muokkaat aiheita, muuta sama sekä Formsissa että `site.js`:ssä, muuten Google hylkää vastauksen.
3. Asetuksissa: älä pyydä kirjautumista, älä rajoita yhteen vastaukseen, ei sähköpostin keruuta (sähköposti on oma kysymys).
4. **Lähetysosoite**: avaa lomakkeen esikatselulinkki (silmäkuvake), osoite on muotoa `https://docs.google.com/forms/d/e/XXXX/viewform`. Vaihda lopusta `viewform` → `formResponse` ja liitä `FORM.formUrl`:iin.
5. **Kenttätunnisteet**: Formsin kolmen pisteen valikko → *Hae esitäytetty linkki* → täytä jokaiseen kenttään jokin arvo (aihevalikkoon mikä tahansa vaihtoehto) → *Hae linkki* → kopioi linkki. Linkissä on `entry.123456789=...` kullekin kentälle. Liitä numerot `FORM.entries`-kohtaan samassa järjestyksessä (name, email, phone, topic, message, lang).
6. Testaa: lähetä lomake sivulta ja tarkista, että rivi ilmestyy Formsin *Vastaukset → Linkitä Sheetsiin* -taulukkoon.

### Sähköposti-ilmoitus uusista viesteistä
**Ilmoitusosoite ei ole sivun koodissa.** Se on Forms/Sheets-puolella, joten se ei näy sivun julkisessa koodissa eivätkä roskapostirobotit löydä sitä.

Vaihtoehto A (helpoin): Formsissa *Vastaukset → ⋮ → Hanki sähköposti-ilmoitukset uusista vastauksista*. Ilmoitus tulee Forms-lomakkeen omistajalle.

Vaihtoehto B (oma osoite ja luettava viesti): Sheets-taulukossa *Laajennukset → Apps Script*, liitä alla oleva koodi ja täytä `NOTIFY_TO`. Lisää sitten laukaisin: kellokuvake (Triggers) → *Add Trigger* → funktio `onFormSubmit`, tapahtumalähde *From spreadsheet*, tapahtuma *On form submit*. Hyväksy luvat ensimmäisellä kerralla.

```javascript
// ▼▼▼ TÄYTÄ TÄHÄN: osoite(et), joihin uudet yhteydenotot ilmoitetaan (useampi pilkulla) ▼▼▼
const NOTIFY_TO = 'TÄHÄN-SÄHKÖPOSTI@example.com';
// ▲▲▲ ─────────────────────────────────────────────────────────────────────────────── ▲▲▲

// Sarakkeet Formsin Sheetsissä: A=Aikaleima, B=Nimi, C=Sähköposti, D=Puhelin, E=Aihe, F=Viesti, G=Kieli
function onFormSubmit(e) {
  const v = e.values; // [aikaleima, nimi, sähköposti, puhelin, aihe, viesti, kieli]
  const [, name, email, phone, topic, message] = v;
  MailApp.sendEmail({
    to: NOTIFY_TO,
    replyTo: email, // vastaus menee suoraan asiakkaalle
    subject: '[CrossFit Harju] ' + topic + ' – ' + name,
    body:
      'Aihe: ' + topic + '\n' +
      'Nimi: ' + name + '\n' +
      'Sähköposti: ' + email + '\n' +
      'Puhelin: ' + (phone || '-') + '\n\n' +
      message,
  });
}
```
Jos Formsin kysymysten järjestys eroaa taulukosta, korjaa `const [, name, ...]` -rivin järjestys vastaamaan sarakkeita.

### Idea: Gemini lajittelemaan viestit (ei toteutettu)
Aihevalikko tekee jo karkean lajittelun. Gemini voisi tarkentaa sitä ja lisätä prioriteetin:
1. **Sheets + Gemini**: lisää taulukkoon sarakkeet *Aihe (Gemini)*, *Kiireellisyys* ja *Ehdotettu vastaus*. Google Workspacen Gemini voi täyttää ne (Sheetsin Gemini-sivupaneeli tai `AI`-toiminto, jos se on käytössä tilauksessa): "Luokittele viesti aiheeseen X/Y/Z ja arvioi kiireellisyys 1–3".
2. **Apps Script + Gemini API** (automaattinen): `onFormSubmit`-funktio kutsuu Gemini API:a (`UrlFetchApp`) viestin tekstillä, saa JSON-vastauksen (`{topic, priority, language}`), kirjoittaa sen uusiin sarakkeisiin ja lisää aiheen/prioriteetin sähköpostin otsikkoon (esim. `[KIIREELLINEN]`). Gmailissa suodatin voi sitten merkitä tarrat otsikon perusteella.
3. **Pidä aihevalikko**: valmis aihe on luotettavin signaali ja vertailukohta Geminin ehdotukselle. Ristiriidat (valikko: *Palaute*, Gemini: *Hinnat*) voi nostaa esiin.

Huomioitavaa: viestit sisältävät henkilötietoja, joten tarkista Workspace-tilauksen ehdot ja päivitä tietosuojaseloste. Gemini voi erehtyä, joten älä automatisoi vastauksia, vain lajittelu ja ehdotukset. Gemini API:n käyttö vaatii API-avaimen (säilytä se Apps Scriptin *Script properties* -kohdassa, ei koodissa) ja voi olla maksullista. Alkuun riittää hyvin pelkkä aihesarake ja Sheetsin suodatus.

### Roskapostisuojaus
Piilotettu honeypot-kenttä pysäyttää yksinkertaiset robotit (ne saavat kiitosviestin, mutta mitään ei lähetetä). Jos roskapostia silti tulee, lisää Formsiin tai Apps Scriptiin tarkistus (esim. linkkien määrä viestissä) tai siirry reCAPTCHA/Turnstile-suojaan palvelinpuolella.

## Julkaisu ja siirto pysyvälle hostille

### GitHub Pages (nykyinen, prototyyppi)

Pages julkaisee repon `main`-haaran juuren osoitteeseen https://njksaq.github.io/cfharju/ (Settings → Pages → Deploy from branch → `main` / root). Edellytykset:

- `index.html` on repon **juuressa** (ei alikansiossa).
- `.nojekyll`-tiedosto on olemassa.
- Päivitys näkyy, kun muutos on yhdistetty `main`iin ja Actions-välilehden "pages build and deployment" on valmis (noin minuutti).

### Siirto Netlifyyn tai muulle hostille (pitchin jälkeen)

Sivu ei tarvitse build-komentoa, joten siirto on helppo:

- **Netlify** (suositus, ilmainen taso sopii myös kaupalliseen käyttöön): Add new site → Import from Git → valitse repo. Build command: *tyhjä*. Publish directory: `.` (juuri). Vaihtoehtoisesti vedä kansio Netlifyn Deploys-sivulle (drag and drop).
- **Cloudflare Pages**: sama idea, build command tyhjä, output directory `/`.
- **Vercel**: toimii samoin, mutta ilmainen Hobby-taso on tarkoitettu vain ei-kaupalliseen käyttöön, joten yrityssivulle ei sovellu ilman maksullista tasoa.

Kun sivu otetaan oikeaan käyttöön:

1. **Poista `noindex`**: poista `index.html`:n alusta rivi `<meta name="robots" content="noindex">`, jotta Google löytää sivun.
2. **Domain**: lisää domain (esim. crossfitharju.com) hostin asetuksiin ja osoita DNS hostin ohjeiden mukaan. Sähköposti (Gmail) ei vaikuta tähän, mutta älä poista nykyisiä MX-tietueita.
3. **Päivitä yhteystiedot** myös JSON-LD-merkintään (ks. [Yhteystiedot](#yhteystiedot-osoite-ja-linkit)).
4. **Lomake**: luo Google Form ja täytä `formUrl` ja kenttätunnisteet (ks. [Yhteydenottolomake ja kartta](#yhteydenottolomake-ja-kartta)).
5. **Aikataulu**: korvaa esimerkkiaikataulu oikealla.
6. Harkitse varsinaisen tuotantosivuston rakentamista build-työkalulla (esim. Astro), jos sivun halutaan kasvavan (blogi, useita kieliä, varausintegraatio).

## Työtapa: muutokset pull requestilla

`main`-haaraan ei tehdä suoria muutoksia. Jokainen muutos tehdään omaan haaraan ja yhdistetään pull requestilla, kun se on tarkistettu:

```sh
git checkout -b muutos/aikataulu-syksy
# muokkaa tiedostoja, kokeile paikallisesti
git add -A
git commit -m "Päivitä syksyn aikataulu"
git push -u origin muutos/aikataulu-syksy
# avaa pull request GitHubissa, tarkista ja yhdistä (merge)
```

Kun PR on yhdistetty, GitHub Pages päivittää julkaistun sivun automaattisesti.

## Koodikäytännöt

- **Sisältö `content/`-kansioon, ulkoasu `index.html`:ään.** Älä kirjoita tekstejä, hintoja tai yhteystietoja suoraan skriptiin tai pohjaan.
- **Suomi ja englanti pidetään synkassa:** sama avain molemmissa `texts.*.js`-tiedostoissa. Palvelut ja valmentajat sisältävät molemmat kielet samassa lohkossa.
- **Nimeäminen:** skriptissä kuvaavat englanninkieliset nimet (`nextLesson`, `calTop`), tiedostojen ja kommenttien selitykset suomeksi. Vakiot isoilla kirjaimilla (`ACCENT`, `CAL_START`).
- **Kommentit** kertovat *miksi*, eivät toista koodia. Uusi osio saa otsikkokommentin (`// ─── Otsikko ───` skriptissä, `<!-- ── OTSIKKO ── -->` pohjassa).
- **Pohjan kommenteissa ei saa olla kulmasulkeita (`<`, `>`) eikä aaltosulkeita (`{{`)**, koska ajoympäristö voi tulkita ne pohjan osaksi.
- **Muotoilu:** skriptissä 2 välilyöntiä, yksinkertaiset lainausmerkit, puolipisteet. Koko skriptin voi muotoilla Prettierillä (`printWidth: 110`, `singleQuote: true`).
- **Polut ovat suhteellisia** (`./assets/…`), jotta kansio toimii millä tahansa hostilla ja alikansiossa (GitHub Pages).
- **Tarkista muutokset** avaamalla sivu sekä leveällä (tietokone) että kapealla (puhelin, noin 390 px) näytöllä ja molemmilla kielillä.

## Ongelmatilanteet

**Sivu on tyhjä tai vain taustaväri.** Avaa selaimen konsoli (F12 → Console). Yleisin syy on puuttuva pilkku, lainausmerkki tai sulku jossakin `content/`-tiedostossa; virheilmoitus kertoo tiedoston ja rivin. Toinen syy: sivu avattu `file://`-osoitteella, käytä palvelinta ([ohje](#sivuston-ajaminen-omalla-koneella)).

**Muutos ei näy sivulla.** Selain tai GitHub Pages välimuistittaa tiedostoja. Skriptien perässä on versionumero (`?v=20261208a`). Vaihda se kaikkiin `<script src>`-riveihin kerralla, esim.:

```sh
sed -i 's/?v=20261208a/?v=20270105a/g' index.html
```

(Sama komento macOS:ssä: `sed -i '' …`.) Kokeile myös kovaa päivitystä (Ctrl/Cmd + Shift + R) tai yksityistä ikkunaa.

**GitHub Pages näyttää 404.** Tarkista, että `index.html` on repon juuressa ja Pages-asetuksissa on `main` / root. Kun PR on yhdistetty, odota Actions-ajon "pages build and deployment" valmistumista.

**Tuntia ei näy aikataulussa.** Tarkista, että tuntityyppi on kirjoitettu täsmälleen kuten `CLASS_TYPES`-listassa (isot ja pienet kirjaimet) ja että aika on muotoa `'HH:MM'`.

**Englanninkielinen teksti puuttuu tai näkyy tyhjänä.** Avain puuttuu `texts.en.js`:stä. Vertaa tiedostoa `texts.fi.js`:ään.

**Kielenvaihto ei näytä toimivan.** Kieli seuraa ensimmäisellä käynnillä selaimen kieltä ja tallennetaan sen jälkeen. Vaihda kieli alatunnisteen linkistä (tai mobiilivalikosta). Tyhjennä tarvittaessa tallennettu valinta konsolissa: `localStorage.removeItem('cfh-lang')`.

**Selaimen automaattinen käännös sotkee sivun.** Sivulla on `translate="no"`, joka estää käännön, mutta joissain selaimissa käännös voi silti ehdottaa itseään; sivulla on oma kielenvaihto.
