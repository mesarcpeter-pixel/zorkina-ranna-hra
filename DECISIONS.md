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
- **Levely 2 a 3 sa zapnú až po schválení galérie** (`ready: true` v `data.js`). Dovtedy sa dajú vyskúšať s `?levels=all`, rovno na level skočí `?levels=all&level=2`.
- **Podobné stopy:** banka stôp má skupiny (labka, kopyto, vták, ruka, malé, iné). Ľahká otázka dáva distraktory z iných skupín (nikdy mačka so psom), ťažká z tej istej.
- **Režim A** (otázky 1, 3, 5): stopa sa vytlačí krok za krokom zľava, potom sa ukáže veľká v medailóne. **Režim B** (2, 4): v medailóne zvieratko, dole tri stopy. Po správnej odpovedi zvieratko prebehne po lúčke a nechá za sebou stopy.
- **Dinosaurus** je iba prekvapenie na 5. otázke (25 %), s dunením a trasením obrazovky; v bežnom výbere nie je.
- **Podklad stôp podľa mesiaca:** november až marec sneh, inak blatistá cestička (SPEC 12.3).
- **Fakty:** pri stopách po každej druhej správnej odpovedi (a vždy pri dinosaurovi), pri rozprávkach vždy jedna veta o rozprávke (SPEC 8).
- **Po správnej odpovedi v Leveli 3** sa meno postavy znova neopakuje (Tatinko ho práve povedal v otázke), hneď zaznie veta o rozprávke, aby to bolo krátke.
- **Nálepka dňa** môže byť aj rozprávková postava (`tale:<id>`).
