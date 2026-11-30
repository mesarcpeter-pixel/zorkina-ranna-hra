// Zorkina ranná hra – všetky banky otázok, viet a nastavení (SPEC.md kapitoly 6 až 10).
// Novú tému pridáš iba tu (+ nahrávky). Texty viet sú v LINES a generujú sa z NAHRAVKY.md
// príkazom: python3 tools/check_voices.py --sync   (ID a texty sa nesmú meniť ručne).
'use strict';
window.GAME_DATA = (function () {

// ---------------------------------------------------------------- 6.1 Zvieratká
// difficulty 1 ľahká, 2 stredná, 3 ťažšia; group = skupina pre výber distraktorov
// voice: W_EN_<ID>_Q (otázka EN), W_EN_<ID> (EN oznam.), W_<ID> (SK), FACT_<ID>
const ANIMALS = [
  { id: 'unicorn',   emoji: '🦄', sk: 'jednorožec', en: 'unicorn',   difficulty: 1, group: 'rozprávka' },
  { id: 'cat',       emoji: '🐱', sk: 'mačička',    en: 'cat',       difficulty: 1, group: 'domov' },
  { id: 'dog',       emoji: '🐶', sk: 'psok',       en: 'dog',       difficulty: 1, group: 'domov' },
  { id: 'cow',       emoji: '🐄', sk: 'krava',      en: 'cow',       difficulty: 1, group: 'farma' },
  { id: 'pig',       emoji: '🐷', sk: 'prasiatko',  en: 'pig',       difficulty: 1, group: 'farma' },
  { id: 'horse',     emoji: '🐴', sk: 'koník',      en: 'horse',     difficulty: 1, group: 'farma' },
  { id: 'sheep',     emoji: '🐑', sk: 'ovečka',     en: 'sheep',     difficulty: 1, group: 'farma' },
  { id: 'hen',       emoji: '🐔', sk: 'sliepka',    en: 'hen',       difficulty: 1, group: 'farma' },
  { id: 'duck',      emoji: '🦆', sk: 'kačička',    en: 'duck',      difficulty: 1, group: 'farma' },
  { id: 'elephant',  emoji: '🐘', sk: 'slon',       en: 'elephant',  difficulty: 1, group: 'savána' },
  { id: 'lion',      emoji: '🦁', sk: 'lev',        en: 'lion',      difficulty: 1, group: 'savána' },
  { id: 'giraffe',   emoji: '🦒', sk: 'žirafa',     en: 'giraffe',   difficulty: 1, group: 'savána' },
  { id: 'fish',      emoji: '🐟', sk: 'rybka',      en: 'fish',      difficulty: 1, group: 'more' },
  { id: 'frog',      emoji: '🐸', sk: 'žabka',      en: 'frog',      difficulty: 1, group: 'voda' },
  { id: 'rabbit',    emoji: '🐰', sk: 'zajko',      en: 'rabbit',    difficulty: 1, group: 'les' },
  { id: 'bear',      emoji: '🐻', sk: 'medveď',     en: 'bear',      difficulty: 1, group: 'les' },
  { id: 'mouse',     emoji: '🐭', sk: 'myška',      en: 'mouse',     difficulty: 1, group: 'domov' },
  { id: 'butterfly', emoji: '🦋', sk: 'motýľ',      en: 'butterfly', difficulty: 1, group: 'hmyz' },
  { id: 'monkey',    emoji: '🐒', sk: 'opica',      en: 'monkey',    difficulty: 2, group: 'džungla' },
  { id: 'tiger',     emoji: '🐯', sk: 'tiger',      en: 'tiger',     difficulty: 2, group: 'džungla' },
  { id: 'zebra',     emoji: '🦓', sk: 'zebra',      en: 'zebra',     difficulty: 2, group: 'savána' },
  { id: 'penguin',   emoji: '🐧', sk: 'tučniak',    en: 'penguin',   difficulty: 2, group: 'more' },
  { id: 'owl',       emoji: '🦉', sk: 'sova',       en: 'owl',       difficulty: 2, group: 'vtáky' },
  { id: 'fox',       emoji: '🦊', sk: 'líška',      en: 'fox',       difficulty: 2, group: 'les' },
  { id: 'squirrel',  emoji: '🐿️', sk: 'veverička',  en: 'squirrel',  difficulty: 2, group: 'les' },
  { id: 'hedgehog',  emoji: '🦔', sk: 'ježko',      en: 'hedgehog',  difficulty: 2, group: 'les' },
  { id: 'turtle',    emoji: '🐢', sk: 'korytnačka', en: 'turtle',    difficulty: 2, group: 'voda' },
  { id: 'snail',     emoji: '🐌', sk: 'slimák',     en: 'snail',     difficulty: 2, group: 'hmyz' },
  { id: 'ladybug',   emoji: '🐞', sk: 'lienka',     en: 'ladybug',   difficulty: 2, group: 'hmyz' },
  { id: 'bee',       emoji: '🐝', sk: 'včielka',    en: 'bee',       difficulty: 2, group: 'hmyz' },
  { id: 'snake',     emoji: '🐍', sk: 'had',        en: 'snake',     difficulty: 2, group: 'džungla' },
  { id: 'wolf',      emoji: '🐺', sk: 'vlk',        en: 'wolf',      difficulty: 2, group: 'les' },
  { id: 'deer',      emoji: '🦌', sk: 'jeleň',      en: 'deer',      difficulty: 2, group: 'les' },
  { id: 'bat',       emoji: '🦇', sk: 'netopier',   en: 'bat',       difficulty: 3, group: 'noc' },
  { id: 'eagle',     emoji: '🦅', sk: 'orol',       en: 'eagle',     difficulty: 3, group: 'vtáky' },
  { id: 'hippo',     emoji: '🦛', sk: 'hroch',      en: 'hippo',     difficulty: 3, group: 'savána' },
  { id: 'crocodile', emoji: '🐊', sk: 'krokodíl',   en: 'crocodile', difficulty: 3, group: 'voda' },
  { id: 'dolphin',   emoji: '🐬', sk: 'delfín',     en: 'dolphin',   difficulty: 3, group: 'more' },
  { id: 'shark',     emoji: '🦈', sk: 'žralok',     en: 'shark',     difficulty: 3, group: 'more' },
  { id: 'whale',     emoji: '🐳', sk: 'veľryba',    en: 'whale',     difficulty: 3, group: 'more' },
  { id: 'octopus',   emoji: '🐙', sk: 'chobotnica', en: 'octopus',   difficulty: 3, group: 'more' },
  { id: 'parrot',    emoji: '🦜', sk: 'papagáj',    en: 'parrot',    difficulty: 3, group: 'vtáky' },
  { id: 'kangaroo',  emoji: '🦘', sk: 'klokan',     en: 'kangaroo',  difficulty: 3, group: 'savána' },
  { id: 'panda',     emoji: '🐼', sk: 'panda',      en: 'panda',     difficulty: 3, group: 'džungla' },
  { id: 'camel',     emoji: '🐫', sk: 'ťava',       en: 'camel',     difficulty: 3, group: 'púšť' },
  { id: 'flamingo',  emoji: '🦩', sk: 'plameniak',  en: 'flamingo',  difficulty: 3, group: 'voda' },
  { id: 'dinosaur',  emoji: '🦕', sk: 'dinosaurus', en: 'dinosaur',  difficulty: 3, group: 'rozprávka' },
  // iba pre bonus Zvuky zvierat (kapitola 9.2)
  { id: 'rooster',   emoji: '🐓', sk: 'kohút',      en: 'rooster',   difficulty: 1, group: 'farma', bonusOnly: true },
  { id: 'goat',      emoji: '🐐', sk: 'kozička',    en: 'goat',      difficulty: 2, group: 'farma', bonusOnly: true },
  { id: 'donkey',    emoji: '🫏', sk: 'oslík',      en: 'donkey',    difficulty: 3, group: 'farma', bonusOnly: true },
];

// ---------------------------------------------------------------- 7.1 Stopy (Fáza 2)
// draw = návod na kresbu v art.js; ground = sneh | blato | piesok; group = podobné stopy (ťažšie otázky ich dajú vedľa seba)
const TRACKS = [
  { id: 'cat',      group: 'labka', difficulty: 1, ground: 'sneh',   draw: 'okrúhly vankúšik + 4 okrúhle prsty, bez pazúrikov' },
  { id: 'dog',      group: 'labka', difficulty: 1, ground: 'sneh',   draw: 'oválny vankúšik + 4 prsty, pred každým prstom malý pazúrik' },
  { id: 'duck',     group: 'vtak', difficulty: 1, ground: 'blato',  draw: 'trojuholník s 3 prstami dopredu a plachtou medzi nimi' },
  { id: 'hen',      group: 'vtak', difficulty: 1, ground: 'blato',  draw: '3 tenké čiary dopredu + 1 krátka dozadu, tvar šípky' },
  { id: 'human',    group: 'ruka', difficulty: 1, ground: 'piesok', draw: 'bosá noha: chodidlo + 5 prstov, palec najväčší' },
  { id: 'bear',     group: 'ruka', difficulty: 1, ground: 'sneh',   draw: 'veľká široká labka + 5 prstov s dlhými pazúrmi' },
  { id: 'horse',    group: 'kopyto', difficulty: 2, ground: 'blato',  draw: 'písmeno U, podkova, bez prstov' },
  { id: 'cow',      group: 'kopyto', difficulty: 2, ground: 'blato',  draw: 'dve polky srdca vedľa seba, široké a okrúhle' },
  { id: 'deer',     group: 'kopyto', difficulty: 2, ground: 'sneh',   draw: 'dve úzke špicaté kvapky, srdiečko hore nohami' },
  { id: 'rabbit',   group: 'male', difficulty: 2, ground: 'sneh',   draw: '2 dlhé ovály vpredu vedľa seba, 2 malé krúžky za nimi pod sebou' },
  { id: 'snake',    group: 'ine', difficulty: 2, ground: 'piesok', draw: 'dlhá vlnovka v piesku' },
  { id: 'elephant', group: 'ine', difficulty: 2, ground: 'piesok', draw: 'veľký kruh so 4 malými nechtíkmi na okraji' },
  { id: 'mouse',    group: 'male', difficulty: 3, ground: 'sneh',   draw: 'drobné hviezdičky v pároch + tenká čiara chvosta' },
  { id: 'fox',      group: 'labka', difficulty: 3, ground: 'sneh',   draw: 'ovál ako psia, ale užšia, stopy v jednej rovnej rade' },
  { id: 'hedgehog', group: 'ruka', difficulty: 3, ground: 'blato',  draw: 'maličká labka s 5 tenkými prstami ako ruka' },
  { id: 'dinosaur', group: 'ine', difficulty: 3, ground: 'blato',  draw: 'obrovská stopa s 3 hrubými prstami a pazúrmi', surprise: true },
];

// ---------------------------------------------------------------- 8.2 Rozprávkové postavy (Fáza 2)
const TALES = [
  { id: 'cervena_ciapocka',  difficulty: 1, group: 'deti',      look: 'dievčatko s veľkou červenou čiapočkou a košíkom' },
  { id: 'vlk',               difficulty: 1, group: 'zvieratá',  look: 'sivý vlk s veľkými ušami, na hlave babkin čepiec' },
  { id: 'tri_prasiatka',     difficulty: 1, group: 'zvieratá',  look: 'tri prasiatka: slama, drevo, tehla' },
  { id: 'jezibaba',          difficulty: 1, group: 'bytosti',   look: 'stará babka so šatkou, veľkým nosom a metlou' },
  { id: 'zlata_rybka',       difficulty: 1, group: 'zvieratá',  look: 'zlatá rybka s maličkou korunkou' },
  { id: 'drak',              difficulty: 1, group: 'bytosti',   look: 'zelený drak so siedmimi malými smiešnymi hlavami' },
  { id: 'popoluska',         difficulty: 2, group: 'princezné', look: 'dievča v záplatách s metlou, sklenená črievička' },
  { id: 'snehulienka',       difficulty: 2, group: 'princezné', look: 'dievča s dlhým čiernym vrkočom a červeným jabĺčkom' },
  { id: 'trpaslik',          difficulty: 2, group: 'bytosti',   look: 'malý pán s bielou bradou, špicatou čiapkou a krompáčikom' },
  { id: 'janko_hrasko',      difficulty: 2, group: 'deti',      look: 'maličký chlapček v hrachovom struku' },
  { id: 'janko_marienka',    difficulty: 2, group: 'deti',      look: 'brat a sestra pred perníkovou chalúpkou' },
  { id: 'kocur',             difficulty: 2, group: 'zvieratá',  look: 'pruhovaný kocúr s klobúkom s perom a čižmami' },
  { id: 'pinokio',           difficulty: 2, group: 'deti',      look: 'drevený chlapček s kĺbikmi a dlhým nosom' },
  { id: 'zabi_kral',         difficulty: 2, group: 'zvieratá',  look: 'žabka so zlatou korunkou a zlatou guľôčkou' },
  { id: 'ruzenka',           difficulty: 3, group: 'princezné', look: 'princezná spí v posteli obrastenej ružami' },
  { id: 'princezna_hrasok',  difficulty: 3, group: 'princezné', look: 'princezná na kôpke matracov, dole hrášok' },
  { id: 'zlatovlaska',       difficulty: 3, group: 'princezné', look: 'princezná s dlhými zlatými vlasmi až po zem' },
  { id: 'maruska',           difficulty: 3, group: 'princezné', look: 'dievča v snehu s košíkom jahôd' },
  { id: 'vodnik',            difficulty: 3, group: 'bytosti',   look: 'zelenkastý pán v klobúku, z kabáta mu kvapká voda' },
  { id: 'snehova_kralovna',  difficulty: 3, group: 'princezné', look: 'kráľovná v bielom plášti s ľadovou korunou' },
];

// ---------------------------------------------------------------- 9 Bonusy (Fáza 3)
const BONUS_BY_DAY = { 1: 'count', 4: 'count', 2: 'sound', 5: 'sound', 3: 'color', 0: 'random', 6: 'random' };
// bonus je tiež "level" (rovnaký engine otázok), iba s 3 otázkami a bez vety LEVEL_DONE_*
const BONUS = {
  count: { id: 'b_count', intro: 'B_INTRO_COUNT', done: 'B_DONE', picker: 'count', render: 'count', scene: 'meadow', count: 3, bonus: true },
  sound: { id: 'b_sound', intro: 'B_INTRO_SOUND', done: 'B_DONE', picker: 'sound', render: 'sound', scene: 'farm',   count: 3, bonus: true },
  color: { id: 'b_color', intro: 'B_INTRO_COLOR', done: 'B_DONE', picker: 'color', render: 'color', scene: 'balloons', count: 3, bonus: true },
};
const BONUS_SKIP_AFTER = 480; // s: po 8:00 sa bonus preskočí (SPEC 13.3)
// Soľ náhodnosti: zmena premieša výber a poradie otázok vo všetkých témach pre každý deň (témy a pravidlá ostanú).
const SEED_SALT = 'mix1079'; // 30. 11. 2026: predfinálny mix pred prvým ránom so Zorkou
// veci na počítanie: ovocie a zvieratká z banky (mená obrázkov v art.js)
const COUNT_THINGS = ['apple', 'strawberry', 'banana', 'pear', 'orange', 'duck', 'hen', 'fish', 'ladybug', 'bee', 'sheep', 'rabbit'];
const SOUNDS = [
  { id: 'cow', difficulty: 1 }, { id: 'dog', difficulty: 1 }, { id: 'cat', difficulty: 1 },
  { id: 'duck', difficulty: 1 }, { id: 'pig', difficulty: 1 }, { id: 'sheep', difficulty: 1, like: 'goat' },
  { id: 'rooster', difficulty: 1, like: 'hen' }, { id: 'hen', difficulty: 2, like: 'rooster' },
  { id: 'horse', difficulty: 2, like: 'donkey' }, { id: 'goat', difficulty: 2, like: 'sheep' },
  { id: 'frog', difficulty: 2 }, { id: 'bee', difficulty: 2 }, { id: 'lion', difficulty: 2, like: 'wolf' },
  { id: 'owl', difficulty: 3 }, { id: 'snake', difficulty: 3, like: 'bee' }, { id: 'mouse', difficulty: 3 },
  { id: 'wolf', difficulty: 3, like: 'lion' }, { id: 'donkey', difficulty: 3, like: 'horse' },
  { id: 'elephant', difficulty: 3 }, { id: 'monkey', difficulty: 3 },
];
const COLORS = [
  { id: 'red', hex: '#e53935', difficulty: 1 }, { id: 'blue', hex: '#1e63d6', difficulty: 1 },
  { id: 'yellow', hex: '#ffd23f', difficulty: 1 }, { id: 'green', hex: '#43a047', difficulty: 1 },
  { id: 'orange', hex: '#ff8a1f', difficulty: 2 }, { id: 'purple', hex: '#8e44d6', difficulty: 2 },
  { id: 'pink', hex: '#ff7eb6', difficulty: 2 }, { id: 'white', hex: '#ffffff', difficulty: 2 },
  { id: 'black', hex: '#222222', difficulty: 2 }, { id: 'brown', hex: '#8d5a2b', difficulty: 3 },
  { id: 'grey', hex: '#9e9e9e', difficulty: 3 }, { id: 'lightblue', hex: '#8fd3ff', difficulty: 3 },
];
const SHAPES = [
  { id: 'circle', difficulty: 1 }, { id: 'square', difficulty: 1 }, { id: 'triangle', difficulty: 1 },
  { id: 'heart', difficulty: 1 }, { id: 'star', difficulty: 1 }, { id: 'rectangle', difficulty: 2 },
  { id: 'oval', difficulty: 2 }, { id: 'moon', difficulty: 2 }, { id: 'diamond', difficulty: 3 },
  { id: 'hexagon', difficulty: 3 },
];
const COMBOS = [
  { voice: 'Q_COMBO_1', color: 'red', shape: 'heart' }, { voice: 'Q_COMBO_2', color: 'yellow', shape: 'star' },
  { voice: 'Q_COMBO_3', color: 'blue', shape: 'circle' }, { voice: 'Q_COMBO_4', color: 'green', shape: 'triangle' },
  { voice: 'Q_COMBO_5', color: 'purple', shape: 'square' }, { voice: 'Q_COMBO_6', color: 'orange', shape: 'oval' },
  { voice: 'Q_COMBO_7', color: 'pink', shape: 'heart' }, { voice: 'Q_COMBO_8', color: 'white', shape: 'moon' },
];

// ---------------------------------------------------------------- 10 Banky viet
const range = (p, n) => Array.from({ length: n }, (_, i) => p + String(i + 1).padStart(2, '0'));
const PHRASES = {
  OK: range('OK_', 30),               // OK_01 povinne prvá
  OK_FUNNY: range('OK_', 30).slice(20),
  WRONG: range('WRONG_', 10),         // WRONG_01 povinne prvá
  WRONG_FUNNY: ['WRONG_09', 'WRONG_10'],
  HINT: range('HINT_', 4),            // HINT_01 povinne prvá
  LEVEL_DONE: range('LEVEL_DONE_', 15),
  LEVEL_DONE_FUNNY: range('LEVEL_DONE_', 15).slice(9),
  FUNNY_WAKE: range('FUNNY_WAKE_', 6),
  TRANS: range('TRANS_', 6),
  OUTRO_EXTRA: ['OUTRO_02', 'OUTRO_03', 'OUTRO_04'],
  COUNTDOWN: ['CD_3', 'CD_2', 'CD_1', 'CD_GO'],
};
// Rozcvičky: anim = čo predvádza Duháčik, countdown = či sa odpočítava 3, 2, 1
const WARMUPS = [
  { id: 'WARMUP_01', anim: 'jump',    countdown: true },
  { id: 'WARMUP_02', anim: 'shake',   countdown: true },
  { id: 'WARMUP_03', anim: 'roar',    countdown: true },
  { id: 'WARMUP_04', anim: 'stretch', countdown: true },
  { id: 'WARMUP_05', anim: 'flap',    countdown: true },
  { id: 'WARMUP_06', anim: 'meow',    countdown: true },
  { id: 'WARMUP_07', anim: 'statue',  countdown: true },
  { id: 'WARMUP_08', anim: 'spin',    countdown: true },
  { id: 'WARMUP_09', anim: 'clap',    countdown: true },
  { id: 'WARMUP_10', anim: 'jump',    countdown: true },
  { id: 'WARMUP_11', anim: 'yawn',    countdown: true },
  { id: 'WARMUP_12', anim: 'tickle',  countdown: false, seconds: 10 },
];
// Riadok OK_08 ukáže dlaň na plácnutie, OK_13 a LEVEL_DONE_10 majú zvukový / tanečný efekt
const PHRASE_FX = { OK_08: 'highfive', OK_13: 'applause', LEVEL_DONE_10: 'dance' };

// ---------------------------------------------------------------- Levely (dáta, nie kód)
// picker = funkcia výberu otázok v index.html, render = spôsob kreslenia kariet, scene = pozadie
const LEVELS = [
  { id: 'animals', intro: 'L1_INTRO', done: 'L1_DONE', picker: 'animals', render: 'emoji', scene: 'zoo', count: 5, ready: true },
  { id: 'tracks',  intro: 'L2_INTRO', done: 'L2_DONE', picker: 'tracks',  render: 'track', scene: 'tracks', count: 5, ready: true },
  { id: 'tales',   intro: 'L3_INTRO', done: 'L3_DONE', picker: 'tales',   render: 'tale',  scene: 'book', count: 5, ready: true },
];

// ---------------------------------------------------------------- Nastavenia (kapitola 13.5)
const DEFAULT_SETTINGS = {
  animalLang: 'en', bonus: 'day', // bonus: day | always | never | count | sound | color
  oncePerDay: true, weekend: 'play', music: true,
  difficulty: 'normal', mascot: 'Duháčik', debug: false,
};

// ---------------------------------------------------------------- Texty viet (z NAHRAVKY.md)
// @@LINES-START (generuje tools/check_voices.py --sync, needitovať ručne)
const LINES = {
"INTRO_01": {
"t": "Zorka, dobré ráno, tu je Tatinko. S Maminkou sme pre Teba vymysleli túto hru, aby sa ráno vstávalo s úsmevom a vždy sme sa ráno niečo nové naučili. Najprv mi povedz, ako sa máš?",
"s": 1
},
"REMIND_MOOD": {
"t": "Ťukni na smajlíka, ako sa dnes máš.",
"s": 1
},
"MOOD_GOOD": {
"t": "Máš sa skvele, to je výborné. Určite budeš mať rovnako dobrý celý deň! Poďme sa spolu niečo naučiť.",
"s": 1
},
"MOOD_MEH": {
"t": "Nemáš sa úplne skvele, tak to poďme zmeniť malou hrou!",
"s": 1
},
"READY_Q": {
"t": "Si pripravená?",
"s": 1
},
"READY_YES": {
"t": "Super, ide sa na to!",
"s": 1
},
"READY_AGAIN": {
"t": "A teraz si už pripravená?",
"s": 1
},
"READY_FORCE": {
"t": "Vidím, že si ešte ospalá. Tak ťa zobudí prvá hádanka!",
"s": 1
},
"L1_INTRO": {
"t": "Prvý level bude nájsť správne zvieratko. Začneme rozcvičkou.",
"s": 1
},
"L1_DONE": {
"t": "Wau, takto dobre to ešte nikto nezvládol!",
"s": 1
},
"L2_INTRO": {
"t": "Druhý level! Zvieratká sa tu v noci prechádzali a nechali stopy v snehu. Uhádneš, kto tu bol?",
"s": 1
},
"L2_DONE": {
"t": "Si skutočná lesná detektívka! Ani lesník by to nevedel lepšie!",
"s": 1
},
"L3_INTRO": {
"t": "Tretí level! Otvárame veľkú rozprávkovú knihu. Nájdeš rozprávkové postavy?",
"s": 1
},
"L3_DONE": {
"t": "Poznáš všetky rozprávky! Večer si jednu z nich prečítame.",
"s": 1
},
"B_INTRO_COUNT": {
"t": "Bonusové kolo! Dnes budeme počítať. Ukáž, aké máš šikovné prstíky.",
"s": 1
},
"B_INTRO_SOUND": {
"t": "Bonusové kolo! Zvieratká sa schovali a ozvali sa. Kto to tak robí?",
"s": 1
},
"B_INTRO_COLOR": {
"t": "Bonusové kolo! Dnes je na oblohe plno farebných balónikov.",
"s": 1
},
"B_DONE": {
"t": "Bonus hotový! Si úplná jednotka!",
"s": 1
},
"TIME_UP": {
"t": "Ty si ale už úplne prebudená! Ideme na záver.",
"s": 1
},
"STREAK_5": {
"t": "Už päť rán za sebou! Si ranná šampiónka!",
"s": 1
},
"ALBUM_FULL": {
"t": "Celá strana albumu je plná! Tu je Tvoja tajná nálepka, zlatý jednorožec!",
"s": 1
},
"OUTRO_01": {
"t": "Zorka, Ty si asi to najmúdrejšie dieťa na svete. Dnes budeš mať úžasný deň a nezabudni, zajtra ráno sa vidíme opäť! Pekný deň",
"s": 1
},
"Q_ANIMAL": {
"t": "Ktoré zvieratko je…",
"s": 1
},
"Q_TRACK_WHO": {
"t": "Kto nechal túto stopu?",
"s": 1
},
"Q_TRACK_WHICH": {
"t": "Toto je…",
"s": 1
},
"Q_TRACK_WHICH_2": {
"t": "Ktorá stopa patrí tomuto zvieratku?",
"s": 1
},
"Q_TALE": {
"t": "Kto je…",
"s": 1
},
"Q_COUNT": {
"t": "Spočítaj, koľko ich tu je!",
"s": 1
},
"Q_NUMBER": {
"t": "Ťukni na číslo…",
"s": 1
},
"Q_MORE": {
"t": "Kde je ich viac?",
"s": 1
},
"Q_SOUND": {
"t": "Kto robí takýto zvuk?",
"s": 1
},
"Q_COLOR": {
"t": "Ktorý balónik je…",
"s": 1
},
"Q_SHAPE": {
"t": "Ktorý tvar je…",
"s": 1
},
"SAY_THATS": {
"t": "To je…",
"s": 1
},
"SAY_YES": {
"t": "Áno,",
"s": 1
},
"SAY_IS": {
"t": "je…",
"s": 1
},
"SAY_NUMBER": {
"t": "Správne, číslo…",
"s": 1
},
"FACT_PREFIX": {
"t": "Vedela si, že…",
"s": 1
},
"Q_COMBO_1": {
"t": "Ťukni na červené srdiečko!",
"s": 1
},
"Q_COMBO_2": {
"t": "Ťukni na žltú hviezdu!",
"s": 1
},
"Q_COMBO_3": {
"t": "Ťukni na modrý kruh!",
"s": 1
},
"Q_COMBO_4": {
"t": "Ťukni na zelený trojuholník!",
"s": 1
},
"Q_COMBO_5": {
"t": "Ťukni na fialový štvorec!",
"s": 1
},
"Q_COMBO_6": {
"t": "Ťukni na oranžový ovál!",
"s": 1
},
"Q_COMBO_7": {
"t": "Ťukni na ružové srdiečko!",
"s": 1
},
"Q_COMBO_8": {
"t": "Ťukni na biely polmesiac!",
"s": 1
},
"CD_3": {
"t": "Tri!",
"s": 1
},
"CD_2": {
"t": "Dva!",
"s": 1
},
"CD_1": {
"t": "Jeden!",
"s": 1
},
"CD_GO": {
"t": "Teraz!",
"s": 1
},
"OK_01": {
"t": "Si veľmi šikovná, Zorka!",
"s": 1
},
"OK_02": {
"t": "Výborne!",
"s": 1
},
"OK_03": {
"t": "Presne tak!",
"s": 1
},
"OK_04": {
"t": "Paráda, Zorka!",
"s": 1
},
"OK_05": {
"t": "Bum! Trafila si to!",
"s": 1
},
"OK_06": {
"t": "Wau, to bolo rýchle!",
"s": 1
},
"OK_07": {
"t": "Ty si ale múdra hlávka!",
"s": 1
},
"OK_08": {
"t": "Správne! Daj si so mnou päť!",
"s": 1
},
"OK_09": {
"t": "Áno, áno, áno!",
"s": 1
},
"OK_10": {
"t": "Bravó!",
"s": 1
},
"OK_11": {
"t": "Si hviezda!",
"s": 1
},
"OK_12": {
"t": "Hurá, máš to!",
"s": 1
},
"OK_13": {
"t": "Tlieskam, tlieskam!",
"s": 1
},
"OK_14": {
"t": "To je moja šikulka!",
"s": 1
},
"OK_15": {
"t": "Jej, správne!",
"s": 1
},
"OK_16": {
"t": "Ako blesk!",
"s": 1
},
"OK_17": {
"t": "Ťuk a hotovo!",
"s": 1
},
"OK_18": {
"t": "Si rýchlejšia ako zajko!",
"s": 1
},
"OK_19": {
"t": "Tvoja hlávka dnes ide na plné obrátky!",
"s": 1
},
"OK_20": {
"t": "Super, len tak ďalej!",
"s": 1
},
"OK_21": {
"t": "Ani múdra sova by to nevedela lepšie!",
"s": 1
},
"OK_22": {
"t": "Ja by som sa pri tom zapotil a Ty to dáš hneď!",
"s": 1
},
"OK_23": {
"t": "Toto by nevedel ani dinosaurus so zavretými očami!",
"s": 1
},
"OK_24": {
"t": "Uhádla by si to, aj keby som to schoval pod perinku!",
"s": 1
},
"OK_25": {
"t": "Zvieratká Ti teraz potichu tlieskajú labkami!",
"s": 1
},
"OK_26": {
"t": "Tak toto musím povedať Tatinkovi! Ach, veď to som ja!",
"s": 1
},
"OK_27": {
"t": "Tvoj mozog je dnes rýchlejší ako raňajky na stole!",
"s": 1
},
"OK_28": {
"t": "Ojojoj, až mi od radosti odletela čiapka!",
"s": 1
},
"OK_29": {
"t": "Wau, aj jednorožec sa od úžasu zatočil!",
"s": 1
},
"OK_30": {
"t": "Si šikovnejšia ako celá škôlka dokopy! Ale psst, to je tajomstvo.",
"s": 1
},
"WRONG_01": {
"t": "Asi si len zle ťukla, skús to ešte raz.",
"s": 1
},
"WRONG_02": {
"t": "Skoro! Skús ešte raz.",
"s": 1
},
"WRONG_03": {
"t": "Hups, to bol iný kamarát. Skús znova.",
"s": 1
},
"WRONG_04": {
"t": "Ten prstík sa asi ešte nezobudil. Ešte raz!",
"s": 1
},
"WRONG_05": {
"t": "Pozri sa poriadne, Ty to vieš!",
"s": 1
},
"WRONG_06": {
"t": "Ojoj, to nebol on. Nevadí, skús ďalší.",
"s": 1
},
"WRONG_07": {
"t": "Aj ja sa ráno pomýlim. Ešte jeden pokus!",
"s": 1
},
"WRONG_08": {
"t": "Takmer! Tvoja hlávka už vie, ktorý to je.",
"s": 1
},
"WRONG_09": {
"t": "Tento obrázok sa práve zasmial, lebo to nebol on!",
"s": 1
},
"WRONG_10": {
"t": "Bzzz, zlé tlačidlo! Ale máš ešte jedno, skús ho!",
"s": 1
},
"HINT_01": {
"t": "Pozri, ktorý obrázok na Teba máva!",
"s": 1
},
"HINT_02": {
"t": "Ten, ktorý poskakuje, Ti chce niečo povedať.",
"s": 1
},
"HINT_03": {
"t": "Pssst, ja by som ťukol na ten, čo sa trblieta.",
"s": 1
},
"HINT_04": {
"t": "Pomôžem Ti, pozri sa na ten svietiaci.",
"s": 1
},
"LEVEL_DONE_01": {
"t": "Level hotový! Si šampiónka!",
"s": 1
},
"LEVEL_DONE_02": {
"t": "Päť z piatich, to je rekord!",
"s": 1
},
"LEVEL_DONE_03": {
"t": "Získala si novú hviezdičku!",
"s": 1
},
"LEVEL_DONE_04": {
"t": "Už si v polovici cesty, len tak ďalej!",
"s": 1
},
"LEVEL_DONE_05": {
"t": "Ešte jeden level a si kráľovnou rána!",
"s": 1
},
"LEVEL_DONE_06": {
"t": "Si múdra ako sova a rýchla ako zajko!",
"s": 1
},
"LEVEL_DONE_07": {
"t": "Ďalší level zdolaný, ide Ti to ako po masle!",
"s": 1
},
"LEVEL_DONE_08": {
"t": "Si úplne neporaziteľná!",
"s": 1
},
"LEVEL_DONE_09": {
"t": "Tak toto musím večer povedať Maminke!",
"s": 1
},
"LEVEL_DONE_10": {
"t": "Toto si zaslúži tanec víťazstva! Zatancuj si so mnou!",
"s": 1
},
"LEVEL_DONE_11": {
"t": "Zvieratká by Ti zatlieskali, keby mali ruky!",
"s": 1
},
"LEVEL_DONE_12": {
"t": "Tvoja hlávka je dnes taká múdra, že jej treba kráľovskú korunku!",
"s": 1
},
"LEVEL_DONE_13": {
"t": "Zákon škôlky: kto vie toto, môže si dať dnes veľkú pusu od Maminky!",
"s": 1
},
"LEVEL_DONE_14": {
"t": "Wau, takto rýchlo to nezvládol ani dráčik so siedmimi hlavami!",
"s": 1
},
"LEVEL_DONE_15": {
"t": "Hotovo! Teraz si zaslúžiš veľký úsmev do zrkadla!",
"s": 1
},
"WARMUP_01": {
"t": "Vyskoč trikrát ako zajíček! Hop, hop, hop!",
"s": 1
},
"WARMUP_02": {
"t": "Zatras sa ako mokrý psok!",
"s": 1
},
"WARMUP_03": {
"t": "Zarev ako lev, čo najhlasnejšie!",
"s": 1
},
"WARMUP_04": {
"t": "Natiahni sa vysoko ako žirafa!",
"s": 1
},
"WARMUP_05": {
"t": "Zamávaj rukami ako vtáčik krídlami!",
"s": 1
},
"WARMUP_06": {
"t": "Zamňaukaj ako ospalá mačička!",
"s": 1
},
"WARMUP_07": {
"t": "Zahraj sa na sochu, nehýb sa, kým napočítam do troch!",
"s": 1
},
"WARMUP_08": {
"t": "Pokrúž hlavou ako sova!",
"s": 1
},
"WARMUP_09": {
"t": "Zatlieskaj päťkrát a dupni nohou!",
"s": 1
},
"WARMUP_10": {
"t": "Urob žabku a raz poriadne vyskoč!",
"s": 1
},
"WARMUP_11": {
"t": "Zívni poriadne ako hroch, áááá!",
"s": 1
},
"WARMUP_12": {
"t": "Zavolaj Maminku, nech Ťa pošteklí!",
"s": 1
},
"FUNNY_WAKE_01": {
"t": "Vieš, čo robí ospalý slimák? Ide ešte pomalšie! Ale my budeme rýchle ako blesk.",
"s": 1
},
"FUNNY_WAKE_02": {
"t": "Aj medvede ráno zívajú takto: Ááááaaa! Skús to aj Ty!",
"s": 1
},
"FUNNY_WAKE_03": {
"t": "Tvoje pery si teraz oblečú úsmev, raz, dva, tri!",
"s": 1
},
"FUNNY_WAKE_04": {
"t": "Pssst, jednorožec mi povedal, že dnes bude veľmi dobrý deň.",
"s": 1
},
"FUNNY_WAKE_05": {
"t": "Zlá nálada, vypadni! Fuuu! Odfukneme ju spolu!",
"s": 1
},
"FUNNY_WAKE_06": {
"t": "Ja viem, čo pomôže: malá hádanka a veľký úsmev!",
"s": 1
},
"TRANS_01": {
"t": "Poďme ďalej, čaká nás nové dobrodružstvo!",
"s": 1
},
"TRANS_02": {
"t": "Si pripravená na ďalšiu hádanku?",
"s": 1
},
"TRANS_03": {
"t": "Nadýchni sa… a vydýchni… Ide sa na to!",
"s": 1
},
"TRANS_04": {
"t": "Drž sa, jednorožec nás odvezie do ďalšieho levelu!",
"s": 1
},
"TRANS_05": {
"t": "Ach, čo je toto? Nový level!",
"s": 1
},
"TRANS_06": {
"t": "Ešte kúsok a máš celé ráno vyhrané!",
"s": 1
},
"OUTRO_02": {
"t": "Dnes si nazbierala úplne všetky hviezdičky!",
"s": 1
},
"OUTRO_03": {
"t": "Tvoja nová nálepka je už v albume!",
"s": 1
},
"OUTRO_04": {
"t": "Teraz sa rýchlo obliecť, vyčistiť zuby a hurá do škôlky!",
"s": 1
},
"W_EN_UNICORN_Q": {
"t": "Unicorn?",
"s": 2
},
"W_EN_CAT_Q": {
"t": "Cat?",
"s": 2
},
"W_EN_DOG_Q": {
"t": "Dog?",
"s": 2
},
"W_EN_COW_Q": {
"t": "Cow?",
"s": 2
},
"W_EN_PIG_Q": {
"t": "Pig?",
"s": 2
},
"W_EN_HORSE_Q": {
"t": "Horse?",
"s": 2
},
"W_EN_SHEEP_Q": {
"t": "Sheep?",
"s": 2
},
"W_EN_HEN_Q": {
"t": "Hen?",
"s": 2
},
"W_EN_DUCK_Q": {
"t": "Duck?",
"s": 2
},
"W_EN_ELEPHANT_Q": {
"t": "Elephant?",
"s": 2
},
"W_EN_LION_Q": {
"t": "Lion?",
"s": 2
},
"W_EN_GIRAFFE_Q": {
"t": "Giraffe?",
"s": 2
},
"W_EN_FISH_Q": {
"t": "Fish?",
"s": 2
},
"W_EN_FROG_Q": {
"t": "Frog?",
"s": 2
},
"W_EN_RABBIT_Q": {
"t": "Rabbit?",
"s": 2
},
"W_EN_BEAR_Q": {
"t": "Bear?",
"s": 2
},
"W_EN_MOUSE_Q": {
"t": "Mouse?",
"s": 2
},
"W_EN_BUTTERFLY_Q": {
"t": "Butterfly?",
"s": 2
},
"W_EN_MONKEY_Q": {
"t": "Monkey?",
"s": 2
},
"W_EN_TIGER_Q": {
"t": "Tiger?",
"s": 2
},
"W_EN_ZEBRA_Q": {
"t": "Zebra?",
"s": 2
},
"W_EN_PENGUIN_Q": {
"t": "Penguin?",
"s": 2
},
"W_EN_OWL_Q": {
"t": "Owl?",
"s": 2
},
"W_EN_FOX_Q": {
"t": "Fox?",
"s": 2
},
"W_EN_SQUIRREL_Q": {
"t": "Squirrel?",
"s": 2
},
"W_EN_HEDGEHOG_Q": {
"t": "Hedgehog?",
"s": 2
},
"W_EN_TURTLE_Q": {
"t": "Turtle?",
"s": 2
},
"W_EN_SNAIL_Q": {
"t": "Snail?",
"s": 2
},
"W_EN_LADYBUG_Q": {
"t": "Ladybug?",
"s": 2
},
"W_EN_BEE_Q": {
"t": "Bee?",
"s": 2
},
"W_EN_SNAKE_Q": {
"t": "Snake?",
"s": 2
},
"W_EN_WOLF_Q": {
"t": "Wolf?",
"s": 2
},
"W_EN_DEER_Q": {
"t": "Deer?",
"s": 2
},
"W_EN_BAT_Q": {
"t": "Bat?",
"s": 2
},
"W_EN_EAGLE_Q": {
"t": "Eagle?",
"s": 2
},
"W_EN_HIPPO_Q": {
"t": "Hippo?",
"s": 2
},
"W_EN_CROCODILE_Q": {
"t": "Crocodile?",
"s": 2
},
"W_EN_DOLPHIN_Q": {
"t": "Dolphin?",
"s": 2
},
"W_EN_SHARK_Q": {
"t": "Shark?",
"s": 2
},
"W_EN_WHALE_Q": {
"t": "Whale?",
"s": 2
},
"W_EN_OCTOPUS_Q": {
"t": "Octopus?",
"s": 2
},
"W_EN_PARROT_Q": {
"t": "Parrot?",
"s": 2
},
"W_EN_KANGAROO_Q": {
"t": "Kangaroo?",
"s": 2
},
"W_EN_PANDA_Q": {
"t": "Panda?",
"s": 2
},
"W_EN_CAMEL_Q": {
"t": "Camel?",
"s": 2
},
"W_EN_FLAMINGO_Q": {
"t": "Flamingo?",
"s": 2
},
"W_EN_DINOSAUR_Q": {
"t": "Dinosaur?",
"s": 2
},
"W_EN_ROOSTER_Q": {
"t": "Rooster?",
"s": 2
},
"W_EN_GOAT_Q": {
"t": "Goat?",
"s": 2
},
"W_EN_DONKEY_Q": {
"t": "Donkey?",
"s": 2
},
"W_EN_UNICORN": {
"t": "unicorn",
"s": 2
},
"W_EN_CAT": {
"t": "cat",
"s": 2
},
"W_EN_DOG": {
"t": "dog",
"s": 2
},
"W_EN_COW": {
"t": "cow",
"s": 2
},
"W_EN_PIG": {
"t": "pig",
"s": 2
},
"W_EN_HORSE": {
"t": "horse",
"s": 2
},
"W_EN_SHEEP": {
"t": "sheep",
"s": 2
},
"W_EN_HEN": {
"t": "hen",
"s": 2
},
"W_EN_DUCK": {
"t": "duck",
"s": 2
},
"W_EN_ELEPHANT": {
"t": "elephant",
"s": 2
},
"W_EN_LION": {
"t": "lion",
"s": 2
},
"W_EN_GIRAFFE": {
"t": "giraffe",
"s": 2
},
"W_EN_FISH": {
"t": "fish",
"s": 2
},
"W_EN_FROG": {
"t": "frog",
"s": 2
},
"W_EN_RABBIT": {
"t": "rabbit",
"s": 2
},
"W_EN_BEAR": {
"t": "bear",
"s": 2
},
"W_EN_MOUSE": {
"t": "mouse",
"s": 2
},
"W_EN_BUTTERFLY": {
"t": "butterfly",
"s": 2
},
"W_EN_MONKEY": {
"t": "monkey",
"s": 2
},
"W_EN_TIGER": {
"t": "tiger",
"s": 2
},
"W_EN_ZEBRA": {
"t": "zebra",
"s": 2
},
"W_EN_PENGUIN": {
"t": "penguin",
"s": 2
},
"W_EN_OWL": {
"t": "owl",
"s": 2
},
"W_EN_FOX": {
"t": "fox",
"s": 2
},
"W_EN_SQUIRREL": {
"t": "squirrel",
"s": 2
},
"W_EN_HEDGEHOG": {
"t": "hedgehog",
"s": 2
},
"W_EN_TURTLE": {
"t": "turtle",
"s": 2
},
"W_EN_SNAIL": {
"t": "snail",
"s": 2
},
"W_EN_LADYBUG": {
"t": "ladybug",
"s": 2
},
"W_EN_BEE": {
"t": "bee",
"s": 2
},
"W_EN_SNAKE": {
"t": "snake",
"s": 2
},
"W_EN_WOLF": {
"t": "wolf",
"s": 2
},
"W_EN_DEER": {
"t": "deer",
"s": 2
},
"W_EN_BAT": {
"t": "bat",
"s": 2
},
"W_EN_EAGLE": {
"t": "eagle",
"s": 2
},
"W_EN_HIPPO": {
"t": "hippo",
"s": 2
},
"W_EN_CROCODILE": {
"t": "crocodile",
"s": 2
},
"W_EN_DOLPHIN": {
"t": "dolphin",
"s": 2
},
"W_EN_SHARK": {
"t": "shark",
"s": 2
},
"W_EN_WHALE": {
"t": "whale",
"s": 2
},
"W_EN_OCTOPUS": {
"t": "octopus",
"s": 2
},
"W_EN_PARROT": {
"t": "parrot",
"s": 2
},
"W_EN_KANGAROO": {
"t": "kangaroo",
"s": 2
},
"W_EN_PANDA": {
"t": "panda",
"s": 2
},
"W_EN_CAMEL": {
"t": "camel",
"s": 2
},
"W_EN_FLAMINGO": {
"t": "flamingo",
"s": 2
},
"W_EN_DINOSAUR": {
"t": "dinosaur",
"s": 2
},
"W_EN_ROOSTER": {
"t": "rooster",
"s": 2
},
"W_EN_GOAT": {
"t": "goat",
"s": 2
},
"W_EN_DONKEY": {
"t": "donkey",
"s": 2
},
"W_UNICORN": {
"t": "jednorožec",
"s": 2
},
"W_CAT": {
"t": "mačička",
"s": 2
},
"W_DOG": {
"t": "psok",
"s": 2
},
"W_COW": {
"t": "krava",
"s": 2
},
"W_PIG": {
"t": "prasiatko",
"s": 2
},
"W_HORSE": {
"t": "koník",
"s": 2
},
"W_SHEEP": {
"t": "ovečka",
"s": 2
},
"W_HEN": {
"t": "sliepka",
"s": 2
},
"W_DUCK": {
"t": "kačička",
"s": 2
},
"W_ELEPHANT": {
"t": "slon",
"s": 2
},
"W_LION": {
"t": "lev",
"s": 2
},
"W_GIRAFFE": {
"t": "žirafa",
"s": 2
},
"W_FISH": {
"t": "rybka",
"s": 2
},
"W_FROG": {
"t": "žabka",
"s": 2
},
"W_RABBIT": {
"t": "zajko",
"s": 2
},
"W_BEAR": {
"t": "medveď",
"s": 2
},
"W_MOUSE": {
"t": "myška",
"s": 2
},
"W_BUTTERFLY": {
"t": "motýľ",
"s": 2
},
"W_MONKEY": {
"t": "opica",
"s": 2
},
"W_TIGER": {
"t": "tiger",
"s": 2
},
"W_ZEBRA": {
"t": "zebra",
"s": 2
},
"W_PENGUIN": {
"t": "tučniak",
"s": 2
},
"W_OWL": {
"t": "sova",
"s": 2
},
"W_FOX": {
"t": "líška",
"s": 2
},
"W_SQUIRREL": {
"t": "veverička",
"s": 2
},
"W_HEDGEHOG": {
"t": "ježko",
"s": 2
},
"W_TURTLE": {
"t": "korytnačka",
"s": 2
},
"W_SNAIL": {
"t": "slimák",
"s": 2
},
"W_LADYBUG": {
"t": "lienka",
"s": 2
},
"W_BEE": {
"t": "včielka",
"s": 2
},
"W_SNAKE": {
"t": "had",
"s": 2
},
"W_WOLF": {
"t": "vlk",
"s": 2
},
"W_DEER": {
"t": "jeleň",
"s": 2
},
"W_BAT": {
"t": "netopier",
"s": 2
},
"W_EAGLE": {
"t": "orol",
"s": 2
},
"W_HIPPO": {
"t": "hroch",
"s": 2
},
"W_CROCODILE": {
"t": "krokodíl",
"s": 2
},
"W_DOLPHIN": {
"t": "delfín",
"s": 2
},
"W_SHARK": {
"t": "žralok",
"s": 2
},
"W_WHALE": {
"t": "veľryba",
"s": 2
},
"W_OCTOPUS": {
"t": "chobotnica",
"s": 2
},
"W_PARROT": {
"t": "papagáj",
"s": 2
},
"W_KANGAROO": {
"t": "klokan",
"s": 2
},
"W_PANDA": {
"t": "panda",
"s": 2
},
"W_CAMEL": {
"t": "ťava",
"s": 2
},
"W_FLAMINGO": {
"t": "plameniak",
"s": 2
},
"W_DINOSAUR": {
"t": "dinosaurus",
"s": 2
},
"W_ROOSTER": {
"t": "kohút",
"s": 2
},
"W_GOAT": {
"t": "kozička",
"s": 2
},
"W_DONKEY": {
"t": "oslík",
"s": 2
},
"W_HUMAN": {
"t": "dieťatko",
"s": 2
},
"W_CERVENA_CIAPOCKA_Q": {
"t": "Červená čiapočka?",
"s": 3
},
"W_VLK_Q": {
"t": "Vlk?",
"s": 3
},
"W_TRI_PRASIATKA_Q": {
"t": "Tri prasiatka?",
"s": 3
},
"W_JEZIBABA_Q": {
"t": "Ježibaba?",
"s": 3
},
"W_ZLATA_RYBKA_Q": {
"t": "Zlatá rybka?",
"s": 3
},
"W_DRAK_Q": {
"t": "Sedemhlavý drak?",
"s": 3
},
"W_POPOLUSKA_Q": {
"t": "Popoluška?",
"s": 3
},
"W_SNEHULIENKA_Q": {
"t": "Snehulienka?",
"s": 3
},
"W_TRPASLIK_Q": {
"t": "Trpaslík?",
"s": 3
},
"W_JANKO_HRASKO_Q": {
"t": "Janko Hraško?",
"s": 3
},
"W_JANKO_MARIENKA_Q": {
"t": "Janko a Marienka?",
"s": 3
},
"W_KOCUR_Q": {
"t": "Kocúr v čižmách?",
"s": 3
},
"W_PINOKIO_Q": {
"t": "Pinokio?",
"s": 3
},
"W_ZABI_KRAL_Q": {
"t": "Žabí kráľ?",
"s": 3
},
"W_RUZENKA_Q": {
"t": "Šípková Ruženka?",
"s": 3
},
"W_PRINCEZNA_HRASOK_Q": {
"t": "Princezná na hrášku?",
"s": 3
},
"W_ZLATOVLASKA_Q": {
"t": "Zlatovláska?",
"s": 3
},
"W_MARUSKA_Q": {
"t": "Maruška?",
"s": 3
},
"W_VODNIK_Q": {
"t": "Vodník?",
"s": 3
},
"W_SNEHOVA_KRALOVNA_Q": {
"t": "Snehová kráľovná?",
"s": 3
},
"W_CERVENA_CIAPOCKA": {
"t": "Červená čiapočka",
"s": 3
},
"W_VLK": {
"t": "Vlk",
"s": 3
},
"W_TRI_PRASIATKA": {
"t": "Tri prasiatka",
"s": 3
},
"W_JEZIBABA": {
"t": "Ježibaba",
"s": 3
},
"W_ZLATA_RYBKA": {
"t": "Zlatá rybka",
"s": 3
},
"W_DRAK": {
"t": "Sedemhlavý drak",
"s": 3
},
"W_POPOLUSKA": {
"t": "Popoluška",
"s": 3
},
"W_SNEHULIENKA": {
"t": "Snehulienka",
"s": 3
},
"W_TRPASLIK": {
"t": "Trpaslík",
"s": 3
},
"W_JANKO_HRASKO": {
"t": "Janko Hraško",
"s": 3
},
"W_JANKO_MARIENKA": {
"t": "Janko a Marienka",
"s": 3
},
"W_KOCUR": {
"t": "Kocúr v čižmách",
"s": 3
},
"W_PINOKIO": {
"t": "Pinokio",
"s": 3
},
"W_ZABI_KRAL": {
"t": "Žabí kráľ",
"s": 3
},
"W_RUZENKA": {
"t": "Šípková Ruženka",
"s": 3
},
"W_PRINCEZNA_HRASOK": {
"t": "Princezná na hrášku",
"s": 3
},
"W_ZLATOVLASKA": {
"t": "Zlatovláska",
"s": 3
},
"W_MARUSKA": {
"t": "Maruška",
"s": 3
},
"W_VODNIK": {
"t": "Vodník",
"s": 3
},
"W_SNEHOVA_KRALOVNA": {
"t": "Snehová kráľovná",
"s": 3
},
"W_NUM_1_Q": {
"t": "jeden?",
"s": 3
},
"W_NUM_2_Q": {
"t": "dva?",
"s": 3
},
"W_NUM_3_Q": {
"t": "tri?",
"s": 3
},
"W_NUM_4_Q": {
"t": "štyri?",
"s": 3
},
"W_NUM_5_Q": {
"t": "päť?",
"s": 3
},
"W_NUM_6_Q": {
"t": "šesť?",
"s": 3
},
"W_NUM_7_Q": {
"t": "sedem?",
"s": 3
},
"W_NUM_8_Q": {
"t": "osem?",
"s": 3
},
"W_NUM_9_Q": {
"t": "deväť?",
"s": 3
},
"W_NUM_10_Q": {
"t": "desať?",
"s": 3
},
"W_NUM_1": {
"t": "jeden",
"s": 3
},
"W_NUM_2": {
"t": "dva",
"s": 3
},
"W_NUM_3": {
"t": "tri",
"s": 3
},
"W_NUM_4": {
"t": "štyri",
"s": 3
},
"W_NUM_5": {
"t": "päť",
"s": 3
},
"W_NUM_6": {
"t": "šesť",
"s": 3
},
"W_NUM_7": {
"t": "sedem",
"s": 3
},
"W_NUM_8": {
"t": "osem",
"s": 3
},
"W_NUM_9": {
"t": "deväť",
"s": 3
},
"W_NUM_10": {
"t": "desať",
"s": 3
},
"W_COL_RED_Q": {
"t": "červený?",
"s": 3
},
"W_COL_BLUE_Q": {
"t": "modrý?",
"s": 3
},
"W_COL_YELLOW_Q": {
"t": "žltý?",
"s": 3
},
"W_COL_GREEN_Q": {
"t": "zelený?",
"s": 3
},
"W_COL_ORANGE_Q": {
"t": "oranžový?",
"s": 3
},
"W_COL_PURPLE_Q": {
"t": "fialový?",
"s": 3
},
"W_COL_PINK_Q": {
"t": "ružový?",
"s": 3
},
"W_COL_WHITE_Q": {
"t": "biely?",
"s": 3
},
"W_COL_BLACK_Q": {
"t": "čierny?",
"s": 3
},
"W_COL_BROWN_Q": {
"t": "hnedý?",
"s": 3
},
"W_COL_GREY_Q": {
"t": "sivý?",
"s": 3
},
"W_COL_LIGHTBLUE_Q": {
"t": "svetlomodrý?",
"s": 3
},
"W_SHP_CIRCLE_Q": {
"t": "kruh?",
"s": 3
},
"W_SHP_SQUARE_Q": {
"t": "štvorec?",
"s": 3
},
"W_SHP_TRIANGLE_Q": {
"t": "trojuholník?",
"s": 3
},
"W_SHP_HEART_Q": {
"t": "srdiečko?",
"s": 3
},
"W_SHP_STAR_Q": {
"t": "hviezda?",
"s": 3
},
"W_SHP_RECTANGLE_Q": {
"t": "obdĺžnik?",
"s": 3
},
"W_SHP_OVAL_Q": {
"t": "ovál?",
"s": 3
},
"W_SHP_MOON_Q": {
"t": "polmesiac?",
"s": 3
},
"W_SHP_DIAMOND_Q": {
"t": "kosoštvorec?",
"s": 3
},
"W_SHP_HEXAGON_Q": {
"t": "šesťuholník?",
"s": 3
},
"FACT_UNICORN": {
"t": "Jednorožec žije iba v rozprávkach a má jeden roh.",
"s": 4
},
"FACT_CAT": {
"t": "Mačička v tme vidí lepšie ako my.",
"s": 4
},
"FACT_DOG": {
"t": "Psok cíti voňavky omnoho lepšie ako človek.",
"s": 4
},
"FACT_COW": {
"t": "Krava nám dáva mlieko.",
"s": 4
},
"FACT_PIG": {
"t": "Prasiatko sa váľa v blate, aby sa ochladilo.",
"s": 4
},
"FACT_HORSE": {
"t": "Koník vie spať aj postojačky.",
"s": 4
},
"FACT_SHEEP": {
"t": "Z vlny ovečky sa robia teplé svetre.",
"s": 4
},
"FACT_HEN": {
"t": "Sliepka znáša vajíčka.",
"s": 4
},
"FACT_DUCK": {
"t": "Kačička má perie, ktoré nepremokne.",
"s": 4
},
"FACT_ELEPHANT": {
"t": "Slon pije vodu pomocou chobota.",
"s": 4
},
"FACT_LION": {
"t": "Lev je kráľ zvierat a cez deň veľa spinká.",
"s": 4
},
"FACT_GIRAFFE": {
"t": "Žirafa je vyššia ako dvaja Tatinkovia postavení na sebe.",
"s": 4
},
"FACT_FISH": {
"t": "Rybka dýcha pod vodou žiabrami.",
"s": 4
},
"FACT_FROG": {
"t": "Žabka bola najprv malý žubrienok.",
"s": 4
},
"FACT_RABBIT": {
"t": "Zajko má dlhé uši, aby dobre počul.",
"s": 4
},
"FACT_BEAR": {
"t": "Medveď celú zimu spí v brlohu.",
"s": 4
},
"FACT_MOUSE": {
"t": "Myška sa zmestí aj do maličkej dierky.",
"s": 4
},
"FACT_BUTTERFLY": {
"t": "Motýľ bol najprv húsenica.",
"s": 4
},
"FACT_MONKEY": {
"t": "Niektoré opice sa vedia držať chvostom ako piatou rukou.",
"s": 4
},
"FACT_TIGER": {
"t": "Každý tiger má pásiky trochu inak.",
"s": 4
},
"FACT_ZEBRA": {
"t": "Zebra vyzerá ako koník v pyžame.",
"s": 4
},
"FACT_PENGUIN": {
"t": "Tučniak nevie lietať, ale výborne pláva.",
"s": 4
},
"FACT_OWL": {
"t": "Sova vie otočiť hlavu skoro úplne dozadu.",
"s": 4
},
"FACT_FOX": {
"t": "Líška sa v zime prikrýva svojím huňatým chvostom.",
"s": 4
},
"FACT_SQUIRREL": {
"t": "Veverička si na zimu schováva oriešky.",
"s": 4
},
"FACT_HEDGEHOG": {
"t": "Ježko má na chrbte tisíce pichliačov.",
"s": 4
},
"FACT_TURTLE": {
"t": "Korytnačka nosí svoj domček stále na chrbte.",
"s": 4
},
"FACT_SNAIL": {
"t": "Slimák nosí ulitu ako domček.",
"s": 4
},
"FACT_LADYBUG": {
"t": "Lienka má na krídlach čierne bodky.",
"s": 4
},
"FACT_BEE": {
"t": "Včielka robí med.",
"s": 4
},
"FACT_SNAKE": {
"t": "Had nemá nohy, a predsa sa rýchlo pohybuje.",
"s": 4
},
"FACT_WOLF": {
"t": "Vlky žijú v skupine, ktorá sa volá svorka.",
"s": 4
},
"FACT_DEER": {
"t": "Jeleňovi každý rok narastú nové parohy.",
"s": 4
},
"FACT_BAT": {
"t": "Netopier spí dolu hlavou a lieta v noci.",
"s": 4
},
"FACT_EAGLE": {
"t": "Orol z výšky uvidí aj maličkú myšku.",
"s": 4
},
"FACT_HIPPO": {
"t": "Hroch je celý deň vo vode, aby mu nebolo horúco.",
"s": 4
},
"FACT_CROCODILE": {
"t": "Krokodíl nevie vyplaziť jazyk.",
"s": 4
},
"FACT_DOLPHIN": {
"t": "Delfíny sa rozprávajú pískaním.",
"s": 4
},
"FACT_SHARK": {
"t": "Žralokovi stále rastú nové zuby.",
"s": 4
},
"FACT_WHALE": {
"t": "Veľryba je najväčšie zviera na svete.",
"s": 4
},
"FACT_OCTOPUS": {
"t": "Chobotnica má osem chápadiel.",
"s": 4
},
"FACT_PARROT": {
"t": "Papagáj vie zopakovať, čo mu povieš.",
"s": 4
},
"FACT_KANGAROO": {
"t": "Klokan nosí mláďa vo vrecku na brušku.",
"s": 4
},
"FACT_PANDA": {
"t": "Panda je skoro celý deň bambus.",
"s": 4
},
"FACT_CAMEL": {
"t": "Ťava vydrží dlho bez vody.",
"s": 4
},
"FACT_FLAMINGO": {
"t": "Plameniak je ružový od jedla, ktoré je.",
"s": 4
},
"FACT_DINOSAUR": {
"t": "Dinosaury žili dávno, dávno pred ľuďmi.",
"s": 4
},
"FACT_ROOSTER": {
"t": "Kohút ráno budí celý dvor.",
"s": 4
},
"FACT_GOAT": {
"t": "Kozička vie liezť po skalách.",
"s": 4
},
"FACT_DONKEY": {
"t": "Oslík unesie ťažký náklad.",
"s": 4
},
"FACT_TRACK_CAT": {
"t": "Mačička chodí potichu, lebo pazúriky schová do labky.",
"s": 4
},
"FACT_TRACK_DOG": {
"t": "Psok má v stope pazúriky, mačička nie.",
"s": 4
},
"FACT_TRACK_DUCK": {
"t": "Kačička má medzi prstami blanu ako plavecké žabky.",
"s": 4
},
"FACT_TRACK_HEN": {
"t": "Vtáčia stopa vyzerá ako malá šípka.",
"s": 4
},
"FACT_TRACK_HUMAN": {
"t": "Toto je stopa človeka, možno aj Tvoja!",
"s": 4
},
"FACT_TRACK_BEAR": {
"t": "Medveď má v stope päť prstov ako človek.",
"s": 4
},
"FACT_TRACK_HORSE": {
"t": "Koník má na kopyte podkovu ako topánku.",
"s": 4
},
"FACT_TRACK_COW": {
"t": "Krava má kopyto rozdelené na dve časti.",
"s": 4
},
"FACT_TRACK_DEER": {
"t": "Jeleň a srnka majú stopu ako srdiečko.",
"s": 4
},
"FACT_TRACK_RABBIT": {
"t": "Zajko skáče, preto sú jeho dlhé zadné labky vpredu.",
"s": 4
},
"FACT_TRACK_SNAKE": {
"t": "Had nemá nohy, takže necháva vlnovku.",
"s": 4
},
"FACT_TRACK_ELEPHANT": {
"t": "Slon má stopu veľkú ako tanier.",
"s": 4
},
"FACT_TRACK_MOUSE": {
"t": "Myška ťahá po snehu chvostík.",
"s": 4
},
"FACT_TRACK_FOX": {
"t": "Líška kladie labky presne za seba ako modelka.",
"s": 4
},
"FACT_TRACK_HEDGEHOG": {
"t": "Ježko má labky skoro ako maličké ručičky.",
"s": 4
},
"FACT_TRACK_DINOSAUR": {
"t": "Aj dinosaury nechali stopy, ktoré nájdeme dodnes v kameňoch!",
"s": 4
},
"FACT_TALE_CERVENA_CIAPOCKA": {
"t": "Nesie babičke košík cez les.",
"s": 4
},
"FACT_TALE_VLK": {
"t": "Vlk sa prezliekol za babičku, ale čiapočku neoklamal.",
"s": 4
},
"FACT_TALE_TRI_PRASIATKA": {
"t": "Najlepší domček bol ten z tehiel.",
"s": 4
},
"FACT_TALE_JEZIBABA": {
"t": "Ježibaba bývala v perníkovej chalúpke.",
"s": 4
},
"FACT_TALE_ZLATA_RYBKA": {
"t": "Zlatá rybka vie splniť tri želania.",
"s": 4
},
"FACT_TALE_DRAK": {
"t": "Drak má v slovenskej rozprávke až sedem hláv.",
"s": 4
},
"FACT_TALE_POPOLUSKA": {
"t": "Na plese stratila sklenenú črievičku.",
"s": 4
},
"FACT_TALE_SNEHULIENKA": {
"t": "Bývala so siedmimi trpaslíkmi v lese.",
"s": 4
},
"FACT_TALE_TRPASLIK": {
"t": "Trpaslíci pracujú v bani a hľadajú drahé kamene.",
"s": 4
},
"FACT_TALE_JANKO_HRASKO": {
"t": "Bol malý ako hrášok, ale veľmi silný.",
"s": 4
},
"FACT_TALE_JANKO_MARIENKA": {
"t": "Našli v lese chalúpku z perníka.",
"s": 4
},
"FACT_TALE_KOCUR": {
"t": "Múdry kocúr pomohol svojmu pánovi stať sa princom.",
"s": 4
},
"FACT_TALE_PINOKIO": {
"t": "Keď klamal, narastal mu nos.",
"s": 4
},
"FACT_TALE_ZABI_KRAL": {
"t": "Zo žabky sa nakoniec stal princ.",
"s": 4
},
"FACT_TALE_RUZENKA": {
"t": "Spala celých sto rokov.",
"s": 4
},
"FACT_TALE_PRINCEZNA_HRASOK": {
"t": "Pocítila hrášok aj cez mnoho perín.",
"s": 4
},
"FACT_TALE_ZLATOVLASKA": {
"t": "Mala vlasy ako zo zlata.",
"s": 4
},
"FACT_TALE_MARUSKA": {
"t": "Dvanásť mesiačikov jej uprostred zimy dalo jahody.",
"s": 4
},
"FACT_TALE_VODNIK": {
"t": "Vodník býva v rybníku pod vodou.",
"s": 4
},
"FACT_TALE_SNEHOVA_KRALOVNA": {
"t": "Býva v paláci z ľadu ďaleko na severe.",
"s": 4
},
"SND_COW": {
"t": "Búúú",
"s": 5
},
"SND_DOG": {
"t": "Hav hav!",
"s": 5
},
"SND_CAT": {
"t": "Mňau",
"s": 5
},
"SND_DUCK": {
"t": "Kač kač kač",
"s": 5
},
"SND_PIG": {
"t": "Chro chro",
"s": 5
},
"SND_SHEEP": {
"t": "Béééé",
"s": 5
},
"SND_ROOSTER": {
"t": "Kikirikí!",
"s": 5
},
"SND_HEN": {
"t": "Kot kot kodák",
"s": 5
},
"SND_HORSE": {
"t": "Ihaháá (erdžanie)",
"s": 5
},
"SND_GOAT": {
"t": "Méééé",
"s": 5
},
"SND_FROG": {
"t": "Kvák kvák",
"s": 5
},
"SND_BEE": {
"t": "Bzzzzz",
"s": 5
},
"SND_LION": {
"t": "Ŕŕŕŕaaa (rev)",
"s": 5
},
"SND_OWL": {
"t": "Hú hú",
"s": 5
},
"SND_SNAKE": {
"t": "Ssssss",
"s": 5
},
"SND_MOUSE": {
"t": "Pí pí pí",
"s": 5
},
"SND_WOLF": {
"t": "Áúúúú",
"s": 5
},
"SND_DONKEY": {
"t": "Í á, í á",
"s": 5
},
"SND_ELEPHANT": {
"t": "Túúú (trúbenie chobotom)",
"s": 5
},
"SND_MONKEY": {
"t": "U u a a!",
"s": 5
}
};
// @@LINES-END

return { ANIMALS, TRACKS, TALES, BONUS_BY_DAY, BONUS, BONUS_SKIP_AFTER, COUNT_THINGS, SOUNDS, COLORS, SHAPES, COMBOS,
         PHRASES, WARMUPS, PHRASE_FX, LEVELS, DEFAULT_SETTINGS, LINES, SEED_SALT };
})();
