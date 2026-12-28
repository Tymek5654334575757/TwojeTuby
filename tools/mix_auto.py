# Miks filmu i shortów z efektami dobranymi automatycznie (para 12.12: „płacisz więcej” i „Historia Nokii”).
# Efekty: przejście przy zmianie pokoju, „pop” + szkic przy liczbach/słowach kluczowych (key w *.gen.ts),
# metamorfoza „Jak to rozpoznać?”, plansze rozdziałów; podkład z sidechainem, master -15 LUFS (mix_amber_long).
# Użycie: python3 tools/mix_auto.py placisz|nokia [film|shorts|all]
import json, re, subprocess, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mix_amber_long import render_part, bed_and_master, dur, TMP

FPS = 30
CFG = {
    'placisz': dict(
        src='src/long/placisz', out='out/placisz', card=48, final='out/placisz_film.mp4', shorts_out='out/placisz_s{n}_final.mp4',
        bed=dict(bed='media/music/bed-psy-curious.wav', outro='media/music/bed-psy-outro.wav'), bed_db=-19, psy=True,
        parts=[('hak', 'pl0', False, [5]), ('s1', 'pl1', True, [3, 10, 15, 18, 23, 28]), ('s2', 'pl2', True, [3, 12, 18, 23, 26]), ('z', 'plz', False, []),
               ('s3', 'pl3', True, [6, 11, 17, 20]), ('s4', 'pl4', True, [4, 12, 15, 16, 21]), ('s5', 'pl5', True, [5, 10, 14, 17, 20]), ('fin', 'pl6', False, [7, 10, 12])],
        end_line=('pl6', 12),
        shorts=[(1, 'pl1', 's1', [18, 19, 20, 21, 22]), (2, 'pl2', 's2', [23, 24, 25]), (3, 'pl3', 's3', [17, 18, 19]), (4, 'pl4', 's4', [16, 17, 18, 19, 20]), (5, 'pl5', 's5', [17, 18, 19])],
    ),
    'nokia': dict(
        src='src/long/nokia', out='out/nokia', card=54, final='out/nokia_film.mp4', shorts_out='out/nokia_s{n}_final.mp4',
        bed=dict(bed='media/music/bed-docu-calm.wav', outro='media/music/bed-outro.wav'), bed_db=-17, psy=False,
        parts=[('hak', 'nk0', False, [4]), ('c1', 'nk1', True, [3, 6, 10, 15]), ('c2', 'nk2', True, [4, 7, 10, 13]), ('c3', 'nk3', True, [2, 5, 7, 13]),
               ('c3b', 'nk3b', True, [4, 8, 9]), ('z', 'nkz', False, []), ('c4', 'nk4', True, [2, 7, 9, 13]), ('c5', 'nk5', True, [3, 7]),
               ('c6', 'nk6', True, [4, 8, 10, 13]), ('fin', 'nk7', False, [])],
        end_line=('nk7', 2),
        shorts=[(1, 'nk2', 's1', []), (2, 'nk3', 's2', [5, 6]), (3, 'nk3b', 's3', []), (4, 'nk4', 's4', [2, 3]), (5, 'nk5', 's5', [])],
    ),
    'zdania': dict(
        src='src/long/zdania', out='out/zdania', card=30, final='out/zdania_film.mp4', shorts_out='out/zdania_s{n}_final.mp4', sfx_db=-6, target=-18.0, clean=True,
        bed=dict(bed='media/music/bed-psy-curious.wav', outro='media/music/bed-psy-outro.wav'), bed_db=-23, psy=True,
        parts=[('hak', 'nz0', False, [4]), ('c1', 'nz1', True, [1, 3, 12, 17, 22]), ('c2', 'nz2', True, [1, 5, 8, 11, 16, 23]), ('z', 'nzz', False, []),
               ('c3', 'nz3', True, [1, 4, 7, 13, 16, 18]), ('c4', 'nz4', True, [1, 3, 7, 11, 15, 19]), ('c5', 'nz5', True, [1, 3, 7, 9, 12, 15]), ('fin', 'nz6', False, [8, 13, 15])],
        end_line=('nz6', 15),
        shorts=[(1, 'nz1', 's1', [1] + list(range(12, 22))), (2, 'nz2', 's2', list(range(11, 23))), (3, 'nz3', 's3', [13, 14, 15, 16, 17]), (4, 'nz4', 's4', [15, 16, 17, 18]), (5, 'nz5', 's5', [12, 13, 14])],
    ),
    'lubie': dict(
        src='src/long/lubie', out='out/lubie', card=30, final='out/lubie_film.mp4', shorts_out='out/lubie_s{n}_final.mp4', sfx_db=-13, sfx_lp=2800, target=-19.0, clean=True,
        bed=dict(bed='media/music/bed-psy-curious.wav', outro='media/music/bed-psy-outro.wav'), bed_db=-25, psy=True,
        parts=[('hak', 'lb0', False, [4]), ('c1', 'lb1', True, [3, 6, 9, 11, 17, 19, 21, 23]), ('c2', 'lb2', True, [2, 5, 8, 11, 14, 19, 25]), ('z', 'lbz', False, []),
               ('c3', 'lb3', True, [2, 8, 10, 12, 15, 20, 24, 28]), ('c4', 'lb4', True, [2, 6, 10, 13, 15, 17, 20, 25]), ('c5', 'lb5', True, [2, 5, 7, 13, 17, 19, 24, 27]), ('fin', 'lb6', False, [7, 13, 17])],
        end_line=('lb6', 17),
        shorts=[(1, 'lb1', 's1', list(range(9, 23))), (2, 'lb2', 's2', list(range(11, 25))), (3, 'lb3', 's3', list(range(10, 24))), (4, 'lb4', 's4', list(range(6, 20))),
                (5, 'lb5', 's5', list(range(7, 19)) + [24, 25, 26])],
    ),
    'lego': dict(
        src='src/long/lego', out='out/lego', card=36, final='out/lego_film.mp4', shorts_out='out/lego_s{n}_final.mp4', sfx_db=-6, target=-18.0, clean=True,
        bed=dict(bed='media/music/bed-docu-calm.wav', outro='media/music/bed-outro.wav'), bed_db=-21, psy=False,
        parts=[('hak', 'lg0', False, []), ('c1', 'lg1', True, [4, 8, 14]), ('c2', 'lg2', True, [3, 6]), ('c3', 'lg3', True, [2, 5, 9]),
               ('c4', 'lg4', True, [3, 4, 7]), ('z', 'lgz', False, []), ('c5', 'lg5', True, [3, 6, 9, 14]), ('c6', 'lg6', True, [3, 5, 11, 12]),
               ('c7', 'lg7', True, [2, 7, 9, 12]), ('fin', 'lg8', False, [])],
        end_line=('lg8', 6),
        shorts=[(1, 'lg1', 's1', [2, 3, 4, 5, 6, 7]), (2, 'lg3', 's2', []), (3, 'lg5', 's3', [9, 10, 11, 12, 13]), (4, 'lg6', 's4', [11, 15]), (5, 'lg7', 's5', [2, 3, 4, 5, 6])],
    ),
}


