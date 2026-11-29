# „5 sztuczek, przez które w sklepie wydajesz więcej” (Psychorożek): film + 5 shortów.
# Efekty z media/sfx przypięte do słów lektora (czasy z src/long/sklep/*.gen.ts), podkład bed-psy-curious z sidechainem,
# master: stałe wzmocnienie do -15 LUFS + limiter. Shorty: czasy przeliczone przez KEEP (CutShort), na końcu CTA.
# Użycie: python3 tools/mix_sklep.py [film|shorts|all] [--dry]
import json, re, subprocess, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mix_amber_long import render_part, bed_and_master, dur, TMP

SRC = 'src/long/sklep'
OUT = 'out/sklep'
FPS = 30
CARD = 48 / FPS
BED = dict(bed='media/music/bed-psy-curious.wav', outro='media/music/bed-psy-outro.wav')


def lines(name):
    s = open(f'{SRC}/{name}.gen.ts').read()
    return json.loads(re.search(r'LINES: VoLine\[\] = (\[.*\]);', s).group(1))


def norm(t):
    return re.sub(r'[,.?:!„”"]', '', t.lower())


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
    def __init__(self, video, ts, off=0.0, keep=None):
        self.video, self.L, self.off, self.keep, self.ev = video, lines(ts), off, keep, []

    def t(self, li, w=None, nth=0):
        l = self.L[li]
        if not w:
            return round(l['s'] * FPS) / FPS
        hits = [x for x in l['words'] if any(t.startswith(norm(w)) for t in [norm(x['w'])] + norm(x['w']).split())]
        if not hits[nth:]:
            raise SystemExit(f'brak słowa {w!r} w linii {li}: ' + ' '.join(x['w'] for x in l['words']))
        return round(hits[nth]['s'] * FPS) / FPS

    def _map(self, sec):
        if self.keep is None:
            return self.off + sec
        f, acc = round(sec * FPS), 0
        for a, b in self.keep:
            if a <= f < b:
                return (acc + f - a) / FPS
            acc += b - a
        return None

    def e(self, sfx, li, w=None, g=-12, dt=0.0, nth=0):
        t = self._map(self.t(li, w, nth) + dt)
        if t is not None:
            self.ev.append((sfx, max(0.0, t), g))
        return self

    def many(self, sfx, li, w, n, step, g=-15, dt=0.0):
        for k in range(n):
            self.e(sfx, li, w, g, dt + k * step)
        return self

    def at(self, sfx, sec, g=-12):
        self.ev.append((sfx, sec, g))
        return self

    def card(self):
        if self.keep is None:
            self.at('pop-soft', 0.1, -12).at('pencil-scratch', 0.25, -15).at('pencil-scratch', 0.6, -15).at('whoosh-soft', 1.45, -12)
        return self

    def room(self, li, g=-13, dt=-0.35):
        return self.e('whoosh-soft', li, None, g, dt)

    def aha(self, q_li, b_li):
        return self.e('bloop-morph', q_li, 'rozpoznać', -11).e('scribble-erase', q_li, 'rozpoznać', -15, 0.1).e('ding-soft', b_li, None, -11).e('magic-shimmer', b_li, None, -16, 0.1)


def seg(n, keep):
    off = 0.0 if keep else CARD
    return Part(f'{OUT}/s{n}.mp4' if not keep else f'{OUT}/s{n}v.mp4', f'sk{n}', off, keep).card()


