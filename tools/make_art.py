#!/usr/bin/env python3
"""Vloží použité Twemoji SVG (CC BY 4.0, https://github.com/jdecked/twemoji) do art.js.

Použitie: python3 tools/make_art.py <priečinok so svg súbormi twemoji>
Súbory sa volajú podľa kódu emoji, napr. 1f984.svg. Stiahnuť:
  https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/<kód>.svg
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NAMES = {
    'unicorn': '1f984', 'cat': '1f431', 'dog': '1f436', 'cow': '1f404', 'pig': '1f437', 'horse': '1f434',
    'sheep': '1f411', 'hen': '1f414', 'duck': '1f986', 'elephant': '1f418', 'lion': '1f981', 'giraffe': '1f992',
    'fish': '1f41f', 'frog': '1f438', 'rabbit': '1f430', 'bear': '1f43b', 'mouse': '1f42d', 'butterfly': '1f98b',
    'monkey': '1f412', 'tiger': '1f42f', 'zebra': '1f993', 'penguin': '1f427', 'owl': '1f989', 'fox': '1f98a',
    'squirrel': '1f43f', 'hedgehog': '1f994', 'turtle': '1f422', 'snail': '1f40c', 'ladybug': '1f41e',
    'bee': '1f41d', 'snake': '1f40d', 'wolf': '1f43a', 'deer': '1f98c', 'bat': '1f987', 'eagle': '1f985',
    'hippo': '1f99b', 'crocodile': '1f40a', 'dolphin': '1f42c', 'shark': '1f988', 'whale': '1f433',
    'octopus': '1f419', 'parrot': '1f99c', 'kangaroo': '1f998', 'panda': '1f43c', 'camel': '1f42b',
    'flamingo': '1f9a9', 'dinosaur': '1f995', 'rooster': '1f413', 'goat': '1f410', 'donkey': '1facf',
    'human': '1f9d2',
    'ui_home': '1f3e0', 'ui_book': '1f4d6', 'ui_mute': '1f507', 'ui_sound': '1f50a', 'ui_gear': '2699',
    'ui_hand': '270b', 'ui_star': '2b50', 'ui_moon': '1f319', 'ui_sun': '1f31e',
}


def main():
    src = Path(sys.argv[1])
    out = {}
    for name, cp in NAMES.items():
        svg = (src / f'{cp}.svg').read_text(encoding='utf-8').strip()
        if re.search(r'<script|on\w+=|javascript:', svg, re.I):
            sys.exit(f'{cp}.svg obsahuje skript, preskakujem')
        out[name] = svg
    js = ('// Zorkina ranná hra – obrázky. Emoji: Twemoji (c) Twitter/X a prispievatelia, CC BY 4.0,\n'
          '// https://github.com/jdecked/twemoji . Generuje tools/make_art.py.\n'
          '// Stopy a rozprávkové postavy (Fáza 2) budú kreslené funkcie v tomto súbore.\n'
          'window.EMOJI_SVG = ' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n')
    (ROOT / 'art.js').write_text(js, encoding='utf-8')
    print(f'art.js: {len(out)} obrázkov, {len(js) / 1024:.0f} kB')


if __name__ == '__main__':
    main()
