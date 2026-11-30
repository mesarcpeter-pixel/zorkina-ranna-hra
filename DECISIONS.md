# Rozhodnutia Claude Code

Zapisujem tu, kde zadanie niečo neriešilo alebo kde som zvolil konkrétny spôsob. Vodítko: dieťa nikdy neprehrá a nikdy sa nenudí (SPEC 13).

## Fáza 0: vzory prevzaté z Magury

Prečítal som `mesarcpeter-pixel/magura/index.html` a prevzal tieto vzory (kód nanovo, bez hernej logiky Magury):

| Vzor | Ako je v Zorkinej hre |
| --- | --- |
| `fit()` + `visualViewport` resize | rovnaké škálovanie 960 × 600; navyše ostré kreslenie na Retina (plátno × devicePixelRatio, max 2×) |
| trieda `portrait` | mobil na výšku: canvas otočený o 90°, prepočet súradníc ťuknutia ako v Magure |
| `pointerdown` + blokovanie `touchstart/touchmove/gesturestart/dblclick/contextmenu` | rovnaké, plus blokovanie `touchmove` a `gesturestart` na celom dokumente (žiadny zoom ani scroll) |
| `goFullscreen()` | fullscreen + zámok na šírku po prvom ťuknutí na dotykovom zariadení |
| `hlasy.js` = `window.VOICE_DATA` base64 AAC, `decodeAudioData` | rovnaké; dekóduje sa po kúskoch už počas štart obrazovky, slniečko sa pritom rozsvecuje |
| `beep(freq, dur, type, vol, slide)` | rovnaká signatúra + zbernice (hudba / efekty / hlas), aby šla hudba stlmiť a duckovať |
| `voice()` – nová replika preruší starú | rozšírené na `say(ids[], {gap})` s Promise a prerušením cez token |
| `txt()` – tučné Trebuchet MS s obrysom | rovnaké, obrys tmavofialový `#3b1f4a` (SPEC 12.1) namiesto čierneho |
| `mulberry32` | seed = dátum + posun z rodičovského menu |
| `localStorage` + tlačidlo zvuku | kľúč `zorka_v1`; tlačidlo vľavo hore stlmí iba hudbu, hlas ostáva |

## Technické rozhodnutia

- **Súbory:** `index.html` (engine), `data.js` (všetky banky, žiadne texty natvrdo v `index.html`), `art.js` (obrázky), `hlasy.js` (nahrávky). Bez buildu a bez CDN.
- **Texty viet** sú v `data.js` v bloku `LINES`, ktorý sa generuje z `NAHRAVKY.md` (`python3 tools/check_voices.py --sync`). Zhoda ID a textov sa nedá pokaziť ručnou úpravou; `check_voices.py` hlási rozdiel.
- **Kde sa SPEC a NAHRAVKY.md líšia v texte** (napr. fakty „voníky / voňavky“, „Teď / Teraz“), platí `NAHRAVKY.md` (SPEC 11.1).
- **Twemoji:** vložené SVG z `jdecked/twemoji` 15.1.0 (pokračovanie pôvodnej sady, CC BY 4.0), iba 60 použitých obrázkov. Pri načítaní sa raz prekreslia do malých plátien 256 px, aby kreslenie bolo rýchle. Licencia je v pätičke rodičovského menu a v `art.js`. Generuje `tools/make_art.py`.
- **Levely sú dáta:** `LEVELS` v `data.js` (`intro`, `done`, `picker`, `render`, `scene`, `count`, `ready`). Level 2 a 3 sú pripravené s `ready: false` a zapnú sa vo Fáze 2.
- **Skladanie hlasu:** medzi šablónou končiacou „…“ a slovom 150 ms, medzi celými vetami 380 ms.
- **Náhradný hlas:** chýbajúce ID číta `speechSynthesis` (sk-SK, inak cs-CZ); anglické slová `W_EN_*` po anglicky (en-GB), aby Zorka počula správnu výslovnosť. Pri náhradnom hlase je dole titulok. Každá veta má poistku (časový limit), aby hra nikdy nezamrzla, ak prehliadač nepošle `onend`.

## Herné rozhodnutia

