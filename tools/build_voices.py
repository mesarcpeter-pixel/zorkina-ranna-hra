#!/usr/bin/env python3
"""Zorkina ranná hra – spracovanie nahrávok Tatinka (SPEC.md kapitola 11.3).

recordings/raw/*.m4a|mp3  ->  recordings/clips/<ID>.m4a  ->  hlasy.js (+ manifest, report)

Postup:
 1. načíta NAHRAVKY.md (ID, text, sedenie)
 2. každý súbor: ffmpeg silencedetect (ticho >= 1 s, prah -35 dB) -> kúsky
 3. prepis faster-whisper (sk) s časmi slov, slová sa priradia kúskom podľa času
 4. zarovnanie kúskov s očakávanými vetami (Needleman-Wunsch nad rapidfuzz podobnosťou),
    "znova" zahodí predošlý pokus, pri viacerých pokusoch platí posledný
 5. krátke slová / zvuky medzi dvoma istými susedmi sa priradia podľa poradia
 6. orezanie ticha, loudnorm -16 LUFS, mono, AAC 32 kbps -> recordings/clips/<ID>.m4a
 7. hlasy.js (window.VOICE_DATA, window.VOICE_DUR) + recordings/manifest.json
 8. recordings/REPORT.md + NAHRAVKY_DOPLNIT.md

Použitie:
  .venv/bin/python tools/build_voices.py [--model medium] [--noise -35] [--min-silence 1.0]
  --retranscribe  prepíše znova aj súbory, ktoré už majú prepis v recordings/cache/
"""
import argparse, base64, json, os, re, shutil, subprocess, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / 'recordings' / 'raw'
CLIPS = ROOT / 'recordings' / 'clips'
CACHE = ROOT / 'recordings' / 'cache'
AUDIO_EXT = {'.m4a', '.mp3', '.wav', '.aac', '.ogg', '.flac', '.mp4'}
UNSURE = 0.70


def find_ffmpeg():
    for c in (shutil.which('ffmpeg'), str(Path.home() / '.local/bin/ffmpeg')):
        if c and Path(c).exists():
            return c
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        sys.exit('Chýba ffmpeg (brew install ffmpeg alebo pip install imageio-ffmpeg).')


FFMPEG = find_ffmpeg()


# ---------------------------------------------------------------- 1. scenár
def load_script():
    lines, session = [], 0
    for raw in (ROOT / 'NAHRAVKY.md').read_text(encoding='utf-8').splitlines():
        m = re.match(r'^##\s+Sedenie\s+(\d+)', raw)
        if m:
            session = int(m.group(1)); continue
        m = re.match(r'^\|\s*(\d+)\s*\|\s*`([A-Z0-9_]+)`\s*\|\s*(.*?)\s*\|\s*(.*?)\s*\|\s*$', raw)
        if m and session:
            lines.append({'n': int(m.group(1)), 'id': m.group(2), 'text': m.group(3),
                          'how': m.group(4), 'session': session})
    return lines


NUMS = {'10': 'desat', '1': 'jeden', '2': 'dva', '3': 'tri', '4': 'styri', '5': 'pat', '6': 'sest', '7': 'sedem',
        '8': 'osem', '9': 'devat'}


def norm(s):
    s = re.sub(r'\b(10|[1-9])\b', lambda m: ' ' + NUMS[m.group(1)] + ' ', s)
    s = unicodedata.normalize('NFKD', s.lower())
    s = ''.join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r'\(.*?\)', ' ', s)            # poznámky v zátvorkách (erdžanie)
    s = re.sub(r'[^a-z0-9 ]+', ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def sim(a, b):
    from rapidfuzz import fuzz
    a, b = norm(a), norm(b)
    if not a or not b:
        return 0.0
    return max(fuzz.ratio(a, b), 0.9 * fuzz.token_set_ratio(a, b) if min(len(a), len(b)) > 8 else 0) / 100.0


# ---------------------------------------------------------------- 2. ticho
def ff(*args):
    return subprocess.run([FFMPEG, '-hide_banner', '-nostdin', *args], capture_output=True, text=True)


def duration(path):
    m = re.search(r'Duration: (\d+):(\d+):([\d.]+)', ff('-i', str(path)).stderr)
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)) if m else 0.0


