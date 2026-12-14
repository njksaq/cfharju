// CrossFit Harju – valmentajakortit (Meistä-sivu).
//
// Profiilit on tuotu vanhalta sivulta (crossfitharju.com/meistä). Tekstit ovat vanhan sivun tekstejä;
// englanninkieliset versiot on käännetty suomesta (Ollien profiili on alun perin englanniksi,
// jolloin suomi on käännös).
//   i      = nimikirjaimet (näkyvät, kunnes kuva on lisätty)
//   role   = [rooli suomeksi, rooli englanniksi]. Roolin "Perustaja" ja "Fysioterapeutti"
//            saavat korttiin omat värinsä.
//   focus  = [erikoisala FI, EN] (tyhjä = ei näytetä)    certs = koulutukset
//   short  = [lyhyt tiivistelmä FI, EN]: näkyy kortissa (2–3 lausetta)
//   bio    = [koko esittely FI, EN]: avautuu "Lue lisää" -painikkeella
//   img    = valinnainen kuvatiedosto (esim. './assets/valmentajat/nimi.jpg'): näkyy nimikirjainten
//            tilalla. Alt-teksti tulee nimestä.

window.CFH = window.CFH || {};
window.CFH.TEAM = [
  {
    i: "OH",
    n: "Oliver Hurrell",
    img: "./assets/valmentaja-ollie.jpg",
    role: ["Perustaja", "Founder"],
    focus: ["", ""],
    short: [
      "Oliver eli Ollie on brittiläinen, joka muutti Suomeen 2018 pitkän uran jälkeen Britannian asevoimissa (Royal Marines Band). CrossFit tuli hänelle tutuksi 2015, ja hän on L2-valmentaja ja L3-personal trainer. Ollie työskentelee täysipäiväisenä yrittäjänä CF Harjulla ja on salilla lähes joka päivä.",
      "Ollie is a Brit who moved to Finland in 2018 after a long career in the British Armed Forces (Royal Marines Band). He discovered CrossFit in 2015 and is an L2 CrossFit coach and L3 Personal Trainer. Ollie works full-time as an entrepreneur at CF Harju and is at the gym almost every day.",
    ],
    bio: [
      "Oliver eli Ollie on brittiläinen, joka asuu Suomen sydämessä. Hän muutti Suomeen vuonna 2018 pitkän uran jälkeen Britannian asevoimissa, jossa hän palveli Royal Marines Bandin jäsenenä. Ystävä esitteli CrossFitin hänelle vuonna 2015, ja hän ihastui heti treenitapaan ja yhteisöllisyyteen. Ensimmäisen WOD-tunnin hän muistaa aina: hän luuli olevansa hyvässä kunnossa ja valmis mihin tahansa, mutta oli väärässä. Juuri se herätys oli tarpeen. Hän on jatkanut treenaamisen ja valmentamisen parissa, työskennellyt 2019–2021 CF Herttoniemessä Helsingissä, jossa hän suoritti L2-valmentajan pätevyyden, ja vuonna 2020 hänestä tuli L3-personal trainer. Ollie odottaa näkevänsä sinut salilla ja pääsevänsä mukaan matkallesi. Hänet tapaa salilla lähes joka päivä, sillä hän työskentelee täysipäiväisenä yrittäjänä CF Harjulla.",
      "Ollie is a British national living in the heart of Finland. He moved to Finland in 2018 after a long career in the British Armed Forces, serving as a member of the Royal Marines Band. He was introduced to CrossFit in 2015 by his best friend and immediately fell in love with the style of training and the community spirit. He will always remember walking into that first WOD class, thinking he was a fit guy and ready to tackle anything they asked. He was wrong! However, it was just the wake-up call he needed. He has continued to pursue his passion for training and coaching. Through the network of wonderful people he has met in the CrossFit world, he worked from 2019–2021 at CF Herttoniemi Helsinki, where he qualified as an L2 CrossFit coach. Later, in 2020, he became a certified L3 Personal Trainer. He looks forward to seeing you in the gym and being part of your journey. You can see Ollie at the gym almost every day, as he works full-time as an entrepreneur at CF Harju.",
    ],
    certs: ["L3 Personal Trainer", "CrossFit Level 2 Trainer"],
  },
  {
    i: "MM",
    n: "Martti Myllynen",
    img: "./assets/valmentaja-martti.jpg",
    role: ["Perustaja", "Founder"],
    focus: ["", ""],
    short: [
      "Mara innostui CrossFitistä 2014 ja on valmentanut vuodesta 2018 CrossFit- ja fysiikkavalmentajana. Hänen vahvuuksiaan ovat yksilöllisyyden huomioiminen ja positiivinen ilmapiiri. Hän työskentelee täysipäiväisenä yrittäjänä CrossFit Harjulla.",
      "Mara got excited about CrossFit in 2014 and has coached CrossFit and fitness since 2018. His strengths are taking each athlete’s individuality into account and creating a positive atmosphere. He works full-time as an entrepreneur at CrossFit Harju.",
    ],
    bio: [
      "Mara innostui CrossFitistä vuonna 2014, ja nopeasti aloittamisen jälkeen alkoi myös haaveilu valmentajana työskentelystä. Valmentajan töitä hän on päässyt tekemään vuodesta 2018 CrossFit- ja fysiikkavalmentajana. Parasta työssä on, kun huomaa ihmisten nauttivan liikkumisesta ja huomaavan kehityksen. Vahvuuksia valmentajana ovat erityisesti harjoittelijoiden yksilöllisyyden huomiointi ja positiivisen ilmapiirin luominen. Maraa näkee salilla lähes päivittäin, ja hän työskentelee täysipäiväisenä yrittäjänä CrossFit Harjulla.",
      "Mara got excited about CrossFit in 2014, and soon after starting he began dreaming of working as a coach. He has been coaching since 2018 as a CrossFit and fitness coach. The best part of the job is seeing people enjoy exercise and notice their progress. His strengths as a coach are taking each athlete’s individuality into account and creating a positive atmosphere. You can see Mara at the gym almost every day, and he works full-time as an entrepreneur at CrossFit Harju.",
    ],
    certs: ["Fysioterapeutti (AMK)", "Liikuntapsykologian perusopinnot", "Painonnostokurssit (PNOK1, W101, Speedsters)", "CrossFit Level 2 Trainer"],
  },
  {
    i: "GL",
    n: "Giovanna La Mela",
    img: "./assets/valmentaja-giovanna.jpg",
    role: ["Perustaja", "Founder"],
    focus: ["", ""],
    short: [
      "Zovi eli Giovanna on puoliksi sisilialainen ja puoliksi savolainen, ja hän tutustui CrossFitiin Ollien kautta. Hän on musiikkipedagogi (AMK) ja arvostaa yksilöllistä kohtaamista ja positiivista pedagogiikkaa. Salilla hän toimii sekä vastuu- että apuvalmentajana.",
      "Zovi (Giovanna) is half Sicilian and half from Savo, and got to know CrossFit through Ollie. She is a music pedagogue (UAS degree) and values personal encounters and positive pedagogy. At the gym she works both as a head coach and as an assistant coach.",
    ],
    bio: [
      "Tutummin Zovi tai Omppu (koska la mela tarkoittaa omenaa) on sukujuuriltaan puoliksi sisilialainen ja puoliksi savolainen, eli temperamenttia ja ääntä löytyy! Hän tutustui CrossFit-treeniin Ollien kautta ja jäi heti koukkuun. Giovanna toimii valmentajana aina kun pystyy. Hänellä on Metropolia AMK:n tutkinto musiikkipedagogiikasta sekä yleisen pedagogin pätevyys. Zovi pitää todella paljon opettamisesta ja kouluttamisesta, ja hän vaalii yksilöllistä kohtaamista ja positiivista pedagogiikkaa. Työkiireidensä ulkopuolella Zovi on apuna salilla, sekä vastuuvalmentajana että apuvalmentajana.",
      "Better known as Zovi or Omppu (because la mela means apple), Giovanna is half Sicilian and half from Savo, so there is no shortage of temperament and volume! She got to know CrossFit through Ollie and was hooked straight away. Giovanna coaches whenever she can. She has a degree in music pedagogy from Metropolia University of Applied Sciences and a general pedagogue qualification. Zovi loves teaching and training others, and she values personal encounters and positive pedagogy. Outside her work schedule, Zovi helps out at the gym both as a head coach and as an assistant coach.",
    ],
    certs: ["CrossFit Level 1 Trainer", "Musiikkipedagogi (AMK)"],
  },
  {
    i: "LH",
    n: "Lauri Hentunen",
    img: "./assets/valmentaja-lauri.jpg",
    role: ["Fysioterapeutti", "Physio"],
    focus: ["Ravintovalmennus", "Nutrition coaching"],
    short: [
      "Lauri on valmentanut CrossFitiä yli kymmenen vuotta ja ollut mukana Harjulla alusta asti. Hän nauttii ihmisten auttamisesta ja kuulumisten vaihdosta. Tällä hetkellä hän valmentaa työn ohessa 1–2 kertaa viikossa.",
      "Lauri has coached CrossFit for over a decade and has been part of Harju since the very beginning. He enjoys helping people and catching up with them. Currently he coaches once or twice a week alongside his job.",
    ],
    bio: [
      "Lauri omaa yli vuosikymmenen valmennuskokemuksen CF-treeneistä. CrossFitin pariin hän ajautui Jyväskylässä ensimmäisten joukossa sattumalta: jalkapallon jälkeinen kuntosaliharrastus tarvitsi jotain mausteeksi, ja lehtiartikkeli Mikko Salosta löytyi kuin vahingossa. Valmennuksen puolelle löytyi tie muutama vuosi myöhemmin. Lauri nauttii työssään ihmisten auttamisesta ja kuulumisten vaihdosta. Laurin valmennusosaamisesta on saatu nauttia Harjulla alusta saakka. Tällä hetkellä Lauri tekee töiden ohessa valmennuksia 1–2 kertaa viikossa.",
      "Lauri has over a decade of coaching experience in CrossFit. He ended up in CrossFit by chance, among the first in Jyväskylä: his gym hobby after football needed some spice, and a magazine article about Mikko Salo turned up almost by accident. The road to coaching opened a few years later. Lauri enjoys helping people and catching up with them at work. The gym has enjoyed Lauri’s coaching expertise since the very beginning. Currently Lauri coaches once or twice a week alongside his job.",
    ],
    certs: ["Fysioterapeutti (AMK)", "Ravitsemustieteen perusopinnot", "CrossFit Level 2 Trainer", "Terveystieteiden maisteriopiskelija"],
  },
  {
    i: "MMy",
    n: "Markus Mykkänen",
    img: "./assets/valmentaja-markus.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["Sunnuntaivalmennukset", "Sunday classes"],
    short: [
      "Markus on valmentanut Harjulla keväästä 2025 sunnuntaisin, ja päätyönä hän on yliopistonlehtori. Lajikokemusta on yli 15 vuotta, ja CrossFit-valmennukset hän aloitti 2014. Tavoitteena on, että jokainen voi iästä riippumatta harrastaa tavoitteellisesti, hauskuudesta tinkimättä.",
      "Markus has coached at Harju on Sundays since spring 2025, and his main job is university lecturer. He has over 15 years of experience in the sport and started coaching CrossFit in 2014. His goal is that everyone, regardless of age, can train with purpose without losing the fun.",
    ],
    bio: [
      "Hei! Olen Markus ja ollut mukana Harjun valmennustiimissä keväästä -25 alkaen. Päätyönäni on yliopistolla yliopistonlehtorina kauppakorkeakoulussa, ja keskityn toistaiseksi valmentamaan Harjulla sunnuntaisin. Lajikokemusta on ehtinyt kertyä jo yli 15 vuotta, ja CrossFit-valmennukset aloitin 2014. Lajin omia ja siihen liittyviä koulutuksia olen vuosien varrella käynyt useita. Tavoitteeni valmentajana on, että jokaisella olisi iästä riippumatta mahdollisuus harrastaa CrossFitiä tavoitteellisesti ja kehittyen tinkimättä silti hauskuudesta ja yhteisöllisyydestä. Haluan olla mukana Harjun valmennustiimissä kehittämässä lajista koko perheen harrastusta. Tervetuloa tunneilleni ja nähdään treeneissä 🐻",
      "Hi! I’m Markus and I’ve been part of the Harju coaching team since spring 2025. My main job is as a university lecturer at the business school, and for now I focus on coaching at Harju on Sundays. I have over 15 years of experience in the sport and started coaching CrossFit in 2014. Over the years I’ve taken several courses related to the sport. My goal as a coach is that everyone, regardless of age, can do CrossFit with ambition and progress without giving up fun and community. I want to be part of the Harju coaching team developing the sport into a hobby for the whole family. Welcome to my classes, see you at training 🐻",
    ],
    certs: ["CrossFit Level 1"],
  },
  {
    i: "MK",
    n: "Miro Kautto",
    img: "./assets/valmentaja-miro.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["", ""],
    short: [
      "Miro aloitti CrossFitin syksyllä 2025 ja opiskelee liikuntapedagogiikkaa Jyväskylän yliopistossa. Valmennustaustaa on jääkiekkojoukkueista fysioterapiaopintojen ajalta. Hän tuo treeneihin positiivisen ja kannustavan ilmapiirin.",
      "Miro started CrossFit in autumn 2025 and studies sports pedagogy at the University of Jyväskylä. He has a coaching background in ice hockey teams from his physiotherapy studies. He brings a positive, encouraging atmosphere to training.",
    ],
    bio: [
      "Oma CrossFit-harrastukseni alkoi, kun pitkäaikainen harrastukseni jääkiekko jäi sivummalle. Samana syksynä 2025 aloitin myös liikuntapedagogiikan opinnot Jyväskylän yliopistossa. Aikaisempaa valmennustaustaa minulla on fysioterapiaopintojeni parista: opintojen aikana pääsin valmentamaan jääkiekkojoukkueita muun muassa Lappeenrannan SaiPassa sekä omassa kotiseurassani Pirkkalan Pingviineissä. Valmentajana vahvuutenani pidän positiivista asennetta sekä sen kautta tulevaa kannustamista ja motivoimista. Haluan luoda treeneihin hyvän ja kannustavan ilmapiirin, jossa jokainen pääsee haastamaan itseään omalla tasollaan. Laaja taustani eri urheilulajeista ja fysioterapiasta auttaa minua myös huomioimaan erilaiset lähtökohdat ja löytämään jokaiselle sopivia tapoja kehittyä. Fun fact: olen superkilpailuhenkinen, vaikkei kilpailutilanteesta olisi edes kyse.",
      "My own CrossFit journey began when my long-time hobby, ice hockey, took a back seat. The same autumn, 2025, I also started studying sports pedagogy at the University of Jyväskylä. My earlier coaching background comes from my physiotherapy studies, during which I got to coach ice hockey teams including SaiPa in Lappeenranta and my home club Pirkkalan Pingviinit. I consider my strengths as a coach to be a positive attitude and the encouragement and motivation that comes with it. I want to create a good, encouraging atmosphere in training where everyone can challenge themselves at their own level. My broad background in different sports and physiotherapy also helps me take different starting points into account and find ways to progress that suit everyone. Fun fact: I’m super competitive, even when it isn’t a competition.",
    ],
    certs: ["Fysioterapeutti (AMK)", "Liikuntatieteiden maisteriopiskelija"],
  },
  {
    i: "OL",
    n: "Oona Lius",
    img: "./assets/valmentaja-oona.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["", ""],
    short: [
      "Oona on paraislainen, joka muutti Jyväskylään 2023. Hän jäi CrossFit-koukkuun 2017 pitkän yleisurheilu-uran jälkeen ja on valmentanut vuodesta 2020. Oona on vaihdossa ja palaa valmennuksiin tammikuussa 2027.",
      "Oona is from Parainen and moved to Jyväskylä in 2023. She got hooked on CrossFit in 2017 after a long athletics career and has coached since 2020. Oona is currently on exchange and returns to coaching in January 2027.",
    ],
    bio: [
      "Oona on vuonna 2023 jyväskyläläistynyt paraislainen. CrossFit-koukkuun hän jäi vuonna 2017 pitkän yleisurheilu-uran jälkeen. Valmentamisen tämä huippukoutsi aloitti vuonna 2020 ja huomasi, kuinka paljon siitä nauttii. Valmentajana Oona on rento, rauhallinen ja helposti lähestyttävä. Eniten työssään hän tykkää uuden opettamisesta, kehityksen näkemisestä sekä hymyjen bongailusta tunnin jälkeen. Oona osaa huomioida hyvin treenaajien yksilöllisen taitotason ja kokonaisvaltaisen hyvinvoinnin edistämisen. Oona on tällä hetkellä vaihdossa ja palaa valmennusten pariin tammikuussa 2027.",
      "Oona is from Parainen and moved to Jyväskylä in 2023. She got hooked on CrossFit in 2017 after a long athletics career. This top coach started coaching in 2020 and noticed how much she enjoys it. As a coach Oona is relaxed, calm and easy to approach. What she likes most about her work is teaching new things, seeing progress and spotting smiles after class. Oona is good at taking each athlete’s individual skill level and overall wellbeing into account. Oona is currently on exchange and returns to coaching in January 2027.",
    ],
    certs: ["Fysioterapeutti (AMK)", "CrossFit Level 1 Trainer", "Liikuntatieteiden maisteriopiskelija"],
  },
  {
    i: "EH",
    n: "Elias Huhtinen",
    img: "./assets/valmentaja-elias-huhtinen.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["", ""],
    short: [
      "Elias innostui CrossFitistä 2019 ja kilpailee Suomen huipulla. Hänellä on monipuolinen valmennustausta fysiikkavalmennuksesta hyvinvointivalmennukseen ja ulkomailta. Nykyisin hän työskentelee formuloiden parissa, mutta valmentaa Harjulla kisojen ulkopuolella.",
      "Elias got into CrossFit in 2019 and competes at the top level in Finland. He has a versatile coaching background, from physical training to wellbeing coaching and work abroad. Today he works with Formula cars, but coaches at Harju outside the race calendar.",
    ],
    bio: [
      "Elias innostui CrossFit-treeneistä vuonna 2019 ja on siitä lähtien myös kilpaillut Suomen huipulla valmennustensa ohessa. Eliaksella on monipuolinen valmennustausta niin urheilijoiden fysiikkavalmennuksesta, hyvinvointivalmentajan tehtävistä kuin valmennustyöstä ulkomailla viime vuosina. Nykyisin Elias työskentelee formuloiden parissa, mutta kisojen ulkopuolella pääsemme nauttimaan myös Harjulla hänen valmennusosaamisestaan. 💪",
      "Elias got into CrossFit in 2019 and has competed at the top level in Finland alongside his coaching. He has a versatile coaching background, from athletes’ physical training to wellbeing coaching and coaching work abroad in recent years. Today Elias works with Formula cars, but outside the race calendar we also get to enjoy his coaching expertise at Harju. 💪",
    ],
    certs: ["Liikuntatieteiden maisteri"],
  },
  {
    i: "EO",
    n: "Elias Oikarinen",
    img: "./assets/valmentaja-elias-oikarinen.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["Treeniohjelmat", "Programming"],
    short: [
      "Elias on Harjun oma kasvatti ja erikoistunut suorituskyvyn kehittämiseen. Hän antaa konkreettisia ohjeita yksilöllisyys huomioiden ja luo tunneille tervetulleen ja vauhdikkaan tunnelman. Hän vastaa Harjun treeniohjelmasta ja on salilla päivittäin.",
      "Elias is Harju’s own home-grown athlete and specialises in developing performance qualities. He gives concrete guidance with individuality in mind and creates a welcoming, energetic atmosphere in class. He writes Harju’s training programme and is at the gym daily.",
    ],
    bio: [
      "Elias on aloittanut CrossFit-treenit meillä ja on Harjun oma kasvatti. Eliaksen erityisosaaminen on suorituskyvyn ominaisuuksien kehittämisessä. Hän ymmärtää ihmisen liikkeen syvällisemmät fysiologiset ja biomekaaniset muuttujat ja niiden sovellukset. Elias osaa antaa myös konkreettisia ja käytännöllisiä ohjeita treenaajille yksilöllisyys huomioiden. Elias nauttii erilaisten ihmisten kohtaamisesta ja osaa hyvin luoda kaikille tervetulleen olon sekä positiivisen ja vauhdikkaan meiningin treeneihin. Lajitaustaa löytyy myös pitkältä ajalta katu- ja breaktanssin saralta, joten rytmi on niin sanotusti veressä. WODeilla pääseekin kuulemaan menevää musiikkia laidasta laitaan! Eliasta näkee päivittäin salilla, ja hän vastaa Harjulla treeniohjelman tekemisestä.",
      "Elias started CrossFit with us and is Harju’s own home-grown athlete. His special expertise is in developing performance qualities. He understands the deeper physiological and biomechanical variables of human movement and their applications. Elias also gives athletes concrete, practical guidance with individuality in mind. He enjoys meeting different people and is good at making everyone feel welcome and creating a positive, energetic vibe in training. He also has a long background in street dance and breakdancing, so rhythm is in his blood, and in WODs you get to hear upbeat music from all genres! You can see Elias at the gym every day, and he is responsible for the programming at Harju.",
    ],
    certs: ["Liikuntatieteiden maisteri", "Academic Personal Trainer"],
  },
  {
    i: "LR",
    n: "Lumi Ranta",
    img: "./assets/valmentaja-lumi.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["", ""],
    short: [
      "Lumi löysi CrossFitin 2024 oltuaan 15 vuotta mukana kilpacheerleadingissa. Hän arvostaa Harjun yhteishenkeä ja antaa hyviä vinkkejä tekniikkaan. Valmennuskokemusta on cheerleadingista ja jalkapalloilijoiden fysiikkavalmennuksesta.",
      "Lumi found CrossFit in 2024 after 15 years in competitive cheerleading. She values Harju’s team spirit and gives great tips for improving technique. She has coaching experience in cheerleading and in physical training for footballers.",
    ],
    bio: [
      "Lumille liikunta on aina ollut lähellä sydäntä, ja tavoitteellista urheilua on takana 15 vuotta kilpacheerleadingin parissa. Vuonna 2024 Lumi löysi CrossFit-harjoittelun, ja hän arvostaa erityisesti Harjun mahtavaa yhteishenkeä sekä haluaa vaalia sitä myös tunneillaan. Lumilla on tarkka silmä, ja häneltä saa hyviä vinkkejä tekniikoiden parantamiseen. Valmennuskokemusta Lumilta löytyy kilpacheerleadingin lajivalmennuksesta sekä jalkapalloilijoiden fysiikkavalmennuksesta.",
      "Sport has always been close to Lumi’s heart, and she has 15 years of competitive sport behind her in competitive cheerleading. Lumi found CrossFit training in 2024, and she especially values Harju’s great team spirit and wants to nurture it in her classes too. Lumi has a sharp eye and gives great tips for improving technique. She has coaching experience in competitive cheerleading and in the physical training of football players.",
    ],
    certs: ["Liikuntatieteiden kandidaatti", "Liikuntatieteiden maisteriopiskelija"],
  },
  {
    i: "TP",
    n: "Turkka Pennanen",
    img: "./assets/valmentaja-turkka.jpg",
    role: ["Valmentaja", "Coach"],
    focus: ["Painonnosto", "Weightlifting"],
    short: [
      "Turkka on harrastanut lajia vuodesta 2018 ja valmentanut kesästä 2024, ensin apuvalmentajana ja nyt vastuuvalmentajana. Hän on tunnettu painonnostotaidoistaan ja keskustelee mielellään treenaamisesta. Hänet näkee salilla lähes päivittäin.",
      "Turkka has been involved in the sport since 2018 and has coached since summer 2024, first as an assistant and now as a head coach. He is known for his weightlifting skills and likes to talk about training. You can see him at the gym almost every day.",
    ],
    bio: [
      "Turkka on ollut lajin parissa jo pitkään, vuodesta 2018 lähtien. Valmennuksia hän on aloittanut kesällä 2024 ensin apuvalmentajan roolissa ja pikkuhiljaa vastuuvalmentajan rooliin siirtyen. Turkka on aina innokas oppimaan uutta ja keskustelemaan harjoittelusta. Rentona ja huumorintajuisena miehenä hän soittaa mielellään (vain) kantrimusiikkia. Turkka on tunnettu erityisesti kovista painonnostotaidoistaan. Turkkaa näkee salilla lähes päivittäin.",
      "Turkka has been involved in the sport for a long time, since 2018. He started coaching in summer 2024, first as an assistant coach and gradually moving into the head coach role. Turkka is always eager to learn new things and talk about training. A relaxed man with a sense of humour, he likes to play (only) country music. Turkka is known especially for his strong weightlifting skills. You can see Turkka at the gym almost every day.",
    ],
    certs: ["Fysiikkavalmentajakoulutus (Athletica)"],
  },
];