- **Otázka 1 = Unicorn** a počíta sa ako jedna z 2 ľahkých otázok. Zvyšok levelu: ľahká, stredná, stredná, ťažšia.
- **Unicorn ako distraktor sa v ďalších otázkach nepoužíva**, aby prvá otázka ostala výnimočná.
- **Fakt „Vedela si, že…“** po každej druhej správnej odpovedi; pri jednorožcovi a dinosaurovi (skupina „rozprávka“) vždy, aby Zorka vedela, že jednorožec je vymyslený (SPEC 6.1).
- **Zlatá hviezda** iba za správnu odpoveď na prvý pokus bez nápovedy; po omyle alebo nápovede strieborná. Hviezda sa dá za každú otázku.
- **Nápoveda pri nečinnosti:** 12 s → hlas zopakuje otázku, ďalších 12 s → správna karta svieti a poskakuje a zaznie veta `HINT_*`.
- **Rozcvička:** čaká sa na koniec odpočítavania; tvrdý strop 10 s. `WARMUP_12` (Maminka pošteklí) beží 10 s bez odpočítavania.
- **Ťuknutie počas hlasu:** karty sú zamknuté, kým hlas dočíta otázku (SPEC 5.1). Vizuálna odozva (krúžok) je pri každom ťuknutí okamžite.
- **„Áno, áno, áno“ smajlík:** pri „Nič moc“ sa smajlík postupne usmeje a z mračna vyjde slnko.
- **Nálepka dňa** je náhodne jedno zo zvieratiek z dnešných otázok (zatiaľ iba Level 1).
- **Pokračovanie po zamknutí mobilu:** stav (level, otázka, hviezdy, čas) sa ukladá pri každej otázke; po návrate v ten istý deň sa hra spustí od aktuálnej otázky (krátka veta `TRANS_*` namiesto intra).
- **Hra raz za deň** platí už vo Fáze 1 (po závere sa zamkne do rána, album ostáva). Na skúšanie: rodičovské menu → „Reštart dnešnej hry“ alebo parameter `?fresh=1`.

## Rodičovské menu (zjednodušené vo Fáze 1)

Podržať koliesko vpravo hore 3 s → príklad (napr. 7 + 8) → nastavenia: jazyk zvierat (en / sk / mix), hudba, hra raz za deň, ťažkosť, iné otázky dnes, reštart dnešnej hry, debug, prehľad nálad za 7 dní. Úplné menu so zálohovaním, albumom a štatistikami príde vo Fáze 4.

## Testovanie

- `?debug=1`: horný riadok so stavom, časom a počtom chýbajúcich nahrávok; klávesy **N** (správna odpoveď), **O** (záver), **T** (+1 minúta), **R** (reštart dňa). Chýbajúca nahrávka má červený titulok.
- `?auto=1&speed=12`: hra ťuká sama náhodne (aj zle), 12× zrýchlene, nič neukladá. Overí, že dôjde do záveru (`window.__reachedOutro`) a `window.__errors` je prázdne.
- `?date=2026-12-01`: simulácia iného dňa.

## Spracovanie nahrávok (`tools/build_voices.py`)

- **Prepis:** Whisper (`medium`, jazyk sk) prepíše celý súbor naraz s časmi slov a slová sa priradia kúskom zo `silencedetect` podľa času. Je to rovnaký výsledok ako prepis po kúskoch, ale asi 10× rýchlejšie (Whisper inak dopĺňa každý krátky kúsok na 30 s okno). Prepis sa ukladá do `recordings/cache/`, opakované spustenie je rýchle.
- **Krátke kúsky (do 3 s)** – mená zvierat, čísla, farby, zvuky – sa prepisujú každý zvlášť, raz po slovensky a raz po anglicky, a porovná sa lepší výsledok (Whisper v slovenčine píše „Cat“ ako „Ket“). Časy slov z celého prepisu sú pri krátkych slovách nepresné.
- **Zvuky zvierat:** súbor, ktorý má presne toľko kúskov ako sedenie a Whisper mu nerozumie, sa priradí podľa poradia (SPEC 11.3 bod 5).
- **„znova“** sa berie ako značka opravy iba samostatne alebo na začiatku kúsku, nie vo vete „Skús znova.“ (`WRONG_03`).
- **Poradie súborov** podľa času nahratia (metadáta `creation_time`), nie podľa mena. Novší súbor má pri tej istej vete prednosť, takže dodatočné nahrávky stačí pridať do `recordings/raw/`.
- **Zarovnanie** je semi-globálne: každý súbor môže pokrývať ľubovoľný súvislý úsek scenára (nezáleží, ktoré sedenie v ňom je). Ak sa dve vety zliali do jedného kúsku (ticho kratšie ako 1 s), kúsok sa rozdelí na najväčšej medzere medzi slovami.
- `recordings/raw/` (pôvodné nahrávky) a `recordings/cache/` sa do repozitára nedávajú (súkromné, veľké). Do repozitára ide `hlasy.js`, `recordings/REPORT.md` a `recordings/manifest.json`.

## Fáza 2: Levely 2 a 3