def creation_time(path):
    m = re.search(r'creation_time\s*:\s*(\S+)', ff('-i', str(path)).stderr)
    return m.group(1) if m else ''


def speech_regions(path, noise, min_sil):
    err = ff('-i', str(path), '-af', f'silencedetect=noise={noise}dB:d={min_sil}', '-f', 'null', '-').stderr
    starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
    ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
    total = duration(path)
    regions, cur = [], 0.0
    for i, s in enumerate(starts):
        if s - cur > 0.12:
            regions.append([cur, s])
        cur = ends[i] if i < len(ends) else total
    if total - cur > 0.12:
        regions.append([cur, total])
    return [r for r in regions if r[1] - r[0] >= 0.18]


# ---------------------------------------------------------------- 3. prepis
_model = None


def transcribe(path, model_name, prompt):
    global _model
    from faster_whisper import WhisperModel
    if _model is None:
        print(f'  načítavam Whisper model "{model_name}"…', flush=True)
        _model = WhisperModel(model_name, device='cpu', compute_type='int8')
    segs, _ = _model.transcribe(str(path), language='sk', word_timestamps=True, vad_filter=False,
                                condition_on_previous_text=False, beam_size=5, initial_prompt=prompt)
    words = []
    for s in segs:
        for w in (s.words or []):
            words.append({'w': w.word.strip(), 's': round(w.start, 3), 'e': round(w.end, 3)})
        print(f'    {s.end:7.1f}s  {s.text.strip()[:70]}', flush=True)
    return words


def load_pcm(path):
    import numpy as np
    r = subprocess.run([FFMPEG, '-nostdin', '-i', str(path), '-f', 's16le', '-ac', '1', '-ar', '16000', '-'],
                       capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.int16).astype('float32') / 32768.0


def transcribe_short(path, regions, args, lang='sk'):
    """Krátke kúsky (slová, zvuky) prepíše každý zvlášť – časy slov z celého prepisu sú pri nich nepresné."""
    global _model
    from faster_whisper import WhisperModel
    cache = CACHE / (path.name + f'.short.{args.model}' + ('' if lang == 'sk' else '.' + lang) + '.json')
    done = json.loads(cache.read_text()) if cache.exists() and not args.retranscribe else {}
    todo = [r for r in regions if f'{r[0]:.2f}' not in done]
    if todo:
        if _model is None:
            print(f'  načítavam Whisper model "{args.model}"…', flush=True)
            _model = WhisperModel(args.model, device='cpu', compute_type='int8')
        pcm = load_pcm(path)
        print(f'  prepisujem {len(todo)} krátkych kúskov zvlášť ({lang})…', flush=True)
        for k, (a, b) in enumerate(todo):
            seg = pcm[max(0, int((a - 0.1) * 16000)):int((b + 0.1) * 16000)]
            segs, _ = _model.transcribe(seg, language=lang, beam_size=5, vad_filter=False, without_timestamps=True,
                                        condition_on_previous_text=False, temperature=0.0)
            done[f'{a:.2f}'] = ' '.join(x.text.strip() for x in segs).strip()
            if k % 25 == 24:
                cache.write_text(json.dumps(done, ensure_ascii=False)); print(f'    {k + 1}/{len(todo)}', flush=True)
        cache.write_text(json.dumps(done, ensure_ascii=False))
    return done