def p_hak():
    p = Part(f'{OUT}/hak.mp4', 'sk0')
    p.at('riser-short', 0.0, -22).e('cash-drawer', 0, 'sklepie', -14).e('pop-soft', 0, 'twoja', -13)
    p.e('pop-soft', 1, 'cenę', -13).e('pop-soft', 1, 'półkę', -13).e('string-pluck', 1, 'muzykę', -11).e('string-pluck', 1, 'wybrał', -10)
    p.e('swoosh-fast', 2, None, -13, -0.2).many('pop-soft', 2, 'pięć', 5, 0.15, -15, -0.1).e('pencil-scratch', 2, 'naukowcy', -15)
    p.e('whoosh-soft', 3, None, -14, -0.3).e('pop-soft', 3, 'droższa', -12).e('ka-ching', 3, 'lepiej', -15)
    p.e('coin-flip', 4, 'cent', -10).e('pop-soft', 4, 'czterech', -14)
    p.e('bloop-morph', 5, 'rozpoznać', -12).e('ding-soft', 5, 'rozpoznać', -16, 0.2)
    p.e('paper-flip', 6, 'ostatnia', -12).e('pencil-scratch', 6, '30', -13).e('string-snap', 6, 'darmo', -11, 0.3)
    return p


def p_s1(keep=None):
    p = seg(1, keep)
    p.e('pencil-scratch', 0, '39', -12).e('pop-soft', 0, '40', -12)
    p.e('bloop-morph', 1, 'trójkę', -12).e('pop-soft', 1, 'trójkę', -13, 0.2)
    p.e('pencil-scratch', 2, 'lewej', -14).e('bowling-thud', 2, 'waży', -12)
    p.e('pencil-scratch', 3, 'trzydzieści', -13)
    p.room(4).many('pop-soft', 4, 'pełno', 4, 0.12, -16)
    p.e('pencil-scratch', 5, 'grosz', -14).e('slider-click', 5, 'mniejsza', -12)
    p.room(6).e('pencil-scratch', 6, 'wystarczy', -15)
    p.e('pop-soft', 7, 'Eric', -14).e('pop-soft', 7, 'Duncan', -14)
    p.e('mail-drop', 8, 'wysyłkowo', -12)
    p.many('paper-flip', 9, 'kilka', 3, 0.15, -13)
    p.e('pop-soft', 10, '34', -13).e('pop-soft', 10, '39', -13).e('pop-soft', 10, '44', -13)
    p.many('mail-drop', 11, 'losowo', 3, 0.2, -15)
    p.room(12).e('pencil-scratch', 12, 'najtańsza', -13)
    p.e('record-scratch', 13, None, -12, 0.1)
    p.e('ding-soft', 14, '39', -12).e('paper-rustle', 14, 'zamówień', -15)
    p.e('slider-click', 15, '44', -13).e('slider-click', 15, '34', -13)
    p.e('ka-ching', 16, 'lepiej', -12).e('pop-soft', 16, 'trzecią', -14)
    # [tylko film]
    p.room(17).many('paper-slide', 17, 'trzy', 3, 0.2, -14)
    p.e('stamp', 18, 'podnosiła', -11)
    p.e('magic-shimmer', 19, 'nowościach', -15)
    p.room(20).e('pencil-scratch', 20, 'okazję', -13).e('ding-soft', 20, 'okazję', -15, 0.2)
    p.e('scribble-erase', 21, 'przestajemy', -13)
    p.room(22).e('pencil-scratch', 22, 'dziewiątki', -12, -0.1).e('magic-shimmer', 22, 'dziewiątki', -15)
    p.room(23).aha(23, 24)
    p.e('slider-click', 24, 'górę', -12)
    p.e('pencil-scratch', 25, 'pełnych', -13).e('pop-soft', 25, '20', -12)
    p.e('string-down', 26, 'decydować', -9)
    return p