- **Kresby** sú v `art.js` ako canvas funkcie `ART.track()` a `ART.tale()` (vektor, žiadne obrázky), náhľad všetkých v `gallery.html`. Postavy majú jeden jasný atribút zo SPEC 8.2; farby úmyselne nie filmové (Snehulienka v zelených šatách, Pinokio so zelenou čiapkou bez pera, Kocúr sivý s modrým klobúkom).
- **Levely 2 a 3** sú zapnuté po schválení galérie (29. 11. 2026). Rovno na level skočí `?level=2` (s `&fresh=1` aj po dohratí dnešnej hry).
- **Podobné stopy:** banka stôp má skupiny (labka, kopyto, vták, ruka, malé, iné). Ľahká otázka dáva distraktory z iných skupín (nikdy mačka so psom), ťažká z tej istej.
- **Režim A** (otázky 1, 3, 5): stopa sa vytlačí krok za krokom zľava, potom sa ukáže veľká v medailóne. **Režim B** (2, 4): v medailóne zvieratko, dole tri stopy. Po správnej odpovedi zvieratko prebehne po lúčke a nechá za sebou stopy.
- **Dinosaurus** je iba prekvapenie na 5. otázke (25 %), s dunením a trasením obrazovky; v bežnom výbere nie je.
- **Podklad stôp podľa mesiaca:** november až marec sneh, inak blatistá cestička (SPEC 12.3).
- **Fakty:** pri stopách po každej druhej správnej odpovedi (a vždy pri dinosaurovi), pri rozprávkach vždy jedna veta o rozprávke (SPEC 8).
- **Po správnej odpovedi v Leveli 3** sa meno postavy znova neopakuje (Tatinko ho práve povedal v otázke), hneď zaznie veta o rozprávke, aby to bolo krátke.
- **Nálepka dňa** môže byť aj rozprávková postava (`tale:<id>`).

## Fáza 3: Bonusy a čas

- **Bonus je tiež level** (rovnaký engine otázok) definovaný v `G.BONUS` v `data.js`. Pridá sa na koniec až po Leveli 3, ak hra trvá menej ako 8:00 (alebo rodič nastavil „vždy“). Hviezdičky bonusu (3) sa v riadku ukážu až keď bonus začne, aby pri preskočenom bonuse nesvietili prázdne hviezdy.
- **Téma podľa dňa:** po, št počítanie; ut, pi zvuky zvierat; st farby a tvary; víkend jedna z troch podľa dátumu (stála v ten deň). Rodičovské menu: podľa dňa / vždy / nikdy / konkrétna téma. Test: `?level=bonus&bonus=count|sound|color`.
- **Počítanie:** režimy A, B, C alebo A, A, B (náhodne podľa dňa), jedna otázka z každej ťažkosti (1–5, 6–8, 9–10). V režime A sa dá každá vec ťuknúť: rozsvieti sa, ukáže číslo a Tatinko povie číslovku. Karty majú číslicu aj bodky ako na kocke. Režim C má iba 2 karty, rozdiel aspoň 2.
- **Zvuky zvierat:** tlačidlo 🔊 hore zopakuje zvuk koľkokrát chce. Pri ťažších otázkach je vedľa podobný zvuk (koza a ovečka, sliepka a kohút, kôň a oslík, lev a vlk). Po správnej odpovedi „To je …“ a zvuk ešte raz, karta sa trasie.
- **Farby a tvary:** 1. otázka farba balónika (balóniky vyletia zdola, správny praskne s konfetami v jeho farbe), 2. tvar, 3. kombinovaná veta `Q_COMBO_*`. Biela farba sa v otázke na balónik nepoužíva (zle viditeľná).
- **Fakty „Vedela si, že…“** boli hotové už vo Fáze 1–2 (každá druhá správna odpoveď, pri rozprávkach vždy).

### Simulácia tempa (akceptačné kritérium Fázy 3)

`?auto=1&speed=16&pace=25`: robot odpovedá tak, aby celá otázka (otázka, odpoveď, pochvala, fakt) trvala okolo 25 s, v 20 % sa raz pomýli; hlasy trvajú skutočnú dĺžku nahrávok. `window.__sim()` vráti výsledky.

| Tempo na otázku | Otázok | Záver začal | Bonus |
| --- | --- | --- | --- |
| 20 s (namerané 23 s) | 18 | 8:40 | áno |
| 25 s (namerané 27 s) | 15 | 8:09 | nie (levely skončili po 8:00) |
| 45 s (namerané 49 s) | 10 | 9:13 (pravidlo 9:00) | nie |
| dieťa neodpovedá | 2 | 10:00, `TIME_UP` | nie |

Záver trvá ešte asi 20 sekúnd.

