# Zorkina ranná hra: zadanie pre Claude Code

Nov 29, 2026 · @Peter Mesarč

## 1. Prehľad a cieľ

Postav webovú hru "Zorkina ranná hra" pre 6 ročnú Zorku, ktorá ju každé ráno rozosmeje, naučí niečo nové a pomôže jej vstať do škôlky. Celá hra trvá najviac 10 minút a všetko v nej číta nahraný hlas Tatinka, lebo Zorka ešte nevie čítať.

**Pre Claude Code:** tento dokument je kompletné zadanie. Je uložený v repozitári ako `SPEC.md`, spolu so scenárom nahrávania `NAHRAVKY.md`. Pracuj podľa fáz v kapitole 14. Kde zadanie niečo nerieši, rozhodni sa sám v duchu kapitoly 13 (dieťa nikdy neprehrá, nikdy sa nenudí) a zapíš rozhodnutie do `DECISIONS.md`.

**Hlavné princípy**

- Žiadne čítanie: každá veta na obrazovke zaznie nahlas, tlačidlá sú obrázky, smajlíky a emotikony.
- Žiadne zlyhanie: zlá odpoveď nikdy nekončí hru, iba jemne vráti otázku.
- Krátko a rýchlo: 3 levely po 5 otázok + krátky bonus, cieľ 7 až 9 minút.
- Smiech: vtipné vety, rozcvičky, poskakujúce postavičky, zvuky.
- Každý deň trochu inak: otázky sa náhodne miešajú a neopakujú sa po sebe dva dni.
- Retro Flash pocit: rovnaký štýl ako Tatinkova hra [Magura](https://mesarcpeter-pixel.github.io/magura/), jeden HTML súbor, canvas, hrubé obrysy, chiptune zvuky.

**Kostra jedného rána**

1. Štart obrazovka (ťuk na slniečko, odomkne zvuk)
2. Intro s jednorožcami na dúhe
3. Ako sa máš? (2 smajlíky)
4. Si pripravená? (fajka / X, pri X vtipná rozcvička)
5. Level 1: Nájdi zvieratko (5 otázok, prvá vždy Unicorn)
6. Level 2: Čia je to stopa? (5 otázok)
7. Level 3: Rozprávkové postavy (5 otázok)
8. Bonus dňa: Počítanie / Zvuky zvierat / Farby a tvary (3 otázky, striedajú sa podľa dňa)
9. Záver, nálepka do albumu, rozlúčka

## 2. Technické zadanie

Hra je čisté HTML5 + JavaScript bez frameworku a bez buildu, nasadené na GitHub Pages, presne ako Magura. Flash sa nepoužíva (prehliadače ho od roku 2020 nespustia), Flash je iba vizuálny štýl.

**Referencia:** naklonuj `https://github.com/mesarcpeter-pixel/magura` a prevezmi z nej tieto vzory (kód si prečítaj, nekopíruj hernú logiku):

- canvas 960 × 600 s škálovaním cez funkciu `fit()`, `visualViewport` resize
- na mobile na výšku otočenie canvasu o 90° (trieda `portrait`), aby hra bežala na šírku aj so zámkom otáčania
- `pointerdown` na canvase, blokovanie `touchmove`, `dblclick`, `contextmenu`, `gesturestart`
- fullscreen po prvom ťuknutí na dotykovom zariadení
- hlasy uložené ako base64 AAC v `hlasy.js` (`window.VOICE_DATA`), dekódované cez `AudioContext.decodeAudioData`
- chiptune efekty generované funkciou typu `beep(freq, dur, type, vol, slide)`
- písmo "Trebuchet MS", Verdana, tučné s čiernym obrysom (funkcia `txt()`)
- tlačidlo stlmenia zvuku, `localStorage` na stav

**Zariadenia:** mobil (iOS Safari, Android Chrome) aj PC (Chrome, Edge, Safari). Na PC funguje myš aj klávesy 1, 2, 3 pre tri možnosti a medzerník na ďalej. Na mobile všetko ťuknutím.

**Štruktúra repozitára** `mesarcpeter-pixel/zorkina-ranna-hra`

| Súbor | Čo obsahuje |
| --- | --- |
| `index.html` | celá hra: štýly, canvas, herná slučka, stavy, kreslenie |
| `data.js` | banky otázok, povzbudení, rozcvičiek, faktov (kapitoly 6 až 10) ako JS objekty |
| `hlasy.js` | nahrávky Tatinka ako base64 AAC, kľúč = ID vety (kapitola 11) |
| `art.js` | SVG / canvas kresby stôp a rozprávkových postáv |
| `tools/build_voices.py` | skript: priečinok MP3/M4A → `hlasy.js` cez ffmpeg |
| `tools/check_voices.py` | skript: zoznam ID z `data.js`, ktorým chýba nahrávka |
| `NAHRAVKY.md` | záväzný scenár nahrávania pre Tatinka (dodaný hotový), ID a texty musia sedieť s `data.js` |
| `SPEC.md`, `DECISIONS.md` | toto zadanie a rozhodnutia Claude Code |

**Zvuk na iOS:** prehliadač pustí zvuk až po prvom dotyku. Preto hra začína štart obrazovkou "Ťukni na slniečko", ktorá vytvorí `AudioContext`, odomkne zvuk a až potom spustí intro.

**Obrazovka nezhasne:** po štarte požiadaj o `navigator.wakeLock.request('screen')` (kde existuje), aby displej nezhasol počas hry.

**Offline:** všetko je v súboroch repozitára, žiadne externé CDN ani fonty. Voliteľne (fáza 4) service worker, aby hra fungovala aj bez Wi‑Fi.

**Náhradný hlas:** kým Tatinko nenahrá všetky vety, chýbajúce ID prečíta `speechSynthesis` s `lang = 'sk-SK'` a na obrazovke sa ukáže titulok. Hra tak funguje od prvého dňa a nahrávky sa dopĺňajú postupne.

## 3. Tok hry a stavový automat

Hra je jednoduchý stavový automat, kde každá cesta končí v závere s nálepkou a žiadna odpoveď dieťaťa nevedie do slepej uličky.

```text
Štart: slniečko (ťuk odomkne zvuk a fullscreen)
  -> Intro s jednorožcami (hlas INTRO_01)
  -> Ako sa máš? (2 smajlíky, oba vedú ďalej)
  -> Si pripravená?
       Nie (1. a 2. raz) -> Vtipná rozcvička -> späť na Si pripravená?
       Áno, alebo 3. Nie -> Level 1
  -> Level 1: Zvieratká (5 otázok, prvá vždy Unicorn)
  -> Level 2: Stopy (5 otázok, 2 režimy)
  -> Level 3: Rozprávky (5 otázok)
  -> Hra trvá do 8 min?
       áno -> Bonus dňa (3 otázky, téma podľa dňa) -> Záver
       nie -> Záver (bonus sa preskočí)
  -> Záver a nálepka (po 10:00 začne vždy)
  -> Koniec alebo album (hra sa zamkne do zajtra)
```

Rozcvička sa môže zopakovať najviac dvakrát, tretí "Nie" pustí hru ďalej. Bonus sa preskočí, keď hra trvá viac ako 8 minút.

**Implementačné pravidlá**

- Stavy: `boot`, `start`, `intro`, `mood`, `ready`, `warmup`, `levelIntro`, `question`, `feedback`, `levelDone`, `bonus`, `outro`, `album`, `locked`, `parent`.
- Každý stav má `enter()`, `update(dt)`, `draw(ctx)`, `onTap(x, y)` a pri prechode sa preruší bežiaci hlas.
- Levely sú definované dátami (`levels: [{id, intro, done, picker, render}]`), nie kódom pre každý zvlášť, aby sa nová téma dala pridať iba do `data.js`.
- Stav hry (aktuálny level, otázka, čas) sa priebežne ukladá do `localStorage`. Keď sa mobil zamkne alebo appka zavrie, hra pokračuje tam, kde skončila (v ten istý deň).

## 4. Intro, nálada, Si pripravená, rozcvička

Prvé dve minúty rozhodnú, či Zorka ostane pri hre: obrazovky sú jednoduché, hlas vedie a každá odpoveď má okamžitú reakciu.

### 4.1 Štart obrazovka

- Veľké usmiate slniečko v strede, pomály pulzuje. Pod ním nápis "Zorkina ranná hra".
- Ťuk kdekoľvek odomkne zvuk, zapne fullscreen, wake lock a spustí intro.
- Bez hlasu (zvuk ešte nejde), iba jemná animácia a malá ikonka prsta, ktorá ťuká na slniečko.

### 4.2 Intro s jednorožcami

**Obraz:** cez celú obrazovku dúha (7 pásov), po nej zoľava doprava bežia 3 jednorožce v sluse (rozličné farby hŕivy, poskakujú), za nimi trblietky. Cez dúhu veľkým písmom ZORKA, každé písmeno inou farbou a mierne sa vlní. Mraky pomály plynú.

**Hlas** `INTRO_01`: "Zorka, dobré ráno, tu je Tatinko. S Maminkou sme pre Teba vymysleli túto hru, aby sa ráno vstávalo s úsmevom a vždy sme sa ráno niečo nové naučili. Najprv mi povedz, ako sa máš?"

- Počas vety sa nič nedá ťukať (aby omylom nepreskočila). Smajlíky sa vysunú zdola až po slove "máš?".
- Ak Zorka nereaguje 15 sekúnd, zaznie pripomienka `REMIND_MOOD`: "Ťukni na smajlíka, ako sa dnes máš."

### 4.3 Ako sa máš?

| Tlačidlo | Vzhľad | Hlas | Efekt |
| --- | --- | --- | --- |
| Výborne | veľký žiaráci žoltý usmievavý smajlík | `MOOD_GOOD`: "Máš sa skvele, to je výborné. Určite budeš mať rovnako dobrý celý deň! Poďme sa spolu niečo naučiť." | konfety, smajlík sa točí |
| Nič moc | modrastý zamračený smajlík | `MOOD_MEH`: "Nemáš sa úplne skvele, tak to poďme zmeniť malou hrou!" | z mračna vyjde slnko, smajlík sa postupne usmeje |

- Pri "Nič moc" pridaj na rozosmiatie jednu vetu z banky `FUNNY_WAKE` (kapitola 10.5) až po `MOOD_MEH`.
- Odpoveď sa uloží do denníka nálad (kapitola 13.4), rodičia ju uvidia v rodičovskom menu.

### 4.4 Si pripravená?

Hlas `READY_Q`: "Si pripravená?" Na obrazovke veľký nápis "Si pripravená?" a dve tlačidlá: zelená fajka ✅ (Áno) a červené X ❌ (Nie).

- **Áno:** zvuk fanfáry, hlas `READY_YES`: "Super, ide sa na to!", prechod na Level 1.
- **Nie (1. raz):** vtipná rozcvička. Hlas povie náhodnú úlohu z banky `WARMUP` (kapitola 10.4), na obrazovke postavička (jednorožec) úlohu predvádza a ukazuje odpočítavanie 3, 2, 1 s bubnami. Potom `READY_AGAIN`: "A teraz si už pripravená?"
- **Nie (2. raz):** iná rozcvička z banky (nikdy tá istá) a znova otázka.
- **Nie (3. raz):** `READY_FORCE`: "Vidím, že si ešte ospalá. Tak ťa zobudí prvá hádanka!" a hra pokračuje na Level 1. Hra sa nikdy nezasekne v slučke.
- Rozcvička nemá tlačidlo, čaká sa na koniec odpočítavania (cca 8 sekúnd). Na PC ani mobile nie je možné ju preskakovať nervóznym ťukaním, ale má strop 10 sekúnd.

### 4.5 Záver

**Hlas** `OUTRO_01`: "Zorka, Ty si asi to najmúdrejšie dieťa na svete. Dnes budeš mať úžasný deň a nezabudni, zajtra ráno sa vidíme opäť! Pekný deň"

- Pred týmto hlasom: obrazovka s nálepkou dňa (kapitola 13.1), ohňostroj a všetky jednorožce pribehnú späť na dúhu.
- Na konci tlačidlá iba dve: 🏠 (koniec, čierna obrazovka s mesiacom "Dovidenia zajtra") a 📖 (album nálepiek). Hra sa v ten deň znova nespustí od začiatku, iba album (aby ráno nehrala dookola a šla sa obliecť). Rodič to môže zmeniť v nastaveniach.

## 5. Spoločná mechanika otázok

Všetky levely používajú jeden engine: hlas položí otázku, na obrazovke sú 3 veľké karty vedľa seba a práve jedna je správna.

### 5.1 Priebeh jednej otázky

1. Karty sa vysunú (poskok, malé "pop" zvuky), poradie kariet je vždy náhodné.
2. Hlas prečíta otázku. Karty sú počas otázky zamknuté, odomknú sa hneď po nej.
3. **Správne:** karta zväčší, zelený obrys, iskry, zvuk "tada", hlas z banky `OK_*` (kapitola 10.1). Pri každej druhej správnej odpovedi pridaj fakt "Vedela si, že…" (ak existuje pre danú položku). Potom hviezdička priletí do počítadla hore.
4. **Nesprávne:** karta sa zatrasie, zvuk "boing" (vtipný, nie zlý), hlas z banky `WRONG_*`, prvá vážna: "Asi si len zle ťukla, skús to ešte raz." Nesprávna karta zošedne a už sa na ňu nedá ťuknúť. Otázka sa zopakuje hlasom.
5. **Druhý omyl v tej istej otázke:** ostala už iba správna karta. Tá sa rozsvieti a poskakuje, hlas `HINT_LAST`: "Pozri, ktorý obrázok na Teba máva!" Po ťuknutí je to správne a pochvala je rovnako veľká.
6. Pauza 1,5 sekundy a ďalšia otázka.

**Pravidlá, ktoré Claude Code musí dodržať**

- Dieťa nikdy neprehrá. Nie sú životy, časomiera ani body dole.
- Hviezdičky sa počítajú za každú otázku (aj po omyle), aby Zorka nemala pocit neúspechu. Zlatá hviezdička za správnu na prvý pokus, strieborná inak.
- Otázka bez reakcie 12 sekúnd: hlas ju zopakuje. Po ďalších 12 sekundách rozsvieti správnu kartu.
- Každé ťuknutie má do 100 ms vizuálnu odozvu.
- Dve rýchle ťuknutia za sebou sa berú ako jedno (debounce 400 ms).

### 5.2 Výber otázok (náhodnosť)

- Každý level má banku položiek (kapitoly 6 až 9). Každá položka má `id`, `difficulty` (1 ľahká, 2 stredná, 3 ťažšia) a voliteľne `group` (napr. "farma", "more").
- V leveli: 2 ľahké, 2 stredné, 1 ťažšia, zoradené od ľahkej po ťažšiu.
- Položka použitá včera alebo predvčerom sa dnes ako správna odpoveď nepoužije (história v `localStorage`). Keď banka dojde, história sa vynuluje.
- Dve nesprávne možnosti (distraktory): náhodne z tej istej banky, ale nie z tej istej `group` pri ľahkej otázke (ľahko rozlíšiteľné) a z tej istej `group` pri ťažšej (napr. kôň, zebra a osol).
- Použi seedovaný generátor náhody (napr. `mulberry32` ako v Magure) zo seed = dátum. Rovnaký deň = rovnaké otázky (rodič môže štártovať znova bez zmeny). V rodičovskom menu tlačidlo "Iné otázky" posunie seed.

### 5.3 Otázky skladať z kúsku hlasu

Aby Tatinko nemusel nahrávať každú otázku zvlášť, otázka sa skladá zo šablóny a slova: `Q_ANIMAL` ("Ktoré zvieratko je…") + `W_EN_UNICORN` ("Unicorn?").

- Slová sa nahrávajú vždy v **prvom páde** (kto, čo) s otáznikovou intonáciou. Šablóny sú preto napísané tak, aby nebolo treba skloňovať (napr. "Ktorá stopa patrí tomuto zvieratku?" namiesto "Ktorá stopa patrí mačke?").
- Medzera medzi šablónou a slovom 150 ms, bez šumu (orezané ticho na začiatku a konci každej nahrávky robí skript `build_voices.py`).
- Každé slovo má dve nahrávky: s otázkou na konci (`W_*_Q`) a oznamovaciu (`W_*`), ktorá sa použije po správnej odpovedi: "To je žirafa!" (`SAY_THATS` + `W_GIRAFFE`).

### 5.4 Jazyk názvov zvierat

Zadanie pýta otázku "Ktoré zvieratko je Unicorn?", teda slovená veta s anglickým názvom. Zorka chodí na angličtinu, takže Level 1 je navrhnutý ako malá hodina angličtiny:

- Nastavenie `animalLang`: `en` (predvolené), `sk`, `mix` (striedavo).
- Pri `en` po správnej odpovedi zaznie aj slovenský názov: "Áno, unicorn je jednorožec!" (`SAY_YES` + `W_EN_UNICORN` + `SAY_IS` + `W_UNICORN`). Takto sa učí slovo, nie iba háda.
- Levely 2 až bonus sú po slovensky. (Schválené, kapitola 15.)

## 6. Level 1: Nájdi zvieratko

Level 1 má 5 otázok, prvá je vždy Unicorn a ďalšie štyri sa náhodne vyberajú z banky 45 zvierat nižšie.

- **Úvod** `L1_INTRO`: "Prvý level bude nájsť správne zvieratko. Začneme rozcvičkou."
- **Otázka 1 (rozcvička):** `Q_ANIMAL` + `W_EN_UNICORN_Q` = "Ktoré zvieratko je Unicorn?". Správna karta je vždy jednorožec, dve ďalšie sú náhodné zvieratá s `difficulty` 1. Pozícia jednorožca je náhodná.
- **Otázky 2 až 5:** `Q_ANIMAL` + `W_EN_<ID>_Q` (alebo `W_<ID>` pri `animalLang = sk`), výber podľa kapitoly 5.2.
- **Správna odpoveď:** prvá vážna je "Si veľmi šikovná, Zorka!" (`OK_01`), potom náhodne z banky `OK_*`.
- **Nesprávna odpoveď:** prvá vážna je "Asi si len zle ťukla, skús to ešte raz." (`WRONG_01`), potom slučka podľa kapitoly 5.1.
- **Koniec levelu** `L1_DONE`: "Wau, takto dobre to ešte nikto nezvládol!" + jedna veta z `LEVEL_DONE_*`.
- **Karta:** veľké emoji zvieratka (min. 140 px) na pastelovej karte so zaoblenými rohmi a hrubým obrysom. Po správnej odpovedi sa zvieratko krátko "oživí" (poskok, rotácia, zväčšenie).

### 6.1 Banka zvierat

Táto banka sa používa aj v Leveli 2 (stopy) a v bonuse Zvuky zvierat, preto obsahuje aj domáce zvieratá. Fakty sú jednoduché, pravdivé a krátke, aby sa dali prečítať do 6 sekúnd.

| id | Emoji | SK názov | EN názov | Ťažkosť | Skupina | Vedela si, že… |
| --- | --- | --- | --- | --- | --- | --- |
| unicorn | 🦄 | jednorožec | unicorn | 1 | rozprávka | Jednorožec žije iba v rozprávkach a má jeden roh. |
| cat | 🐱 | mačička | cat | 1 | domov | Mačička v tme vidí lepšie ako my. |
| dog | 🐶 | psok | dog | 1 | domov | Psok cíti voníky omnoho lepšie ako človek. |
| cow | 🐄 | krava | cow | 1 | farma | Krava nám dáva mlieko. |
| pig | 🐷 | prasiatko | pig | 1 | farma | Prasiatko sa váľa v blate, aby sa ochladilo. |
| horse | 🐴 | koník | horse | 1 | farma | Koník vie spať aj postojačky. |
| sheep | 🐑 | ovečka | sheep | 1 | farma | Z vlny ovečky sa robia teplé svetre. |
| hen | 🐔 | sliepka | hen | 1 | farma | Sliepka znáša vajíčka. |
| duck | 🦆 | kačička | duck | 1 | farma | Kačička má perie, ktoré nepremokne. |
| elephant | 🐘 | slon | elephant | 1 | savána | Slon pije vodu pomocou chobota. |
| lion | 🦁 | lev | lion | 1 | savána | Lev je kráľ zvierat a cez deň veľa spinká. |
| giraffe | 🦒 | žirafa | giraffe | 1 | savána | Žirafa je vyššia ako dvaja Tatinkovia postavení na sebe. |
| fish | 🐟 | rybka | fish | 1 | more | Rybka dýcha pod vodou žiabrami. |
| frog | 🐸 | žabka | frog | 1 | voda | Žabka bola najprv malý žubrienok. |
| rabbit | 🐰 | zajko | rabbit | 1 | les | Zajko má dlhé uši, aby dobre počul. |
| bear | 🐻 | medveď | bear | 1 | les | Medveď celú zimu spí v brlohu. |
| mouse | 🐭 | myška | mouse | 1 | domov | Myška sa zmestí aj do maličkej dierky. |
| butterfly | 🦋 | motýľ | butterfly | 1 | hmyz | Motýľ bol najprv húsenica. |
| monkey | 🐒 | opica | monkey | 2 | džungla | Niektoré opice sa vedia držať chvostom ako piatou rukou. |
| tiger | 🐯 | tiger | tiger | 2 | džungla | Každý tiger má pásiky trochu inak. |
| zebra | 🦓 | zebra | zebra | 2 | savána | Zebra vyzerá ako koník v pyžame. |
| penguin | 🐧 | tučniak | penguin | 2 | more | Tučniak nevie lietať, ale výborne pláva. |
| owl | 🦉 | sova | owl | 2 | vtáky | Sova vie otočiť hlavu skoro úplne dozadu. |
| fox | 🦊 | líška | fox | 2 | les | Líška sa v zime prikrýva svojim huňatým chvostom. |
| squirrel | 🐿️ | veverička | squirrel | 2 | les | Veverička si na zimu schováva oriešky. |
| hedgehog | 🦔 | ježko | hedgehog | 2 | les | Ježko má na chrbte tisíce pichliačov. |
| turtle | 🐢 | korytnačka | turtle | 2 | voda | Korytnačka nosí svoj domček stále na chrbte. |
| snail | 🐌 | slimák | snail | 2 | hmyz | Slimák nosí ulitu ako domček. |
| ladybug | 🐞 | lienka | ladybug | 2 | hmyz | Lienka má na krídlach čierne bodky. |
| bee | 🐝 | včielka | bee | 2 | hmyz | Včielka robí med. |
| snake | 🐍 | had | snake | 2 | džungla | Had nemá nohy, a predsa sa rýchlo pohybuje. |
| wolf | 🐺 | vlk | wolf | 2 | les | Vlky žijú v skupine, ktorá sa volá svorka. |
| deer | 🦌 | jeleň | deer | 2 | les | Jeleňovi každý rok narastú nové parohy. |
| bat | 🦇 | netopier | bat | 3 | noc | Netopier spí dolu hlavou a lieta v noci. |
| eagle | 🦅 | orol | eagle | 3 | vtáky | Orol zo výšky uvidí aj maličkú myšku. |
| hippo | 🦛 | hroch | hippo | 3 | savána | Hroch je celý deň vo vode, aby mu nebolo horúco. |
| crocodile | 🐊 | krokodíl | crocodile | 3 | voda | Krokodíl nevie vyplaziť jazyk. |
| dolphin | 🐬 | delfín | dolphin | 3 | more | Delfíny sa rozprávajú pískaním. |
| shark | 🦈 | žralok | shark | 3 | more | Žralokovi stále rastú nové zuby. |
| whale | 🐳 | veľryba | whale | 3 | more | Veľryba je najväčšie zviera na svete. |
| octopus | 🐙 | chobotnica | octopus | 3 | more | Chobotnica má osem chápadíel. |
| parrot | 🦜 | papagáj | parrot | 3 | vtáky | Papagáj vie zopakovať, čo mu povieš. |
| kangaroo | 🦘 | klokan | kangaroo | 3 | savána | Klokan nosí mľadá vo vrecku na brušku. |
| panda | 🐼 | panda | panda | 3 | džungla | Panda je skoro celý deň bambus. |
| camel | 🐫 | ťava | camel | 3 | púšť | Ťava vydrží dlho bez vody. |
| flamingo | 🦩 | plameniak | flamingo | 3 | voda | Plameniak je ružový od jedla, ktoré je. |
| dinosaur | 🦕 | dinosaurus | dinosaur | 3 | rozprávka | Dinosaury žili dávno, dávno pred ľuďmi. |

**Poznámky pre Claude Code**

- Emoji sa na Android, iOS a Windows kreslia inak. Pre jednotný vzhľad použi vložené SVG z otvorenej sady Twemoji (licencia CC BY 4.0, uveď ju v pätičke rodičovského menu), nie systémové emoji. Do `art.js` vlož iba tie, ktoré hra používa.
- Označenie "rozprávka" pri jednorožcovi a dinosaurovi: hlas po správnej odpovedi môže dodať fakt, že jednorožec je vymyslený, aby sa Zorka nepletla.
- Banku drž v `data.js` ako pole objektov `{id, emoji, sk, en, difficulty, group, fact}`, aby sa dala rozšíriť bez zmeny kódu.

## 7. Level 2: Čia je to stopa?

Level 2 učí rozpoznať stopy zvierat v dvoch striedajúcich sa režimoch, 5 otázok z banky 16 stôp.

- **Úvod** `L2_INTRO`: "Druhý level! Zvieratká sa tu v noci prechádzali a nechali stopy v snehu. Uhádneš, kto tu bol?"
- **Scéna:** zasnežená lúčka (alebo bláto / piesok podľa stopy), stopa sa "vytlačí" animáciou krok za krokom zoľava doprava, s jemným zvukom šľapania.
- **Režim A (otázky 1, 3, 5):** v strede veľká stopa, dole 3 zvieratká. Hlas `Q_TRACK_WHO`: "Kto nechal túto stopu?"
- **Režim B (otázky 2, 4):** hore zvieratko, dole 3 stopy. Hlas `Q_TRACK_WHICH`: "Toto je…" + `W_<ID>` + "Ktorá stopa patrí tomuto zvieratku?" (`Q_TRACK_WHICH_2`).
- **Po správnej odpovedi:** zvieratko prebehne po lúčke a za ním sa objavujú jeho stopy, hlas povie pochvalu a často aj fakt o stope (stĺpec "Vedela si, že…").
- **Koniec levelu** `L2_DONE`: "Si skutočná lesná detektívka! Ani lesník by to nevedel lepšie!" + jedna veta z `LEVEL_DONE_*`.

### 7.1 Banka stôp

Stopy kreslí Claude Code sám ako jednoduché SVG tvary (tmavohnedé alebo modrosšedé odtlačky na snehu), štýlom ako detská encyklopédia: zjednodušené, ale pravdivé v počte prstov a tvare. Stĺpec "Ako ju nakresliť" je návod.

| id (zviera) | Ako ju nakresliť | Ťažkosť | Vedela si, že… |
| --- | --- | --- | --- |
| cat | okrúhly vankúšik + 4 okrúhle prsty, bez pazúrikov | 1 | Mačička chodí potichu, lebo pazúriky schová do labky. |
| dog | oválny vankúšik + 4 prsty, pred každým prstom malý pazúrik | 1 | Psok má v stope pazúriky, mačička nie. |
| duck | trojuholník s 3 prstami dopredu a plachtou medzi nimi | 1 | Kačička má medzi prstami blánu ako plavecké žabky. |
| hen | 3 tenké čiary dopredu + 1 krátka dozadu, tvar šípky | 1 | Vtáčia stopa vyzerá ako malá šípka. |
| human | bosá noha: chodidlo + 5 prstov, palec najväčší | 1 | Toto je stopa človeka, možno aj Tvoja! |
| bear | veľká široká labka + 5 prstov s dlhými pazúrmi, stopa najväčšia | 1 | Medveď má v stope päť prstov ako človek. |
| horse | písmeno U, podkova, bez prstov | 2 | Koník má na kopyte podkovu ako topánku. |
| cow | dve polky srdca vedľa seba (rozdvojené kopyto), široké a okrúhle | 2 | Krava má kopyto rozdelené na dve časti. |
| deer | dve úzke špicaté kvápky vedľa seba, tvar srdiečka hore nohami | 2 | Jeleň a srnka majú stopu ako srdiečko. |
| rabbit | 2 dlhé ovály vpredu vedľa seba, 2 malé krúžky za nimi pod sebou | 2 | Zajko skáče, preto sú jeho dlhé zadné labky vpredu. |
| snake | dlhá vlnovka v piesku | 2 | Had nemá nohy, takže necháva vlnovku. |
| elephant | veľký kruh s 4 malými nechťíkmi na okraji | 2 | Slon má stopu veľkú ako tanier. |
| mouse | drobné hviezdičky v pároch + tenká čiara chvosta medzi nimi | 3 | Myška ťahá po snehu chvostík. |
| fox | ovál ako psia, ale úzka a stopy v jednej rovnej rade | 3 | Líška kladie labky presne za seba ako modelka. |
| hedgehog | maličká labka s 5 tenkými prstami ako ruka | 3 | Ježko má labky skoro ako maličké ručičky. |
| dinosaur | obrovská stopa s 3 hrubými prstami a pazúrmi (vtip na koniec) | 3 | Aj dinosaury nechali stopy, ktoré nájdeme dodnes v kameňoch! |

**Pravidlá výberu pre Level 2**

- V režime B sú distraktory vždy zreteľne odlišné (nie mačka spolu so psom pri ľahkej otázke).
- Otázka 5 môže byť s 25 % šancou dinosaurus ako vtipné prekvapenie, veľká stopa príde s dunením.
- Stopa človeka má ako "zvieratko" fotku alebo kresbu dieťaťa. Predvolene kreslené dieťa, rodič môže v nastaveniach nahrať Zorkinu fotku (uloží sa iba lokálne v `localStorage`).
- Pri režime A sa zvieratká berú z banky Level 1 (rovnaké obrázky aj nahrávky názvov).

## 8. Level 3: Rozprávkové postavy

Level 3 má 5 otázok "Kto je…?" z banky 20 klasických rozprávkových postáv, ktoré Claude Code nakreslí sám vlastným štýlom.

- **Úvod** `L3_INTRO`: "Tretí level! Otvárame veľkú rozprávkovú knihu. Nájdeš rozprávkové postavy?"
- **Scéna:** na obrazovke sa otvorí veľká kniha, z jej strán vyskočia 3 postavičky na kartách.
- **Otázka** `Q_TALE` + `W_<ID>_Q`: "Kto je… Červená čiapočka?"
- **Po správnej odpovedi:** postavička zamáva a hlas povie jednu vetu o rozprávke (stĺpec "O rozprávke").
- **Koniec levelu** `L3_DONE`: "Poznáš všetky rozprávky! Večer si jednu z nich prečítame." + jedna veta z `LEVEL_DONE_*`.

### 8.1 Autorské práva (dôležité)

Všetky postavy sú z klasických ľudových rozprávok (Grimm, Andersen, Perrault, Dobšinský), ktoré sú voľne dostupné. Ich známe filmové podoby však sú chránené.

- Kresli vlastné, originálne postavičky, nie podobu z filmov Disney, DreamWorks ani iných štúdií (napr. Snehulienka nemá modrožlté šaty s červenou mašľačkou, Popoluška nemá svetlomodré plesové šaty).
- Nepoužívaj postavy z večerníčkov a seriálov (Krtko, Pat a Mat, Maťko a Kubko, Peppa, Ladové kráľovstvo, Labková patrola a pod.). Táto hra ich nemôže obsahovať.
- Postavy rozlišuj podľa jedného jasného atribútu (stĺpec "Pozná sa podľa"), aby 6 ročné dieťa mohlo vyhrať úvahou, nie hádaním.
- Štýl: ploché vektorové postavičky, veľká hlava, hrubý čierny obrys, 4 až 6 farieb, nikdy nie strašidelné (Ježibaba a drak sú smiešni, nie zlí).

### 8.2 Banka postáv

| id | Meno (hlas) | Pozná sa podľa | Ťažkosť | O rozprávke |
| --- | --- | --- | --- | --- |
| cervena\_ciapocka | Červená čiapočka | dievčatko s veľkou červenou čiapočkou a košíkom | 1 | Nesie babičke košík cez les. |
| vlk | Vlk | sivý vlk s veľkými ušami, na hlave babkin čepiec (vtipné) | 1 | Vlk sa prezliekol za babičku, ale čiapočku neoklamal. |
| tri\_prasiatka | Tri prasiatka | tri prasiatka, jedno nesie slamu, druhé drevo, tretie tehlu | 1 | Najlepší domček bol ten z tehiel. |
| jezibaba | Ježibaba | stará babka so šatkou, veľkým nosom a metlou | 1 | Ježibaba bývala v perníkovej chalúpke. |
| zlata\_rybka | Zlatá rybka | zlatá rybka s maličkou korunkou | 1 | Zlatá rybka vie splniť tri želania. |
| drak | Sedemhlavý drak | zelený drak so siedmimi malými smiešnymi hlavami | 1 | Drak má v slovenskej rozprávke až sedem hláv. |
| popoluska | Popoluška | dievča v záplatách s metlou, pri nohe jedna sklenená črievička | 2 | Na plese stratila sklenenú črievičku. |
| snehulienka | Snehulienka | dievča s dlhým čiernym vrkočom a červeným jablčkom v ruke | 2 | Bývala so siedmimi trpaslíkmi v lese. |
| trpaslik | Trpaslík | malý pán s dlhou bielou bradou, špicatou čiapkou a krompáčikom | 2 | Trpaslíci pracujú v bani a hľadajú drahé kamene. |
| janko\_hrasko | Janko Hraško | maličký chlapček, ktorý sedí v hrachovom struku | 2 | Bol malý ako hrášok, ale veľmi silný. |
| janko\_marienka | Janko a Marienka | brat a sestra sa držia za ruky pred perníkovou chalúpkou | 2 | Našli v lese chalúpku z perníka. |
| kocur | Kocúr v čižmách | sivý pruhovaný kocúr s klobúkom s perom a vysokými čižmami | 2 | Mudrý kocúr pomohol svojmu pánovi stať sa princom. |
| pinokio | Pinokio | drevený chlapček s kĺbíkmi a veľmi dlhým nosom | 2 | Keď klamal, narastal mu nos. |
| zabi\_kral | Žabí kráľ | žabka so zlatou korunkou a zlatou guľôčkou | 2 | Z žabky sa nakoniec stal princ. |
| ruzenka | Šípková Ruženka | princezná spí v posteli obrastenej ružami | 3 | Spála celých sto rokov. |
| princezna\_hrasok | Princezná na hrášku | princezná na vysokej kôpke matracov, dole maličký hrášok | 3 | Pocítila hrášok aj cez mnoho perín. |
| zlatovlaska | Zlatovláska | princezná s veľmi dlhými zlatými vlasmi až po zem | 3 | Mala vlasy ako zo zlata. |
| maruska | Maruška (Dvanásť mesiačikov) | dievča v snehu s košíkom jahôd | 3 | Dvanásť mesiačikov jej uprostred zimy dalo jahody. |
| vodnik | Vodník | zelenkastý pán v klobúku, z kabáta mu kvapá voda | 3 | Vodník býva v rybníku pod vodou. |
| snehova\_kralovna | Snehová kráľovná | kráľovná v bielom plášti s ľadovou korunou a vločkami | 3 | Býva v paláci z ľadu ďaleko na severe. |

**Poznámky**

- Pri ťažších otázkach dávaj distraktory z rovnakej skupiny (tri princezné: Ruženka, Zlatovláska, Princezná na hrášku), pri ľahkých úplne odlišné (vlk, rybka, drak).
- Ak rodičia neskôr doplnia obľúbené rozprávky, pridaj ich do banky s rovnakými stĺpcami.

## 9. Bonus dňa: Počítanie, Zvuky zvierat, Farby a tvary

Po Leveli 3 príde krátky bonus s 3 otázkami a jeho téma sa strieda podľa dňa, aby hra každé ráno trochu prekvapila a zmestila sa do 10 minút.

| Deň | Bonus |
| --- | --- |
| pondelok, štvrtok | Počítanie do 10 |
| utorok, piatok | Zvuky zvierat |
| streda | Farby a tvary |
| sobota, nedeľa | náhodne jeden z troch (hra cez víkend je voliteľná, kapitola 13.5) |

- Ak hra už trvá viac ako 8 minút, bonus sa preskočí a ide sa rovno na záver (kapitola 13.3).
- Bonus má vlastný úvod `B_INTRO_<TEMA>` a vlastný koniec `B_DONE` a tie isté pravidlá otázok ako kapitola 5.
- Rodič môže v nastaveniach prepnúť bonus na "vždy" alebo "nikdy" a vybrať konkrétnu tému.

### 9.1 Počítanie do 10

**Úvod** `B_INTRO_COUNT`: "Bonusové kolo! Dnes budeme počítať. Ukáž, aké máš šikovné prstíky."

- **Režim A, Spočítaj:** na lúčke je N rovnakých vecí (zvieratká z banky alebo ovocie 🍎 🍓 🍌 🍐 🍊), dole 3 karty s číslicou a bodkami ako na kocke. Hlas `Q_COUNT`: "Spočítaj, koľko ich tu je!" Každá vec sa dá ťuknúť: rozsvieti sa, objaví sa nad ňou číslo a hlas povie číslovku (`W_NUM_1` až `W_NUM_10`). Tak sa učí počítať po jednom.
- **Režim B, Nájdi číslo:** 3 veľké farebné číslice. Hlas `Q_NUMBER` + `W_NUM_N_Q`: "Ťukni na číslo… päť?"
- **Režim C, Kde je viac:** dve kopky vecí (napr. 3 a 7). Hlas `Q_MORE`: "Kde je ich viac?" (len 2 karty, rozdiel aspoň 2).
- **Po správnej odpovedi:** `SAY_NUMBER` + `W_NUM_N` = "Správne, číslo päť!" (bez skloňovania "je ich / sú").
- **Ťažkosť:** 1 = čísla 1 až 5, 2 = 6 až 8, 3 = 9 a 10. Bonus má 1 otázku z každej ťažkosti, režimy v poradí A, B, C alebo A, A, B.
- **Rozmiestnenie:** veci nikdy neprekrývajú, max 2 riadky po 5, aby sa dali dobre spočítať.

### 9.2 Zvuky zvierat

**Úvod** `B_INTRO_SOUND`: "Bonusové kolo! Zvieratká sa schovali a ozvali sa. Kto to tak robí?"

- Hlas `Q_SOUND`: "Kto robí takýto zvuk?" a pustí sa zvuk zvieratka. V strede veľké tlačidlo 🔊 na zopakovanie zvuku (nekonečne).
- Na kartách 3 zvieratká z banky Level 1. Po správnej odpovedi zvieratko "zakričí" znova, roztvára papuľku, karta sa trasie od smiechu.
- **Zvuky nahrá Tatinko** (napodobnenie zvieratka je zdroj najväčšieho smiechu). Každý zvuk má ID `SND_<ID>`. Ak nahrávka chýba, Claude Code vygeneruje jednoduchý chiptune zvuk alebo použije `speechSynthesis` na prečítanie citoslovca.

| id | Citoslovce na nahratie | Ťažkosť |
| --- | --- | --- |
| cow | Búúú | 1 |
| dog | Hav hav! | 1 |
| cat | Mňau | 1 |
| duck | Kač kač kač | 1 |
| pig | Chro chro | 1 |
| sheep | Bééé | 1 |
| rooster 🐓 | Kikirikí! | 1 |
| hen | Kot kot kodák | 2 |
| horse | Ihaháá (erdžanie) | 2 |
| goat 🐐 | Mééé | 2 |
| frog | Kvák kvák | 2 |
| bee | Bzzzzz | 2 |
| lion | Ŕŕŕŕaaa (rev) | 2 |
| owl | Hú hú | 3 |
| snake | Ssssss | 3 |
| mouse | Pí pí pí | 3 |
| wolf | Áúúúú | 3 |
| donkey 🫏 | Í á, í á | 3 |
| elephant | Túúú (trúbenie chobotom) | 3 |
| monkey | U u a a! | 3 |

- Pri ťažších otázkach daj podobné zvuky vedľa seba (koza a ovečka, sliepka a kohút).
- Rooster, goat a donkey doplň do banky zvierat (kapitola 6.1) iba pre tento bonus, s faktami: "Kohút ráno budí celý dvor.", "Kozíčka vie liezať po skalách.", "Oslík unesie ťažký náklad."

### 9.3 Farby a tvary

**Úvod** `B_INTRO_COLOR`: "Bonusové kolo! Dnes je na oblohe plno farebných balónikov."

- **Režim A, Farby:** 3 balóniky stúpajú hore. Hlas `Q_COLOR` + `W_COL_<ID>_Q`: "Ktorý balónik je… modrý?" Po správnom ťuknutí balónik praská s konfetami v jeho farbe (vtipný zvuk "puk").
- **Režim B, Tvary:** 3 tvary rovnakej farby. Hlas `Q_SHAPE` + `W_SHP_<ID>_Q`: "Ktorý tvar je… trojuholník?"
- **Režim C, Kombinácia (ťažká):** tvary rôznych farieb. Celé vety nahraté naraz (kvôli rodu prídavného mena), napr. `Q_COMBO_1`: "Ťukni na červené srdiečko!" Banka 8 viet nižšie.
- Slová farieb sa nahrávajú v mužskom rode, lebo sa viažú iba na "balónik" a "tvar".

| Farby (id, slovo) | Ťažkosť |
| --- | --- |
| red červený, blue modrý, yellow žltý, green zelený | 1 |
| orange oranžový, purple fialový, pink ružový, white biely, black čierny | 2 |
| brown hnedý, grey sivý, lightblue svetlomodrý | 3 |

| Tvary (id, slovo) | Ťažkosť |
| --- | --- |
| circle kruh, square štvorec, triangle trojuholník, heart srdiečko, star hviezda | 1 |
| rectangle obdĺžnik, oval ovál, moon polmesiac | 2 |
| diamond kosoštvorec, hexagon šesťuholník | 3 |

**Kombinované vety (Režim C):** "Ťukni na červené srdiečko!", "Ťukni na žltú hviezdu!", "Ťukni na modrý kruh!", "Ťukni na zelený trojuholník!", "Ťukni na fialový štvorec!", "Ťukni na oranžový ovál!", "Ťukni na ružové srdiečko!", "Ťukni na biely polmesiac!". Distraktory: rovnaký tvar inej farby + rovnaká farba iného tvaru.

## 10. Banky povzbudení a vtipných viet

Povzbudenia sú motor celej hry: každá banka má dosť viet, aby Zorka tú istú počula najviac raz za ráno, a všetky sú napísané pre 6 ročné dieťa, bez irónie.

**Pravidlá výberu:** náhodne bez opakovania v rámci jedného rána, vety použité včera majú nižšiu váhu. Vety označené ⭐ sú "vtipné" a použijú sa najviac 3 krát za ráno, aby nestratili čaro.

### 10.1 Správna odpoveď (`OK_01` až `OK_30`)

1. Si veľmi šikovná, Zorka! *(povinne prvá)*
2. Výborne!
3. Presne tak!
4. Paráda, Zorka!
5. Bum! Trafila si to!
6. Wau, to bolo rýchle!
7. Ty si ale múdra hlávka!
8. Správne! Daj si so mnou päť! *(na obrazovke dlaň, ktorú môže ťuknúť)*
9. Áno, áno, áno!
10. Bravó!
11. Si hviezda!
12. Hurá, máš to!
13. Tlieskam, tlieskam! *(zvuk potlesku)*
14. To je moja šikulka!
15. Jej, správne!
16. Ako blesk!
17. Ťuk a hotovo!
18. Si rýchlejšia ako zajko!
19. Tvoja hlávka dnes ide na plné obrátky!
20. Super, len tak ďalej!
21. ⭐ Ani múdra sova by to nevedela lepšie!
22. ⭐ Ja by som sa pri tom zapotil a Ty to dáš hneď!
23. ⭐ Toto by nevedel ani dinosaurus so zavretými očami!
24. ⭐ Uhádla by si to aj keby som to schoval pod perinku!
25. ⭐ Zvieratká Ti teraz potichu tlieskajú labkami!
26. ⭐ Tak toto musím povedať Tatinkovi! Ach, veď to som ja!
27. ⭐ Tvoj mozog je dnes rýchlejší ako raňajky na stole!
28. ⭐ Ojojoj, až mi od radošti odletela čiapka!
29. ⭐ Wau, aj jednorožec sa od úžasu zatočil!
30. ⭐ Si šikovnejšia ako celá škôlka dokopy! Ale psst, to je tajomstvo.

### 10.2 Nesprávna odpoveď (`WRONG_01` až `WRONG_10`)

Tón: vždy láskavý a trochu vtipný, nikdy "zle" ani "chyba".

1. Asi si len zle ťukla, skús to ešte raz. *(povinne prvá)*
2. Skoro! Skús ešte raz.
3. Hups, to bol iný kamarát. Skús znova.
4. Ten prstík sa asi ešte nezobudil. Ešte raz!
5. Pozri sa poriadne, Ty to vieš!
6. Ojoj, to nebol on. Nevadí, skús ďalší.
7. Aj ja sa ráno pomýlim. Ešte jeden pokus!
8. Takmer! Tvoja hlávka už vie, ktorý to je.
9. ⭐ Tento obrázok sa práve zasmial, lebo to nebol on!
10. ⭐ Bzzz, zlé tlačidlo! Ale máš ešte jedno, skús ho!

**Nápoveda** (`HINT_01` až `HINT_04`): "Pozri, ktorý obrázok na Teba máva!", "Ten, ktorý poskakuje, Ti chce niečo povedať.", "Pssst, ja by som ťukol na ten, čo sa trbliet.", "Pomôžem Ti, pozri sa na ten svietiaci."

### 10.3 Dokončený level (`LEVEL_DONE_01` až `LEVEL_DONE_15`)

Povinné vety zo zadania: L1 "Wau, takto dobre to ešte nikto nezvládol!". Ostatné sa pridajú po nej alebo sa použijú pri L2, L3 a bonuse.

1. Level hotový! Si šampiónka!
2. Päť z piatich, to je rekord!
3. Získala si novú hviezdičku!
4. Už si v polovici cesty, len tak ďalej!
5. Ešte jeden level a si kráľovnou rána!
6. Si múdra ako sova a rýchla ako zajko!
7. Ďalší level zdolaný, ide Ti to ako po masle!
8. Si úplne neporaziteľná!
9. Tak toto musím večer povedať Maminke!
10. ⭐ Toto si zaslúži tanec víťazstva! Zataňcuj si so mnou! *(10 sekúnd hudby, jednorožec tancuje)*
11. ⭐ Zvieratká by Ti zatlieskali, keby mali ruky!
12. ⭐ Tvoja hlávka je dnes taká múdra, že jej treba kráľovskú korunku!
13. ⭐ Zákon škôlky: kto vie toto, môže si dať dnes veľkú pusu od Maminky!
14. ⭐ Wau, takto rýchlo to nezvládol ani dráčik so siedmimi hlavami!
15. ⭐ Hotovo! Teď si zaslúžiš veľký úsmev do zrkadla!

### 10.4 Rozcvičky pri "Nie" (`WARMUP_01` až `WARMUP_12`)

Každá rozcvička má vlastnú animáciu jednorožca, ktorý úlohu predvádza, a odpočítavanie.

1. Vyskoč trikrát ako zajíček! Hop, hop, hop!
2. Zatras sa ako mokrý psok!
3. Zarev ako lev, čo najhlasnejšie!
4. Natiahni sa vysoko ako žirafa!
5. Zamávaj rukami ako vtáčik krídlami!
6. Zamňaukaj ako ospalá mačička!
7. Zahraj sa na sochu, nehýb sa, kým napočítam do troch!
8. Pokrúž hlavou ako sova!
9. Zatlieskaj päťkrat a dupni nohou!
10. Urob žabku a raz poriadne vyskoč!
11. Zívni poriadne ako hroch, áááá!
12. Zavolaj Maminku, nech Ťa pošteklí! *(10 sekúnd bez odpočítavania)*

### 10.5 Prebudzovacie vety pri "Nič moc" (`FUNNY_WAKE_01` až `FUNNY_WAKE_06`)

1. Vieš, čo robí ospalý slimák? Ide ešte pomalšie! Ale my budeme rýchle ako blesk.
2. Aj medvede ráno zívajú takto: Ááááaaa! Skús to aj Ty!
3. Tvoje pery si teraz oblečú úsmev, raz, dva, tri!
4. Pssst, jednorožec mi povedal, že dnes bude veľmi dobrý deň.
5. Zlá nálada, vypadni! Fuuu! Odfukneme ju spolu!
6. Ja viem, čo pomôže: malá hádanka a veľký úsmev!

### 10.6 Prechody medzi levelmi (`TRANS_01` až `TRANS_06`)

Krátke vety pred úvodom ďalšieho levelu, aby to plynulo nadväzovalo.

1. Poďme ďalej, čaká nás nové dobrodružstvo!
2. Si pripravená na ďalšiu hádanku?
3. Nadýchni sa… a vydýchni… Ide sa na to!
4. Drž sa, jednorožec nás odvezie do ďalšieho levelu!
5. Ach, čo je toto? Nový level!
6. Ešte kúsok a máš celé ráno vyhrané!

### 10.7 Záverečné varianty (`OUTRO_02` až `OUTRO_04`)

`OUTRO_01` je povinný text zo zadania. Pred ním sa náhodne zahrá jeden doplnok:

1. Dnes si nazbierala úplne všetky hviezdičky!
2. Tvoja nová nálepka je už v albume!
3. Teraz sa rýchlo obliecť, vyčistiť zuby a hurá do škôlky!

## 11. Hlas: nahrávky Tatinka

Celú hru nahovorí Tatinko (zmena oproti pôvodnému ženskému hlasu): 475 krátkych nahrávok v 5 sedeniach, spolu cca 35 minút. Hra je hrateľná už po Sedeniach 1 a 2, zvyšok doplní náhradný syntetický hlas.

### 11.1 Scénár `NAHRAVKY.md` je záväzný

- Súbor `NAHRAVKY.md` je dodaný hotový spolu s týmto zadaním. Obsahuje každú nahrávku: poradie, ID, presný text, tón.
- Je zdrojom pravdy pre ID a texty. `data.js` musí používať presne tieto ID a texty, Claude Code ich nesmie premenovať ani preformulovať (Tatinko už nahral). Nové vety pridaj na koniec ako nové sedenie.
- Sedenia: 1 Hlavné vety hry (136), 2 Mená zvierat (151), 3 Rozprávky, čísla, farby, tvary (82), 4 Fakty "Vedela si, že…" (86), 5 Zvuky zvierat (20).
- Všetky vety sú v mužskom rode hovoriaceho ("schoval som", "ťukol by som"), Zorka v ženskom ("ťukla si").

### 11.2 Ako Tatinko nahráva

- Telefónny diktafón (iPhone Hlasové poznámky = `.m4a`, Android = `.m4a` alebo `.mp3`).
- Jedno sedenie = jeden dlhý súbor (`sedenie1.m4a` … `sedenie5.m4a`), prípadne všetko v jednom súbore. Medzi vetami 2 sekundy ticho.
- Číta iba text, nie ID ani číslo. Pri chybe povie "znova" a vetu zopakuje, platí posledný pokus.
- Súbory uloží do `recordings/raw/` v priečinku hry (alebo ich priloží do Claude Code a ten ich tam presunie).

### 11.3 Spracovanie (skript `tools/build_voices.py`)

Skript musí zvládnuť dlhý súbor s chybami, preskokenými a zopakovanými vetami, preto sa nespolieha iba na poradie.

1. Načíta `NAHRAVKY.md` (tabuľky: ID, Text, sedenie).
2. Každý súbor v `recordings/raw/`: ffmpeg `silencedetect` (ticho ≥ 1 s, prah cca −35 dB) ho rozdelí na kúsky.
3. Každý kúsok prepíše na text lokálnym Whisperom (`faster-whisper`, model `small` alebo `medium`, jazyk `sk`, anglické slová zvierat povolené).
4. Zarovná kúsky s očakávanými vetami: dynamické programovanie (Needleman Wunsch) nad podobnosťou textov (`rapidfuzz`), s rezervou na preskokené a navíc kúsky. Kúsok "znova" zahodí spolu s predchádzajúcim pokusom. Pri viacerých pokusoch na tú istú vetu vyberie posledný.
5. Zvuky zvierat (Sedenie 5) a veľmi krátke slová, ktoré Whisper neprepíše spoľahlivo, zarovná podľa poradia medzi dvoma isto rozpoznanými susedmi.
6. Každý kúsok: orezanie ticha, normalizácia (`loudnorm`, cieľ −16 LUFS), mono, AAC 32 kbps (ako Magura) → `recordings/clips/<ID>.m4a`.
7. Vytvorí `hlasy.js` (`window.VOICE_DATA = { ID: base64 }`) a manifest s dĺžkou každej vety.
8. Vypíše report `recordings/REPORT.md`: priradené, chýbajúce, neisté (podobnosť pod 70 %) a vygeneruje `NAHRAVKY_DOPLNIT.md` iba s chýbajúcimi a neistými vetami na dodatočné nahratie.
9. Debug stránka `voices.html`: zoznam všetkých ID s tlačidlom prehrať, aby Tatinko rýchlo prepočul, či sedia.

Veľkosť `hlasy.js` pri 475 vetách očakávaj 5 až 7 MB. Štart obrazovka ukáže načítanie (slniečko sa postupne rozsvieti). Ak to bude pomalé, rozdeľ na `hlasy_core.js` a ostatné s načítaním v pozadí.

### 11.5 Prehrávanie v hre

- Funkcia `say(ids[], {gap})` prehrá vety za sebou cez WebAudio a vráti Promise po skončení, aby sa na ňu dala viazať logika (odomknutie kariet a pod.).
- Každé nové `say` preruší predošlé (žiadne prekrývanie hlasov).
- Chýbajúce ID: `speechSynthesis` (sk-SK, ak nie je slovenský hlas, cs-CZ), a v debug režime červený titulok "chýba nahrávka ID".
- Hudba v pozadí sa počas hlasu stlmí na 30 % (ducking).

## 12. Grafika, animácie a zvuky

Vizuál má pôsobiť ako stará Flash hra pre deti okolo roku 2008: sýte farby, hrubé obrysy, všetko poskakuje, každý dotyk niečo spraví. Hra je pre dievčatko, ktoré má rád jednorožce, takže dominuje dúha, ružová, fialová a tyrkysová.

### 12.1 Štýl

- **Plocha:** canvas 960 × 600, škálovaný na obrazovku (ako Magura), na mobile na šírku.
- **Obrysy:** všetky postavy a karty majú 4 px tmavofialový obrys (`#3b1f4a`), nie čierny.
- **Paleta:** pozadie nebo `#8fd3ff` → `#e6f7ff`, ružová `#ff7eb6`, fialová `#a66bff`, tyrkysová `#3fd0c9`, žltá `#ffd23f` (prevzatá z Magury), zelená úspechu `#4caf50`, karta `#fffaf0`.
- **Písmo:** "Trebuchet MS", tučné, biele s obrysom ako v Magure. Text je iba doplňok, všetko podstatné zaznie hlasom.
- **Tlačidlá:** min. 120 × 120 px (na mobile aspoň 1,5 cm), medzi nimi ≥ 40 px, aby sa dieťa netrafilo vedľa.
- **Hlavná postavička:** jednorožec "Duháčik" (vlastný dizajn: biely, dúhová hŕiva, veľké oči, ružové líčka). Sprevádza celú hru v rohu obrazovky: pri správnej odpovedi skáče, pri chybe sa poškriabe po hlave, pri rozcvičke cvičí. Meno postavičky si môžu rodičia zmeniť v nastaveniach (kapitola 13.5).

### 12.2 Animácie (povinné)

| Kde | Animácia |
| --- | --- |
| Intro | 3 jednorožce v sluse po dúhe, ZORKA s vlnou písmen, plynúce mraky, trblietky |
| Karty | vysunutie s pružným poskokom (easeOutBack), mierne kolísanie v nečinnosti |
| Správne | zväčšenie 1,2×, zelený obrys, 20 iskier, hviezdička letí do počítadla |
| Nesprávne | zatrasenie 300 ms, zošednutie, Duháčik sa poškriabe |
| Koniec levelu | konfety cez celú obrazovku, Duháčik tancuje, hviezdičky sa zbehnú do riadku |
| Prechod levelov | jednorožec prebehne cez obrazovku a "zotrie" starú scénu dúhou |
| Záver | ohňostroj, nálepka priletí a prilepí sa do albumu |

### 12.3 Pozadia scén

- Intro a záver: dúhová obloha.
- Level 1: zoologická záhrada s plotom a stromami.
- Level 2: zasnežená lúčka s lesom (v zime) alebo blátivá cestička (v lete), podľa mesiaca v roku.
- Level 3: otvorená rozprávková kniha na drevenom stole.
- Bonusy: lúčka (počítanie), farma (zvuky), obloha s balónikmi (farby).
- Pozadia kresliť procedurálne v canvase (ako Magura), nie ako veľké obrázky.

### 12.4 Zvuky a hudba

- Efekty generované WebAudio (štýl `beep()` z Magury): pop (karta), tada (správne), boing (nesprávne, vtipné), šľap (stopy), puk (balónik), fanfára (level), bubny (odpočítavanie).
- Hudba v pozadí: krátka vešelá chiptune slučka (8 taktov, C dur, \~110 BPM), vygenerovaná v kóde, nie súbor. Hlasitosť nízko, ducking pri hlase.
- Tlačidlo 🔇 v rohu stlmí hudbu, hlas ostane.

### 12.5 Prístupnosť pre malé dieťa

- Žiadne rýchle blikanie (max 3 záblesky za sekundu), nič strašidelné (temno, krik, náhle hlasné zvuky).
- Správna odpoveď nesmie byť rozpoznateľná podľa polohy ani veľkosti karty, iba podľa obsahu.
- Na PC ide hra aj cez klávesy 1, 2, 3 (rodič môže pomáhať).

## 13. Motivácia, odmeny, čas a rodičovské nastavenia

Hlavný motivátor na vstávanie je denná nálepka a album: Zorka sa teší, akú nálepku dostane zajtra, a hra ju zažije iba ráno.

### 13.1 Nálepka dňa a album

- Na konci každej hry dostane Zorka 1 nálepku (vždy, bez ohľadu na výsledok). Nálepka = jedno zvieratko alebo rozprávková postava z dnešných otázok so zlatým rámikom.
- Album: mriežka 5 × 6 políčok (30 dní = jedna strana). Každý deň jedno políčko, dátum pod nálepkou.
- Pri plnej strane (30 nálepiek) veľká oslava a "tajná" nálepka (zlatý jednorožec). Rodičia môžu naň nadviazať skutočnou odmenou.
- Každý 5. deň v rade (séria) dostane bonusovú hviezdu do albumu a hlas `STREAK_5`: "Už päť rán za sebou! Si ranná šampiónka!". Séria sa počíta iba za pracovné dni, víkend ju nepreruší.
- Album sa dá otvoriť kedykoľvek (aj večer), hra sa spúšťa iba raz za deň (pozri 13.5).

### 13.2 Hviezdičky počas hry

- Hore na obrazovke riadok 15 až 18 prázdnych hviezdičiek, každá otázka jednu vyplní (zlatú alebo striebornú, kapitola 5.1).
- Na konci hry sa zrátajú a hlas pochváli podľa počtu zlatých (ale aj pri málo zlatých je pochvala veľká).

### 13.3 Časový limit 10 minút

| Čas od štartu | Čo sa stane |
| --- | --- |
| 0 až 8:00 | hra beží normálne |
| 8:00 | ak bonus ešte nezačal, preskočí sa |
| 9:00 | aktuálny level sa dokončí iba aktuálnou otázkou, potom rovno záver |
| 10:00 | záver začne vždy, aj uprostred otázky (hlas `TIME_UP`: "Ty si ale už úplne prebudená! Ideme na záver.") |

- Časovač sa zastaví, keď je hra v pozadí (`visibilitychange`), a pokračuje po návrate.
- Odhad tempa: 1 otázka 20 až 30 s, intro + nálada + pripravená 1,5 min, záver 1 min, spolu 7 až 10 minút.

### 13.4 Denník nálad

- Každé ráno sa uloží: dátum, nálada (výborne / nič moc), počet "Nie" pri Si pripravená?, dĺžka hry, počet zlatých hviezd.
- Iba lokálne v `localStorage` na zariadení, žiadne odosielanie na server.
- Rodič vidí prehľad za posledných 30 dní v rodičovskom menu (jednoduchá tabuľka so smajlíkmi).

### 13.5 Rodičovské menu

Vstup: dlhé podržanie (3 sekundy) na malé ozubené koliesko v rohu, potom jednoduchý príklad (napr. 7 + 8), ktorý dieťa ešte nevyrieši.

| Nastavenie | Možnosti | Predvolené |
| --- | --- | --- |
| Jazyk názvov zvierat | en / sk / mix | en |
| Bonus | podľa dňa / vždy / nikdy / konkrétna téma | podľa dňa |
| Hra raz za deň | áno / nie | áno |
| Víkend | hrať / iba album | hrať |
| Hudba | zap / vyp | zap |
| Ťažkosť | ľahká / bežná / ťažšia (posúva mix ťažkostí) | bežná |
| Iné otázky dnes | tlačidlo, posunie seed |  |
| Reštart dnešnej hry | tlačidlo |  |
| Fotka Zorky (stopa človeka) | nahrať / zmazať | kreslené dieťa |
| Meno postavičky | text | Duháčik |
| Denník nálad, album, štatistiky | prehľad |  |
| Debug | zobraziť chýbajúce nahrávky, preskočiť na level, simulovať deň | vyp |
| Zálohovanie | export / import JSON (album a denník) |  |

### 13.6 Čo hra nesmie

- Žiadne reklamy, nákupy, odkazy von, prihlásenie, zber dát.
- Žiadne tresty, životy, "prehral si", ani porovnávanie s inými deťmi (vety ako "lepšia ako celá škôlka" sú žart, nie rebríček).

## 14. Fázy, úlohy a akceptačné kritériá

Claude Code stavia hru v 5 fázach a po každej fáze nasadí funkčnú verziu na GitHub Pages, aby ju Tatinko mohol hneď vyskúšať so Zorkou. Ďalšia fáza začína až po spätnej väzbe.

### Fáza 0: Príprava (pol hodiny)

- [ ] Naklonuj `mesarcpeter-pixel/magura`, prečítaj `index.html` a zapíš do `DECISIONS.md`, ktoré vzory prevezmeš (fit, portrait, beep, voice, txt, fullscreen).
- [ ] Vytvor repozitár `mesarcpeter-pixel/zorkina-ranna-hra`, ulož `SPEC.md`, zapni GitHub Pages z vetvy `main`.
- [ ] Priprav `data.js` so všetkými bankami z kapitol 6 až 10 (žiadne texty natvrdo v `index.html`).

### Fáza 1: Kostra a Level 1 (MVP)

- [ ] Stavový automat podľa kapitoly 3, škálovanie a otočenie na mobile, štart obrazovka s odomknutím zvuku, wake lock.
- [ ] Intro s jednorožcami a dúhou, nálada, Si pripravená? s rozcvičkami.
- [ ] Engine otázok (kapitola 5) a Level 1 so Zvieratkami (emoji z Twemoji SVG).
- [ ] Hlas cez `speechSynthesis` ako náhradu, `say()` s Promise.
- [ ] Záver s `OUTRO_01`.
- [ ] Prevezmi dodaný `NAHRAVKY.md`, a skontroluj zhodu ID a textov s data.js.

**Akceptačné kritériá Fázy 1**

- Hra prejde od štartu po záver bez jediného prečítaného slova na iPhone Safari, Android Chrome a PC Chrome.
- Prvá otázka je vždy Unicorn, jednorožec na náhodnej pozícii.
- Zlá odpoveď nikdy neukončí hru, po dvoch omyloch svieti správna karta.
- 3 x "Nie" pri Si pripravená? vedie ďalej do hry, nie do slučky.
- Každý dotyk má odozvu do 100 ms, nie je možné zoomovať ani scrollovať.

### Fáza 2: Levely 2 a 3, hlas Tatinka

- [ ] Kresby 16 stôp a 20 rozprávkových postáv v `art.js` (kapitoly 7 a 8), ukáž ich najprv na testovacej stránke `gallery.html` na schválenie.
- [ ] Level 2 s režimami A a B, Level 3 s otvorenou knihou.
- [ ] `tools/build_voices.py` a `tools/check_voices.py`, napojenie `hlasy.js` (base64 AAC ako Magura).
- [ ] Po dodaní nahrávok (Sedenia 1 a 2) ich spracuj, ukáž REPORT.md a nasaď.

**Akceptačné kritériá Fázy 2:** všetky MVP vety znejú hlasom Tatinka, hlasitosť je vyrovnaná, skladáné otázky (šablóna + slovo) znejú plynulo, žiadna postava nepripomína filmovú verziu (kontrola v galérii).

### Fáza 3: Bonusy, fakty, zvuky zvierat

- [ ] Bonus Počítanie (3 režimy, ťukanie po jednom s číslovkou).
- [ ] Bonus Zvuky zvierat s tlačidlom na zopakovanie.
- [ ] Bonus Farby a tvary s praskajúcimi balónikmi.
- [ ] Striedanie bonusu podľa dňa, časový limit (kapitola 13.3).
- [ ] Fakty "Vedela si, že…" po každej druhej správnej odpovedi.
- [ ] Spracuj Sedenia 3 až 5 z `NAHRAVKY.md` (rozprávky, fakty, zvuky zvierat).

**Akceptačné kritériá Fázy 3:** celá hra trvá 7 až 10 minút pri bežnom tempe (otestuj simuláciou: 25 s na otázku), po 10:00 vždy začne záver.

### Fáza 4: Motivácia a rodičia

- [ ] Nálepka dňa, album 30 políčok, séria 5 dní.
- [ ] Denník nálad, rodičovské menu so všetkými nastaveniami z kapitoly 13.5, export / import.
- [ ] Hra raz za deň, história použitých otázok, seed podľa dátumu.
- [ ] Service worker pre offline a ikona "Pridať na plochu" (manifest, ikona jednorožca), aby sa hra spúšťala ako apka.

### Fáza 5: Ladenie so Zorkou (iterácie)

Po prvom týždni hrania Tatinko pošle postrehy a Claude Code upraví hru. Typické iterácie, na ktoré sa priprav:

- [ ] Ak je hra príliš ľahká: zvýš podiel ťažkých otázok, pridaj 4. kartu pri ťažkosti 3.
- [ ] Ak je príliš dlhá: skráť levely na 4 otázky, bonus iba 2 otázky.
- [ ] Ak sa nudí pri hlase: skráť vety, odomkni karty už počas otázky.
- [ ] Ak ju baví niečo konkrétne (napr. zvuky): zvýš váhu tej témy.
- [ ] Nové témy do budúcna: dopravné prostriedky, ovocie a zelenina, počasie a ročné obdobia, písmená jej mena, povolania, telo človeka. Každú tému musí ísť pridať iba úpravou `data.js` a nahrávkami.
- [ ] Sezónne vydania: Vianoce (snehuliaci, darčeky), Veľká noc, narodeniny Zorky (špeciálne intro, dátum v nastaveniach).

### Ako testovať

- Lokálne cez `python3 -m http.server` a otvorenie na mobile v tej istej Wi‑Fi.
- Debug režim: parameter `?debug=1` (preskočenie na level, simulácia dňa v týždni, zrýchlený čas, zoznam chýbajúcich nahrávok).
- Pred každým nasadením prejdi celú hru raz automaticky (skript, ktorý ťuká náhodne a overí, že hra skončí v závere bez chyby v konzole).

## 15. Schválené rozhodnutia

Rodičia 29. 11. 2026 schválili všetky predvolené možnosti. Claude Code ich berie ako záväzné a nepýta sa na ne znova.

| Téma | Rozhodnutie |
| --- | --- |
| Jazyk Levelu 1 | názvy zvierat po anglicky ("Ktoré zvieratko je Unicorn?"), po správnej odpovedi aj slovenský názov, ostatné levely po slovensky |
| Bonus dňa | jeden bonus s 3 otázkami, téma sa strieda podľa dňa (kapitola 9) |
| Rozprávkové postavy | banka 20 klasických postáv z kapitoly 8, vlastný štýl kresby |
| Sprievodca hrou | jednorožec Duháčik |
| Zvuky zvierat | nahrá Tatinko |
| Hra raz za deň | áno, po dohratí sa zamkne do rána, album ostane otvorený |
| Odmena za plný album | tajná nálepka (zlatý jednorožec), bez odmeny mimo hry |
| Stopa človeka | kreslené dieťa, bez fotky |
| Zariadenie | jeden mobil, záloha cez export / import |