def p_s2(keep=None):
    p = seg(2, keep)
    p.e('pop-soft', 0, 'pozycja', -13).e('crickets', 0, 'nikt', -16)
    p.e('string-pluck', 1, 'po', -11)
    p.room(2).e('paper-flip', 2, 'reklamie', -12).e('pencil-scratch', 2, 'The', -15)
    p.e('pop-soft', 3, '59', -12)
    p.e('pop-soft', 4, '125', -12)
    p.e('pop-soft', 5, 'też', -12).e('ding-soft', 5, '125', -14)
    p.room(6).e('bloop-morph', 6, 'papier', -14)
    p.room(7).many('pop-soft', 7, '100', 5, 0.08, -17)
    p.e('crickets', 8, 'nikt', -14)
    p.e('slider-click', 9, '16', -12)
    p.e('slider-click', 10, '84', -12).e('ka-ching', 10, '125', -15)
    p.room(11).e('scribble-erase', 11, 'usunął', -11)
    p.e('slider-click', 12, '68', -12).e('deflate', 12, '32', -12)
    p.room(13).e('pencil-scratch', 13, 'połowy', -13)
    p.room(14).e('pencil-scratch', 14, 'wabik', -12, -0.1).e('magic-shimmer', 14, 'wabik', -15).e('squish', 14, 'wabik', -16, 0.3)
    p.e('pop-soft', 15, 'niczego', -14)
    p.e('ding-soft', 16, 'okazję', -13)
    p.room(17).e('pencil-scratch', 17, 'próżni', -14)
    p.e('swoosh-fast', 18, 'obok', -14)
    p.room(19).e('bloop-morph', 19, 'porównać', -14)
    p.e('slider-click', 20, 'sekundę', -12)
    p.e('ding-soft', 21, 'wygrywa', -13).e('pop-soft', 21, 'mądrym', -14)
    # [tylko film]
    p.room(22).e('paper-slide', 22, '1982', -10, -0.3).e('pop-soft', 22, 'Joel', -15).e('pop-soft', 22, 'John', -15).e('pop-soft', 22, 'Christopher', -15)
    p.e('pencil-scratch', 23, 'asymetrycznej', -13)
    p.room(24).many('pop-soft', 24, 'wszędzie', 3, 0.12, -15)
    p.e('glass-clink', 25, 'mała', -14).e('glass-clink', 25, 'średnia', -14).e('glass-clink', 25, 'duża', -13)
    p.e('pencil-scratch', 26, 'okazję', -13).e('ding-soft', 26, 'okazję', -15, 0.2)
    p.room(27).aha(27, 28)
    p.e('pencil-scratch', 28, 'rozsądny', -13)
    p.e('swoosh-fast', 29, 'zakryj', -13).e('touch-tap', 29, 'palcem', -12).e('string-down', 29, 'zostało', -9)
    return p


def p_z():
    p = Part(f'{OUT}/z.mp4', 'skz')
    p.at('pop-soft', 0.05, -12).e('pencil-scratch', 0, None, -15, 0.15)
    p.e('pop-soft', 1, 'zasubskrybuj', -13, -0.2).e('touch-tap', 1, 'zasubskrybuj', -9, 0.4).e('bell-swing', 1, 'zasubskrybuj', -11, 0.55)
    p.e('pop-soft', 2, 'darmo', -13).e('coin-flip', 2, 'darmo', -15, 0.2)
    p.e('scribble-erase', 3, 'sztuczki', -12, -0.1).e('ding-soft', 3, 'sztuczki', -16, 0.3)
    return p