### Skrátené prechody (na žiadosť Tatinka, aby sa bonus stihol pri bežnom tempe)

- Pred novým levelom sa už nehrá veta `TRANS_*` – úvod levelu („Druhý level!…“) prechod ohlási sám. `TRANS_*` ostáva pri pokračovaní po prerušení.
- Tanec víťazstva (`LEVEL_DONE_10`) trvá 4 s namiesto 8 s, dúhový prechod 1,1 s namiesto 1,5 s, karty a stopy nastúpia rýchlejšie.
- Fakt o jednorožcovi už nezaznie povinne každé ráno pri 1. otázke (bol by stále rovnaký); fakty idú v bežnom striedaní každá druhá správna odpoveď.
- Prechod medzi levelmi trvá 15 až 16 s (predtým 19 až 28 s).

Simulácia po skrátení (`?auto=1&speed=12&pace=25`, Zorka povie „Áno“): levely skončia v 7:54, bonus sa spustí a prebehne celý (18 hviezdičiek), záver začne v 9:11. Každé „Nie“ s rozcvičkou pridá 10 až 13 s (`&nos=2` to simuluje); pri dvoch rozcvičkách sa bonus podľa pravidla 8:00 preskočí.

## Fáza 4: Motivácia, rodičia, offline

- **Séria 5 rán** sa počíta iba za pracovné dni s dohratou hrou, víkend ju nepreruší ani nepredĺži. Pri 5., 10., 15. … dni zaznie `STREAK_5`, v závere sa ukáže veľká hviezda „5“ a nálepka v albume dostane malú zlatú hviezdičku.
- **Plná strana albumu** (každá 30. nálepka): `ALBUM_FULL`, veľká oslava a tajná nálepka – zlatý jednorožec (Duháčik so zlatou srsťou a hrivou). Ukáže sa aj v hlavičke plnej strany albumu.
- **Album:** strany po 30 (5 × 6), listovanie šípkami, dátum pod nálepkou. Zo záveru dnešná nálepka priletí doprostred a prilepí sa na svoje miesto.
- **Rodičovské menu** má 4 záložky: Nastavenia (všetko z SPEC 13.5), Denník (30 dní: nálada, počet „Nie“, dĺžka hry, zlaté hviezdy, súhrn a séria), Záloha (export / import JSON) a Debug (zapnutie, simulácia dňa ◀ ▶, skok na level / bonus, zoznam chýbajúcich nahrávok).
- **Fotka Zorky pre stopu človeka** sa nerobí – rodičia 29. 11. schválili „kreslené dieťa, bez fotky“ (SPEC 15).
- **Meno postavičky** sa zadáva cez dialóg prehliadača (je to iba pre rodičov) a ukáže sa pri Duháčikovi na úvode levelu. Hlas meno nevyslovuje (nie je nahraté).
- **Víkend „iba album“:** v sobotu a nedeľu sa po ťuknutí na slniečko otvorí album namiesto hry.
- **Export a import** sa spúšťajú pri zdvihnutí prsta (`pointerup`), lebo iOS Safari dovolí stiahnuť alebo vybrať súbor iba z udalosti, ktorú považuje za ťuknutie. Záloha je celý stav hry (album, denník, nastavenia, história otázok); nič sa neodosiela na internet.
- **Offline:** `sw.js` (stale-while-revalidate) – hra sa spustí hneď z pamäte telefónu a novú verziu si stiahne na pozadí, prejaví sa pri ďalšom spustení. `manifest.webmanifest` + ikony (jednorožec z Twemoji na dúhe) – „Pridať na plochu“ spustí hru na celú obrazovku na šírku.
- **Reset:** `?reset=1` vymaže všetko uložené v danom prehliadači.

## Predfinálny mix otázok (30. 11. 2026)

- `SEED_SALT` v `data.js` premieša výber a poradie otázok vo všetkých témach pre každý deň; témy, ťažkosti a pravidlá ostávajú. Zvolená soľ `mix1079`: dnešné správne odpovede sa neprekrývajú s nedeľou (29. 11.), keď sa hra testovala, a dnes nepadne stopa človeka (slovo „dieťatko“ zatiaľ nie je nahraté).
- Ďalšie premiešanie = iba zmena `SEED_SALT`.
- **Aktualizácie apky:** service worker (`zorka-v2`) berie hru a otázky najprv z internetu (max 4 s), až potom z pamäte; hlasy a ikony ostávajú z pamäte so stiahnutím na pozadí. Keď nová verzia prevezme riadenie počas načítania alebo na slniečku, hra sa raz sama obnoví. Telefón, ktorý mal ešte starý service worker (`zorka-v1`), uvidí novú verziu až pri druhom spustení.
