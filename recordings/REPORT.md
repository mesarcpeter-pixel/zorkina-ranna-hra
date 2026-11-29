# Report spracovania nahrávok

Model Whisper: `medium`, ticho ≥ 1.0 s pri -35 dB. Veľkosť `hlasy.js`: 6.38 MB.

## Súhrn

| Sedenie | Viet | Priradené | Isté | Neisté (< 70 %) | Chýba |
| --- | --- | --- | --- | --- | --- |
| 1 | 136 | 136 | 135 | 1 | 0 |
| 2 | 151 | 149 | 131 | 18 | 2 |
| 3 | 82 | 80 | 70 | 10 | 2 |
| 4 | 86 | 86 | 86 | 0 | 0 |
| 5 | 20 | 20 | 4 | 16 | 0 |

## Súbory (v poradí nahrávania)

| Súbor | Dĺžka | Kúskov | Priradených | Od | Po |
| --- | --- | --- | --- | --- | --- |
| 29.mp3 | 11.5 min | 145 | 137 | `INTRO_01` | `W_EN_UNICORN_Q` |
| 29. 11. 2026 18.55.m4a | 5.1 min | 135 | 149 | `W_EN_UNICORN_Q` | `W_DONKEY` |
| 29. 11. 2026 19.00.m4a | 3.4 min | 74 | 80 | `W_CERVENA_CIAPOCKA_Q` | `W_SHP_HEXAGON_Q` |
| 29. 11. 2026 19.04.m4a | 7.3 min | 88 | 86 | `FACT_UNICORN` | `FACT_TALE_SNEHOVA_KRALOVNA` |
| 29. 11. 2026 19.11.m4a | 1.5 min | 20 | 20 | `SND_COW` | `SND_MONKEY` |

## Chýbajúce vety v nahratých sedeniach (4)

- `W_EN_COW` (S2): cow
- `W_HUMAN` (S2): dieťatko
- `W_NUM_1_Q` (S3): jeden?
- `W_COL_GREY_Q` (S3): sivý?

## Neisté priradenia (45)

Treba prepočuť vo `voices.html`.

| ID | Očakávaný text | Whisper počul | Podobnosť | Spôsob |
| --- | --- | --- | --- | --- |
| `SAY_IS` | je… | Yeeeah? | 33 % | text |
| `W_EN_PIG_Q` | Pig? | Big? | 67 % | text |
| `W_EN_SHEEP_Q` | Sheep? | Feeep! | 67 % | text |
| `W_EN_HEN_Q` | Hen? | N? | 50 % | text |
| `W_EN_BEE_Q` | Bee? | B? | 50 % | text |
| `W_EN_PARROT_Q` | Parrot? | Barret? | 67 % | text |
| `W_EN_CAMEL_Q` | Camel? | Cable | 60 % | text |
| `W_EN_PIG` | pig | PIK! | 67 % | text |
| `W_EN_HORSE` | horse | Horc. | 63 % | delené |
| `W_EN_SHEEP` | sheep | Šíp. | 63 % | delené |
| `W_EN_OWL` | owl | Úl. | 57 % | text |
| `W_EN_BEE` | bee | B. | 50 % | text |
| `W_EN_BAT` | bat | Bet. | 67 % | text |
| `W_EN_CAMEL` | camel | Kámo! | 60 % | text |
| `W_EN_GOAT` | goat | Gold. | 50 % | text |
| `W_EN_DONKEY` | donkey | Dankí. | 55 % | text |
| `W_SNAIL` | slimák | Slobok! | 50 % | text |
| `W_SNAKE` | had | Hat! | 67 % | text |
| `W_WOLF` | vlk | Vok! | 67 % | text |
| `W_NUM_5_Q` | päť? | Peč? | 33 % | text |
| `W_NUM_8_Q` | osem? | Awesome! | 36 % | text |
| `W_NUM_10_Q` | desať? | Kej sač? | 50 % | text |
| `W_NUM_2` | dva | Dovahujem. | 50 % | text |
| `W_NUM_5` | päť | Peč. | 33 % | text |
| `W_NUM_8` | osem | Awesome! | 36 % | text |
| `W_NUM_9` | deväť | Ďaveč. | 40 % | text |
| `W_COL_WHITE_Q` | biely? | Biali? | 62 % | text |
| `W_COL_BROWN_Q` | hnedý? | Aňa dí... | 40 % | text |
| `W_SHP_STAR_Q` | hviezda? | Riesda? | 62 % | text |
| `SND_COW` | Búúú | Zvuk. | 25 % | poradie |
| `SND_DOG` | Hav hav! | VUS, VUS, VUS, VUS | 27 % | poradie |
| `SND_CAT` | Mňau | Mňáááááá. | 50 % | poradie |
| `SND_PIG` | Chro chro | – | 0 % | poradie |
| `SND_ROOSTER` | Kikirikí! | Kukuruku! | 50 % | poradie |
| `SND_HEN` | Kot kot kodák | – | 0 % | poradie |
| `SND_HORSE` | Ihaháá (erdžanie) | Ďakujem! | 15 % | poradie |
| `SND_FROG` | Kvák kvák | Máto. Poň. | 24 % | poradie |
| `SND_BEE` | Bzzzzz | Brrrrrrrr | 13 % | poradie |
| `SND_LION` | Ŕŕŕŕaaa (rev) | – | 0 % | poradie |
| `SND_OWL` | Hú hú | – | 0 % | poradie |
| `SND_SNAKE` | Ssssss | ZZZZZZZZZZZZZZZZZZZZZ | 0 % | poradie |
| `SND_MOUSE` | Pí pí pí | Pipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipe | 16 % | poradie |
| `SND_WOLF` | Áúúúú | Boohoo! | 0 % | poradie |
| `SND_ELEPHANT` | Túúú (trúbenie chobotom) | More To sous | 25 % | poradie |
| `SND_MONKEY` | U u a a! | Uhuhuhuru huh, hua | 42 % | poradie |

## Kúsky navyše, ktoré nič nepriradilo (1)

- 29. 11. 2026 18.55.m4a @ 109.7 s: „Kau!“

## Zahodené pokusy pred „znova“ (0)

Žiadne.

## Zatiaľ nenahraté sedenia

0 viet zo sedení –; hra ich zatiaľ číta syntetickým hlasom.

## Všetky priradenia

