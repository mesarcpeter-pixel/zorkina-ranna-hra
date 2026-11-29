#!/usr/bin/env python3
"""Kontrola hlasov (SPEC.md 11.1, 14).

  python3 tools/check_voices.py          zoznam ID, ktoré hra používa a chýba im nahrávka v hlasy.js,
                                         + kontrola, že každé ID z data.js je v NAHRAVKY.md
  python3 tools/check_voices.py --sync   prepíše blok LINES v data.js textami z NAHRAVKY.md
Návratový kód 1, ak data.js používa ID, ktoré v scenári nie je.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))


def load_script():
    out, session = {}, 0
    for raw in (ROOT / 'NAHRAVKY.md').read_text(encoding='utf-8').splitlines():
        m = re.match(r'^##\s+Sedenie\s+(\d+)', raw)
        if m:
            session = int(m.group(1)); continue
        m = re.match(r'^\|\s*(\d+)\s*\|\s*`([A-Z0-9_]+)`\s*\|\s*(.*?)\s*\|', raw)
        if m and session:
            out[m.group(2)] = {'t': m.group(3), 's': session, 'n': int(m.group(1))}
    return out


def sync(script):
    p = ROOT / 'data.js'
    src = p.read_text(encoding='utf-8')
    body = 'const LINES = ' + json.dumps({k: {'t': v['t'], 's': v['s']} for k, v in script.items()},
                                         ensure_ascii=False, indent=0) + ';'
    new = re.sub(r'(// @@LINES-START[^\n]*\n).*?(\n// @@LINES-END)', lambda m: m.group(1) + body + m.group(2), src, flags=re.S)
    p.write_text(new, encoding='utf-8')
    print(f'data.js: LINES = {len(script)} viet z NAHRAVKY.md')


def used_ids(src):
    """ID, ktoré hra reálne prehrá: priame reťazce + odvodené z bánk."""
    code = re.sub(r'// @@LINES-START.*?// @@LINES-END', '', src, flags=re.S)
    game = (ROOT / 'index.html').read_text(encoding='utf-8')
    ids = {i for i in re.findall(r"'([A-Z][A-Z0-9]*_[A-Z0-9_]*)'", code + game) if not i.endswith('_')}
    for m in re.finditer(r"range\('([A-Z_]+_)', (\d+)\)", code):
        ids |= {f'{m.group(1)}{i:02d}' for i in range(1, int(m.group(2)) + 1)}
    def ids_in(bank):
        block = re.search(r'const ' + bank + r' = \[(.*?)\n\];', code, re.S).group(1)
        return re.findall(r"id: '([a-z_]+)'", block)
    for a in ids_in('ANIMALS'):
        A = a.upper()
        ids |= {f'W_EN_{A}_Q', f'W_EN_{A}', f'W_{A}', f'FACT_{A}'}
    for t in ids_in('TRACKS'):
        ids |= {f'FACT_TRACK_{t.upper()}', f'W_{t.upper()}'}
    for t in ids_in('TALES'):
        T = t.upper()
        ids |= {f'W_{T}_Q', f'W_{T}', f'FACT_TALE_{T}'}
    for s in ids_in('SOUNDS'):
        ids.add(f'SND_{s.upper()}')
    for c in ids_in('COLORS'):
        ids.add(f'W_COL_{c.upper()}_Q')
    for s in ids_in('SHAPES'):
        ids.add(f'W_SHP_{s.upper()}_Q')
    for n in range(1, 11):
        ids |= {f'W_NUM_{n}', f'W_NUM_{n}_Q'}
    return ids


def main():
    script = load_script()
    if '--sync' in sys.argv:
        sync(script); return
    src = (ROOT / 'data.js').read_text(encoding='utf-8')
    used = used_ids(src)
    unknown = sorted(i for i in used if i not in script)
    voices = {}
    hp = ROOT / 'hlasy.js'
    if hp.exists():
        m = re.search(r'window\.VOICE_DATA = (\{.*?\});', hp.read_text(encoding='utf-8'), re.S)
        voices = json.loads(m.group(1)) if m else {}
    # LINES v data.js musia sedieť so scenárom
    lm = re.search(r'const LINES = (\{.*?\});', src, re.S)
    lines = json.loads(lm.group(1)) if lm else {}
    diff = [k for k in script if k not in lines or lines[k]['t'] != script[k]['t']]
    missing = sorted((i for i in used if i in script and i not in voices), key=lambda i: script[i]['n'])
    unused = sorted((i for i in script if i not in used), key=lambda i: script[i]['n'])
    print(f'Scenár: {len(script)} viet, hra používa {len(used)} ID, nahraté {len(voices)}.')
    if diff:
        print(f'! LINES v data.js nesedia s NAHRAVKY.md pri {len(diff)} ID (spusti --sync): {", ".join(diff[:10])}')
    if unknown:
        print(f'! data.js používa ID, ktoré nie sú v NAHRAVKY.md: {", ".join(unknown)}')
    if unused:
        print(f'  ID zo scenára, ktoré hra zatiaľ nepoužíva: {", ".join(unused)}')
    by_s = {}
    for i in missing:
        by_s.setdefault(script[i]['s'], []).append(i)
    print(f'Chýba nahrávka: {len(missing)}')
    for s, ids in sorted(by_s.items()):
        print(f'  Sedenie {s} ({len(ids)}): {", ".join(ids)}')
    sys.exit(1 if unknown or diff else 0)


if __name__ == '__main__':
    main()