def chunks_for_file(path, args, prompt):
    CACHE.mkdir(parents=True, exist_ok=True)
    cache = CACHE / (path.name + '.json')
    if cache.exists() and not args.retranscribe:
        words = json.loads(cache.read_text())['words']
    else:
        print(f'  prepisujem {path.name} ({duration(path) / 60:.1f} min)…', flush=True)
        words = transcribe(path, args.model, prompt)
        cache.write_text(json.dumps({'file': path.name, 'model': args.model, 'words': words}, ensure_ascii=False))
    regions = speech_regions(path, args.noise, args.min_silence)
    short = [r for r in regions if r[1] - r[0] <= args.short]
    short_txt = transcribe_short(path, short, args) if short else {}
    short_en = transcribe_short(path, short, args, 'en') if short else {}  # anglické mená zvierat
    chunks = [{'file': path.name, 's': s, 'e': e, 'words': [], 'short': (e - s) <= args.short} for s, e in regions]
    for w in words:
        mid = (w['s'] + w['e']) / 2
        best = min(chunks, key=lambda c: 0 if c['s'] <= mid <= c['e'] else min(abs(mid - c['s']), abs(mid - c['e'])), default=None)
        if best is not None:
            best['words'].append(w)
    out = []
    for c in chunks:
        if c['short']:
            t = short_txt.get(f"{c['s']:.2f}", '')
            c['alt'] = short_en.get(f"{c['s']:.2f}", '')
            ws = t.split(); n = max(1, len(ws)); d = (c['e'] - c['s']) / n
            c['words'] = [{'w': x, 's': c['s'] + i * d, 'e': c['s'] + (i + 1) * d} for i, x in enumerate(ws)]
            out.append(c); continue
        ws, start = c['words'], 0
        for k in range(1, len(ws) + 1):
            if k == len(ws) or ws[k]['s'] - ws[k - 1]['e'] >= args.word_gap:
                part = ws[start:k]
                s0 = c['s'] if start == 0 else (ws[start - 1]['e'] + ws[start]['s']) / 2
                e0 = c['e'] if k == len(ws) else (ws[k - 1]['e'] + ws[k]['s']) / 2
                s0, e0 = min(max(s0, c['s']), c['e']), min(max(e0, c['s']), c['e'])
                if e0 - s0 < 0.15 and start:  # nepresné časy slov: pripoj k predošlej časti
                    out[-1]['words'] += part; out[-1]['e'] = e0 if e0 > out[-1]['s'] else out[-1]['e']; start = k; continue
                out.append({'file': c['file'], 's': s0, 'e': e0, 'words': part})
                start = k
        if not ws:
            out.append(c)
    for c in out:
        c['text'] = ' '.join(w['w'] for w in c['words']).strip()
    return out


# ---------------------------------------------------------------- 4. "znova"
ZNOVA = re.compile(r'^(znova|znovu|znova\.|este raz)$')


def apply_znova(chunks):
    """Kúsok "znova" zahodí aj s predošlým pokusom. "znova" vnútri kúsku: platí iba text za ním."""
    out, dropped = [], []
    for c in chunks:
        toks = [norm(w['w']) for w in c['words']]
        idx = [i for i, t in enumerate(toks) if ZNOVA.match(t) and not (i > 0 and toks[i - 1] in ('skus', 'skusme', 'skusim'))]
        if idx:
            first, last = idx[0], idx[-1]
            rest = c['words'][last + 1:]
            # zlý pokus je buď pred "znova" v tom istom kúsku, alebo celý predošlý kúsok
            if first == 0 and out:
                dropped.append(out.pop())
            if not rest:
                dropped.append(c); continue
            c = dict(c, s=max(c['s'], rest[0]['s'] - 0.15), words=rest, text=' '.join(w['w'] for w in rest))
        out.append(c)
    return out, dropped


