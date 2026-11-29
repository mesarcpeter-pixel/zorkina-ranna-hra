# Zorkina ranná hra: scenár nahrávania pre Tatinka

Spolu **475 nahrávok** v 5 sedeniach. Toto je záväzný zoznam: ID a texty v hre (`data.js`) sa musia zhodovať s týmto súborom.

## Ako nahrávať

1. Telefón, aplikácia Diktafón / Hlasové poznámky. Tichá miestnosť (spálňa so záclonami je lepšia ako kuchyňa), telefón 20 cm od úst, bez hudby a TV.
2. **Jedno sedenie = jeden súbor.** Pomenuj ho `sedenie1`, `sedenie2`… (stačí aj jeden dlhý súbor so všetkým, ale po sedeniach je to bezpečnejšie).
3. Čítaj **iba text** v stĺpci Text, nie číslo ani ID. Po každej vete **2 sekundy ticho**.
4. Keď sa pomýliš, povedz **„znova“** a vetu zopakuj celú. Platí vždy posledný pokus.
5. Vetu, ktorú omylom preskočíš, nevadí. Program ju nájde ako chýbajúcu a vypíše ju na dodatočné nahratie.
6. Hovor pomalšie ako bežne a s úsmevom (úsmev je počuť). Vety s „…“ ukonči s hlasom hore, lebo za ne sa pripojí ďalšie slovo.
7. Vety s poznámkou „vtipne“ pokojne zahraj ako herec.
8. Hotové súbory pošli do počítača (AirDrop, e-mail, Google Drive) a ulož do priečinka hry `recordings/raw/`.

| Sedenie | Obsah | Počet | Odhad času |
| --- | --- | --- | --- |
| Sedenie 1 | Hlavné vety hry | 136 | cca 10 min |
| Sedenie 2 | Mená zvierat | 151 | cca 11 min |
| Sedenie 3 | Rozprávky, čísla, farby, tvary | 82 | cca 6 min |
| Sedenie 4 | Vedela si, že… | 86 | cca 6 min |
| Sedenie 5 | Zvuky zvierat | 20 | cca 3 min |

## Sedenie 1: Hlavné vety hry

Všetko, čo hru drží pokope: intro, nálada, rozcvičky, pochvaly, úvody levelov a záver. S týmto sedením a Sedením 2 je hra hrateľná.