| # | ID | Whisper počul | Podobnosť | Súbor @ s |
| --- | --- | --- | --- | --- |
| 1 | `INTRO_01` | Zorka, dobré ráno, tu je Tatinko. S maminkou sme pretiaľ vymysleli túto hru, aby sa ráno vstávalo s úsmevom a vždy sme sa ráno niečo nové naučili. Najprv mi povedz, ako sa máš? | 99 % | 29.mp3 @ 1.6 |
| 2 | `REMIND_MOOD` | Ďukni na smailíka ako sa dneš máš. | 94 % | 29.mp3 @ 16.4 |
| 3 | `MOOD_GOOD` | Máš sa skvele, to je výborne. Určite budeš mať rovnako dobrý celý deň. Poďme sa spolu niečo naučiť. | 100 % | 29.mp3 @ 21.6 |
| 4 | `MOOD_MEH` | Nie máš sa úplne skvele. Takto poďme zmeniť malovou hrou. | 95 % | 29.mp3 @ 30.7 |
| 5 | `READY_Q` | Si pripravedl? | 85 % | 29.mp3 @ 37.7 |
| 6 | `READY_YES` | Super! I je sanáto! | 86 % | 29.mp3 @ 40.2 |
| 7 | `READY_AGAIN` | A teraz si už pripravedá. | 96 % | 29.mp3 @ 44.2 |
| 8 | `READY_FORCE` | Vidím, že si ešte ospala. Tak ťa zubudi prvá hádanka. | 98 % | 29.mp3 @ 47.7 |
| 9 | `L1_INTRO` | Prvý level bude najsprávne zvieratko. Začneme rostvičkou. | 94 % | 29.mp3 @ 54.5 |
| 10 | `L1_DONE` | Wow! Takto dobre to ešte nikto nikdy nezvládol. | 88 % | 29.mp3 @ 61.5 |
| 11 | `L2_INTRO` | Druhy level. Zvieratka sa tu v noci prechádzali a nechali z tobí v snehu. Uhádneš, kto tu bol? | 96 % | 29.mp3 @ 68.1 |
| 12 | `L2_DONE` | Si skutočná lesná detektívka. Ani lesník by to nevedel lepšie. | 100 % | 29.mp3 @ 77.4 |
| 13 | `L3_INTRO` | 3. Level. Otvárame veľkú rozprávkovú knihu. Nájdeš rozprávkové postavy? | 99 % | 29.mp3 @ 84.1 |
| 14 | `L3_DONE` | Poznáš všetky rozprávky. Pečer si jedno z nich prečítame. | 96 % | 29.mp3 @ 92.6 |
| 15 | `B_INTRO_COUNT` | Bonusové kolo, dnes budeme počítať, ukáž aké má šikovné prstíky. | 99 % | 29.mp3 @ 99.2 |
| 16 | `B_INTRO_SOUND` | Bonusové kolo, zvieratka sa schovali a ozvali sa, kto to tak robí. | 100 % | 29.mp3 @ 105.7 |
| 17 | `B_INTRO_COLOR` | Bonusové kolo, dnes je na oblohe plnofarebných palónikov. | 97 % | 29.mp3 @ 114.0 |
| 18 | `B_DONE` | Bonus hotový, si úplná jednotka. | 100 % | 29.mp3 @ 120.8 |
| 19 | `TIME_UP` | Ty si ale už úplne prebudená, ideme na záver. | 100 % | 29.mp3 @ 126.3 |
| 20 | `STREAK_5` | Už peď rand za sebou, si ranná šampiónka. | 94 % | 29.mp3 @ 132.1 |
| 21 | `ALBUM_FULL` | Celá strana albumu je plná, tu je tvoja tajná nálepka, zlatý jednorožec. | 100 % | 29.mp3 @ 138.2 |
| 22 | `OUTRO_01` | Zorka, ty si asi to najmudrejšie dieťa na svete. Dnes budeš mať úžasný deň a nezabudni. Zajta ráno sa vidíme opäť. Pekný deň. | 100 % | 29.mp3 @ 147.0 |
| 23 | `Q_ANIMAL` | Ktoré zvieratko je? | 100 % | 29.mp3 @ 159.1 |
| 24 | `Q_TRACK_WHO` | Kto nechal túto stopu? | 100 % | 29.mp3 @ 163.9 |
| 25 | `Q_TRACK_WHICH` | Toto je... | 100 % | 29.mp3 @ 167.4 |
| 26 | `Q_TRACK_WHICH_2` | Ktorá stopa patrí tomuto zvieratku? | 100 % | 29.mp3 @ 171.4 |
| 27 | `Q_TALE` | Kto je? | 100 % | 29.mp3 @ 175.8 |
| 28 | `Q_COUNT` | Spocítaj, koľko ich tu je. | 100 % | 29.mp3 @ 179.5 |
| 29 | `Q_NUMBER` | Ďukni na číslo. | 97 % | 29.mp3 @ 183.6 |
| 30 | `Q_MORE` | Je ich viac. | 90 % | 29.mp3 @ 187.3 |
| 31 | `Q_SOUND` | Kto robí takýto zvuk? | 100 % | 29.mp3 @ 190.5 |
| 32 | `Q_COLOR` | Ktorý balónik je? | 100 % | 29.mp3 @ 194.2 |
| 33 | `Q_SHAPE` | Ktorý tvary je? | 100 % | 29.mp3 @ 198.2 |
| 34 | `SAY_THATS` | To je... | 100 % | 29.mp3 @ 202.8 |
| 35 | `SAY_YES` | Áno! | 100 % | 29.mp3 @ 205.8 |
| 36 | `SAY_IS` | Yeeeah? | 33 % | 29.mp3 @ 208.3 |
| 37 | `SAY_NUMBER` | Spravde. Číslo? | 92 % | 29.mp3 @ 211.7 |
| 38 | `FACT_PREFIX` | Vedel asi, že... | 92 % | 29.mp3 @ 216.5 |
| 39 | `Q_COMBO_1` | Ďúkní na červené srdiečko. | 96 % | 29.mp3 @ 220.7 |
| 40 | `Q_COMBO_2` | Ďukni na žoltú hviezdu. | 93 % | 29.mp3 @ 225.1 |
| 41 | `Q_COMBO_3` | Tukni na modrý kruh. | 100 % | 29.mp3 @ 229.0 |
| 42 | `Q_COMBO_4` | Ďukni na zelený trojuholník. | 96 % | 29.mp3 @ 232.2 |
| 43 | `Q_COMBO_5` | Tukni na fiálový štvorec. | 100 % | 29.mp3 @ 236.7 |
| 44 | `Q_COMBO_6` | Ďukni na oranžový ovál. | 98 % | 29.mp3 @ 240.6 |
| 45 | `Q_COMBO_7` | Ďukni na ružové srdiečko. | 96 % | 29.mp3 @ 244.5 |
| 46 | `Q_COMBO_8` | Ďukni na bielý pol mesiac. | 94 % | 29.mp3 @ 248.4 |
| 47 | `CD_3` | 3 | 100 % | 29.mp3 @ 252.2 |
| 48 | `CD_2` | Dvá... | 100 % | 29.mp3 @ 255.2 |
| 49 | `CD_1` | Jeden... | 100 % | 29.mp3 @ 258.5 |
| 50 | `CD_GO` | teraz. | 100 % | 29.mp3 @ 262.1 |
| 51 | `OK_01` | Si veľmi šikovná, Zorka. | 100 % | 29.mp3 @ 265.2 |
| 52 | `OK_02` | Výborne! | 100 % | 29.mp3 @ 268.9 |
| 53 | `OK_03` | Presne tak. | 100 % | 29.mp3 @ 271.8 |
| 54 | `OK_04` | Paráda Zorka. | 100 % | 29.mp3 @ 275.3 |
| 55 | `OK_05` | Búm, tarah vilá si to. | 86 % | 29.mp3 @ 278.4 |
| 56 | `OK_06` | Wow, to bolo rýchle. | 89 % | 29.mp3 @ 282.2 |
| 57 | `OK_07` | Ty si ale múdra hlavnka. | 98 % | 29.mp3 @ 286.4 |
| 58 | `OK_08` | Správne, daj si so mnou peť. | 96 % | 29.mp3 @ 289.8 |
| 59 | `OK_09` | Áno, áno, áno. | 100 % | 29.mp3 @ 293.6 |
| 60 | `OK_10` | Bravo! | 100 % | 29.mp3 @ 297.0 |
| 61 | `OK_11` | Si hviezda. | 100 % | 29.mp3 @ 300.0 |
| 62 | `OK_12` | Hurá, máš to. | 100 % | 29.mp3 @ 302.5 |
| 63 | `OK_13` | Tlieskám, tlieskám! | 100 % | 29.mp3 @ 306.8 |
| 64 | `OK_14` | To je moja šikulka. | 100 % | 29.mp3 @ 311.2 |
| 65 | `OK_15` | Jeej, správda! | 78 % | 29.mp3 @ 314.3 |
| 66 | `OK_16` | Áko blesk! | 100 % | 29.mp3 @ 318.6 |
| 67 | `OK_17` | Tyúk a hotovo! | 96 % | 29.mp3 @ 321.8 |
| 68 | `OK_18` | si rýchlejšia ako zajko. | 100 % | 29.mp3 @ 326.0 |
| 69 | `OK_19` | Tvoja hlavka dnes ide na plné obrádzky. | 96 % | 29.mp3 @ 330.3 |
| 70 | `OK_20` | Super, len tak ďalej. | 100 % | 29.mp3 @ 334.7 |
| 71 | `OK_21` | Ani múdra sova by to nevedela lepšie. | 100 % | 29.mp3 @ 338.8 |
| 72 | `OK_22` | Ja by som sa pritom zapotil, ale ty to dáš hneď. | 97 % | 29.mp3 @ 343.3 |
| 73 | `OK_23` | Toto by nevedel ani dinosaurus so zavretými očami. | 100 % | 29.mp3 @ 349.0 |
| 74 | `OK_24` | Uhádla by si to, aj keby som to schoval pod perinku. | 100 % | 29.mp3 @ 354.5 |
| 75 | `OK_25` | Zvieratka ti teraz potichu tleskajú lapkami. | 97 % | 29.mp3 @ 360.0 |
| 76 | `OK_26` | Tak toto musím povedať tatinkovi. Ach, veď to som ja. | 100 % | 29.mp3 @ 364.9 |
| 77 | `OK_27` | Tvoj mozog je dnes rýchlejší ako raňajky na stole. | 100 % | 29.mp3 @ 371.2 |
| 78 | `OK_28` | Až mi od radosti odletela čiapka. | 90 % | 29.mp3 @ 377.3 |
| 79 | `OK_29` | Wow! A jednorožec sa od úžasu zatočil. | 93 % | 29.mp3 @ 382.0 |
| 80 | `OK_30` | Si šikovnejšia ako celá škôlka do kopy, ale to bude naše tajomstvo. | 88 % | 29.mp3 @ 388.1 |
| 81 | `WRONG_01` | Asi si len zle tukla. Skús to ešte raz. | 100 % | 29.mp3 @ 396.3 |
| 82 | `WRONG_02` | Skoro? Skús ešte raz. | 100 % | 29.mp3 @ 399.6 |
| 83 | `WRONG_03` | Ups, to bol iný kamarád. Skús znova. | 96 % | 29.mp3 @ 403.2 |
| 84 | `WRONG_04` | Ten prstík sa asi ešte nezobudil, ešte raz. | 100 % | 29.mp3 @ 408.7 |
| 85 | `WRONG_05` | Pozri sa poriadne, veď ty to vieš. | 93 % | 29.mp3 @ 413.2 |
| 86 | `WRONG_06` | Ojoj, to nebol on, nevadí, skúsime ďalší. | 96 % | 29.mp3 @ 417.9 |
| 87 | `WRONG_07` | A ja sa ráno pomýlim, ešte jeden pokus. | 99 % | 29.mp3 @ 423.6 |
| 88 | `WRONG_08` | Takmer, tvoja hlavnka už vie, ktorý to je. | 99 % | 29.mp3 @ 428.6 |
| 89 | `WRONG_09` | Tento obrázok sa práve zasmial, lebo to nebol on. | 100 % | 29.mp3 @ 432.8 |
| 90 | `WRONG_10` | Zlé tlačidlo, ale máš ešte jedno, skúz ho. | 92 % | 29.mp3 @ 438.7 |
| 91 | `HINT_01` | Pozri, ktorý obrázok na teba máva. | 100 % | 29.mp3 @ 444.2 |
| 92 | `HINT_02` | Ten, ktorý poskakuje, ti chce niečo povedať. | 100 % | 29.mp3 @ 448.2 |
| 93 | `HINT_03` | Tsss, ja by som tukol na ten, čo sa trblietá. | 96 % | 29.mp3 @ 452.7 |
| 94 | `HINT_04` | Pomôžem ti, pozri sa na ten svietiaci. | 100 % | 29.mp3 @ 458.1 |
| 95 | `LEVEL_DONE_01` | Level hotový, si šampionka. | 100 % | 29.mp3 @ 462.3 |
| 96 | `LEVEL_DONE_02` | Peť z piatich, to je rekord. | 96 % | 29.mp3 @ 466.6 |
| 97 | `LEVEL_DONE_03` | Získala si novú hviezdičku. | 100 % | 29.mp3 @ 470.9 |
| 98 | `LEVEL_DONE_04` | Už si v polovici cesty, len tak ďalej. | 100 % | 29.mp3 @ 474.7 |
| 99 | `LEVEL_DONE_05` | Ešte jeden level asi kráľovna urána. | 93 % | 29.mp3 @ 479.8 |
| 100 | `LEVEL_DONE_06` | Si mudrá ako sola a rýchla ako zajko. | 97 % | 29.mp3 @ 483.8 |
| 101 | `LEVEL_DONE_07` | Ďalší level zdolaný, ide ti to ako po maslo. | 98 % | 29.mp3 @ 488.5 |
| 102 | `LEVEL_DONE_08` | Si úplne neporaziteľná. | 100 % | 29.mp3 @ 493.7 |
| 103 | `LEVEL_DONE_09` | Tak toto musím večer povedať maminke. | 100 % | 29.mp3 @ 496.8 |
| 104 | `LEVEL_DONE_10` | Toto si zasluži tanec víťastva, zatancuj si ho so mnou. | 96 % | 29.mp3 @ 501.4 |
| 105 | `LEVEL_DONE_11` | Zvieratka by ti zatléskali keby mali ruky. | 99 % | 29.mp3 @ 507.6 |
| 106 | `LEVEL_DONE_12` | Tvoja hlavka je dnes taká múdra, že je treba kráľovskú korunku. | 99 % | 29.mp3 @ 510.8 |
| 107 | `LEVEL_DONE_13` | Zákon škôlky, kto vie toto, môže si dať dnes veľkú pusu od maminky. | 100 % | 29.mp3 @ 517.9 |
| 108 | `LEVEL_DONE_14` | Váh, takto rýchlo to nezvládol ani dráčik so siedmými hlavami. | 95 % | 29.mp3 @ 526.0 |
| 109 | `LEVEL_DONE_15` | Hotovo, teraz si zasnúžiš veľký úsmev do zrkadla. | 98 % | 29.mp3 @ 532.3 |
| 110 | `WARMUP_01` | Vyskoč trikrát ako zajko. Hop, hop, hop. | 95 % | 29.mp3 @ 537.2 |
| 111 | `WARMUP_02` | Zatra sa ako mokrý psík. | 94 % | 29.mp3 @ 543.3 |
| 112 | `WARMUP_03` | Zareho ako lehu, čo najhlasnejšie. | 90 % | 29.mp3 @ 547.5 |
| 113 | `WARMUP_04` | Náťani sa vysoko ako žirafa. | 96 % | 29.mp3 @ 551.9 |
| 114 | `WARMUP_05` | Zamávaj rukami ako vtáči krídlami. | 99 % | 29.mp3 @ 556.7 |
| 115 | `WARMUP_06` | Za mňaukaj, ako ospala mačička. | 98 % | 29.mp3 @ 560.9 |
| 116 | `WARMUP_07` | Zahraj sa na sochu, nehyb sa, kým napočítam do troch. | 100 % | 29.mp3 @ 567.0 |
| 117 | `WARMUP_08` | Pokruž hlavou, nakusova! | 91 % | 29.mp3 @ 573.7 |
| 118 | `WARMUP_09` | Zatnyskaj 5x a dúpni nohou. | 76 % | 29.mp3 @ 578.1 |
| 119 | `WARMUP_10` | Urob žápku a raz poriadne vyskoť. | 94 % | 29.mp3 @ 582.4 |
| 120 | `WARMUP_11` | Zivni poriadne ako hroch. | 91 % | 29.mp3 @ 586.5 |
| 121 | `WARMUP_12` | Zavolaj maminku, nech ťa pošteklí. | 100 % | 29.mp3 @ 592.3 |
| 122 | `FUNNY_WAKE_01` | Vieš, čo robí ospaly slimák? Ide ešte pomalšie, ale my budeme rýchli ako blésk. | 99 % | 29.mp3 @ 597.3 |
| 123 | `FUNNY_WAKE_02` | Aj medvede ráno zývajú takto. Zkúst to aj ty. | 86 % | 29.mp3 @ 605.2 |
| 124 | `FUNNY_WAKE_03` | Tvoje pery si teraz obleču úsmev. Raz, dva, tri. | 100 % | 29.mp3 @ 613.6 |
| 125 | `FUNNY_WAKE_04` | Jednorožec mi povedal, že dnes bude veľmi dobrý deň. | 94 % | 29.mp3 @ 620.2 |
| 126 | `FUNNY_WAKE_05` | Zlá nalada vypadni. Odfúknime ju spolu. | 91 % | 29.mp3 @ 627.0 |
| 127 | `FUNNY_WAKE_06` | Ja viem, čo pomôže. Malá hádanka a veľký úspech. | 94 % | 29.mp3 @ 634.0 |
| 128 | `TRANS_01` | Poďme ďalej. Čaká nás nové dobrodružstvo. | 100 % | 29.mp3 @ 640.8 |
| 129 | `TRANS_02` | Si pripravená na ďalšiu hádanku? | 100 % | 29.mp3 @ 646.3 |
| 130 | `TRANS_03` | Nadýchni sa. A vy dýchni. | 76 % | 29.mp3 @ 649.9 |
| 131 | `TRANS_04` | I je sanato. Drž sa jednorože z nás odvezie do ďalšieho levelu. | 86 % | 29.mp3 @ 655.0 |
| 132 | `TRANS_05` | Čo je toto? Nový level! | 91 % | 29.mp3 @ 663.4 |
| 133 | `TRANS_06` | Ešte kúsok a máš celé ráno vyhrané. | 100 % | 29.mp3 @ 668.4 |
| 134 | `OUTRO_02` | Dnes si nazbierala úplne všetky hviezdičky. | 100 % | 29.mp3 @ 672.9 |
| 135 | `OUTRO_03` | Tvoja nová nálepka je už v albume. | 100 % | 29.mp3 @ 677.6 |
| 136 | `OUTRO_04` | Teraz sa rýchlo obliecť, vyčistiť zuby a hurá, | 93 % | 29.mp3 @ 682.0 |
| 137 | `W_EN_UNICORN_Q` | Unicorn! | 100 % | 29. 11. 2026 18.55.m4a @ 1.3 |
| 138 | `W_EN_CAT_Q` | Ket? | 100 % | 29. 11. 2026 18.55.m4a @ 4.0 |
| 139 | `W_EN_DOG_Q` | Dook? | 100 % | 29. 11. 2026 18.55.m4a @ 5.8 |
| 140 | `W_EN_COW_Q` | Kau? | 100 % | 29. 11. 2026 18.55.m4a @ 7.9 |
| 141 | `W_EN_PIG_Q` | Big? | 67 % | 29. 11. 2026 18.55.m4a @ 10.3 |
| 142 | `W_EN_HORSE_Q` | Horce? | 100 % | 29. 11. 2026 18.55.m4a @ 12.3 |
| 143 | `W_EN_SHEEP_Q` | Feeep! | 67 % | 29. 11. 2026 18.55.m4a @ 14.2 |
| 144 | `W_EN_HEN_Q` | N? | 50 % | 29. 11. 2026 18.55.m4a @ 16.4 |
| 145 | `W_EN_DUCK_Q` | Dak. | 100 % | 29. 11. 2026 18.55.m4a @ 18.2 |
| 146 | `W_EN_ELEPHANT_Q` | Elefant? | 100 % | 29. 11. 2026 18.55.m4a @ 20.0 |
| 147 | `W_EN_LION_Q` | Lion? | 100 % | 29. 11. 2026 18.55.m4a @ 22.1 |
| 148 | `W_EN_GIRAFFE_Q` | Čiráf? | 100 % | 29. 11. 2026 18.55.m4a @ 24.1 |
| 149 | `W_EN_FISH_Q` | Fish, | 100 % | 29. 11. 2026 18.55.m4a @ 26.5 |
| 150 | `W_EN_FROG_Q` | Frog, | 100 % | 29. 11. 2026 18.55.m4a @ 27.9 |
| 151 | `W_EN_RABBIT_Q` | Rabbit | 100 % | 29. 11. 2026 18.55.m4a @ 29.2 |
| 152 | `W_EN_BEAR_Q` | BEAR | 100 % | 29. 11. 2026 18.55.m4a @ 32.3 |
| 153 | `W_EN_MOUSE_Q` | Maus? | 100 % | 29. 11. 2026 18.55.m4a @ 34.5 |
| 154 | `W_EN_BUTTERFLY_Q` | Butterfly! | 100 % | 29. 11. 2026 18.55.m4a @ 36.7 |
| 155 | `W_EN_MONKEY_Q` | Monkey? | 100 % | 29. 11. 2026 18.55.m4a @ 39.1 |
| 156 | `W_EN_TIGER_Q` | Tájga? | 100 % | 29. 11. 2026 18.55.m4a @ 41.3 |
| 157 | `W_EN_ZEBRA_Q` | Zebra? | 100 % | 29. 11. 2026 18.55.m4a @ 43.4 |
| 158 | `W_EN_PENGUIN_Q` | Pinguín? | 100 % | 29. 11. 2026 18.55.m4a @ 45.7 |
| 159 | `W_EN_OWL_Q` | Ól. | 80 % | 29. 11. 2026 18.55.m4a @ 47.6 |
| 160 | `W_EN_FOX_Q` | Fox | 100 % | 29. 11. 2026 18.55.m4a @ 49.9 |
| 161 | `W_EN_SQUIRREL_Q` | Squirrel | 100 % | 29. 11. 2026 18.55.m4a @ 50.8 |
| 162 | `W_EN_HEDGEHOG_Q` | Hedgehog? | 100 % | 29. 11. 2026 18.55.m4a @ 54.3 |
| 163 | `W_EN_TURTLE_Q` | Turtel? | 92 % | 29. 11. 2026 18.55.m4a @ 56.5 |
| 164 | `W_EN_SNAIL_Q` | Snail? | 92 % | 29. 11. 2026 18.55.m4a @ 57.9 |
| 165 | `W_EN_LADYBUG_Q` | Ladybug? | 100 % | 29. 11. 2026 18.55.m4a @ 60.5 |
| 166 | `W_EN_BEE_Q` | B? | 50 % | 29. 11. 2026 18.55.m4a @ 62.6 |
| 167 | `W_EN_SNAKE_Q` | Snake? | 100 % | 29. 11. 2026 18.55.m4a @ 64.6 |
| 168 | `W_EN_WOLF_Q` | VOLF? | 100 % | 29. 11. 2026 18.55.m4a @ 66.6 |
| 169 | `W_EN_DEER_Q` | Deer? | 100 % | 29. 11. 2026 18.55.m4a @ 68.5 |
| 170 | `W_EN_BAT_Q` | Bat? | 100 % | 29. 11. 2026 18.55.m4a @ 69.8 |
| 171 | `W_EN_EAGLE_Q` | EGLE | 100 % | 29. 11. 2026 18.55.m4a @ 72.2 |
| 172 | `W_EN_HIPPO_Q` | Hypo! | 100 % | 29. 11. 2026 18.55.m4a @ 74.4 |
| 173 | `W_EN_CROCODILE_Q` | Krokodil | 100 % | 29. 11. 2026 18.55.m4a @ 76.4 |
| 174 | `W_EN_DOLPHIN_Q` | Dolfin? | 100 % | 29. 11. 2026 18.55.m4a @ 78.3 |
| 175 | `W_EN_SHARK_Q` | Šark? | 100 % | 29. 11. 2026 18.55.m4a @ 80.1 |
| 176 | `W_EN_WHALE_Q` | whale, | 100 % | 29. 11. 2026 18.55.m4a @ 81.9 |
| 177 | `W_EN_OCTOPUS_Q` | Octopus | 100 % | 29. 11. 2026 18.55.m4a @ 83.6 |
| 178 | `W_EN_PARROT_Q` | Barret? | 67 % | 29. 11. 2026 18.55.m4a @ 86.1 |
| 179 | `W_EN_KANGAROO_Q` | Kengelu! | 100 % | 29. 11. 2026 18.55.m4a @ 88.3 |
| 180 | `W_EN_PANDA_Q` | Banda? | 100 % | 29. 11. 2026 18.55.m4a @ 90.5 |
| 181 | `W_EN_CAMEL_Q` | Cable | 60 % | 29. 11. 2026 18.55.m4a @ 92.2 |
| 182 | `W_EN_FLAMINGO_Q` | Flamingo | 100 % | 29. 11. 2026 18.55.m4a @ 93.8 |
| 183 | `W_EN_DINOSAUR_Q` | Dinosaur | 100 % | 29. 11. 2026 18.55.m4a @ 95.9 |
| 184 | `W_EN_ROOSTER_Q` | Rooster | 100 % | 29. 11. 2026 18.55.m4a @ 98.2 |
| 185 | `W_EN_GOAT_Q` | Goat | 100 % | 29. 11. 2026 18.55.m4a @ 99.9 |
| 186 | `W_EN_DONKEY_Q` | Donkey | 100 % | 29. 11. 2026 18.55.m4a @ 101.6 |
| 187 | `W_EN_UNICORN` | Unicorn | 100 % | 29. 11. 2026 18.55.m4a @ 102.9 |
| 188 | `W_EN_CAT` | Cat | 100 % | 29. 11. 2026 18.55.m4a @ 104.9 |
| 189 | `W_EN_DOG` | Dog | 100 % | 29. 11. 2026 18.55.m4a @ 107.0 |
| 191 | `W_EN_PIG` | PIK! | 67 % | 29. 11. 2026 18.55.m4a @ 111.7 |
| 192 | `W_EN_HORSE` | Horc. | 63 % | 29. 11. 2026 18.55.m4a @ 113.3 |
| 193 | `W_EN_SHEEP` | Šíp. | 63 % | 29. 11. 2026 18.55.m4a @ 114.5 |
| 194 | `W_EN_HEN` | hen. | 100 % | 29. 11. 2026 18.55.m4a @ 116.9 |
| 195 | `W_EN_DUCK` | Dak. | 100 % | 29. 11. 2026 18.55.m4a @ 118.7 |
| 196 | `W_EN_ELEPHANT` | Elefant | 100 % | 29. 11. 2026 18.55.m4a @ 120.5 |
| 197 | `W_EN_LION` | LION | 100 % | 29. 11. 2026 18.55.m4a @ 122.5 |
| 198 | `W_EN_GIRAFFE` | Giráf | 100 % | 29. 11. 2026 18.55.m4a @ 124.3 |
| 199 | `W_EN_FISH` | Feš! | 100 % | 29. 11. 2026 18.55.m4a @ 126.4 |
| 200 | `W_EN_FROG` | FROG | 100 % | 29. 11. 2026 18.55.m4a @ 128.7 |
| 201 | `W_EN_RABBIT` | Rebit. | 100 % | 29. 11. 2026 18.55.m4a @ 131.1 |
| 202 | `W_EN_BEAR` | Bééé | 75 % | 29. 11. 2026 18.55.m4a @ 133.0 |
| 203 | `W_EN_MOUSE` | Maus | 90 % | 29. 11. 2026 18.55.m4a @ 135.0 |
| 204 | `W_EN_BUTTERFLY` | Butterfly | 90 % | 29. 11. 2026 18.55.m4a @ 136.3 |
| 205 | `W_EN_MONKEY` | Monkey | 100 % | 29. 11. 2026 18.55.m4a @ 138.7 |
| 206 | `W_EN_TIGER` | TIGER | 100 % | 29. 11. 2026 18.55.m4a @ 140.6 |
| 207 | `W_EN_ZEBRA` | ZEBRA | 100 % | 29. 11. 2026 18.55.m4a @ 142.4 |
| 208 | `W_EN_PENGUIN` | PINGWIN | 100 % | 29. 11. 2026 18.55.m4a @ 144.5 |
| 209 | `W_EN_OWL` | Úl. | 57 % | 29. 11. 2026 18.55.m4a @ 146.3 |
| 210 | `W_EN_FOX` | Fox. | 100 % | 29. 11. 2026 18.55.m4a @ 148.1 |
| 211 | `W_EN_SQUIRREL` | Squirrel | 100 % | 29. 11. 2026 18.55.m4a @ 149.9 |
| 212 | `W_EN_HEDGEHOG` | Hedgehog | 100 % | 29. 11. 2026 18.55.m4a @ 151.2 |
| 213 | `W_EN_TURTLE` | Turtle? | 83 % | 29. 11. 2026 18.55.m4a @ 153.8 |
| 214 | `W_EN_SNAIL` | Snajú. | 83 % | 29. 11. 2026 18.55.m4a @ 154.9 |
| 215 | `W_EN_LADYBUG` | Ladybug | 100 % | 29. 11. 2026 18.55.m4a @ 157.7 |
| 216 | `W_EN_BEE` | B. | 50 % | 29. 11. 2026 18.55.m4a @ 159.7 |
| 217 | `W_EN_SNAKE` | Snake. | 100 % | 29. 11. 2026 18.55.m4a @ 161.7 |
| 218 | `W_EN_WOLF` | VOLF | 100 % | 29. 11. 2026 18.55.m4a @ 163.5 |
| 219 | `W_EN_DEER` | Deer. | 100 % | 29. 11. 2026 18.55.m4a @ 165.6 |
| 220 | `W_EN_BAT` | Bet. | 67 % | 29. 11. 2026 18.55.m4a @ 167.6 |
| 221 | `W_EN_EAGLE` | EGLE | 100 % | 29. 11. 2026 18.55.m4a @ 169.6 |
| 222 | `W_EN_HIPPO` | Hypo! | 100 % | 29. 11. 2026 18.55.m4a @ 171.6 |
| 223 | `W_EN_CROCODILE` | Krokodil | 100 % | 29. 11. 2026 18.55.m4a @ 173.9 |
| 224 | `W_EN_DOLPHIN` | Dolfin | 100 % | 29. 11. 2026 18.55.m4a @ 176.2 |
| 225 | `W_EN_SHARK` | Shark! | 100 % | 29. 11. 2026 18.55.m4a @ 178.0 |
| 226 | `W_EN_WHALE` | Véjo! | 100 % | 29. 11. 2026 18.55.m4a @ 179.8 |
| 227 | `W_EN_OCTOPUS` | octopus | 100 % | 29. 11. 2026 18.55.m4a @ 181.9 |
| 228 | `W_EN_PARROT` | parrot | 100 % | 29. 11. 2026 18.55.m4a @ 183.0 |
| 229 | `W_EN_KANGAROO` | kangaroo | 100 % | 29. 11. 2026 18.55.m4a @ 185.2 |
| 230 | `W_EN_PANDA` | Panda. | 100 % | 29. 11. 2026 18.55.m4a @ 188.1 |
| 231 | `W_EN_CAMEL` | Kámo! | 60 % | 29. 11. 2026 18.55.m4a @ 190.2 |
| 232 | `W_EN_FLAMINGO` | Flamingo! | 100 % | 29. 11. 2026 18.55.m4a @ 192.0 |
| 233 | `W_EN_DINOSAUR` | Dinosaur. | 100 % | 29. 11. 2026 18.55.m4a @ 194.0 |
| 234 | `W_EN_ROOSTER` | Rústo | 100 % | 29. 11. 2026 18.55.m4a @ 196.0 |
| 235 | `W_EN_GOAT` | Gold. | 50 % | 29. 11. 2026 18.55.m4a @ 197.9 |
| 236 | `W_EN_DONKEY` | Dankí. | 55 % | 29. 11. 2026 18.55.m4a @ 199.6 |
| 237 | `W_UNICORN` | jednorožec | 100 % | 29. 11. 2026 18.55.m4a @ 203.2 |
| 238 | `W_CAT` | mačička | 100 % | 29. 11. 2026 18.55.m4a @ 205.4 |
| 239 | `W_DOG` | psík | 75 % | 29. 11. 2026 18.55.m4a @ 207.7 |
| 240 | `W_COW` | Krava. | 100 % | 29. 11. 2026 18.55.m4a @ 210.2 |
| 241 | `W_PIG` | Práciatko! | 89 % | 29. 11. 2026 18.55.m4a @ 212.4 |
| 242 | `W_HORSE` | koník | 100 % | 29. 11. 2026 18.55.m4a @ 214.6 |
| 243 | `W_SHEEP` | Ovečka | 100 % | 29. 11. 2026 18.55.m4a @ 216.7 |
| 244 | `W_HEN` | sliepka Rybka | 90 % | 29. 11. 2026 18.55.m4a @ 218.7 |
| 245 | `W_DUCK` | Kačička | 90 % | 29. 11. 2026 18.55.m4a @ 220.8 |
| 246 | `W_ELEPHANT` | Sloň | 100 % | 29. 11. 2026 18.55.m4a @ 223.0 |
| 247 | `W_LION` | Levo. | 86 % | 29. 11. 2026 18.55.m4a @ 224.9 |
| 248 | `W_GIRAFFE` | Žirafom. | 77 % | 29. 11. 2026 18.55.m4a @ 226.7 |
| 249 | `W_FISH` | Rybka. | 100 % | 29. 11. 2026 18.55.m4a @ 228.7 |
| 250 | `W_FROG` | Žabka | 100 % | 29. 11. 2026 18.55.m4a @ 230.4 |
| 251 | `W_RABBIT` | Zaiko. | 80 % | 29. 11. 2026 18.55.m4a @ 232.6 |
| 252 | `W_BEAR` | Medveč. | 83 % | 29. 11. 2026 18.55.m4a @ 234.6 |
| 253 | `W_MOUSE` | Miška. | 80 % | 29. 11. 2026 18.55.m4a @ 236.6 |
| 254 | `W_BUTTERFLY` | motíle. | 73 % | 29. 11. 2026 18.55.m4a @ 238.5 |
| 255 | `W_MONKEY` | opica. | 100 % | 29. 11. 2026 18.55.m4a @ 240.6 |
| 256 | `W_TIGER` | TIGER | 100 % | 29. 11. 2026 18.55.m4a @ 242.6 |
| 257 | `W_ZEBRA` | Zebra. | 100 % | 29. 11. 2026 18.55.m4a @ 244.5 |
| 258 | `W_PENGUIN` | Stúčník | 93 % | 29. 11. 2026 18.55.m4a @ 246.5 |
| 259 | `W_OWL` | Soba. | 75 % | 29. 11. 2026 18.55.m4a @ 248.6 |
| 260 | `W_FOX` | Legiška. | 83 % | 29. 11. 2026 18.55.m4a @ 250.6 |
| 261 | `W_SQUIRREL` | Beberíčka. | 78 % | 29. 11. 2026 18.55.m4a @ 252.7 |
| 262 | `W_HEDGEHOG` | Ješko. | 80 % | 29. 11. 2026 18.55.m4a @ 254.9 |
| 263 | `W_TURTLE` | Korytnečka. | 95 % | 29. 11. 2026 18.55.m4a @ 256.6 |
| 264 | `W_SNAIL` | Slobok! | 50 % | 29. 11. 2026 18.55.m4a @ 259.2 |
| 265 | `W_LADYBUG` | Lienka. | 100 % | 29. 11. 2026 18.55.m4a @ 261.2 |
| 266 | `W_BEE` | včielka. | 100 % | 29. 11. 2026 18.55.m4a @ 263.0 |
| 267 | `W_SNAKE` | Hat! | 67 % | 29. 11. 2026 18.55.m4a @ 265.0 |
| 268 | `W_WOLF` | Vok! | 67 % | 29. 11. 2026 18.55.m4a @ 266.8 |
| 269 | `W_DEER` | Jelen! | 100 % | 29. 11. 2026 18.55.m4a @ 268.5 |
| 270 | `W_BAT` | Nie topier. | 89 % | 29. 11. 2026 18.55.m4a @ 270.6 |
| 271 | `W_EAGLE` | Orl. | 86 % | 29. 11. 2026 18.55.m4a @ 272.6 |
| 272 | `W_HIPPO` | Groch. | 80 % | 29. 11. 2026 18.55.m4a @ 274.4 |
| 273 | `W_CROCODILE` | CROCODIL | 75 % | 29. 11. 2026 18.55.m4a @ 276.5 |
| 274 | `W_DOLPHIN` | Delfín. | 100 % | 29. 11. 2026 18.55.m4a @ 278.3 |
| 275 | `W_SHARK` | Žralok. | 100 % | 29. 11. 2026 18.55.m4a @ 280.3 |
| 276 | `W_WHALE` | Vejrba! | 77 % | 29. 11. 2026 18.55.m4a @ 282.4 |
| 277 | `W_OCTOPUS` | Hobotnice. | 100 % | 29. 11. 2026 18.55.m4a @ 284.8 |
| 278 | `W_PARROT` | Papagáj. | 100 % | 29. 11. 2026 18.55.m4a @ 286.9 |
| 279 | `W_KANGAROO` | Klokan. | 100 % | 29. 11. 2026 18.55.m4a @ 288.7 |
| 280 | `W_PANDA` | Panda. | 100 % | 29. 11. 2026 18.55.m4a @ 291.1 |
| 281 | `W_CAMEL` | Ďava | 75 % | 29. 11. 2026 18.55.m4a @ 293.1 |
| 282 | `W_FLAMINGO` | Plameniok! | 89 % | 29. 11. 2026 18.55.m4a @ 294.9 |
| 283 | `W_DINOSAUR` | DINOSAURUS | 90 % | 29. 11. 2026 18.55.m4a @ 296.8 |
| 284 | `W_ROOSTER` | DINOSAURUS | 90 % | 29. 11. 2026 18.55.m4a @ 298.2 |
| 285 | `W_GOAT` | Kozička Oslýk | 74 % | 29. 11. 2026 18.55.m4a @ 300.8 |
| 286 | `W_DONKEY` | Dieťatko | 74 % | 29. 11. 2026 18.55.m4a @ 304.4 |
| 288 | `W_CERVENA_CIAPOCKA_Q` | Červená či japočka. | 94 % | 29. 11. 2026 19.00.m4a @ 0.0 |
| 289 | `W_VLK_Q` | Volk? | 86 % | 29. 11. 2026 19.00.m4a @ 4.0 |
| 290 | `W_TRI_PRASIATKA_Q` | Triprásiatka. | 96 % | 29. 11. 2026 19.00.m4a @ 6.7 |
| 291 | `W_JEZIBABA_Q` | Ježi papa. | 71 % | 29. 11. 2026 19.00.m4a @ 9.2 |
| 292 | `W_ZLATA_RYBKA_Q` | Zláta rybka. | 100 % | 29. 11. 2026 19.00.m4a @ 11.7 |
| 293 | `W_DRAK_Q` | Sedem hlaví drak | 90 % | 29. 11. 2026 19.00.m4a @ 14.4 |
| 294 | `W_POPOLUSKA_Q` | Popolužka. | 100 % | 29. 11. 2026 19.00.m4a @ 17.5 |
| 295 | `W_SNEHULIENKA_Q` | Sniehulienka. | 96 % | 29. 11. 2026 19.00.m4a @ 19.9 |
| 296 | `W_TRPASLIK_Q` | Terpaslýk | 82 % | 29. 11. 2026 19.00.m4a @ 22.7 |
| 297 | `W_JANKO_HRASKO_Q` | Janko Hráško? | 100 % | 29. 11. 2026 19.00.m4a @ 25.1 |
| 298 | `W_JANKO_MARIENKA_Q` | Janko Amarienka | 97 % | 29. 11. 2026 19.00.m4a @ 28.0 |
| 299 | `W_KOCUR_Q` | Kocúr v čísmech. | 93 % | 29. 11. 2026 19.00.m4a @ 31.1 |
| 300 | `W_PINOKIO_Q` | Pinokio! | 100 % | 29. 11. 2026 19.00.m4a @ 33.8 |
| 301 | `W_ZABI_KRAL_Q` | Jabi Král? | 89 % | 29. 11. 2026 19.00.m4a @ 36.3 |
| 302 | `W_RUZENKA_Q` | šípková rúženka | 100 % | 29. 11. 2026 19.00.m4a @ 39.1 |
| 303 | `W_PRINCEZNA_HRASOK_Q` | Princesna na hrážku? | 89 % | 29. 11. 2026 19.00.m4a @ 42.1 |
| 304 | `W_ZLATOVLASKA_Q` | Zlato vlaska! | 96 % | 29. 11. 2026 19.00.m4a @ 45.1 |
| 305 | `W_MARUSKA_Q` | Maruška? | 100 % | 29. 11. 2026 19.00.m4a @ 48.0 |
| 306 | `W_VODNIK_Q` | Vodník? | 100 % | 29. 11. 2026 19.00.m4a @ 50.3 |
| 307 | `W_SNEHOVA_KRALOVNA_Q` | Snihová kráľuna! | 84 % | 29. 11. 2026 19.00.m4a @ 52.4 |
| 308 | `W_CERVENA_CIAPOCKA` | Červená čiapočka | 100 % | 29. 11. 2026 19.00.m4a @ 56.5 |
| 309 | `W_VLK` | Vlk | 100 % | 29. 11. 2026 19.00.m4a @ 59.1 |
| 310 | `W_TRI_PRASIATKA` | 3 prasiatka | 100 % | 29. 11. 2026 19.00.m4a @ 61.6 |
| 311 | `W_JEZIBABA` | Ježi, baba. | 94 % | 29. 11. 2026 19.00.m4a @ 64.3 |
| 312 | `W_ZLATA_RYBKA` | Zlata rybka. | 100 % | 29. 11. 2026 19.00.m4a @ 66.8 |
| 313 | `W_DRAK` | 7 hlaví drak. | 90 % | 29. 11. 2026 19.00.m4a @ 69.1 |
| 314 | `W_POPOLUSKA` | Popoluška | 100 % | 29. 11. 2026 19.00.m4a @ 72.5 |
| 315 | `W_SNEHULIENKA` | Snehulienka tapasnýk. | 90 % | 29. 11. 2026 19.00.m4a @ 74.3 |
| 316 | `W_TRPASLIK` | Janko | 90 % | 29. 11. 2026 19.00.m4a @ 78.9 |
| 317 | `W_JANKO_HRASKO` | Hraško | 90 % | 29. 11. 2026 19.00.m4a @ 79.5 |
| 318 | `W_JANKO_MARIENKA` | Janko Amarienka | 97 % | 29. 11. 2026 19.00.m4a @ 81.3 |
| 319 | `W_KOCUR` | Kocúr včišme. | 74 % | 29. 11. 2026 19.00.m4a @ 83.9 |
| 320 | `W_PINOKIO` | Pinokio. | 94 % | 29. 11. 2026 19.00.m4a @ 87.0 |
| 321 | `W_ZABI_KRAL` | Žabý král. | 94 % | 29. 11. 2026 19.00.m4a @ 87.9 |
| 322 | `W_RUZENKA` | Šípková ruženka | 93 % | 29. 11. 2026 19.00.m4a @ 91.1 |
| 323 | `W_PRINCEZNA_HRASOK` | Princesná nahrážku | 93 % | 29. 11. 2026 19.00.m4a @ 93.3 |
| 324 | `W_ZLATOVLASKA` | Zlatovláska! | 100 % | 29. 11. 2026 19.00.m4a @ 96.2 |
| 325 | `W_MARUSKA` | Maruška | 100 % | 29. 11. 2026 19.00.m4a @ 98.7 |
| 326 | `W_VODNIK` | Vodník | 83 % | 29. 11. 2026 19.00.m4a @ 100.8 |
| 327 | `W_SNEHOVA_KRALOVNA` | Snehová kráľ 1 | 83 % | 29. 11. 2026 19.00.m4a @ 102.3 |
| 329 | `W_NUM_2_Q` | Dva. | 100 % | 29. 11. 2026 19.00.m4a @ 107.2 |
| 330 | `W_NUM_3_Q` | Trí... | 100 % | 29. 11. 2026 19.00.m4a @ 109.5 |
| 331 | `W_NUM_4_Q` | Štiri? | 80 % | 29. 11. 2026 19.00.m4a @ 111.1 |
| 332 | `W_NUM_5_Q` | Peč? | 33 % | 29. 11. 2026 19.00.m4a @ 113.3 |
| 333 | `W_NUM_6_Q` | 6 | 100 % | 29. 11. 2026 19.00.m4a @ 115.7 |
| 334 | `W_NUM_7_Q` | 7 | 100 % | 29. 11. 2026 19.00.m4a @ 117.1 |
| 335 | `W_NUM_8_Q` | Awesome! | 36 % | 29. 11. 2026 19.00.m4a @ 120.2 |
| 336 | `W_NUM_9_Q` | 9? | 100 % | 29. 11. 2026 19.00.m4a @ 122.4 |
| 337 | `W_NUM_10_Q` | Kej sač? | 50 % | 29. 11. 2026 19.00.m4a @ 124.9 |
| 338 | `W_NUM_1` | Jeden | 100 % | 29. 11. 2026 19.00.m4a @ 127.9 |
| 339 | `W_NUM_2` | Dovahujem. | 50 % | 29. 11. 2026 19.00.m4a @ 129.6 |
| 340 | `W_NUM_3` | 3 | 100 % | 29. 11. 2026 19.00.m4a @ 131.9 |
| 341 | `W_NUM_4` | štiri. | 80 % | 29. 11. 2026 19.00.m4a @ 133.9 |
| 342 | `W_NUM_5` | Peč. | 33 % | 29. 11. 2026 19.00.m4a @ 136.1 |
| 343 | `W_NUM_6` | šest. | 100 % | 29. 11. 2026 19.00.m4a @ 138.2 |
| 344 | `W_NUM_7` | sediem. | 100 % | 29. 11. 2026 19.00.m4a @ 140.2 |
| 345 | `W_NUM_8` | Awesome! | 36 % | 29. 11. 2026 19.00.m4a @ 142.3 |
| 346 | `W_NUM_9` | Ďaveč. | 40 % | 29. 11. 2026 19.00.m4a @ 144.2 |
| 347 | `W_NUM_10` | 10 | 100 % | 29. 11. 2026 19.00.m4a @ 146.1 |
| 348 | `W_COL_RED_Q` | Červený | 100 % | 29. 11. 2026 19.00.m4a @ 149.4 |
| 349 | `W_COL_BLUE_Q` | Modrý | 100 % | 29. 11. 2026 19.00.m4a @ 151.2 |
| 350 | `W_COL_YELLOW_Q` | žoltý... | 89 % | 29. 11. 2026 19.00.m4a @ 153.8 |
| 351 | `W_COL_GREEN_Q` | Zelený! | 100 % | 29. 11. 2026 19.00.m4a @ 155.9 |
| 352 | `W_COL_ORANGE_Q` | Oranžový! | 100 % | 29. 11. 2026 19.00.m4a @ 158.3 |
| 353 | `W_COL_PURPLE_Q` | Fialový! | 100 % | 29. 11. 2026 19.00.m4a @ 161.2 |
| 354 | `W_COL_PINK_Q` | Róžový! | 83 % | 29. 11. 2026 19.00.m4a @ 163.9 |
| 355 | `W_COL_WHITE_Q` | Biali? | 62 % | 29. 11. 2026 19.00.m4a @ 166.2 |
| 356 | `W_COL_BLACK_Q` | Čierni? | 83 % | 29. 11. 2026 19.00.m4a @ 168.5 |
| 357 | `W_COL_BROWN_Q` | Aňa dí... | 40 % | 29. 11. 2026 19.00.m4a @ 170.9 |
| 359 | `W_COL_LIGHTBLUE_Q` | CV. Svetlo modrý! | 85 % | 29. 11. 2026 19.00.m4a @ 173.3 |
| 360 | `W_SHP_CIRCLE_Q` | Krúch? | 89 % | 29. 11. 2026 19.00.m4a @ 178.2 |
| 361 | `W_SHP_SQUARE_Q` | Štorec? | 92 % | 29. 11. 2026 19.00.m4a @ 180.3 |
| 362 | `W_SHP_TRIANGLE_Q` | Trojuholník | 100 % | 29. 11. 2026 19.00.m4a @ 182.7 |
| 363 | `W_SHP_HEART_Q` | Serdíčko? | 88 % | 29. 11. 2026 19.00.m4a @ 186.0 |
| 364 | `W_SHP_STAR_Q` | Riesda? | 62 % | 29. 11. 2026 19.00.m4a @ 188.7 |
| 365 | `W_SHP_RECTANGLE_Q` | Obtolšník. | 74 % | 29. 11. 2026 19.00.m4a @ 191.1 |
| 366 | `W_SHP_OVAL_Q` | Ovál! | 100 % | 29. 11. 2026 19.00.m4a @ 193.5 |
| 367 | `W_SHP_MOON_Q` | Polme siac. | 95 % | 29. 11. 2026 19.00.m4a @ 195.6 |
| 368 | `W_SHP_DIAMOND_Q` | Kosoštvorec | 100 % | 29. 11. 2026 19.00.m4a @ 198.1 |
| 369 | `W_SHP_HEXAGON_Q` | Šesťuholník | 100 % | 29. 11. 2026 19.00.m4a @ 200.3 |
| 370 | `FACT_UNICORN` | Jednorožec žije iba v rozprávkach a má jeden roh. | 100 % | 29. 11. 2026 19.04.m4a @ 0.0 |
| 371 | `FACT_CAT` | Mačička v tme bí lepšie ako my. | 94 % | 29. 11. 2026 19.04.m4a @ 8.9 |
| 372 | `FACT_DOG` | Psík cíti voňavky o mnoho lepšie ako človek. | 96 % | 29. 11. 2026 19.04.m4a @ 14.2 |
| 373 | `FACT_COW` | Krava nám dáva mliego. | 95 % | 29. 11. 2026 19.04.m4a @ 19.4 |
| 374 | `FACT_PIG` | Prasiatko sa báľa v blate, aby sa ochladilo. | 98 % | 29. 11. 2026 19.04.m4a @ 22.2 |
| 375 | `FACT_HORSE` | Koník vie spať aj po stojačky. | 98 % | 29. 11. 2026 19.04.m4a @ 28.5 |
| 376 | `FACT_SHEEP` | Z vlny ovečky sa robia teplé svetre. | 100 % | 29. 11. 2026 19.04.m4a @ 33.3 |
| 377 | `FACT_HEN` | Slépka z náša vajíčka. | 95 % | 29. 11. 2026 19.04.m4a @ 38.3 |
| 378 | `FACT_DUCK` | Kačička má perie, ktoré nepremokne. | 100 % | 29. 11. 2026 19.04.m4a @ 42.3 |
| 379 | `FACT_ELEPHANT` | Slob pije vodu pomocou hobota. | 95 % | 29. 11. 2026 19.04.m4a @ 46.8 |
| 380 | `FACT_LION` | Lev je kraj zvierát a cezdeň veľa spínka. | 96 % | 29. 11. 2026 19.04.m4a @ 51.0 |
| 381 | `FACT_GIRAFFE` | Žirafa je vyššia ako dvaja tatinkovia postaveny na sebe. | 98 % | 29. 11. 2026 19.04.m4a @ 57.0 |
| 382 | `FACT_FISH` | Rybka dícha podvodovužia brami. | 90 % | 29. 11. 2026 19.04.m4a @ 63.2 |
| 383 | `FACT_FROG` | Žabka bola najprv malý žubrienok. | 100 % | 29. 11. 2026 19.04.m4a @ 67.6 |
| 384 | `FACT_RABBIT` | Zajkoma dle uši, aby dobre počul. | 97 % | 29. 11. 2026 19.04.m4a @ 72.4 |
| 385 | `FACT_BEAR` | Medved celú zimu spí v brlo. | 96 % | 29. 11. 2026 19.04.m4a @ 77.4 |
| 386 | `FACT_MOUSE` | Miška sa zmesti aj do maličkej dierky. | 97 % | 29. 11. 2026 19.04.m4a @ 81.8 |
| 387 | `FACT_BUTTERFLY` | Motýl bol najprvou húsenica. | 96 % | 29. 11. 2026 19.04.m4a @ 86.8 |
| 388 | `FACT_MONKEY` | Niektoré opice sa vedia držať chvostom ako piatou rukou. | 100 % | 29. 11. 2026 19.04.m4a @ 90.9 |
| 389 | `FACT_TIGER` | Každý tigér má pasiky trochu inak. | 100 % | 29. 11. 2026 19.04.m4a @ 96.9 |
| 390 | `FACT_ZEBRA` | Zebra vyzerá ako koník v pyšame. | 97 % | 29. 11. 2026 19.04.m4a @ 101.5 |
| 391 | `FACT_PENGUIN` | Tučňak nebí lietať, ale výborne pláva. | 95 % | 29. 11. 2026 19.04.m4a @ 106.5 |
| 392 | `FACT_OWL` | Soba vie otočiť hlavu skoro úplne dozadu. | 98 % | 29. 11. 2026 19.04.m4a @ 111.2 |
| 393 | `FACT_FOX` | Líška sa v zime prikrýva svojim huňatým chvostom. | 100 % | 29. 11. 2026 19.04.m4a @ 116.6 |
| 394 | `FACT_SQUIRREL` | Beberička si na zimu schováva o riešky. | 93 % | 29. 11. 2026 19.04.m4a @ 122.0 |
| 395 | `FACT_HEDGEHOG` | Ješko má na chrbte tisíce pichliačov. | 97 % | 29. 11. 2026 19.04.m4a @ 126.6 |
| 396 | `FACT_TURTLE` | Koritnačka nosí svoj domček stále na chrbte. | 98 % | 29. 11. 2026 19.04.m4a @ 131.9 |
| 397 | `FACT_SNAIL` | Snímak nosi ulitu a kodomček. | 96 % | 29. 11. 2026 19.04.m4a @ 136.8 |
| 398 | `FACT_LADYBUG` | Lenkama na krínlách čierne bodky. | 94 % | 29. 11. 2026 19.04.m4a @ 141.3 |
| 399 | `FACT_BEE` | Či jonka robí med? | 79 % | 29. 11. 2026 19.04.m4a @ 145.2 |
| 400 | `FACT_SNAKE` | Had nemá nohy a predsa sa rýchlo pojibuje. | 95 % | 29. 11. 2026 19.04.m4a @ 148.2 |
| 401 | `FACT_WOLF` | Volky žijú v skupine, ktorá sa volá svorka. | 99 % | 29. 11. 2026 19.04.m4a @ 153.4 |
| 402 | `FACT_DEER` | Jeleňovi každý rok narastú nové paroj. | 96 % | 29. 11. 2026 19.04.m4a @ 158.3 |
| 403 | `FACT_BAT` | Netopier spí dolu hlavou a lieta v noci. | 100 % | 29. 11. 2026 19.04.m4a @ 164.1 |
| 404 | `FACT_EAGLE` | Oroho z výšky uvidí aj maličku myšku. | 96 % | 29. 11. 2026 19.04.m4a @ 169.6 |
| 405 | `FACT_HIPPO` | Hroch je celý deň vo vode, aby mu nebolo horúco. | 100 % | 29. 11. 2026 19.04.m4a @ 174.8 |
| 406 | `FACT_CROCODILE` | Krokodil nevie vyplaziť jazyk. | 100 % | 29. 11. 2026 19.04.m4a @ 180.4 |
| 407 | `FACT_DOLPHIN` | Delphiny sa rozprávajú pískaňím. | 95 % | 29. 11. 2026 19.04.m4a @ 184.1 |
| 408 | `FACT_SHARK` | Žralokoví stále rastú nové zúby. | 100 % | 29. 11. 2026 19.04.m4a @ 188.5 |
| 409 | `FACT_WHALE` | Beď ryba je najväčšie zviera na svete. | 93 % | 29. 11. 2026 19.04.m4a @ 193.0 |
| 410 | `FACT_OCTOPUS` | Chobotnica má 8 ch. | 93 % | 29. 11. 2026 19.04.m4a @ 198.4 |
| 411 | `FACT_PARROT` | Papagajby zopakovať? Čomu povieš? | 89 % | 29. 11. 2026 19.04.m4a @ 203.1 |
| 412 | `FACT_KANGAROO` | Klocka nosí mľáďa vo brecku na brušku. | 95 % | 29. 11. 2026 19.04.m4a @ 207.6 |
| 413 | `FACT_PANDA` | Panda je skoro celý deň bambus. | 100 % | 29. 11. 2026 19.04.m4a @ 213.3 |
| 414 | `FACT_CAMEL` | Java vydrži toho bez vody. | 88 % | 29. 11. 2026 19.04.m4a @ 218.1 |
| 415 | `FACT_FLAMINGO` | Plameniak je ružovi od jedla, ktoré je. | 97 % | 29. 11. 2026 19.04.m4a @ 222.2 |
| 416 | `FACT_DINOSAUR` | Dinosávy žili dávno, dávno pred ľuďmi. | 96 % | 29. 11. 2026 19.04.m4a @ 226.9 |
| 417 | `FACT_ROOSTER` | kohud ráno budí celý dvor. | 96 % | 29. 11. 2026 19.04.m4a @ 232.0 |
| 418 | `FACT_GOAT` | Kozička vie liest po skalách. | 96 % | 29. 11. 2026 19.04.m4a @ 236.8 |
| 419 | `FACT_DONKEY` | Hoslík unesie ťažky náklad. | 98 % | 29. 11. 2026 19.04.m4a @ 241.1 |
| 420 | `FACT_TRACK_CAT` | Mačička chodi po tichu, lebo pazúryky schová do labky. | 97 % | 29. 11. 2026 19.04.m4a @ 245.6 |
| 421 | `FACT_TRACK_DOG` | Pcík má v stope pazúryky, mačička nie. | 92 % | 29. 11. 2026 19.04.m4a @ 251.7 |
| 422 | `FACT_TRACK_DUCK` | Kačička má medzi prstami blanu ako plavecké žabky. | 100 % | 29. 11. 2026 19.04.m4a @ 257.2 |
| 423 | `FACT_TRACK_HEN` | Vtáčia stopa vyzerá ako malá šípka. | 100 % | 29. 11. 2026 19.04.m4a @ 264.1 |
| 424 | `FACT_TRACK_HUMAN` | Toto je stopa človeka, možno aj tvoja. | 100 % | 29. 11. 2026 19.04.m4a @ 269.3 |
| 425 | `FACT_TRACK_BEAR` | Medveď má v stope 5 prstov ako človek. | 100 % | 29. 11. 2026 19.04.m4a @ 274.1 |
| 426 | `FACT_TRACK_HORSE` | Koník ma nakopite podkovu a kotopánku. | 93 % | 29. 11. 2026 19.04.m4a @ 279.0 |
| 427 | `FACT_TRACK_COW` | Krava má kopito rozdelené na dve časti. | 97 % | 29. 11. 2026 19.04.m4a @ 284.0 |
| 428 | `FACT_TRACK_DEER` | Jelenť a srnka majú stopu ako srdiečko. | 99 % | 29. 11. 2026 19.04.m4a @ 288.2 |
| 429 | `FACT_TRACK_RABBIT` | Zajko skáče, preto sú jeho dlhé zadné labky vpredu. | 100 % | 29. 11. 2026 19.04.m4a @ 292.6 |
| 430 | `FACT_TRACK_SNAKE` | Had nemá nohy, takže necháva vlnouku. | 97 % | 29. 11. 2026 19.04.m4a @ 298.9 |
| 431 | `FACT_TRACK_ELEPHANT` | Sloň má stopu veľkú ako tanier. | 100 % | 29. 11. 2026 19.04.m4a @ 303.8 |
| 432 | `FACT_TRACK_MOUSE` | Myška ťahá po snehu chvostík. | 100 % | 29. 11. 2026 19.04.m4a @ 308.5 |
| 433 | `FACT_TRACK_FOX` | Lížka kladie labky presne za sebá ako modelka. | 98 % | 29. 11. 2026 19.04.m4a @ 313.5 |
| 434 | `FACT_TRACK_HEDGEHOG` | Ješko má lapky skoro ako maličké ručičky. | 95 % | 29. 11. 2026 19.04.m4a @ 319.3 |
| 435 | `FACT_TRACK_DINOSAUR` | Aj dinosaury nechali stopy, ktoré nájdeme do dnes kameňoch. | 97 % | 29. 11. 2026 19.04.m4a @ 327.0 |
| 436 | `FACT_TALE_CERVENA_CIAPOCKA` | Nesie babičke košík cez les. | 100 % | 29. 11. 2026 19.04.m4a @ 333.4 |
| 437 | `FACT_TALE_VLK` | Bulk sa prezlikol za babičku, ale čiapočku neoklamal. | 96 % | 29. 11. 2026 19.04.m4a @ 338.0 |
| 438 | `FACT_TALE_TRI_PRASIATKA` | Najlepší domček bol ten, stehal. | 90 % | 29. 11. 2026 19.04.m4a @ 344.1 |
| 439 | `FACT_TALE_JEZIBABA` | Ježibaba bývala v perníkovej chalúbke. | 97 % | 29. 11. 2026 19.04.m4a @ 348.4 |
| 440 | `FACT_TALE_ZLATA_RYBKA` | Zlatá rybka vie splniť tri žalania. | 100 % | 29. 11. 2026 19.04.m4a @ 354.5 |
| 441 | `FACT_TALE_DRAK` | Drag má v slovenské rozprávke až sedem hláv. | 97 % | 29. 11. 2026 19.04.m4a @ 360.0 |
| 442 | `FACT_TALE_POPOLUSKA` | Na plé se stratila sklenenú črievičku. | 99 % | 29. 11. 2026 19.04.m4a @ 365.7 |
| 443 | `FACT_TALE_SNEHULIENKA` | bývala zo 7. trpaslíkmi v lese. | 90 % | 29. 11. 2026 19.04.m4a @ 370.2 |
| 444 | `FACT_TALE_TRPASLIK` | Trpaslíci pracujú v baňi a hľadajú drahé kamene. | 100 % | 29. 11. 2026 19.04.m4a @ 375.7 |
| 445 | `FACT_TALE_JANKO_HRASKO` | Bol malý ako hrášok, ale veľmi silný. | 100 % | 29. 11. 2026 19.04.m4a @ 381.8 |
| 446 | `FACT_TALE_JANKO_MARIENKA` | Našli v lese chalúbku z perníka. | 97 % | 29. 11. 2026 19.04.m4a @ 387.7 |
| 447 | `FACT_TALE_KOCUR` | Múdry kocúr pomôhol svojmu pánovi stať sa princom. | 100 % | 29. 11. 2026 19.04.m4a @ 393.2 |
| 448 | `FACT_TALE_PINOKIO` | Keď klamal, narastal monos. | 94 % | 29. 11. 2026 19.04.m4a @ 397.9 |
| 449 | `FACT_TALE_ZABI_KRAL` | Zo žabky sa nakoniec stal princ. | 100 % | 29. 11. 2026 19.04.m4a @ 404.7 |
| 450 | `FACT_TALE_RUZENKA` | spala celých storokov. | 98 % | 29. 11. 2026 19.04.m4a @ 409.3 |
| 451 | `FACT_TALE_PRINCEZNA_HRASOK` | Pocítila hrášok aj cez mnohoperín. | 99 % | 29. 11. 2026 19.04.m4a @ 412.8 |
| 452 | `FACT_TALE_ZLATOVLASKA` | Malavlasy ako zozlatá. | 95 % | 29. 11. 2026 19.04.m4a @ 418.7 |
| 453 | `FACT_TALE_MARUSKA` | Dvaná z mesiacikov jej v prostred zimi dalo jahody. | 91 % | 29. 11. 2026 19.04.m4a @ 422.4 |
| 454 | `FACT_TALE_VODNIK` | Vodník býva v rybníku pod vodou. | 100 % | 29. 11. 2026 19.04.m4a @ 428.5 |
| 455 | `FACT_TALE_SNEHOVA_KRALOVNA` | Býva v paláci Zňadu, ďaleko na sévere. Ďakujem! | 86 % | 29. 11. 2026 19.04.m4a @ 432.6 |
| 456 | `SND_COW` | Zvuk. | 25 % | 29. 11. 2026 19.11.m4a @ 1.1 |
| 457 | `SND_DOG` | VUS, VUS, VUS, VUS | 27 % | 29. 11. 2026 19.11.m4a @ 6.5 |
| 458 | `SND_CAT` | Mňáááááá. | 50 % | 29. 11. 2026 19.11.m4a @ 10.3 |
| 459 | `SND_DUCK` | Kac kac kac kac kac | 90 % | 29. 11. 2026 19.11.m4a @ 14.9 |
| 460 | `SND_PIG` | – | 0 % | 29. 11. 2026 19.11.m4a @ 19.3 |
| 461 | `SND_SHEEP` | Béééé | 100 % | 29. 11. 2026 19.11.m4a @ 22.6 |
| 462 | `SND_ROOSTER` | Kukuruku! | 50 % | 29. 11. 2026 19.11.m4a @ 26.6 |
| 463 | `SND_HEN` | – | 0 % | 29. 11. 2026 19.11.m4a @ 31.2 |
| 464 | `SND_HORSE` | Ďakujem! | 15 % | 29. 11. 2026 19.11.m4a @ 36.1 |
| 465 | `SND_GOAT` | Meeeee... | 91 % | 29. 11. 2026 19.11.m4a @ 40.5 |
| 466 | `SND_FROG` | Máto. Poň. | 24 % | 29. 11. 2026 19.11.m4a @ 44.2 |
| 467 | `SND_BEE` | Brrrrrrrr | 13 % | 29. 11. 2026 19.11.m4a @ 49.1 |
| 468 | `SND_LION` | – | 0 % | 29. 11. 2026 19.11.m4a @ 53.1 |
| 469 | `SND_OWL` | – | 0 % | 29. 11. 2026 19.11.m4a @ 58.1 |
| 470 | `SND_SNAKE` | ZZZZZZZZZZZZZZZZZZZZZ | 0 % | 29. 11. 2026 19.11.m4a @ 64.0 |
| 471 | `SND_MOUSE` | Pipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipeipe | 16 % | 29. 11. 2026 19.11.m4a @ 68.2 |
| 472 | `SND_WOLF` | Boohoo! | 0 % | 29. 11. 2026 19.11.m4a @ 72.2 |
| 473 | `SND_DONKEY` | I, a, i, a... | 100 % | 29. 11. 2026 19.11.m4a @ 76.0 |
| 474 | `SND_ELEPHANT` | More To sous | 25 % | 29. 11. 2026 19.11.m4a @ 79.9 |
| 475 | `SND_MONKEY` | Uhuhuhuru huh, hua | 42 % | 29. 11. 2026 19.11.m4a @ 85.3 |