def lines(src, name):
    s = open(f'{src}/{name}.gen.ts').read()
    return json.loads(re.search(r'LINES: VoLine\[\] = (\[.*\]);', s).group(1))


def keep_from(L, cut, end):
    fr = lambda s: round(s * FPS)
    out, a = [], 0
    for i in cut:
        s0 = fr(L[i]['s']) - 4
        e0 = fr(L[i + 1]['s']) - 4 if i + 1 < len(L) else end
        out.append((a, s0))
        a = e0
    out.append((a, end))
    return [x for x in out if x[1] - x[0] > 2]


class Part:
    def __init__(self, video, L, off=0.0, keep=None):
        self.video, self.L, self.off, self.keep, self.ev = video, L, off, keep, []

    def _map(self, sec):
        if self.keep is None:
            return self.off + sec
        f, acc = round(sec * FPS), 0
        for a, b in self.keep:
            if a <= f < b:
                return (acc + f - a) / FPS
            acc += b - a
        return None

    def add(self, sfx, sec, g):
        t = self._map(sec)
        if t is not None:
            self.ev.append((sfx, max(0.0, t), g))


def build(c, gen, video, has_card, rooms, keep=None):
    L = lines(c['src'], gen)
    off = c['card'] / FPS if (has_card and keep is None) else 0.0
    p = Part(video, L, off, keep)
    if has_card and keep is None:
        if c['psy']:
            p.ev += [('pop-soft', 0.1, -12), ('whoosh-soft', off - 0.25, -14)] if c.get('clean') else [('pop-soft', 0.1, -12), ('pencil-scratch', 0.25, -15), ('pencil-scratch', 0.6, -15), ('whoosh-soft', 1.45, -12)]
        else:
            p.ev += [('whoosh-soft', 0.05, -12), ('pop-soft', 0.45, -14), ('whoosh-soft', off - 0.25 if c.get('clean') else 1.6, -13)]
    for li in rooms:
        if li < len(L):
            p.add('whoosh-soft' if c['psy'] else 'swoosh-fast', L[li]['s'] - 0.35, -14)
    last = -9
    for li, l in enumerate(L):
        for w in l['words']:
            low = w['w'].lower()
            if 'rozpoznać' in low:
                p.add('bloop-morph', w['s'], -11)
                p.add('ding-soft', w['s'] + 0.9, -13)
                continue
            if w['key'] and w['s'] - last > 0.8:
                p.add('pop-soft', w['s'], -13)
                if not c.get('clean'):   # 28.12: szuranie pod każdym słowem kluczowym brzmiało jak syczenie głosu
                    p.add('pencil-scratch' if c['psy'] else 'paper-slide', w['s'] + 0.05, -17)
                last = w['s']
    return p