| # | ID | Text | Ako |
| --- | --- | --- | --- |
| 1 | `INTRO_01` | Zorka, dobré ráno, tu je Tatinko. S Maminkou sme pre Teba vymysleli túto hru, aby sa ráno vstávalo s úsmevom a vždy sme sa ráno niečo nové naučili. Najprv mi povedz, ako sa máš? | pomaly, vrúcne |
| 2 | `REMIND_MOOD` | Ťukni na smajlíka, ako sa dnes máš. | veselo |
| 3 | `MOOD_GOOD` | Máš sa skvele, to je výborné. Určite budeš mať rovnako dobrý celý deň! Poďme sa spolu niečo naučiť. | nadšene |
| 4 | `MOOD_MEH` | Nemáš sa úplne skvele, tak to poďme zmeniť malou hrou! | jemne, potom veselo |
| 5 | `READY_Q` | Si pripravená? | otázka |
| 6 | `READY_YES` | Super, ide sa na to! | nadšene |
| 7 | `READY_AGAIN` | A teraz si už pripravená? | otázka |
| 8 | `READY_FORCE` | Vidím, že si ešte ospalá. Tak ťa zobudí prvá hádanka! | veselo |
| 9 | `L1_INTRO` | Prvý level bude nájsť správne zvieratko. Začneme rozcvičkou. | veselo |
| 10 | `L1_DONE` | Wau, takto dobre to ešte nikto nezvládol! | nadšene |
| 11 | `L2_INTRO` | Druhý level! Zvieratká sa tu v noci prechádzali a nechali stopy v snehu. Uhádneš, kto tu bol? | tajomne |
| 12 | `L2_DONE` | Si skutočná lesná detektívka! Ani lesník by to nevedel lepšie! | nadšene |
| 13 | `L3_INTRO` | Tretí level! Otvárame veľkú rozprávkovú knihu. Nájdeš rozprávkové postavy? | rozprávkovo |
| 14 | `L3_DONE` | Poznáš všetky rozprávky! Večer si jednu z nich prečítame. | veselo |
| 15 | `B_INTRO_COUNT` | Bonusové kolo! Dnes budeme počítať. Ukáž, aké máš šikovné prstíky. | veselo |
| 16 | `B_INTRO_SOUND` | Bonusové kolo! Zvieratká sa schovali a ozvali sa. Kto to tak robí? | otázka |
| 17 | `B_INTRO_COLOR` | Bonusové kolo! Dnes je na oblohe plno farebných balónikov. | veselo |
| 18 | `B_DONE` | Bonus hotový! Si úplná jednotka! | nadšene |
| 19 | `TIME_UP` | Ty si ale už úplne prebudená! Ideme na záver. | veselo |
| 20 | `STREAK_5` | Už päť rán za sebou! Si ranná šampiónka! | nadšene |
| 21 | `ALBUM_FULL` | Celá strana albumu je plná! Tu je Tvoja tajná nálepka, zlatý jednorožec! | slávnostne |
| 22 | `OUTRO_01` | Zorka, Ty si asi to najmúdrejšie dieťa na svete. Dnes budeš mať úžasný deň a nezabudni, zajtra ráno sa vidíme opäť! Pekný deň | vrúcne, na záver pomaly |
| 23 | `Q_ANIMAL` | Ktoré zvieratko je… | hlas ostane hore, akoby veta pokračovala |
| 24 | `Q_TRACK_WHO` | Kto nechal túto stopu? | otázka |
| 25 | `Q_TRACK_WHICH` | Toto je… | hlas ostane hore |
| 26 | `Q_TRACK_WHICH_2` | Ktorá stopa patrí tomuto zvieratku? | otázka |
| 27 | `Q_TALE` | Kto je… | hlas ostane hore |
| 28 | `Q_COUNT` | Spočítaj, koľko ich tu je! | veselo |
| 29 | `Q_NUMBER` | Ťukni na číslo… | hlas ostane hore |
| 30 | `Q_MORE` | Kde je ich viac? | otázka |
| 31 | `Q_SOUND` | Kto robí takýto zvuk? | otázka |
| 32 | `Q_COLOR` | Ktorý balónik je… | hlas ostane hore |
| 33 | `Q_SHAPE` | Ktorý tvar je… | hlas ostane hore |
| 34 | `SAY_THATS` | To je… | hlas ostane hore |
| 35 | `SAY_YES` | Áno, | radostne, krátko |
| 36 | `SAY_IS` | je… | hlas ostane hore |
| 37 | `SAY_NUMBER` | Správne, číslo… | hlas ostane hore |
| 38 | `FACT_PREFIX` | Vedela si, že… | tajomne, hlas hore |
| 39 | `Q_COMBO_1` | Ťukni na červené srdiečko! | veselo |
| 40 | `Q_COMBO_2` | Ťukni na žltú hviezdu! | veselo |
| 41 | `Q_COMBO_3` | Ťukni na modrý kruh! | veselo |
| 42 | `Q_COMBO_4` | Ťukni na zelený trojuholník! | veselo |
| 43 | `Q_COMBO_5` | Ťukni na fialový štvorec! | veselo |
| 44 | `Q_COMBO_6` | Ťukni na oranžový ovál! | veselo |
| 45 | `Q_COMBO_7` | Ťukni na ružové srdiečko! | veselo |
| 46 | `Q_COMBO_8` | Ťukni na biely polmesiac! | veselo |
| 47 | `CD_3` | Tri! | rázne, ako odpočítavanie |
| 48 | `CD_2` | Dva! | rázne, ako odpočítavanie |
| 49 | `CD_1` | Jeden! | rázne, ako odpočítavanie |
| 50 | `CD_GO` | Teraz! | rázne, ako odpočítavanie |
| 51 | `OK_01` | Si veľmi šikovná, Zorka! | veselo |
| 52 | `OK_02` | Výborne! | veselo |
| 53 | `OK_03` | Presne tak! | veselo |
| 54 | `OK_04` | Paráda, Zorka! | veselo |
| 55 | `OK_05` | Bum! Trafila si to! | veselo |
| 56 | `OK_06` | Wau, to bolo rýchle! | veselo |
| 57 | `OK_07` | Ty si ale múdra hlávka! | veselo |
| 58 | `OK_08` | Správne! Daj si so mnou päť! | veselo |
| 59 | `OK_09` | Áno, áno, áno! | veselo |
| 60 | `OK_10` | Bravó! | veselo |
| 61 | `OK_11` | Si hviezda! | veselo |
| 62 | `OK_12` | Hurá, máš to! | veselo |
| 63 | `OK_13` | Tlieskam, tlieskam! | veselo |
| 64 | `OK_14` | To je moja šikulka! | veselo |
| 65 | `OK_15` | Jej, správne! | veselo |
| 66 | `OK_16` | Ako blesk! | veselo |
| 67 | `OK_17` | Ťuk a hotovo! | veselo |
| 68 | `OK_18` | Si rýchlejšia ako zajko! | veselo |
| 69 | `OK_19` | Tvoja hlávka dnes ide na plné obrátky! | veselo |
| 70 | `OK_20` | Super, len tak ďalej! | veselo |
| 71 | `OK_21` | Ani múdra sova by to nevedela lepšie! | vtipne |
| 72 | `OK_22` | Ja by som sa pri tom zapotil a Ty to dáš hneď! | vtipne |
| 73 | `OK_23` | Toto by nevedel ani dinosaurus so zavretými očami! | vtipne |
| 74 | `OK_24` | Uhádla by si to, aj keby som to schoval pod perinku! | vtipne |
| 75 | `OK_25` | Zvieratká Ti teraz potichu tlieskajú labkami! | vtipne |
| 76 | `OK_26` | Tak toto musím povedať Tatinkovi! Ach, veď to som ja! | vtipne |
| 77 | `OK_27` | Tvoj mozog je dnes rýchlejší ako raňajky na stole! | vtipne |
| 78 | `OK_28` | Ojojoj, až mi od radosti odletela čiapka! | vtipne |
| 79 | `OK_29` | Wau, aj jednorožec sa od úžasu zatočil! | vtipne |
| 80 | `OK_30` | Si šikovnejšia ako celá škôlka dokopy! Ale psst, to je tajomstvo. | vtipne |
| 81 | `WRONG_01` | Asi si len zle ťukla, skús to ešte raz. | veselo |
| 82 | `WRONG_02` | Skoro! Skús ešte raz. | veselo |
| 83 | `WRONG_03` | Hups, to bol iný kamarát. Skús znova. | veselo |
| 84 | `WRONG_04` | Ten prstík sa asi ešte nezobudil. Ešte raz! | veselo |
| 85 | `WRONG_05` | Pozri sa poriadne, Ty to vieš! | veselo |
| 86 | `WRONG_06` | Ojoj, to nebol on. Nevadí, skús ďalší. | veselo |
| 87 | `WRONG_07` | Aj ja sa ráno pomýlim. Ešte jeden pokus! | veselo |
| 88 | `WRONG_08` | Takmer! Tvoja hlávka už vie, ktorý to je. | veselo |
| 89 | `WRONG_09` | Tento obrázok sa práve zasmial, lebo to nebol on! | vtipne |
| 90 | `WRONG_10` | Bzzz, zlé tlačidlo! Ale máš ešte jedno, skús ho! | vtipne |
| 91 | `HINT_01` | Pozri, ktorý obrázok na Teba máva! | veselo |
| 92 | `HINT_02` | Ten, ktorý poskakuje, Ti chce niečo povedať. | veselo |
| 93 | `HINT_03` | Pssst, ja by som ťukol na ten, čo sa trblieta. | veselo |
| 94 | `HINT_04` | Pomôžem Ti, pozri sa na ten svietiaci. | veselo |
| 95 | `LEVEL_DONE_01` | Level hotový! Si šampiónka! | veselo |
| 96 | `LEVEL_DONE_02` | Päť z piatich, to je rekord! | veselo |
| 97 | `LEVEL_DONE_03` | Získala si novú hviezdičku! | veselo |
| 98 | `LEVEL_DONE_04` | Už si v polovici cesty, len tak ďalej! | veselo |
| 99 | `LEVEL_DONE_05` | Ešte jeden level a si kráľovnou rána! | veselo |
| 100 | `LEVEL_DONE_06` | Si múdra ako sova a rýchla ako zajko! | veselo |
| 101 | `LEVEL_DONE_07` | Ďalší level zdolaný, ide Ti to ako po masle! | veselo |
| 102 | `LEVEL_DONE_08` | Si úplne neporaziteľná! | veselo |
| 103 | `LEVEL_DONE_09` | Tak toto musím večer povedať Maminke! | veselo |
| 104 | `LEVEL_DONE_10` | Toto si zaslúži tanec víťazstva! Zatancuj si so mnou! | vtipne |
| 105 | `LEVEL_DONE_11` | Zvieratká by Ti zatlieskali, keby mali ruky! | vtipne |
| 106 | `LEVEL_DONE_12` | Tvoja hlávka je dnes taká múdra, že jej treba kráľovskú korunku! | vtipne |
| 107 | `LEVEL_DONE_13` | Zákon škôlky: kto vie toto, môže si dať dnes veľkú pusu od Maminky! | vtipne |
| 108 | `LEVEL_DONE_14` | Wau, takto rýchlo to nezvládol ani dráčik so siedmimi hlavami! | vtipne |
| 109 | `LEVEL_DONE_15` | Hotovo! Teraz si zaslúžiš veľký úsmev do zrkadla! | vtipne |
| 110 | `WARMUP_01` | Vyskoč trikrát ako zajíček! Hop, hop, hop! | veselo |
| 111 | `WARMUP_02` | Zatras sa ako mokrý psok! | veselo |
| 112 | `WARMUP_03` | Zarev ako lev, čo najhlasnejšie! | veselo |
| 113 | `WARMUP_04` | Natiahni sa vysoko ako žirafa! | veselo |
| 114 | `WARMUP_05` | Zamávaj rukami ako vtáčik krídlami! | veselo |
| 115 | `WARMUP_06` | Zamňaukaj ako ospalá mačička! | veselo |
| 116 | `WARMUP_07` | Zahraj sa na sochu, nehýb sa, kým napočítam do troch! | veselo |
| 117 | `WARMUP_08` | Pokrúž hlavou ako sova! | veselo |
| 118 | `WARMUP_09` | Zatlieskaj päťkrát a dupni nohou! | veselo |
| 119 | `WARMUP_10` | Urob žabku a raz poriadne vyskoč! | veselo |
| 120 | `WARMUP_11` | Zívni poriadne ako hroch, áááá! | veselo |
| 121 | `WARMUP_12` | Zavolaj Maminku, nech Ťa pošteklí! | veselo |
| 122 | `FUNNY_WAKE_01` | Vieš, čo robí ospalý slimák? Ide ešte pomalšie! Ale my budeme rýchle ako blesk. | veselo |
| 123 | `FUNNY_WAKE_02` | Aj medvede ráno zívajú takto: Ááááaaa! Skús to aj Ty! | veselo |
| 124 | `FUNNY_WAKE_03` | Tvoje pery si teraz oblečú úsmev, raz, dva, tri! | veselo |
| 125 | `FUNNY_WAKE_04` | Pssst, jednorožec mi povedal, že dnes bude veľmi dobrý deň. | veselo |
| 126 | `FUNNY_WAKE_05` | Zlá nálada, vypadni! Fuuu! Odfukneme ju spolu! | veselo |
| 127 | `FUNNY_WAKE_06` | Ja viem, čo pomôže: malá hádanka a veľký úsmev! | veselo |
| 128 | `TRANS_01` | Poďme ďalej, čaká nás nové dobrodružstvo! | veselo |
| 129 | `TRANS_02` | Si pripravená na ďalšiu hádanku? | otázka |
| 130 | `TRANS_03` | Nadýchni sa… a vydýchni… Ide sa na to! | veselo |
| 131 | `TRANS_04` | Drž sa, jednorožec nás odvezie do ďalšieho levelu! | veselo |
| 132 | `TRANS_05` | Ach, čo je toto? Nový level! | veselo |
| 133 | `TRANS_06` | Ešte kúsok a máš celé ráno vyhrané! | veselo |
| 134 | `OUTRO_02` | Dnes si nazbierala úplne všetky hviezdičky! | veselo |
| 135 | `OUTRO_03` | Tvoja nová nálepka je už v albume! | veselo |
| 136 | `OUTRO_04` | Teraz sa rýchlo obliecť, vyčistiť zuby a hurá do škôlky! | veselo |