def p_s3(keep=None):
    p = seg(3, keep)
    p.e('pencil-scratch', 0, 'gratis', -12).e('magic-shimmer', 0, 'gratis', -15)
    p.e('pop-soft', 1, 'obniża', -14)
    p.e('power-down', 2, 'wyłącza', -12)
    p.room(3).e('pop-soft', 3, 'Kristina', -15).e('pop-soft', 3, 'Nina', -15).e('pop-soft', 3, 'Dan', -15).e('paper-rustle', 3, 'czekoladkami', -14)
    p.e('pop-soft', 4, 'Hershey', -13).e('pop-soft', 4, 'Lindt', -13)
    p.e('coin-flip', 5, '1', -12).e('coin-flip', 5, '15', -12)
    p.e('slider-click', 6, '73', -11).e('ding-soft', 6, 'Lindt', -15)
    p.e('pencil-scratch', 7, '14', -14)
    p.room(8).e('slider-click', 8, 'obniżyli', -12).e('coin-flip', 8, '1', -12)
    p.e('pop-soft', 9, 'zero', -11).e('magic-shimmer', 9, 'zero', -15).e('pop-soft', 9, '14', -13)
    p.e('pencil-scratch', 10, 'centa', -14)
    p.e('deflate', 11, '31', -11)
    p.e('ka-ching', 12, '69', -12).e('pop-soft', 12, 'Kiss', -14)
    p.e('coin-flip', 13, 'cent', -11).many('pop-soft', 13, 'czterech', 4, 0.1, -16, 0.1)
    # [tylko film]
    p.room(14).many('pop-soft', 14, '400', 5, 0.07, -18)
    p.many('paper-slide', 15, 'kolejne', 3, 0.2, -15)
    p.room(16).e('bloop-morph', 16, 'dlaczego', -12)
    p.e('rubber-stretch', 17, 'ryzyko', -12).e('pop-soft', 17, 'przepłacić', -14).e('pop-soft', 17, 'żałować', -14)
    p.e('puff', 18, 'zero', -11)
    p.e('scribble-erase', 19, 'przestajemy', -13)
    p.e('pencil-scratch', 20, 'zera', -12, -0.1).e('magic-shimmer', 20, 'zera', -15)
    p.room(21)
    p.e('pop-soft', 22, 'gratis', -12).e('paper-slide', 22, None, -15, -0.1)
    p.e('truck-away', 23, 'dostawa', -16).e('pop-soft', 23, '100', -13)
    p.e('pop-soft', 24, 'prezent', -12).e('ding-soft', 24, 'zamówienia', -16)
    p.many('pop-soft', 25, 'koszyka', 4, 0.13, -15).e('paper-rustle', 25, 'planowaliśmy', -15)
    p.room(26).aha(26, 27)
    p.e('pencil-scratch', 27, 'całość', -13).e('pencil-scratch', 27, 'naprawdę', -14)
    p.e('pop-soft', 28, '40', -12).e('scribble-erase', 28, 'nie', -12).e('string-down', 28, 'dostawa', -9, 0.3, 1)
    return p


def p_s4(keep=None):
    p = seg(4, keep)
    p.e('string-pluck', 0, 'muzyka', -12).e('pencil-scratch', 0, 'tłem', -15)
    p.e('paper-slide', 1, '1997', -10, -0.3).e('pencil-scratch', 1, 'prawda', -15)
    p.room(2).e('pop-soft', 2, 'Adrian', -15).e('pop-soft', 2, 'David', -15).e('pop-soft', 2, 'Jennifer', -15).e('glass-clink', 2, 'winami', -12)
    p.many('glass-clink', 3, 'francuskie', 4, 0.1, -17).e('glass-clink', 3, 'cztery', -16, 0.0, 1).e('glass-clink', 3, 'niemieckie', -16).e('glass-clink', 3, 'niemieckie', -17, 0.12)
    p.e('pop-soft', 4, 'głośnik', -12).e('click-switch', 4, 'grał', -13)
    p.e('string-pluck', 5, 'akordeon', -10).e('magic-shimmer', 5, 'paryskiej', -16)
    p.e('bowling-thud', 6, 'orkiestra', -12).e('pop-soft', 6, 'piwiarni', -14)
    p.e('wheel-spin', 7, 'zmianę', -13).e('tick-tock', 7, '2', -15)
    p.room(8).e('ka-ching', 8, 'lepiej', -13).e('slider-click', 8, 'francuskie', -13)
    p.e('slider-click', 9, 'wygrywały', -12).e('ka-ching', 9, 'niemieckie', -15)
    p.room(10).e('pencil-scratch', 10, 'pytali', -13)
    p.many('paper-flip', 11, '44', 3, 0.12, -14)
    p.e('pop-soft', 12, '6', -11).e('ding-soft', 12, 'muzyka', -15)
    p.e('scribble-erase', 13, 'sama', -13)
    # [tylko film]
    p.room(14).e('tick-tock', 14, 'tempo', -12)
    p.e('paper-slide', 15, '1982', -10, -0.3).e('pop-soft', 15, 'Ronald', -15).e('speed-whoosh', 15, 'szybką', -15).e('string-down', 15, 'wolną', -13)
    p.e('slider-click', 16, '38', -11).e('ka-ching', 16, 'wyższa', -14)
    p.room(17).e('pop-soft', 17, 'niczego', -14)
    p.e('dream-chord', 18, 'skojarzenia', -12).e('pop-soft', 18, 'Francja', -14).e('glass-clink', 18, 'wino', -13).e('pop-soft', 18, 'wakacje', -14)
    p.e('swoosh-fast', 19, 'ręka', -13).e('glass-clink', 19, 'butelkę', -12)
    p.e('pencil-scratch', 20, 'torowanie', -12, -0.1).e('magic-shimmer', 20, 'torowanie', -15)
    p.e('string-pluck', 21, 'przypadkowa', -11)
    p.room(22).aha(22, 23)
    p.e('power-down', 23, 'ciszy', -13)
    p.e('click-switch', 24, 'posłuchaj', -13).e('string-down', 24, 'tle', -9)
    return p


