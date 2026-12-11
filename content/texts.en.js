// CrossFit Harju – English texts.
//
// Same keys as texts.fi.js (the Finnish file is the master copy). Keep both files in sync.
// Schedule, services, coaches and contact details live in their own files (see README.md).

window.CFH = window.CFH || {};
window.CFH.TEXTS = window.CFH.TEXTS || {};
window.CFH.TEXTS.en = {
  // ─── Yleiset tekstit ja päävalikko
  home: 'Home',
  book: 'Book a free intro',
  introShort: 'Free intro',
  free: 'Free',
  nav: {
    aloita: 'Get started',
    tunnit: 'Classes',
    palvelut: 'Services',
    hinnasto: 'Pricing',
    meista: 'About',
    yhteys: 'Contact',
  },

  // ─── Etusivu: hero (iso kuva ja pääotsikko)
  heroEyebrow: 'CrossFit · HYROX · Jyväskylä',
  heroH1a: 'Coached training.',
  heroH1b: 'Together.',
  heroSub:
    'Professional coaches, a close-knit community and workouts scaled to your level. Age or fitness level doesn’t matter.',
  heroCta1: 'I’m new – start here',
  heroCta2: 'Join as a member',
  heroAlt: 'CrossFit Harju members in a group photo at the gym in Jyväskylä',
  startAlt: 'A coach guiding athletes at CrossFit Harju',

  // ─── Etusivu: "Mistä haluat aloittaa?" -kortit
  pathsEyebrow: 'Find your way',
  pathsH: 'Where would you like to start?',
  pathNew: 'I’m new',
  pathNewSub: 'Intro session with a coach – no experience needed.',
  pathPro: 'I already do CrossFit',
  pathProSub: 'Jump straight into WOD classes',
  pathMore: 'Other services',
  pathMoreSub: 'Drop-in, Juniors, Moms, K60, programming and nutrition',

  // ─── Etusivu: "Tänään salilla" (seuraavat tunnit)
  todayEyebrow: 'At the gym today',
  todayH: 'Come train today',
  todayDropin: 'Drop-in visitors are welcome at our classes – let us know you’re coming in advance.',
  todayDropinL: 'More about drop-in →',
  fullWeek: 'Full weekly schedule →',
  nextLbl: 'Next class',
  tomorrow: 'tomorrow',

  // ─── Arvot (etusivu ja Meistä-sivu). Kukin arvo: [otsikko, teksti]
  valuesEyebrow: 'Our values',
  valuesH: 'More than a gym',
  values: [
    [
      'Community',
      'You’ll know everyone by name. We regularly host get-togethers, competitions and special workouts.',
    ],
    [
      'Professionalism',
      'Our coaches are sports professionals – physiotherapists and personal trainers. Everything we do starts from the athlete.',
    ],
  ],

  // ─── Hinnasto: jäsenyydet, alennusten selitykset ja verkkokauppa
  pricesEyebrow: 'Pricing',
  pricesH: 'Simple memberships',
  perMonth: '/mo',
  popular: 'Most popular',
  choose: 'Choose',
  allPrices: 'Full pricing →',
  redLbl: 'reduced',
  discH: 'Reduced price',
  discNote:
    'For students and pensioners. Show a valid student or pensioner card on your first visit.',
  discNote2:
    'Cannot be combined with other offers. Sign-up and payments in our online shop – just ask us if anything is unclear.',
  shopEyebrow: 'Online shop',
  shopH: 'Workshops, events and gift cards',
  shop: 'All products ↗',
  shopItems: [
    {
      tag: 'Workshops',
      h: 'Go deep on one skill',
      d: 'Small-group 2–3 hour workshops focusing on one topic at a time.',
      list: [
        'Olympic lifting and technique',
        'Gymnastics: kipping and handstands',
        'Mobility and recovery',
      ],
      p: '€20–45',
      cta: 'See workshops',
    },
    {
      tag: 'Events',
      h: 'Comps and get-togethers',
      d: 'In-house comps for all levels with RX and scaled divisions – and good times afterwards.',
      list: ['Christmas Throwdown (pairs)', 'HYROX simulation with timing', 'In-house Open series'],
      p: '€15–50',
      cta: 'Register',
    },
    {
      tag: 'Gift cards',
      h: 'Give the gift of training',
      d: 'Valid for memberships, workshops and events. Valid for 12 months.',
      list: ['Any amount', 'Starter pack for a new athlete'],
      p: 'from €20',
      cta: 'Buy a gift card',
    },
    {
      tag: 'Other services',
      h: 'Programmes and coaching',
      d: 'Add-ons alongside your membership – or as a service of their own.',
      list: [
        'Home and competitor programmes',
        'Personal programming and nutrition coaching',
        'Private sessions for companies and groups',
      ],
      p: 'from €9/mo',
      cta: 'See services',
    },
  ],
  prices: [
    {
      name: 'Light',
      price: 89,
      reducedPrice: 76,
      description: 'Best value – regular training at a great price.',
      monthly: true,
    },
    {
      name: 'Unlimited',
      price: 104,
      reducedPrice: 90,
      description: 'Unlimited classes every month.',
      monthly: true,
    },
  ],

  // ─── Lainaukset jäseniltä (karuselli etusivulla)
  quotesEyebrow: 'From our members',
  quotesH: 'What members say',
  prevQ: 'Previous quote',
  nextQ: 'Next quote',
  quotes: [
    'People of all backgrounds and skill levels train here. The gym has an encouraging, great together-vibe!',
    'Sometimes I arrive tired, but when I leave the mood is different – happy and energetic!',
    'I get great coaching and the workouts are fun. I love our tight-knit crew at the gym.',
    'CrossFit Harju gave me a genuine joy of movement for the first time ever! Thank you.',
  ],

  // ─── Alasivujen otsikot: sivu: [murupolku, otsikko, johdantoteksti]
  pages: {
    aloita: [
      'Get started',
      'Start CrossFit in Jyväskylä',
      'You start with a personal intro meeting. No experience needed – your coach scales every movement for you.',
    ],
    tunnit: [
      'Classes',
      'Classes and schedule',
      'A WOD class lasts 60 minutes and includes a briefing, warm-up and a strength, skill or conditioning part for your level.',
    ],
    palvelut: [
      'Services',
      'Training for every stage of life',
      'Besides WOD classes we offer HYROX, groups for juniors, moms and over-60s, and personal coaching.',
    ],
    hinnasto: [
      'Pricing',
      'Memberships and pricing',
      'Choose the membership that fits how often you train. No hidden fees – sign up in our online shop.',
    ],
    meista: [
      'About',
      'A community CrossFit gym in Jyväskylä',
      'CrossFit Harju offers high-quality coaching by professionals in a friendly, international community in Savela, close to the city centre.',
    ],
    yhteys: [
      'Contact',
      'Get in touch',
      'Wondering about getting started, classes or memberships? Pick whichever way suits you – we’re happy to tell you more.',
    ],
  },

  // ─── Aloita-sivu: aloituspaketit ja vaiheet
  startH: 'Choose the right start for you',
  startSub: 'Everything starts with a free 15-minute intro where we choose the option together.',
  startFit: 'Right for you if',
  startUnsure: 'Not sure?',
  startUnsureL: 'Book a free 15-min intro',
  startUnsureT: ' and we’ll figure it out together.',
  starts: [
    {
      title: 'New member package',
      badge: 'Most popular for beginners',
      subtitle: '3 PT sessions + 1-month membership',
      suitableFor: 'CrossFit is new to you and you want to learn the basics properly.',
      bullets: [
        '3 personal coaching sessions',
        'Basic movements and technique',
        '1-month membership for group classes',
      ],
      buttonText: 'Book an intro',
      buttonHref: '#lomake?aihe=kokeilu',
      price: '€229',
      unit: 'one-off',
    },
    {
      title: 'Straight to membership',
      badge: '',
      subtitle: 'Light or Unlimited',
      suitableFor: 'you already have CrossFit experience.',
      bullets: [
        'Straight to group classes',
        'Pick the membership that suits you',
        'No joining fee',
      ],
      buttonText: 'See memberships',
      buttonHref: '#/hinnasto',
      price: 'from €89',
      unit: '/mo',
    },
  ],
  stepsH: 'Get started in three steps',
  steps: [
    [
      'Free 15-min intro',
      'We go through your goals and the best way for you to start. Book with the form or call us.',
    ],
    ['Choose your start', 'New member package or straight to membership – we decide together.'],
    ['Join the classes', 'Train with the group – movements are always scaled to you.'],
  ],
  whoH: 'Who is it for?',
  who: [
    'Complete beginners',
    'Exercisers looking for coaching and community',
    'Experienced athletes who want to improve',
  ],

  // ─── Yhteydenottolomake
  formH: 'Get in touch',
  formHC: 'Send us a message',
  fName: 'Name',
  fEmail: 'Email',
  fPhone: 'Phone',
  fMsg: 'Tell us briefly about your goals',
  fSend: 'Send',
  fThanks: 'Thank you! We’ll get back to you soon.',
  fTopic: 'Topic',
  fTopicPick: 'Choose a topic',
  fPhoneOpt: 'Phone (optional)',
  fTopicReq: 'Please choose a topic before sending.',
  fMsgPh: 'Write your message here',
  fMsgC: 'Message',
  fSending: 'Sending…',
  fErr: 'Sending failed. Please try again or email',
  fRetry: 'Try again',
  fAgain: 'Send another message',
  mapTitle: 'Find us in Savela',
  mapBtn: 'Open in Google Maps',
  dirBtn: 'Directions',
  mapIframe: 'CrossFit Harju location on Google Maps',

  // ─── Tunnit-sivu: tuntityypit (korttilista)
  classesH: 'Class types',
  classes: [
    {
      type: 'WOD',
      title: 'WOD',
      duration: '60 min',
      description:
        'Warm-up, technique and the workout of the day: strength, endurance and gymnastics.',
      note: 'Requires experience or the starter package.',
      image: 'hero',
      pageHref: '',
      linkText: '',
    },
    {
      type: 'HYROX',
      title: 'HYROX WOD',
      duration: '60 min',
      description: 'A longer HYROX workout: running and functional stations, race style.',
      note: '',
      image: 'gym',
      pageHref: '#/palvelut/hyrox',
      linkText: 'Read more',
    },
    {
      type: 'WOD80',
      title: 'WOD80',
      duration: '80 min',
      description: 'A longer WOD with more time for skill work and technique.',
      note: '',
      image: 'training',
      pageHref: '',
      linkText: '',
    },
    {
      type: 'Open Gym',
      title: 'Open Gym',
      duration: 'Members',
      description: 'Free training outside class times, at your own pace.',
      note: '',
      image: 'coaches',
      pageHref: '#viikko-og',
      linkText: 'See free times',
    },
  ],

  // ─── Viikkoaikataulun tekstit (aikataulun tunnit ovat tiedostossa schedule.js)
  schedH: 'Weekly schedule',
  mainHall: 'Main hall',
  sideHall: 'Side hall',
  wholeFree: 'Whole gym free',
  bothHalls: 'Main + side hall',
  freeLbl: 'free',
  allDay: 'Free all day',
  sideFreeDay: 'No classes – free all day (Open Gym)',
  mainShort: 'Main',
  sideShort: 'Side',
  ogShort: 'Open Gym',
  sideFree: 'Side hall free',
  bothFree: 'Both halls free',
  mainFree: 'Main hall free',
  mainFreeDay: 'No classes – free all day (Open Gym)',
  ogCheck: 'Please check WODconnect for private sessions.',
  bookA: 'Members book in WODconnect.',
  bookB: 'New? Book a free intro',
  all: 'All',
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  noClasses: 'No classes with this filter.',

  // ─── Palvelusivujen yhteiset tekstit (palvelujen omat tekstit: services.js)
  benefitsH: 'What you get',
  otherSvc: 'See also:',

  // ─── Meistä: tarina ja aikajana
  storyEyebrow: 'Our story',
  storyH: 'From a container to Savela – a gym built together',
  storyLead: [
    'CrossFit Harju was born from the wish to create a unique, community-driven gym in Jyväskylä, led by professional coaches. Founders Oliver, Martti and Giovanna had all dreamed of their own CrossFit gym for years – and in spring 2022 the dream came true.',
    'From day one the most important thing has been that everyone feels welcome: first-timers and experienced athletes train in the same class, and the coach knows both by name. Movements are scaled for everyone, and progress is tracked together.',
    'The journey from a small training container to a modern gym in Savela has been made together. Every new member, coach and shared workout has moved Harju forward – and the story continues.',
  ],
  storyStats: [
    { v: '2021', l: 'first workouts at the container' },
    { v: '2022', l: 'CrossFit Harju opened' },
    { v: '2024', l: 'Harju 2.0 in Savela' },
  ],
  storyPhotoKey: 'tarina', // kuva: content/site.js → PHOTOS (poista rivi = paikkamerkki)
  storyPhoto:
    'Founders Oliver, Martti and Giovanna together, ideally in front of the old training container or the new Savela gym.',
  photoTip: 'Photo idea',
  tlEyebrow: 'Timeline',
  tlH: 'The Harju years',
  timeline: [
    {
      y: '2021',
      s: 'Summer',
      photo: 'kontti',
      h: 'The Harju training container',
      d: 'It all started with the Harju training container founded by Martti. In summer 2021 we trained outdoors: barbells, kettlebells and a great crew in the fresh air.',
      p: 'The container in summer, people training outside. An old phone photo works great – authenticity is a plus.',
    },
    {
      y: '2021',
      s: 'Autumn',
      photo: 'seppala',
      h: 'Indoors in Seppälä',
      d: 'Outdoor training needed a roof for the winter. In autumn 2021 we continued on a small scale indoors in Seppälä, and the first regulars joined in.',
      p: 'The first gym in Seppälä: a small space, a few machines and the first regulars.',
    },
    {
      y: '2022',
      s: 'Spring',
      photo: 'avajaiset',
      h: 'CrossFit Harju opens',
      d: 'When Oliver and Giovanna joined, the dream of an own CrossFit gym came true. CrossFit Harju opened in spring 2022 in the same space in Seppälä.',
      p: 'Opening day or the first official WOD: founders and first members in a group photo.',
    },
    {
      y: '2022',
      s: 'Coaching team',
      photo: 'valmennus',
      h: 'Professionals from day one',
      d: 'From the start, experienced professional and physiotherapist Lauri Hentunen joined the coaching team. Professional coaching and safe technique have been Harju’s foundation ever since.',
      p: 'Lauri coaching technique or mobility – coach and athlete in the same shot.',
    },
    {
      y: '2024',
      s: 'Harju 2.0',
      photo: 'savela',
      h: 'Moving to Savela',
      d: 'In 2024 it was time for the next step: CrossFit Harju 2.0 moved to new, modern premises in Savela. More space, more equipment and more room for workouts and events.',
      p: 'Savela before and after: an empty hall vs. the finished gym full of athletes.',
    },
    {
      y: 'Now',
      s: 'Today',
      photo: 'nyt',
      h: 'A growing team and HYROX',
      d: 'With the new space the coaching team grew too. Today, besides CrossFit, the gym is home to a HYROX crew, juniors, moms and the K60 group – and the community keeps growing.',
      p: 'A fresh group photo of the whole crew in Savela, e.g. after a comp day or Christmas party.',
    },
  ],

  // ─── Meistä: valmentajat (valmentajakortit ovat tiedostossa team.js)
  teamEyebrow: 'Meet the team',
  certsH: 'Training & certifications',
  teamTeaserH: 'Who coaches your class?',
  teamTeaserSub:
    '11 coaches – from physiotherapists to weightlifting and nutrition coaching.',
  teamTeaserBtn: 'Meet the coaching team',
  swipe: 'Swipe to see the whole team →',
  coachesH: 'Our coaches',
  coachesSub:
    'One goal: make your training effective, safe and fun. Our coaching team includes sports professionals, physiotherapists and specialists from different sports.',
  readMore: 'Read more',
  readLess: 'Show less',
  coach: 'Coach',
  careersH: 'Work with us?',
  careersSub: 'We’re occasionally looking for new coaches. Send us an open application.',
  careersBtn: 'Apply →',

  // ─── Yhteystiedot-sivu (puhelinnumerot ja osoite: site.js)
  hours: 'Phone weekdays 8–16',
  tiles: {
    call: 'Call',
    callSub: 'Fastest way to book an intro',
    mail: 'Email',
    mailSub: 'Longer question? Write and we reply soon',
    igSub: 'Slide into our DMs or see the vibe',
    waSub: 'Drop us a message, we usually reply the same day',
  },

  // ─── Usein kysytyt kysymykset
  faqH: 'Frequently asked questions',

  // ─── Sivun alaosan kutsu toimintaan ja alatunniste
  ctaH: 'Ready for your first workout?',
  ctaSub: 'Book a free intro – we’ll go through your goals and the right way for you to start.',
  ft: {
    privacy: 'Privacy policy',
    licCf: 'Licensed CrossFit affiliate',
    licHx: 'Licensed HYROX gym',
    tm: 'CrossFit® and HYROX® are registered trademarks of their respective owners.',
    blog: 'Blog',
    shop: 'Online shop',
  },

  // ─── UKK-kysymykset sivuittain: sivu: [[kysymys, vastaus], ...]
  faq: {
    home: [
      [
        'Is CrossFit suitable for beginners?',
        'Yes. Every movement is scaled to your level, and you start with a personal intro meeting with a coach.',
      ],
      [
        'Where is CrossFit Harju located?',
        'Our gym is in Savela, Jyväskylä, Finland at Onkapannu 2, 40700 Jyväskylä, close to the city centre.',
      ],
      [
        'How much does a CrossFit Harju membership cost?',
        'Light costs €89/month and Unlimited €104/month. Reduced prices are €76 and €90.',
      ],
      [
        'Is CrossFit Harju a licensed CrossFit and HYROX gym?',
        'Yes. CrossFit Harju is a licensed CrossFit affiliate and a licensed HYROX Training Club.',
      ],
    ],
    aloita: [
      [
        'Do I need previous experience?',
        'No. In the foundations period we learn the basic movements safely before group classes.',
      ],
      [
        'What should I bring to my first session?',
        'Training clothes, indoor shoes and a water bottle. All other equipment is provided.',
      ],
      [
        'Can I join directly if I already do CrossFit?',
        'Yes. If you’re familiar with CrossFit, you can sign up as a member directly in our online shop.',
      ],
    ],
    tunnit: [
      [
        'How long is a WOD class?',
        'A WOD class lasts 60 minutes and includes a briefing, warm-up and a strength, skill or conditioning part.',
      ],
      [
        'How do I book a class?',
        'Members book classes in the booking system. New athletes start by booking a free intro.',
      ],
      [
        'What is HYROX?',
        'HYROX is a fitness race combining running with eight functional workout stations. CrossFit Harju runs dedicated HYROX classes.',
      ],
      [
        'Can I drop in?',
        'Yes. If you train CrossFit at another box, you’re welcome to drop in. Let us know in advance by email or phone.',
      ],
    ],
    palvelut: [
      [
        'What services does CrossFit Harju offer?',
        'WOD and HYROX classes, drop-in, Juniors, Moms, K60, personal programming, nutrition coaching and private sessions for companies and groups.',
      ],
    ],
    palvelu: [
      ['Can I come and try?', 'Yes. Get in touch and we’ll find a time for you to try it out.'],
      [
        'Do I need previous experience?',
        'No. The coach takes every level into account and scales the exercises for you.',
      ],
    ],
    hinnasto: [
      [
        'Which membership is right for me?',
        'Light is the most popular and best-value way to train regularly. Unlimited suits near-daily training.',
      ],
      [
        'How do I become a member?',
        'You can sign up in our online shop. If you’re new, start by booking a free intro.',
      ],
      [
        'Who gets the reduced price?',
        'The reduced price is for students and pensioners. Show a valid student or pensioner card on your first visit.',
      ],
    ],
    meista: [
      [
        'Who are the coaches at CrossFit Harju?',
        'Our coaches are sports professionals: physiotherapists and personal trainers. All have a degree in sports or exercise.',
      ],
      [
        'Is coaching available in English?',
        'Yes. CrossFit Harju is an international gym and coaching is also available in English.',
      ],
    ],
    yhteys: [
      [
        'When can I reach you?',
        'By phone on weekdays 8–16. We reply to emails as soon as possible.',
      ],
      ['Which company runs CrossFit Harju?', 'CrossFit Harju is run by Harju Athletics Oy.'],
    ],
  },

  // ─── Hakukonetiedot sivuittain: sivu: [selaimen otsikko, kuvaus]
  seo: {
    home: [
      'CrossFit Jyväskylä – coached training together | CrossFit Harju',
      'A community CrossFit gym in Jyväskylä, Finland. Professional coaches, WOD and HYROX classes for all levels. Classes in English. Book a free intro.',
    ],
    aloita: [
      'Start CrossFit in Jyväskylä – free intro | CrossFit Harju',
      'Start CrossFit with no experience. Free intro, foundations and professional coaches in Jyväskylä, Finland.',
    ],
    tunnit: [
      'Classes & schedule – WOD and HYROX Jyväskylä | CrossFit Harju',
      'See the CrossFit Harju weekly schedule: 60-minute WOD classes, HYROX and Open Gym in Jyväskylä.',
    ],
    palvelut: [
      'Services – HYROX, juniors, moms, K60 | CrossFit Harju',
      'Training for every stage of life: HYROX, juniors, moms, K60, programming, nutrition coaching and corporate sessions.',
    ],
    hinnasto: [
      'Pricing – CrossFit membership from €89/month | CrossFit Harju',
      'Light €89/month and Unlimited €104/month. Simple CrossFit memberships in Jyväskylä.',
    ],
    meista: [
      'About us & coaches | CrossFit Harju Jyväskylä',
      'A friendly, international CrossFit gym in Jyväskylä. Coaches include physiotherapists and personal trainers.',
    ],
    yhteys: [
      'Contact – Onkapannu 2, Jyväskylä | CrossFit Harju',
      'CrossFit Harju, Onkapannu 2, 40700 Jyväskylä, Finland. Phone +358 45 313 6889, crossfitharju@gmail.com.',
    ],
  },
};