## Sedenie 2: Mená zvierat

Krátke slová. Najprv anglicky ako otázka, potom anglicky oznamovacie, potom po slovensky. Medzi slovami 2 sekundy ticho.

| # | ID | Text | Ako |
| --- | --- | --- | --- |
| 137 | `W_EN_UNICORN_Q` | Unicorn? | anglicky, ako otázka |
| 138 | `W_EN_CAT_Q` | Cat? | anglicky, ako otázka |
| 139 | `W_EN_DOG_Q` | Dog? | anglicky, ako otázka |
| 140 | `W_EN_COW_Q` | Cow? | anglicky, ako otázka |
| 141 | `W_EN_PIG_Q` | Pig? | anglicky, ako otázka |
| 142 | `W_EN_HORSE_Q` | Horse? | anglicky, ako otázka |
| 143 | `W_EN_SHEEP_Q` | Sheep? | anglicky, ako otázka |
| 144 | `W_EN_HEN_Q` | Hen? | anglicky, ako otázka |
| 145 | `W_EN_DUCK_Q` | Duck? | anglicky, ako otázka |
| 146 | `W_EN_ELEPHANT_Q` | Elephant? | anglicky, ako otázka |
| 147 | `W_EN_LION_Q` | Lion? | anglicky, ako otázka |
| 148 | `W_EN_GIRAFFE_Q` | Giraffe? | anglicky, ako otázka |
| 149 | `W_EN_FISH_Q` | Fish? | anglicky, ako otázka |
| 150 | `W_EN_FROG_Q` | Frog? | anglicky, ako otázka |
| 151 | `W_EN_RABBIT_Q` | Rabbit? | anglicky, ako otázka |
| 152 | `W_EN_BEAR_Q` | Bear? | anglicky, ako otázka |
| 153 | `W_EN_MOUSE_Q` | Mouse? | anglicky, ako otázka |
| 154 | `W_EN_BUTTERFLY_Q` | Butterfly? | anglicky, ako otázka |
| 155 | `W_EN_MONKEY_Q` | Monkey? | anglicky, ako otázka |
| 156 | `W_EN_TIGER_Q` | Tiger? | anglicky, ako otázka |
| 157 | `W_EN_ZEBRA_Q` | Zebra? | anglicky, ako otázka |
| 158 | `W_EN_PENGUIN_Q` | Penguin? | anglicky, ako otázka |
| 159 | `W_EN_OWL_Q` | Owl? | anglicky, ako otázka |
| 160 | `W_EN_FOX_Q` | Fox? | anglicky, ako otázka |
| 161 | `W_EN_SQUIRREL_Q` | Squirrel? | anglicky, ako otázka |
| 162 | `W_EN_HEDGEHOG_Q` | Hedgehog? | anglicky, ako otázka |
| 163 | `W_EN_TURTLE_Q` | Turtle? | anglicky, ako otázka |
| 164 | `W_EN_SNAIL_Q` | Snail? | anglicky, ako otázka |
| 165 | `W_EN_LADYBUG_Q` | Ladybug? | anglicky, ako otázka |
| 166 | `W_EN_BEE_Q` | Bee? | anglicky, ako otázka |
| 167 | `W_EN_SNAKE_Q` | Snake? | anglicky, ako otázka |
| 168 | `W_EN_WOLF_Q` | Wolf? | anglicky, ako otázka |
| 169 | `W_EN_DEER_Q` | Deer? | anglicky, ako otázka |
| 170 | `W_EN_BAT_Q` | Bat? | anglicky, ako otázka |
| 171 | `W_EN_EAGLE_Q` | Eagle? | anglicky, ako otázka |
| 172 | `W_EN_HIPPO_Q` | Hippo? | anglicky, ako otázka |
| 173 | `W_EN_CROCODILE_Q` | Crocodile? | anglicky, ako otázka |
| 174 | `W_EN_DOLPHIN_Q` | Dolphin? | anglicky, ako otázka |
| 175 | `W_EN_SHARK_Q` | Shark? | anglicky, ako otázka |
| 176 | `W_EN_WHALE_Q` | Whale? | anglicky, ako otázka |
| 177 | `W_EN_OCTOPUS_Q` | Octopus? | anglicky, ako otázka |
| 178 | `W_EN_PARROT_Q` | Parrot? | anglicky, ako otázka |
| 179 | `W_EN_KANGAROO_Q` | Kangaroo? | anglicky, ako otázka |
| 180 | `W_EN_PANDA_Q` | Panda? | anglicky, ako otázka |
| 181 | `W_EN_CAMEL_Q` | Camel? | anglicky, ako otázka |
| 182 | `W_EN_FLAMINGO_Q` | Flamingo? | anglicky, ako otázka |
| 183 | `W_EN_DINOSAUR_Q` | Dinosaur? | anglicky, ako otázka |
| 184 | `W_EN_ROOSTER_Q` | Rooster? | anglicky, ako otázka |
| 185 | `W_EN_GOAT_Q` | Goat? | anglicky, ako otázka |
| 186 | `W_EN_DONKEY_Q` | Donkey? | anglicky, ako otázka |
| 187 | `W_EN_UNICORN` | unicorn | anglicky, oznamovacie |
| 188 | `W_EN_CAT` | cat | anglicky, oznamovacie |
| 189 | `W_EN_DOG` | dog | anglicky, oznamovacie |
| 190 | `W_EN_COW` | cow | anglicky, oznamovacie |
| 191 | `W_EN_PIG` | pig | anglicky, oznamovacie |
| 192 | `W_EN_HORSE` | horse | anglicky, oznamovacie |
| 193 | `W_EN_SHEEP` | sheep | anglicky, oznamovacie |
| 194 | `W_EN_HEN` | hen | anglicky, oznamovacie |
| 195 | `W_EN_DUCK` | duck | anglicky, oznamovacie |
| 196 | `W_EN_ELEPHANT` | elephant | anglicky, oznamovacie |
| 197 | `W_EN_LION` | lion | anglicky, oznamovacie |
| 198 | `W_EN_GIRAFFE` | giraffe | anglicky, oznamovacie |
| 199 | `W_EN_FISH` | fish | anglicky, oznamovacie |
| 200 | `W_EN_FROG` | frog | anglicky, oznamovacie |
| 201 | `W_EN_RABBIT` | rabbit | anglicky, oznamovacie |
| 202 | `W_EN_BEAR` | bear | anglicky, oznamovacie |
| 203 | `W_EN_MOUSE` | mouse | anglicky, oznamovacie |
| 204 | `W_EN_BUTTERFLY` | butterfly | anglicky, oznamovacie |
| 205 | `W_EN_MONKEY` | monkey | anglicky, oznamovacie |
| 206 | `W_EN_TIGER` | tiger | anglicky, oznamovacie |
| 207 | `W_EN_ZEBRA` | zebra | anglicky, oznamovacie |
| 208 | `W_EN_PENGUIN` | penguin | anglicky, oznamovacie |
| 209 | `W_EN_OWL` | owl | anglicky, oznamovacie |
| 210 | `W_EN_FOX` | fox | anglicky, oznamovacie |
| 211 | `W_EN_SQUIRREL` | squirrel | anglicky, oznamovacie |
| 212 | `W_EN_HEDGEHOG` | hedgehog | anglicky, oznamovacie |
| 213 | `W_EN_TURTLE` | turtle | anglicky, oznamovacie |
| 214 | `W_EN_SNAIL` | snail | anglicky, oznamovacie |
| 215 | `W_EN_LADYBUG` | ladybug | anglicky, oznamovacie |
| 216 | `W_EN_BEE` | bee | anglicky, oznamovacie |
| 217 | `W_EN_SNAKE` | snake | anglicky, oznamovacie |
| 218 | `W_EN_WOLF` | wolf | anglicky, oznamovacie |
| 219 | `W_EN_DEER` | deer | anglicky, oznamovacie |
| 220 | `W_EN_BAT` | bat | anglicky, oznamovacie |
| 221 | `W_EN_EAGLE` | eagle | anglicky, oznamovacie |
| 222 | `W_EN_HIPPO` | hippo | anglicky, oznamovacie |
| 223 | `W_EN_CROCODILE` | crocodile | anglicky, oznamovacie |
| 224 | `W_EN_DOLPHIN` | dolphin | anglicky, oznamovacie |
| 225 | `W_EN_SHARK` | shark | anglicky, oznamovacie |
| 226 | `W_EN_WHALE` | whale | anglicky, oznamovacie |
| 227 | `W_EN_OCTOPUS` | octopus | anglicky, oznamovacie |
| 228 | `W_EN_PARROT` | parrot | anglicky, oznamovacie |
| 229 | `W_EN_KANGAROO` | kangaroo | anglicky, oznamovacie |
| 230 | `W_EN_PANDA` | panda | anglicky, oznamovacie |
| 231 | `W_EN_CAMEL` | camel | anglicky, oznamovacie |
| 232 | `W_EN_FLAMINGO` | flamingo | anglicky, oznamovacie |
| 233 | `W_EN_DINOSAUR` | dinosaur | anglicky, oznamovacie |
| 234 | `W_EN_ROOSTER` | rooster | anglicky, oznamovacie |
| 235 | `W_EN_GOAT` | goat | anglicky, oznamovacie |
| 236 | `W_EN_DONKEY` | donkey | anglicky, oznamovacie |
| 237 | `W_UNICORN` | jednorožec | oznamovacie |
| 238 | `W_CAT` | mačička | oznamovacie |
| 239 | `W_DOG` | psok | oznamovacie |
| 240 | `W_COW` | krava | oznamovacie |
| 241 | `W_PIG` | prasiatko | oznamovacie |
| 242 | `W_HORSE` | koník | oznamovacie |
| 243 | `W_SHEEP` | ovečka | oznamovacie |
| 244 | `W_HEN` | sliepka | oznamovacie |
| 245 | `W_DUCK` | kačička | oznamovacie |
| 246 | `W_ELEPHANT` | slon | oznamovacie |
| 247 | `W_LION` | lev | oznamovacie |
| 248 | `W_GIRAFFE` | žirafa | oznamovacie |
| 249 | `W_FISH` | rybka | oznamovacie |
| 250 | `W_FROG` | žabka | oznamovacie |
| 251 | `W_RABBIT` | zajko | oznamovacie |
| 252 | `W_BEAR` | medveď | oznamovacie |
| 253 | `W_MOUSE` | myška | oznamovacie |
| 254 | `W_BUTTERFLY` | motýľ | oznamovacie |
| 255 | `W_MONKEY` | opica | oznamovacie |
| 256 | `W_TIGER` | tiger | oznamovacie |
| 257 | `W_ZEBRA` | zebra | oznamovacie |
| 258 | `W_PENGUIN` | tučniak | oznamovacie |
| 259 | `W_OWL` | sova | oznamovacie |
| 260 | `W_FOX` | líška | oznamovacie |
| 261 | `W_SQUIRREL` | veverička | oznamovacie |
| 262 | `W_HEDGEHOG` | ježko | oznamovacie |
| 263 | `W_TURTLE` | korytnačka | oznamovacie |
| 264 | `W_SNAIL` | slimák | oznamovacie |
| 265 | `W_LADYBUG` | lienka | oznamovacie |
| 266 | `W_BEE` | včielka | oznamovacie |
| 267 | `W_SNAKE` | had | oznamovacie |
| 268 | `W_WOLF` | vlk | oznamovacie |
| 269 | `W_DEER` | jeleň | oznamovacie |
| 270 | `W_BAT` | netopier | oznamovacie |
| 271 | `W_EAGLE` | orol | oznamovacie |
| 272 | `W_HIPPO` | hroch | oznamovacie |
| 273 | `W_CROCODILE` | krokodíl | oznamovacie |
| 274 | `W_DOLPHIN` | delfín | oznamovacie |
| 275 | `W_SHARK` | žralok | oznamovacie |
| 276 | `W_WHALE` | veľryba | oznamovacie |
| 277 | `W_OCTOPUS` | chobotnica | oznamovacie |
| 278 | `W_PARROT` | papagáj | oznamovacie |
| 279 | `W_KANGAROO` | klokan | oznamovacie |
| 280 | `W_PANDA` | panda | oznamovacie |
| 281 | `W_CAMEL` | ťava | oznamovacie |
| 282 | `W_FLAMINGO` | plameniak | oznamovacie |
| 283 | `W_DINOSAUR` | dinosaurus | oznamovacie |
| 284 | `W_ROOSTER` | kohút | oznamovacie |
| 285 | `W_GOAT` | kozička | oznamovacie |
| 286 | `W_DONKEY` | oslík | oznamovacie |
| 287 | `W_HUMAN` | dieťatko | oznamovacie |