# ---------------------------------------------------------------- 4. zarovnanie
def align(chunks, exp):
    """Semi-globálne NW: kúsky súboru sa môžu namapovať na ľubovoľný súvislý úsek scenára.
    Prechody: zhoda 1:1, zhoda 1 kúsok : 2 vety, kúsok navyše, preskočená veta."""
    n, m = len(chunks), len(exp)
    GAP_C, GAP_E = -0.35, -0.25
    NEG = -1e9
    texts = [c['text'] for c in chunks]
    alts = [c.get('alt', '') for c in chunks]
    S = [[0.0] * (m + 1) for _ in range(n + 1)]
    B = [[None] * (m + 1) for _ in range(n + 1)]
    simc = {}

    def s1(i, j):
        k = (i, j)
        if k not in simc:
            simc[k] = max(sim(texts[i], exp[j]['text']), sim(alts[i], exp[j]['text']) if alts[i] else 0)
        return simc[k]

    def score(x):  # podobnosť -> skóre
        return (x - 0.45) * 2.0

    for i in range(1, n + 1):
        S[i][0] = S[i - 1][0] + GAP_C; B[i][0] = ('c',)
    for j in range(1, m + 1):
        S[0][j] = 0.0; B[0][j] = ('e0',)   # voľný začiatok v scenári
    for i in range(1, n + 1):
        lo, hi = 1, m
        for j in range(lo, hi + 1):
            best, bk = S[i - 1][j] + GAP_C, ('c',)
            gap_e = S[i][j - 1] + GAP_E
            if gap_e > best:
                best, bk = gap_e, ('e',)
            v = S[i - 1][j - 1] + score(s1(i - 1, j - 1))
            if v > best:
                best, bk = v, ('m',)
            if j >= 2 and len(norm(texts[i - 1])) > 6:
                x = sim(texts[i - 1], exp[j - 2]['text'] + ' ' + exp[j - 1]['text'])
                v = S[i - 1][j - 2] + score(x) * 1.6 - 0.15
                if v > best:
                    best, bk = v, ('m2', x)
            if i >= 2:
                x = sim(texts[i - 2] + ' ' + texts[i - 1], exp[j - 1]['text'])
                v = S[i - 2][j - 1] + score(x) * 1.6 - 0.15
                if v > best:
                    best, bk = v, ('c2', x)
            S[i][j], B[i][j] = best, bk
    # voľný koniec v scenári
    j = max(range(m + 1), key=lambda jj: S[n][jj])
    i, pairs, extra = n, [], []
    while i > 0 or j > 0:
        bk = B[i][j]
        if bk is None or bk[0] == 'e0':
            break
        if bk[0] == 'm':
            pairs.append((i - 1, [j - 1], s1(i - 1, j - 1))); i -= 1; j -= 1
        elif bk[0] == 'm2':
            pairs.append((i - 1, [j - 2, j - 1], bk[1])); i -= 1; j -= 2
        elif bk[0] == 'c2':
            pairs.append((i - 2, [j - 1], bk[1], i - 1)); i -= 2; j -= 1
        elif bk[0] == 'c':
            extra.append(i - 1); i -= 1
        else:
            j -= 1
    while i > 0:
        extra.append(i - 1); i -= 1
    return pairs[::-1], sorted(extra)


def split_chunk(c, texts):
    parts = _split_chunk(c, texts)
    a, b = parts
    cut = min(max(a['e'], c['s'] + 0.2), c['e'] - 0.2)
    a['e'] = b['s'] = cut
    return [a, b]


def _split_chunk(c, texts):
    """Rozdelí kúsok s dvoma vetami na mieste najväčšej medzery medzi slovami, ktorá zhruba sedí s textom."""
    ws = c['words']
    if len(ws) < 2:
        mid = (c['s'] + c['e']) / 2
        return [dict(c, e=mid), dict(c, s=mid)]
    target = len(norm(texts[0])) / max(1, len(norm(texts[0])) + len(norm(texts[1])))
    best, bk = None, 1
    for k in range(1, len(ws)):
        gap = ws[k]['s'] - ws[k - 1]['e']
        pos = len(norm(' '.join(w['w'] for w in ws[:k]))) / max(1, len(norm(c['text'])))
        sc = gap - abs(pos - target) * 1.5
        if best is None or sc > best:
            best, bk = sc, k
    cut = (ws[bk - 1]['e'] + ws[bk]['s']) / 2
    a = dict(c, e=cut, words=ws[:bk], text=' '.join(w['w'] for w in ws[:bk]))
    b = dict(c, s=cut, words=ws[bk:], text=' '.join(w['w'] for w in ws[bk:]))
    return [a, b]


# ---------------------------------------------------------------- 6. strih
def cut_clip(src, s, e, dst):
    pad_s, pad_e = 0.12, 0.25
    if e - s < 0.1:
        e = s + 0.4
    s = max(0.0, s - pad_s); e = e + pad_e
    af = ('silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,'
          'areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.12,areverse,'
          'afade=t=in:d=0.02,loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100')
    r = ff('-y', '-ss', f'{s:.3f}', '-to', f'{e:.3f}', '-i', str(src), '-af', af, '-ac', '1',
           '-c:a', 'aac', '-b:a', '32k', '-movflags', '+faststart', str(dst))
    if r.returncode != 0:
        raise RuntimeError(r.stderr[-400:])
    return duration(dst)