def p_s5(keep=None):
    p = seg(5, keep)
    p.e('pop-soft', 0, 'trzymasz', -13).e('magic-shimmer', 0, 'więcej', -14)
    p.e('pencil-scratch', 1, 'ciebie', -14)
    p.room(2).e('paper-slide', 2, '1990', -10, -0.3).e('pop-soft', 2, 'Daniel', -16).e('pop-soft', 2, 'Jack', -16).e('pop-soft', 2, 'Richard', -16).e('glass-clink', 2, 'kubki', -13)
    p.e('ka-ching', 3, '6', -13)
    p.e('pop-soft', 4, 'kubek', -12)
    p.e('crickets', 5, 'nie', -16)
    p.room(6).e('crowd-murmur', 6, 'targ', -20).e('pop-soft', 6, 'sprzedać', -14).e('pop-soft', 6, 'kupić', -14)
    p.e('slider-click', 7, '5', -11)
    p.e('slider-click', 8, '3', -11)
    p.e('pencil-scratch', 9, 'początku', -14)
    p.e('bloop-morph', 10, '2', -13).e('pop-soft', 10, 'mój', -12)
    # [tylko film]
    p.room(11).many('pop-soft', 11, 'drugi', 6, 0.1, -16)
    p.e('pencil-scratch', 12, '11', -13)
    p.e('deflate', 13, '4', -11)
    p.room(14).e('pencil-scratch', 14, 'posiadania', -12, -0.1).e('magic-shimmer', 14, 'posiadania', -15)
    p.e('rubber-stretch', 15, 'boli', -12).e('ding-soft', 15, 'cieszy', -16).e('bowling-thud', 15, 'stratę', -12)
    p.room(16).e('pop-soft', 16, 'pierwszej', -14)
    p.e('swoosh-fast', 17, None, -14).e('pop-soft', 17, None, -13, 0.2)
    p.e('engine-sputter', 18, 'jazdę', -16).e('car-horn', 18, 'próbną', -20)
    p.e('pop-soft', 19, '30', -12).e('cash-drawer', 19, 'zapłacisz', -14)
    p.e('door-open', 20, 'domu', -13)
    p.e('lock-click', 21, 'twoja', -11)
    p.e('string-pluck', 22, 'trudno', -11)
    p.room(23).aha(23, 24)
    p.e('tick-tock', 24, 'próbny', -14).e('pencil-scratch', 24, 'dziś', -14)
    p.e('pencil-scratch', 25, 'kalendarz', -12).e('pop-soft', 25, 'zaczynasz', -14).e('string-down', 25, 'zaczynasz', -9, 0.3)
    return p