## Sedenie 3: Rozprávky, čísla, farby, tvary

Mená rozprávkových postáv, čísla 1 až 10, farby a tvary.

| # | ID | Text | Ako |
| --- | --- | --- | --- |
| 288 | `W_CERVENA_CIAPOCKA_Q` | Červená čiapočka? | otázka |
| 289 | `W_VLK_Q` | Vlk? | otázka |
| 290 | `W_TRI_PRASIATKA_Q` | Tri prasiatka? | otázka |
| 291 | `W_JEZIBABA_Q` | Ježibaba? | otázka |
| 292 | `W_ZLATA_RYBKA_Q` | Zlatá rybka? | otázka |
| 293 | `W_DRAK_Q` | Sedemhlavý drak? | otázka |
| 294 | `W_POPOLUSKA_Q` | Popoluška? | otázka |
| 295 | `W_SNEHULIENKA_Q` | Snehulienka? | otázka |
| 296 | `W_TRPASLIK_Q` | Trpaslík? | otázka |
| 297 | `W_JANKO_HRASKO_Q` | Janko Hraško? | otázka |
| 298 | `W_JANKO_MARIENKA_Q` | Janko a Marienka? | otázka |
| 299 | `W_KOCUR_Q` | Kocúr v čižmách? | otázka |
| 300 | `W_PINOKIO_Q` | Pinokio? | otázka |
| 301 | `W_ZABI_KRAL_Q` | Žabí kráľ? | otázka |
| 302 | `W_RUZENKA_Q` | Šípková Ruženka? | otázka |
| 303 | `W_PRINCEZNA_HRASOK_Q` | Princezná na hrášku? | otázka |
| 304 | `W_ZLATOVLASKA_Q` | Zlatovláska? | otázka |
| 305 | `W_MARUSKA_Q` | Maruška? | otázka |
| 306 | `W_VODNIK_Q` | Vodník? | otázka |
| 307 | `W_SNEHOVA_KRALOVNA_Q` | Snehová kráľovná? | otázka |
| 308 | `W_CERVENA_CIAPOCKA` | Červená čiapočka | oznamovacie |
| 309 | `W_VLK` | Vlk | oznamovacie |
| 310 | `W_TRI_PRASIATKA` | Tri prasiatka | oznamovacie |
| 311 | `W_JEZIBABA` | Ježibaba | oznamovacie |
| 312 | `W_ZLATA_RYBKA` | Zlatá rybka | oznamovacie |
| 313 | `W_DRAK` | Sedemhlavý drak | oznamovacie |
| 314 | `W_POPOLUSKA` | Popoluška | oznamovacie |
| 315 | `W_SNEHULIENKA` | Snehulienka | oznamovacie |
| 316 | `W_TRPASLIK` | Trpaslík | oznamovacie |
| 317 | `W_JANKO_HRASKO` | Janko Hraško | oznamovacie |
| 318 | `W_JANKO_MARIENKA` | Janko a Marienka | oznamovacie |
| 319 | `W_KOCUR` | Kocúr v čižmách | oznamovacie |
| 320 | `W_PINOKIO` | Pinokio | oznamovacie |
| 321 | `W_ZABI_KRAL` | Žabí kráľ | oznamovacie |
| 322 | `W_RUZENKA` | Šípková Ruženka | oznamovacie |
| 323 | `W_PRINCEZNA_HRASOK` | Princezná na hrášku | oznamovacie |
| 324 | `W_ZLATOVLASKA` | Zlatovláska | oznamovacie |
| 325 | `W_MARUSKA` | Maruška | oznamovacie |
| 326 | `W_VODNIK` | Vodník | oznamovacie |
| 327 | `W_SNEHOVA_KRALOVNA` | Snehová kráľovná | oznamovacie |
| 328 | `W_NUM_1_Q` | jeden? | otázka |
| 329 | `W_NUM_2_Q` | dva? | otázka |
| 330 | `W_NUM_3_Q` | tri? | otázka |
| 331 | `W_NUM_4_Q` | štyri? | otázka |
| 332 | `W_NUM_5_Q` | päť? | otázka |
| 333 | `W_NUM_6_Q` | šesť? | otázka |
| 334 | `W_NUM_7_Q` | sedem? | otázka |
| 335 | `W_NUM_8_Q` | osem? | otázka |
| 336 | `W_NUM_9_Q` | deväť? | otázka |
| 337 | `W_NUM_10_Q` | desať? | otázka |
| 338 | `W_NUM_1` | jeden | oznamovacie |
| 339 | `W_NUM_2` | dva | oznamovacie |
| 340 | `W_NUM_3` | tri | oznamovacie |
| 341 | `W_NUM_4` | štyri | oznamovacie |
| 342 | `W_NUM_5` | päť | oznamovacie |
| 343 | `W_NUM_6` | šesť | oznamovacie |
| 344 | `W_NUM_7` | sedem | oznamovacie |
| 345 | `W_NUM_8` | osem | oznamovacie |
| 346 | `W_NUM_9` | deväť | oznamovacie |
| 347 | `W_NUM_10` | desať | oznamovacie |
| 348 | `W_COL_RED_Q` | červený? | otázka |
| 349 | `W_COL_BLUE_Q` | modrý? | otázka |
| 350 | `W_COL_YELLOW_Q` | žltý? | otázka |
| 351 | `W_COL_GREEN_Q` | zelený? | otázka |
| 352 | `W_COL_ORANGE_Q` | oranžový? | otázka |
| 353 | `W_COL_PURPLE_Q` | fialový? | otázka |
| 354 | `W_COL_PINK_Q` | ružový? | otázka |
| 355 | `W_COL_WHITE_Q` | biely? | otázka |
| 356 | `W_COL_BLACK_Q` | čierny? | otázka |
| 357 | `W_COL_BROWN_Q` | hnedý? | otázka |
| 358 | `W_COL_GREY_Q` | sivý? | otázka |
| 359 | `W_COL_LIGHTBLUE_Q` | svetlomodrý? | otázka |
| 360 | `W_SHP_CIRCLE_Q` | kruh? | otázka |
| 361 | `W_SHP_SQUARE_Q` | štvorec? | otázka |
| 362 | `W_SHP_TRIANGLE_Q` | trojuholník? | otázka |
| 363 | `W_SHP_HEART_Q` | srdiečko? | otázka |
| 364 | `W_SHP_STAR_Q` | hviezda? | otázka |
| 365 | `W_SHP_RECTANGLE_Q` | obdĺžnik? | otázka |
| 366 | `W_SHP_OVAL_Q` | ovál? | otázka |
| 367 | `W_SHP_MOON_Q` | polmesiac? | otázka |
| 368 | `W_SHP_DIAMOND_Q` | kosoštvorec? | otázka |
| 369 | `W_SHP_HEXAGON_Q` | šesťuholník? | otázka |

