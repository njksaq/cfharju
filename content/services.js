// CrossFit Harju – palvelut (alasivut #/palvelut ja #/palvelut/<id>).
//
// Jokaisella palvelulla on tunniste (id), kuva (avain tiedostosta site.js, kohta IMAGES) sekä
// suomen- ja englanninkieliset tekstit. Palvelut näkyvät sivuilla samassa järjestyksessä kuin tässä.
//   ph     = kuvavinkki (teksti, joka näkyy ennen kuin oikea kuva on lisätty)
//   name   = nimi listoissa ja valikoissa
//   h      = sivun otsikko        short = lyhyt kuvaus      body = pitkä kuvaus
//   topic  = lomakkeen aihe (content/site.js → FORM.topics[].id), joka valitaan, kun painiketta painaa
//   contact = true: painike avaa Yhteystiedot-sivun lomakkeen (muuten Aloita-sivun)
//   ben    = "Mitä saat" -lista   facts = pieni tietotaulukko [otsikko, arvo]   cta = painikkeen teksti

window.CFH = window.CFH || {};
window.CFH.SERVICES = [
  {
    id: 'wod',
    topic: 'kokeilu', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
    img: 'hero',
    fi: {
      ph: 'Täysi ryhmä kesken WODin: tangot, kahvakuulat ja valmentaja kannustamassa – liikettä ja hikeä.',
      name: 'WOD',
      h: 'WOD-tunnit Jyväskylässä',
      short: 'Päivän treeni valmentajan johdolla – skaalattuna juuri sinun tasollesi.',
      body: 'WOD (Workout of the Day) on CrossFit Harjun perustunti. 60 minuutin tunnilla on ohjeistus, lämmittely sekä voima-, taito- tai kestävyysosio. Valmentaja skaalaa jokaisen liikkeen sinulle sopivaksi, joten samalla tunnilla treenaavat niin aloittelijat kuin kokeneet.',
      ben: [
        'Valmennettu 60 min tunti',
        'Liikkeet skaalataan tasollesi',
        'Monipuolinen ohjelma viikosta toiseen',
      ],
      facts: [
        ['Kenelle', 'Kaikille tasoille'],
        ['Kesto', '60 min'],
        ['Tunteja', 'Joka päivä'],
      ],
      cta: 'Varaa ilmainen tutustuminen',
    },
    en: {
      ph: 'A full class mid-WOD: barbells, kettlebells and a coach cheering – motion and sweat.',
      name: 'WOD',
      h: 'WOD classes in Jyväskylä',
      short: 'The workout of the day, coached and scaled to your level.',
      body: 'The WOD (Workout of the Day) is CrossFit Harju’s core class. Each 60-minute class has a briefing, warm-up and a strength, skill or conditioning part. Your coach scales every movement, so beginners and experienced athletes train side by side.',
      ben: ['Coached 60-min class', 'Movements scaled to you', 'Varied programming week to week'],
      facts: [
        ['For', 'All levels'],
        ['Duration', '60 min'],
        ['Classes', 'Every day'],
      ],
      cta: 'Book a free intro',
    },
  },
  {
    id: 'hyrox',
    topic: 'kokeilu', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
    img: 'gym',
    fi: {
      ph: 'Kelkan työntö tai juoksu asemien välissä, ajanottokello näkyvissä taustalla.',
      name: 'HYROX',
      h: 'HYROX-treenit Jyväskylässä',
      short: 'Valmistaudu HYROX-kisaan valmentajan johdolla.',
      body: 'HYROX yhdistää juoksun ja kahdeksan toiminnallista asemaa. Harjoittelemme kisan lajit, rakennamme kestävyyttä ja vauhtia – oli edessä ensimmäinen tai seuraava kisa.',
      ben: ['Kisalajien tekniikka', 'Kestävyyttä ja vauhtia', 'Treeniä porukassa'],
      facts: [
        ['Kenelle', 'Kaikille tasoille'],
        ['Kesto', '60 min'],
        ['Muoto', 'Ryhmätunti'],
      ],
      cta: 'Kokeile HYROXia',
    },
    en: {
      ph: 'Sled push or running between stations, the race clock visible in the background.',
      name: 'HYROX',
      h: 'HYROX training in Jyväskylä',
      short: 'Prepare for your HYROX race with a coach.',
      body: 'HYROX combines running with eight functional workout stations. We practise every station and build your endurance and pace – whether it is your first race or your next.',
      ben: ['Station technique', 'Endurance and pace', 'Train as a group'],
      facts: [
        ['For', 'All levels'],
        ['Duration', '60 min'],
        ['Format', 'Group class'],
      ],
      cta: 'Try HYROX',
    },
  },
  {
    id: 'dropin',
    topic: 'dropin', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
    img: 'hero',
    fi: {
      ph: 'Vieraileva treenaaja kättelee valmentajaa salin ovella, CrossFit Harju -logo taustalla.',
      name: 'Drop-in',
      h: 'Drop-in CrossFit Jyväskylässä',
      short: 'Matkalla Jyväskylässä? Tule treenaamaan kanssamme.',
      body: 'Treenaatko CrossFitiä toisella salilla? Olet lämpimästi tervetullut drop-in-treenaajaksi WOD- ja HYROX-tunneillemme. Ilmoita tulostasi etukäteen, niin varaamme sinulle paikan.',
      ben: ['Valmennettu WOD-tunti', 'Lämmin vastaanotto', 'Valmennusta myös englanniksi'],
      facts: [
        ['Kenelle', 'CrossFit-kokemus'],
        ['Kesto', '60 min'],
        ['Varaus', 'Etukäteen'],
      ],
      cta: 'Varaa drop-in',
    },
    en: {
      ph: 'A visiting athlete shaking hands with a coach at the door, the logo behind.',
      name: 'Drop-in',
      h: 'Drop-in CrossFit in Jyväskylä',
      short: 'Visiting Jyväskylä? Come train with us.',
      body: 'Do you train CrossFit at another box? You’re warmly welcome to drop in to our WOD and HYROX classes. Let us know in advance and we’ll save you a spot.',
      ben: ['Coached WOD class', 'Warm welcome', 'Coaching in English'],
      facts: [
        ['For', 'CrossFit experience'],
        ['Duration', '60 min'],
        ['Booking', 'In advance'],
      ],
      cta: 'Book a drop-in',
    },
  },
  {
    id: 'juniorit',
    topic: 'kokeilu', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS
    img: 'training',
    fi: {
      ph: 'Juniorit leikkimielisessä viestikisassa, valmentaja keskellä – iloisia ilmeitä.',
      name: 'Juniorit',
      h: 'Harjun Juniorit',
      short: 'Liikunnan iloa ja monipuolista treeniä lapsille ja nuorille.',
      body: 'Junioritreeneissä kehitetään monipuolisesti liikkumistaitoja, voimaa ja kestävyyttä turvallisesti ja leikkimielisesti ammattivalmentajan ohjauksessa.',
      ben: ['Monipuoliset liikuntataidot', 'Turvallinen tekniikka', 'Kavereita ja yhteishenkeä'],
      facts: [
        ['Kenelle', 'Lapset ja nuoret'],
        ['Muoto', 'Pienryhmä'],
        ['Valmentaja', 'Ammattilainen'],
      ],
      cta: 'Ilmoittaudu junioreihin',
    },
    en: {
      ph: 'Juniors in a playful relay race with the coach in the middle – happy faces.',
      name: 'Juniors',
      h: 'Harju Juniors',
      short: 'Joyful, versatile training for kids and teens.',
      body: 'Junior classes develop movement skills, strength and endurance in a safe and playful way, led by a professional coach.',
      ben: ['Versatile movement skills', 'Safe technique', 'Friends and team spirit'],
      facts: [
        ['For', 'Kids and teens'],
        ['Format', 'Small group'],
        ['Coach', 'Professional'],
      ],
      cta: 'Sign up for juniors',
    },
  },
  {
    id: 'aidit',
    topic: 'kokeilu', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS
    img: 'coaching',
    fi: {
      ph: 'Äitiryhmä treenaamassa yhdessä, rauhallinen tunnelma ja hymyjä.',
      name: 'Äidit',
      h: 'Harjun Äidit',
      short: 'Turvallista ja yhteisöllistä treeniä äideille.',
      body: 'Äitien ryhmässä palautetaan ja kehitetään kuntoa omaan tahtiin. Valmentaja huomioi jokaisen elämäntilanteen ja kehon.',
      ben: ['Oma tahti', 'Ammattitaitoinen ohjaus', 'Vertaistukea'],
      facts: [
        ['Kenelle', 'Äidit'],
        ['Muoto', 'Ryhmä'],
        ['Taso', 'Oma tahti'],
      ],
      cta: 'Tule mukaan',
    },
    en: {
      ph: 'The moms group training together, a calm mood and smiles.',
      name: 'Moms',
      h: 'Harju Moms',
      short: 'Safe, social training for mothers.',
      body: 'In the moms group you rebuild and develop your fitness at your own pace. The coach takes every body and life situation into account.',
      ben: ['Your own pace', 'Professional coaching', 'Peer support'],
      facts: [
        ['For', 'Mothers'],
        ['Format', 'Group'],
        ['Level', 'Own pace'],
      ],
      cta: 'Join us',
    },
  },
  {
    id: 'k60',
    topic: 'kokeilu', // painikkeen avaama lomake: aihe (FORM.topics[].id)
    photo: 'logo', // kuva: content/site.js → PHOTOS
    img: 'training',
    fi: {
      ph: 'K60-ryhmä tasapaino- tai kuminauhaharjoituksessa, valmentaja ohjaamassa.',
      name: 'K60',
      h: 'Harju K60',
      short: 'Voimaa ja liikkuvuutta yli 60-vuotiaille.',
      body: 'K60-ryhmässä vahvistetaan lihaksia, tasapainoa ja liikkuvuutta, jotta arki sujuu kevyesti. Liikkeet sovitetaan aina omalle tasolle.',
      ben: ['Voimaa ja tasapainoa', 'Turvallinen ohjaus', 'Hyvä porukka'],
      facts: [
        ['Kenelle', 'Yli 60-vuotiaat'],
        ['Muoto', 'Ryhmä'],
        ['Taso', 'Kaikki tasot'],
      ],
      cta: 'Tule kokeilemaan',
    },
    en: {
      ph: 'The K60 group doing balance or band work, a coach guiding.',
      name: 'K60',
      h: 'Harju K60',
      short: 'Strength and mobility for over-60s.',
      body: 'The K60 group builds strength, balance and mobility to keep everyday life easy. Every movement is adapted to your level.',
      ben: ['Strength and balance', 'Safe coaching', 'Great company'],
      facts: [
        ['For', 'Over 60'],
        ['Format', 'Group'],
        ['Level', 'All levels'],
      ],
      cta: 'Come and try',
    },
  },
  {
    id: 'ohjelma',
    topic: 'muu', // painikkeen avaama lomake: aihe (FORM.topics[].id); contact: true = Yhteystiedot-sivun lomake (muuten Aloita)
    contact: true,
    photo: 'ohjelma', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
    img: 'gym',
    fi: {
      ph: 'Valmentaja ja treenaaja käyvät ohjelmaa läpi tabletilta salin laidalla.',
      name: 'Henkilökohtainen ohjelma',
      h: 'Henkilökohtainen treeniohjelma',
      short: 'Valmentajan laatima ohjelma juuri sinun tavoitteisiisi.',
      body: 'Saat tavoitteidesi, aikataulusi ja lähtötasosi mukaan laaditun ohjelman sekä valmentajan tuen ja seurannan.',
      ben: ['Ohjelma tavoitteisiisi', 'Valmentajan seuranta', 'Joustava aikataulu'],
      facts: [
        ['Kenelle', 'Tavoitteelliset'],
        ['Muoto', 'Etä / sali'],
        ['Seuranta', 'Valmentaja'],
      ],
      cta: 'Kysy ohjelmasta',
    },
    en: {
      ph: 'A coach and athlete going through a programme on a tablet by the gym wall.',
      name: 'Personal programming',
      h: 'Personal training programme',
      short: 'A coach-built programme for your goals.',
      body: 'Get a programme built around your goals, schedule and starting level, with ongoing support and check-ins from your coach.',
      ben: ['Built for your goals', 'Coach check-ins', 'Flexible schedule'],
      facts: [
        ['For', 'Goal-oriented'],
        ['Format', 'Remote / gym'],
        ['Follow-up', 'Coach'],
      ],
      cta: 'Ask about programming',
    },
  },
  {
    id: 'ravinto',
    topic: 'muu', // painikkeen avaama lomake: aihe (FORM.topics[].id); contact: true = Yhteystiedot-sivun lomake (muuten Aloita)
    contact: true,
    photo: 'logo', // kuva: content/site.js → PHOTOS
    img: 'coaching',
    fi: {
      ph: 'Lähikuva terveellisestä treenin jälkeisestä ateriasta salin pöydällä.',
      name: 'Ravintovalmennus',
      h: 'Ravintovalmennus',
      short: 'Tukea syömiseen, jaksamiseen ja palautumiseen.',
      body: 'Ravintovalmennuksessa rakennetaan arkeen sopivat ruokailutottumukset, jotka tukevat treeniä, palautumista ja hyvinvointia.',
      ben: ['Arkeen sopivat tavat', 'Parempi palautuminen', 'Henkilökohtainen tuki'],
      facts: [
        ['Kenelle', 'Kaikille'],
        ['Muoto', 'Henkilökohtainen'],
        ['Tuki', 'Valmentaja'],
      ],
      cta: 'Kysy ravintovalmennuksesta',
    },
    en: {
      ph: 'Close-up of a healthy post-workout meal on a table at the gym.',
      name: 'Nutrition coaching',
      h: 'Nutrition coaching',
      short: 'Support for eating, energy and recovery.',
      body: 'Nutrition coaching helps you build everyday eating habits that support your training, recovery and wellbeing.',
      ben: ['Habits that fit your life', 'Better recovery', 'Personal support'],
      facts: [
        ['For', 'Everyone'],
        ['Format', 'One-to-one'],
        ['Support', 'Coach'],
      ],
      cta: 'Ask about nutrition',
    },
  },
  {
    id: 'yritykset',
    topic: 'yritykset', // painikkeen avaama lomake: aihe (FORM.topics[].id); contact: true = Yhteystiedot-sivun lomake (muuten Aloita)
    contact: true,
    photo: 'yritykset', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
    img: 'hero',
    fi: {
      ph: 'Työporukka parityössä, kaikki samoissa paidoissa – tiimihenkeä.',
      name: 'Yritykset ja yksityisvuorot',
      h: 'Yritykset ja yksityisvuorot',
      short: 'Oma vuoro tiimille, työporukalle tai kaveriporukalle.',
      body: 'Varaa sali ja valmentaja omalle porukallenne. Räätälöimme treenin ryhmän tason ja toiveiden mukaan – hauska tapa tiimiytyä.',
      ben: ['Räätälöity treeni', 'Oma valmentaja', 'Sopii kaikille tasoille'],
      facts: [
        ['Kenelle', 'Yritykset, ryhmät'],
        ['Muoto', 'Yksityisvuoro'],
        ['Kesto', 'Sovitaan'],
      ],
      cta: 'Pyydä tarjous',
    },
    en: {
      ph: 'A work team doing partner workouts in matching shirts – team spirit.',
      name: 'Companies & private sessions',
      h: 'Corporate & private sessions',
      short: 'A private session for your team or group.',
      body: 'Book the gym and a coach for your own group. We tailor the workout to your group’s level and wishes – a fun way to team up.',
      ben: ['Tailored workout', 'Your own coach', 'Suits all levels'],
      facts: [
        ['For', 'Companies, groups'],
        ['Format', 'Private session'],
        ['Duration', 'Agreed'],
      ],
      cta: 'Request a quote',
    },
  },
];