def p_fin():
    p = Part(f'{OUT}/final.mp4', 'sk6')
    p.many('pop-soft', 0, None, 5, 0.17, -16, 0.2).e('pencil-scratch', 0, 'wzór', -13)
    for li in range(1, 6):
        p.e('ding-soft', li, None, -15).e('pop-soft', li, None, -16, 0.1)
    p.room(6).e('pencil-scratch', 6, 'zakazana', -13)
    p.e('electric-zap', 7, 'szybciej', -11).e('bloop-morph', 7, 'pomyśleć', -14)
    p.room(8).e('cash-drawer', 8, 'kasą', -14).e('pencil-scratch', 8, 'pytanie', -13)
    for w in ['ustawił', 'dodał', 'zagrał']:
        p.e('string-snap', 8, w, -9)
    p.e('ding-soft', 9, 'twój', -11).e('magic-shimmer', 9, 'twój', -14)
    p.e('string-pluck', 10, 'czyjaś', -11, -0.2)
    p.room(11).many('pop-soft', 11, None, 5, 0.13, -15, 0.1)
    p.e('pop-soft', 12, None, -12).e('pencil-scratch', 12, 'komentarzu', -15)
    p.room(13, -12)
    return p


PARTS = [('hak', p_hak), ('s1', p_s1), ('s2', p_s2), ('z', p_z), ('s3', p_s3), ('s4', p_s4), ('s5', p_s5), ('fin', p_fin)]


def film(dry=False):
    parts = [(n, f()) for n, f in PARTS]
    if dry:
        for n, p in parts:
            print(n, len(p.ev), 'efektów; brak plików:', [e for e in p.ev if not os.path.exists(f'media/sfx/{e[0]}.wav')])
        return
    wavs = [render_part(p, 'sk_' + n) for n, p in parts]
    lst = f'{TMP}/sk_concat.txt'
    open(lst, 'w').write(''.join(f"file '{os.path.abspath(p.video)}'\n" for _, p in parts))
    vid = f'{TMP}/sk_film_video.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-c', 'copy', vid], check=True)
    alst = f'{TMP}/sk_concat_a.txt'
    open(alst, 'w').write(''.join(f"file '{w}'\n" for w in wavs))
    mix = f'{TMP}/sk_film_mix.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', alst, '-c', 'pcm_s16le', mix], check=True)
    total = dur(vid)
    end_from = sum(dur(p.video) for _, p in parts[:-1]) + lines('sk6')[13]['s']
    bed_and_master(mix, vid, 'out/sklep_film.mp4', total, outro_at=end_from, bed_db=-19, **BED)


SHORTS = [(1, [17, 18, 19], p_s1), (2, [22, 23], p_s2), (3, [14, 15], p_s3), (4, [14, 15, 16], p_s4), (5, [11, 12, 13], p_s5)]


def shorts(dry=False):
    for n, cut, fn in SHORTS:
        L = lines(f'sk{n}')
        end = round((L[-1]['e'] + 1.0) * FPS)
        keep = keep_from(L, cut, end)
        p = fn(keep=keep)
        cta = sum(b - a for a, b in keep) / FPS
        p.at('whoosh-soft', cta - 0.1, -10)
        for k in range(5):
            p.at('pop-soft', cta + (4 + k * 3) / FPS, -15)
        p.at('pencil-scratch', cta + 2.0, -13).at('touch-tap', cta + 2.6, -12)
        if dry:
            print(f's{n}', len(p.ev), 'efektów, długość sceny', round(cta, 1), 's')
            continue
        w = render_part(p, f'sk_s{n}v')
        bed_and_master(w, p.video, f'out/sklep_s{n}_final.mp4', dur(p.video), bed_db=-19, **BED)


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'all'
    dry = '--dry' in sys.argv
    if what in ('film', 'all'):
        film(dry)
    if what in ('shorts', 'all'):
        shorts(dry)