## Sedenie 4: Vedela si, že…

Krátke zaujímavosti, ktoré zaznejú po správnej odpovedi. Čítaj ich bez úvodu „Vedela si, že“, ten je nahratý zvlášť.

| # | ID | Text | Ako |
| --- | --- | --- | --- |
| 370 | `FACT_UNICORN` | Jednorožec žije iba v rozprávkach a má jeden roh. | rozprávačsky |
| 371 | `FACT_CAT` | Mačička v tme vidí lepšie ako my. | rozprávačsky |
| 372 | `FACT_DOG` | Psok cíti voňavky omnoho lepšie ako človek. | rozprávačsky |
| 373 | `FACT_COW` | Krava nám dáva mlieko. | rozprávačsky |
| 374 | `FACT_PIG` | Prasiatko sa váľa v blate, aby sa ochladilo. | rozprávačsky |
| 375 | `FACT_HORSE` | Koník vie spať aj postojačky. | rozprávačsky |
| 376 | `FACT_SHEEP` | Z vlny ovečky sa robia teplé svetre. | rozprávačsky |
| 377 | `FACT_HEN` | Sliepka znáša vajíčka. | rozprávačsky |
| 378 | `FACT_DUCK` | Kačička má perie, ktoré nepremokne. | rozprávačsky |
| 379 | `FACT_ELEPHANT` | Slon pije vodu pomocou chobota. | rozprávačsky |
| 380 | `FACT_LION` | Lev je kráľ zvierat a cez deň veľa spinká. | rozprávačsky |
| 381 | `FACT_GIRAFFE` | Žirafa je vyššia ako dvaja Tatinkovia postavení na sebe. | rozprávačsky |
| 382 | `FACT_FISH` | Rybka dýcha pod vodou žiabrami. | rozprávačsky |
| 383 | `FACT_FROG` | Žabka bola najprv malý žubrienok. | rozprávačsky |
| 384 | `FACT_RABBIT` | Zajko má dlhé uši, aby dobre počul. | rozprávačsky |
| 385 | `FACT_BEAR` | Medveď celú zimu spí v brlohu. | rozprávačsky |
| 386 | `FACT_MOUSE` | Myška sa zmestí aj do maličkej dierky. | rozprávačsky |
| 387 | `FACT_BUTTERFLY` | Motýľ bol najprv húsenica. | rozprávačsky |
| 388 | `FACT_MONKEY` | Niektoré opice sa vedia držať chvostom ako piatou rukou. | rozprávačsky |
| 389 | `FACT_TIGER` | Každý tiger má pásiky trochu inak. | rozprávačsky |
| 390 | `FACT_ZEBRA` | Zebra vyzerá ako koník v pyžame. | rozprávačsky |
| 391 | `FACT_PENGUIN` | Tučniak nevie lietať, ale výborne pláva. | rozprávačsky |
| 392 | `FACT_OWL` | Sova vie otočiť hlavu skoro úplne dozadu. | rozprávačsky |
| 393 | `FACT_FOX` | Líška sa v zime prikrýva svojím huňatým chvostom. | rozprávačsky |
| 394 | `FACT_SQUIRREL` | Veverička si na zimu schováva oriešky. | rozprávačsky |
| 395 | `FACT_HEDGEHOG` | Ježko má na chrbte tisíce pichliačov. | rozprávačsky |
| 396 | `FACT_TURTLE` | Korytnačka nosí svoj domček stále na chrbte. | rozprávačsky |
| 397 | `FACT_SNAIL` | Slimák nosí ulitu ako domček. | rozprávačsky |
| 398 | `FACT_LADYBUG` | Lienka má na krídlach čierne bodky. | rozprávačsky |
| 399 | `FACT_BEE` | Včielka robí med. | rozprávačsky |
| 400 | `FACT_SNAKE` | Had nemá nohy, a predsa sa rýchlo pohybuje. | rozprávačsky |
| 401 | `FACT_WOLF` | Vlky žijú v skupine, ktorá sa volá svorka. | rozprávačsky |
| 402 | `FACT_DEER` | Jeleňovi každý rok narastú nové parohy. | rozprávačsky |
| 403 | `FACT_BAT` | Netopier spí dolu hlavou a lieta v noci. | rozprávačsky |
| 404 | `FACT_EAGLE` | Orol z výšky uvidí aj maličkú myšku. | rozprávačsky |
| 405 | `FACT_HIPPO` | Hroch je celý deň vo vode, aby mu nebolo horúco. | rozprávačsky |
| 406 | `FACT_CROCODILE` | Krokodíl nevie vyplaziť jazyk. | rozprávačsky |
| 407 | `FACT_DOLPHIN` | Delfíny sa rozprávajú pískaním. | rozprávačsky |
| 408 | `FACT_SHARK` | Žralokovi stále rastú nové zuby. | rozprávačsky |
| 409 | `FACT_WHALE` | Veľryba je najväčšie zviera na svete. | rozprávačsky |
| 410 | `FACT_OCTOPUS` | Chobotnica má osem chápadiel. | rozprávačsky |
| 411 | `FACT_PARROT` | Papagáj vie zopakovať, čo mu povieš. | rozprávačsky |
| 412 | `FACT_KANGAROO` | Klokan nosí mláďa vo vrecku na brušku. | rozprávačsky |
| 413 | `FACT_PANDA` | Panda je skoro celý deň bambus. | rozprávačsky |
| 414 | `FACT_CAMEL` | Ťava vydrží dlho bez vody. | rozprávačsky |
| 415 | `FACT_FLAMINGO` | Plameniak je ružový od jedla, ktoré je. | rozprávačsky |
| 416 | `FACT_DINOSAUR` | Dinosaury žili dávno, dávno pred ľuďmi. | rozprávačsky |
| 417 | `FACT_ROOSTER` | Kohút ráno budí celý dvor. | rozprávačsky |
| 418 | `FACT_GOAT` | Kozička vie liezť po skalách. | rozprávačsky |
| 419 | `FACT_DONKEY` | Oslík unesie ťažký náklad. | rozprávačsky |
| 420 | `FACT_TRACK_CAT` | Mačička chodí potichu, lebo pazúriky schová do labky. | rozprávačsky |
| 421 | `FACT_TRACK_DOG` | Psok má v stope pazúriky, mačička nie. | rozprávačsky |
| 422 | `FACT_TRACK_DUCK` | Kačička má medzi prstami blanu ako plavecké žabky. | rozprávačsky |
| 423 | `FACT_TRACK_HEN` | Vtáčia stopa vyzerá ako malá šípka. | rozprávačsky |
| 424 | `FACT_TRACK_HUMAN` | Toto je stopa človeka, možno aj Tvoja! | rozprávačsky |
| 425 | `FACT_TRACK_BEAR` | Medveď má v stope päť prstov ako človek. | rozprávačsky |
| 426 | `FACT_TRACK_HORSE` | Koník má na kopyte podkovu ako topánku. | rozprávačsky |
| 427 | `FACT_TRACK_COW` | Krava má kopyto rozdelené na dve časti. | rozprávačsky |
| 428 | `FACT_TRACK_DEER` | Jeleň a srnka majú stopu ako srdiečko. | rozprávačsky |
| 429 | `FACT_TRACK_RABBIT` | Zajko skáče, preto sú jeho dlhé zadné labky vpredu. | rozprávačsky |
| 430 | `FACT_TRACK_SNAKE` | Had nemá nohy, takže necháva vlnovku. | rozprávačsky |
| 431 | `FACT_TRACK_ELEPHANT` | Slon má stopu veľkú ako tanier. | rozprávačsky |
| 432 | `FACT_TRACK_MOUSE` | Myška ťahá po snehu chvostík. | rozprávačsky |
| 433 | `FACT_TRACK_FOX` | Líška kladie labky presne za seba ako modelka. | rozprávačsky |
| 434 | `FACT_TRACK_HEDGEHOG` | Ježko má labky skoro ako maličké ručičky. | rozprávačsky |
| 435 | `FACT_TRACK_DINOSAUR` | Aj dinosaury nechali stopy, ktoré nájdeme dodnes v kameňoch! | rozprávačsky |
| 436 | `FACT_TALE_CERVENA_CIAPOCKA` | Nesie babičke košík cez les. | rozprávačsky |
| 437 | `FACT_TALE_VLK` | Vlk sa prezliekol za babičku, ale čiapočku neoklamal. | rozprávačsky |
| 438 | `FACT_TALE_TRI_PRASIATKA` | Najlepší domček bol ten z tehiel. | rozprávačsky |
| 439 | `FACT_TALE_JEZIBABA` | Ježibaba bývala v perníkovej chalúpke. | rozprávačsky |
| 440 | `FACT_TALE_ZLATA_RYBKA` | Zlatá rybka vie splniť tri želania. | rozprávačsky |
| 441 | `FACT_TALE_DRAK` | Drak má v slovenskej rozprávke až sedem hláv. | rozprávačsky |
| 442 | `FACT_TALE_POPOLUSKA` | Na plese stratila sklenenú črievičku. | rozprávačsky |
| 443 | `FACT_TALE_SNEHULIENKA` | Bývala so siedmimi trpaslíkmi v lese. | rozprávačsky |
| 444 | `FACT_TALE_TRPASLIK` | Trpaslíci pracujú v bani a hľadajú drahé kamene. | rozprávačsky |
| 445 | `FACT_TALE_JANKO_HRASKO` | Bol malý ako hrášok, ale veľmi silný. | rozprávačsky |
| 446 | `FACT_TALE_JANKO_MARIENKA` | Našli v lese chalúpku z perníka. | rozprávačsky |
| 447 | `FACT_TALE_KOCUR` | Múdry kocúr pomohol svojmu pánovi stať sa princom. | rozprávačsky |
| 448 | `FACT_TALE_PINOKIO` | Keď klamal, narastal mu nos. | rozprávačsky |
| 449 | `FACT_TALE_ZABI_KRAL` | Zo žabky sa nakoniec stal princ. | rozprávačsky |
| 450 | `FACT_TALE_RUZENKA` | Spala celých sto rokov. | rozprávačsky |
| 451 | `FACT_TALE_PRINCEZNA_HRASOK` | Pocítila hrášok aj cez mnoho perín. | rozprávačsky |
| 452 | `FACT_TALE_ZLATOVLASKA` | Mala vlasy ako zo zlata. | rozprávačsky |
| 453 | `FACT_TALE_MARUSKA` | Dvanásť mesiačikov jej uprostred zimy dalo jahody. | rozprávačsky |
| 454 | `FACT_TALE_VODNIK` | Vodník býva v rybníku pod vodou. | rozprávačsky |
| 455 | `FACT_TALE_SNEHOVA_KRALOVNA` | Býva v paláci z ľadu ďaleko na severe. | rozprávačsky |