def film(c, tag):
    parts = []
    for n, gen, card, rooms in c['parts']:
        parts.append(build(c, gen, f"{c['out']}/{n}.mp4", card, rooms))
    for p in parts:
        p.ev = [(s, tt, g + c.get('sfx_db', 0)) for s, tt, g in p.ev]
    wavs = [render_part(p, f'{tag}_{k}') for k, p in enumerate(parts)]
    lst = f'{TMP}/{tag}_concat.txt'
    open(lst, 'w').write(''.join(f"file '{os.path.abspath(p.video)}'\n" for p in parts))
    vid = f'{TMP}/{tag}_film_video.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-c', 'copy', vid], check=True)
    alst = f'{TMP}/{tag}_concat_a.txt'
    open(alst, 'w').write(''.join(f"file '{w}'\n" for w in wavs))
    mix = f'{TMP}/{tag}_film_mix.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', alst, '-c', 'pcm_s16le', mix], check=True)
    eg, el = c['end_line']
    end_from = sum(dur(p.video) for p in parts[:-1]) + lines(c['src'], eg)[el]['s']
    bed_and_master(mix, vid, c['final'], dur(vid), outro_at=end_from, bed_db=c['bed_db'], target=c.get('target', -15.0), **c['bed'])
    return [p.video for p in parts]


def shorts(c, tag):
    for n, gen, vname, cut in c['shorts']:
        L = lines(c['src'], gen)
        end = round((L[-1]['e'] + 1.0) * FPS) if c['psy'] else round(L[-1]['e'] * FPS) + 30
        keep = keep_from(L, cut, end)
        rooms = next(r for _, g, _, r in c['parts'] if g == gen)
        p = build(c, gen, f"{c['out']}/{vname}v.mp4", True, rooms, keep)
        cta = sum(b - a for a, b in keep) / FPS
        p.ev.append(('whoosh-soft', max(0, cta - 0.1), -11))
        for k in range(5):
            p.ev.append(('pop-soft', cta + (4 + k * 3) / FPS, -15))
        p.ev = [(s, tt, g + c.get('sfx_db', 0)) for s, tt, g in p.ev]
        w = render_part(p, f'{tag}_s{n}v')
        bed_and_master(w, p.video, c['shorts_out'].format(n=n), dur(p.video), bed_db=c['bed_db'], target=c.get('target', -15.0), **c['bed'])


if __name__ == '__main__':
    name = sys.argv[1]
    what = sys.argv[2] if len(sys.argv) > 2 else 'all'
    c = CFG[name]
    if c.get('sfx_lp'):   # 28.12: miękkie efekty, bez szumiącej góry
        os.environ['SFX_LP'] = str(c['sfx_lp'])
    if what in ('film', 'all'):
        film(c, name)
    if what in ('shorts', 'all'):
        shorts(c, name)