# ---------------------------------------------------------------- hlavný beh
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--model', default='medium')
    ap.add_argument('--noise', type=float, default=-35)
    ap.add_argument('--min-silence', type=float, default=1.0)
    ap.add_argument('--word-gap', type=float, default=0.55, help='rozdeliť kúsok, ak je medzi slovami pauza aspoň toľko s')
    ap.add_argument('--short', type=float, default=3.0, help='kúsky kratšie ako toľko s sa prepíšu každý zvlášť')
    ap.add_argument('--retranscribe', action='store_true')
    args = ap.parse_args()

    script = load_script()
    byid = {l['id']: l for l in script}
    print(f'Scenár: {len(script)} viet v {len(set(l["session"] for l in script))} sedeniach')
    files = sorted([p for p in RAW.iterdir() if p.suffix.lower() in AUDIO_EXT],
                   key=lambda p: (creation_time(p) or '9', p.name))
    if not files:
        sys.exit('V recordings/raw/ nie sú žiadne nahrávky.')
    prompt = 'Zorka, Tatinko, Maminka, jednorožec, unicorn, Ťukni, šikovná, rozcvička.'

    assigned = {}   # id -> dict(file, s, e, text, sim, how, order)
    report_extra, report_dropped, file_info = [], [], []
    order = 0
    for f in files:
        print(f'\n== {f.name}', flush=True)
        chunks = chunks_for_file(f, args, prompt)
        chunks, dropped = apply_znova(chunks)
        report_dropped += [(f.name, c) for c in dropped]
        orig_chunks = [dict(c) for c in chunks]
        pairs, extra = align(chunks, script)
        # 2 kúsky jednej vety (dlhšia pauza vnútri vety) -> zlúčiť
        for p in pairs:
            if len(p) == 4:
                a, b = chunks[p[0]], chunks[p[3]]
                chunks[p[0]] = dict(a, e=b['e'], words=a['words'] + b['words'], text=(a['text'] + ' ' + b['text']).strip())
                chunks[p[3]] = dict(b, text='', words=[], merged=True)
        pairs = [p[:3] for p in pairs]
        # viac pokusov za sebou na tú istú vetu: platí posledný
        used = {p[0] for p in pairs}
        fixed = []
        for ci, js, x in pairs:
            nxt = ci + 1
            while nxt in extra and nxt not in used and len(js) == 1 and sim(chunks[nxt]['text'], script[js[0]]['text']) >= max(0.5, x - 0.12):
                extra.remove(nxt); extra.append(ci); used.add(nxt)
                ci, x = nxt, sim(chunks[nxt]['text'], script[js[0]]['text']); nxt = ci + 1
            fixed.append((ci, js, x))
        pairs = fixed
        extra = sorted(set(extra) - {p[0] for p in pairs})
        # 5a. celý súbor = jedno sedenie, ktoré Whisper neprepíše (zvuky zvierat): presne toľko kúskov ako viet -> poradie
        live = list(range(len(orig_chunks)))
        sess = {}
        for _, js, _ in pairs:
            for j in js:
                sess[script[j]['session']] = sess.get(script[j]['session'], 0) + 1
        if sess:
            top = max(sess, key=sess.get)
            lines_s = [j for j, l in enumerate(script) if l['session'] == top]
            avg = sum(x for _, _, x in pairs) / len(pairs)
            if len(live) == len(lines_s) and avg < UNSURE:
                print(f'  súbor = Sedenie {top} ({len(live)} kúskov), priraďujem podľa poradia')
                chunks = orig_chunks
                pairs = [(c, [j], sim(chunks[c]['text'], script[j]['text'])) for c, j in zip(live, lines_s)]
                extra = []
                byorder_all = {c for c in live}
            else:
                byorder_all = set()
        else:
            byorder_all = set()
        # 5. podľa poradia: nepriradené kúsky medzi dvoma istými susedmi
        sure = sorted([p for p in pairs if p[2] >= UNSURE], key=lambda p: p[0])
        byorder = []
        for a, b in zip(sure, sure[1:]):
            cs = [c for c in range(a[0] + 1, b[0]) if c in extra]
            jgap = list(range(a[1][-1] + 1, b[1][0]))
            weak = [p for p in pairs if a[0] < p[0] < b[0]]
            if weak and len(cs) == 0 and len(weak) == len(jgap):
                continue
            allc = sorted(cs + [p[0] for p in weak])
            if allc and len(allc) == len(jgap):
                pairs = [p for p in pairs if not (a[0] < p[0] < b[0])]
                for c, j in zip(allc, jgap):
                    byorder.append((c, [j], sim(chunks[c]['text'], script[j]['text'])))
                    if c in extra:
                        extra.remove(c)
        pairs = sorted(pairs + [(c, j, x) for c, j, x in byorder], key=lambda p: p[0])
        bo = {p[0] for p in byorder} | byorder_all
        for ci, js, x in pairs:
            parts = [chunks[ci]] if len(js) == 1 else split_chunk(chunks[ci], [script[j]['text'] for j in js])
            for part, j in zip(parts, js):
                order += 1
                assigned[script[j]['id']] = {'file': f.name, 's': part['s'], 'e': part['e'], 'text': part['text'],
                                             'sim': x, 'how': 'poradie' if ci in bo else ('delené' if len(js) > 1 else 'text'),
                                             'order': order}
        report_extra += [(f.name, chunks[c]) for c in extra]
        ids = [script[j]['id'] for _, js, _ in pairs for j in js]
        file_info.append((f.name, duration(f), len(chunks), len(ids), ids[0] if ids else '-', ids[-1] if ids else '-'))
        print(f'  kúskov {len(chunks)}, priradených {len(ids)}, navyše {len(extra)}, zahodených (znova) {len(dropped)}')

    # 6. strih
    if CLIPS.exists():
        shutil.rmtree(CLIPS)
    CLIPS.mkdir(parents=True)
    manifest = {}
    print('\nStrihám a normalizujem…', flush=True)
    for vid, a in sorted(assigned.items(), key=lambda kv: byid[kv[0]]['n']):
        dst = CLIPS / f'{vid}.m4a'
        try:
            manifest[vid] = round(cut_clip(RAW / a['file'], a['s'], a['e'], dst), 3)
        except Exception as ex:
            print(f'  ! {vid}: {ex}')
    # 7. hlasy.js
    data = {vid: base64.b64encode((CLIPS / f'{vid}.m4a').read_bytes()).decode() for vid in manifest}
    js = ('// Zorkina ranná hra – nahrávky Tatinka (AAC 32 kbps mono, base64). Generuje tools/build_voices.py, needitovať.\n'
          'window.VOICE_DATA = ' + json.dumps(data, separators=(',', ':')) + ';\n'
          'window.VOICE_DUR = ' + json.dumps(manifest, separators=(',', ':')) + ';\n')
    (ROOT / 'hlasy.js').write_text(js, encoding='utf-8')
    (ROOT / 'recordings' / 'manifest.json').write_text(json.dumps(
        {vid: {'dur': manifest[vid], 'file': assigned[vid]['file'], 'start': round(assigned[vid]['s'], 2),
               'heard': assigned[vid]['text'], 'sim': round(assigned[vid]['sim'], 2), 'how': assigned[vid]['how']}
         for vid in manifest}, ensure_ascii=False, indent=1), encoding='utf-8')

    # 8. report
    sessions = sorted(set(l['session'] for l in script))
    recorded_sessions = sorted(set(byid[v]['session'] for v in manifest))
    missing = [l for l in script if l['id'] not in manifest and l['session'] in recorded_sessions]
    later = [l for l in script if l['id'] not in manifest and l['session'] not in recorded_sessions]
    unsure = [l for l in script if l['id'] in manifest and assigned[l['id']]['sim'] < UNSURE]
    R = ['# Report spracovania nahrávok', '',
         f'Model Whisper: `{args.model}`, ticho ≥ {args.min_silence} s pri {args.noise:.0f} dB. Veľkosť `hlasy.js`: '
         f'{(ROOT / "hlasy.js").stat().st_size / 1e6:.2f} MB.', '',
         '## Súhrn', '', '| Sedenie | Viet | Priradené | Isté | Neisté (< 70 %) | Chýba |', '| --- | --- | --- | --- | --- | --- |']
    for s in sessions:
        ls = [l for l in script if l['session'] == s]
        a = [l for l in ls if l['id'] in manifest]
        u = [l for l in a if assigned[l['id']]['sim'] < UNSURE]
        R.append(f'| {s} | {len(ls)} | {len(a)} | {len(a) - len(u)} | {len(u)} | {len(ls) - len(a)} |')
    R += ['', '## Súbory (v poradí nahrávania)', '', '| Súbor | Dĺžka | Kúskov | Priradených | Od | Po |', '| --- | --- | --- | --- | --- | --- |']
    for fn, d, nc, na, a, b in file_info:
        R.append(f'| {fn} | {d / 60:.1f} min | {nc} | {na} | `{a}` | `{b}` |')
    R += ['', f'## Chýbajúce vety v nahratých sedeniach ({len(missing)})', '']
    R += [f'- `{l["id"]}` (S{l["session"]}): {l["text"]}' for l in missing] or ['Žiadne.']
    R += ['', f'## Neisté priradenia ({len(unsure)})', '', 'Treba prepočuť vo `voices.html`.', '',
          '| ID | Očakávaný text | Whisper počul | Podobnosť | Spôsob |', '| --- | --- | --- | --- | --- |']
    for l in unsure:
        a = assigned[l['id']]
        R.append(f'| `{l["id"]}` | {l["text"]} | {a["text"] or "–"} | {a["sim"] * 100:.0f} % | {a["how"]} |')
    R += ['', f'## Kúsky navyše, ktoré nič nepriradilo ({len(report_extra)})', '']
    R += [f'- {fn} @ {c["s"]:.1f} s: „{c["text"] or "(nič)"}“' for fn, c in report_extra] or ['Žiadne.']
    R += ['', f'## Zahodené pokusy pred „znova“ ({len(report_dropped)})', '']
    R += [f'- {fn} @ {c["s"]:.1f} s: „{c["text"]}“' for fn, c in report_dropped] or ['Žiadne.']
    R += ['', f'## Zatiaľ nenahraté sedenia', '',
          f'{len(later)} viet zo sedení {", ".join(str(s) for s in sessions if s not in recorded_sessions) or "–"}; hra ich zatiaľ číta syntetickým hlasom.', '',
          '## Všetky priradenia', '', '| # | ID | Whisper počul | Podobnosť | Súbor @ s |', '| --- | --- | --- | --- | --- |']
    for l in script:
        if l['id'] in manifest:
            a = assigned[l['id']]
            R.append(f'| {l["n"]} | `{l["id"]}` | {a["text"] or "–"} | {a["sim"] * 100:.0f} % | {a["file"]} @ {a["s"]:.1f} |')
    (ROOT / 'recordings' / 'REPORT.md').write_text('\n'.join(R) + '\n', encoding='utf-8')

    D = ['# Doplniť nahrávky', '', 'Iba vety, ktoré chýbajú alebo sú neisté. Nahraj ich rovnako ako predtým '
         '(jedna veta, 2 s ticho), súbor ulož do `recordings/raw/` a spusti `tools/build_voices.py` znova. '
         'Novší súbor má prednosť.', '', '| # | ID | Text | Ako | Prečo |', '| --- | --- | --- | --- | --- |']
    for l in script:
        if l in missing or l in unsure:
            D.append(f'| {l["n"]} | `{l["id"]}` | {l["text"]} | {l["how"]} | {"chýba" if l in missing else "neisté"} |')
    (ROOT / 'NAHRAVKY_DOPLNIT.md').write_text('\n'.join(D) + '\n', encoding='utf-8')
    print(f'\nHotovo: {len(manifest)} nahrávok, chýba {len(missing)}, neisté {len(unsure)}. Report: recordings/REPORT.md')


if __name__ == '__main__':
    main()