## Sedenie 5: Zvuky zvierat

Tu sa neprečítava text, ale napodobňuje zvieratko. Pokojne prehnane, Zorka sa má smiať.

| # | ID | Text | Ako |
| --- | --- | --- | --- |
| 456 | `SND_COW` | Búúú | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 457 | `SND_DOG` | Hav hav! | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 458 | `SND_CAT` | Mňau | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 459 | `SND_DUCK` | Kač kač kač | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 460 | `SND_PIG` | Chro chro | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 461 | `SND_SHEEP` | Béééé | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 462 | `SND_ROOSTER` | Kikirikí! | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 463 | `SND_HEN` | Kot kot kodák | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 464 | `SND_HORSE` | Ihaháá (erdžanie) | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 465 | `SND_GOAT` | Méééé | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 466 | `SND_FROG` | Kvák kvák | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 467 | `SND_BEE` | Bzzzzz | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 468 | `SND_LION` | Ŕŕŕŕaaa (rev) | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 469 | `SND_OWL` | Hú hú | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 470 | `SND_SNAKE` | Ssssss | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 471 | `SND_MOUSE` | Pí pí pí | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 472 | `SND_WOLF` | Áúúúú | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 473 | `SND_DONKEY` | Í á, í á | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 474 | `SND_ELEPHANT` | Túúú (trúbenie chobotom) | napodobni zvieratko, čím vtipnejšie, tým lepšie |
| 475 | `SND_MONKEY` | U u a a! | napodobni zvieratko, čím vtipnejšie, tým lepšie |
