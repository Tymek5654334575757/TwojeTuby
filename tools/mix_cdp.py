# „Historia CD Projektu” (Szczęście Pieniędzy Nie Daje): film + 5 shortów.
# Efekty z media/sfx przypięte do słów lektora (czasy z src/long/cdp/*.gen.ts), podkład bed-docu-calm z sidechainem,
# master: stałe wzmocnienie do -15 LUFS + limiter. Shorty: czasy przeliczone przez KEEP (CutShort), na końcu CTA.
# Użycie: python3 tools/mix_cdp.py [film|shorts|all] [--dry]
import json, re, subprocess, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mix_amber_long import render_part, bed_and_master, dur, TMP

SRC = 'src/long/cdp'
OUT = 'out/cdp'
FPS = 30
CARD = 54 / FPS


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
            self.at('whoosh-soft', 0.05, -12).at('wheel-spin', 0.3, -17).at('pop-soft', 0.45, -14).at('whoosh-soft', 1.6, -13)
        return self

    def room(self, li, g=-14, dt=-0.4):
        return self.e('swoosh-fast', li, None, g, dt)


def seg(n, keep):
    off = 0.0 if keep else CARD
    return Part(f'{OUT}/c{n}.mp4' if not keep else f'{OUT}/c{n}v.mp4', f'cd{n}', off, keep).card()


def p_hak():
    p = Part(f'{OUT}/hak.mp4', 'cd0')
    p.at('riser-short', 0.0, -20).e('pencil-scratch', 0, '2020', -16).e('ding-soft', 0, 'najcenniejszym', -12).e('magic-shimmer', 0, 'Europie', -15)
    p.e('cartoon-fall', 1, 'straciła', -12).e('impact-soft', 1, '20', -9).e('coins-scatter', 1, '20', -14, 0.1)
    p.e('power-down', 2, None, -16).e('tv-on', 2, 'jedną', -13).e('electric-zap', 2, 'grę', -15)
    p.e('record-scratch', 3, 'wcześniej', -12, -0.3).e('tape-box', 3, 'wcześniej', -17, 0.1).e('crowd-murmur', 3, 'giełdy', -20).many('pop-soft', 3, 'pirackie', 6, 0.1, -17)
    p.e('sign-creak', 4, 'CD', -12).e('pop-soft', 4, 'CD', -12, 0.1)
    p.e('swoosh-fast', 5, None, -14, -0.2).e('pop-soft', 5, 'piratów', -13).e('pop-soft', 5, 'Wiedźmina', -13).e('pop-soft', 5, 'Cyberpunka', -12).e('ding-soft', 5, 'Cyberpunka', -16, 0.3)
    return p


def p_c1(keep=None):
    p = seg(1, keep)
    p.e('pop-soft', 0, 'legalnych', -13).e('crickets', 0, 'nikt', -18)
    p.e('paper-slide', 1, None, -13).e('stamp', 1, '1994', -11)
    p.room(2).e('crowd-murmur', 2, 'giełdzie', -21).e('pop-soft', 2, 'piracka', -13).e('tick-tock', 2, '2', -15)
    p.room(3).e('pop-soft', 3, 'Marcin', -14).e('pop-soft', 3, 'Michał', -14)
    p.many('pop-soft', 4, 'handlowali', 3, 0.12, -16)
    p.room(5).e('paper-slide', 5, '1994', -11, -0.2).e('pen-tap', 5, 'oryginały', -12)
    p.e('cash-drawer', 6, '2000', -13).e('door-open', 6, 'pokój', -15)
    p.e('sign-creak', 7, 'CD', -11).e('pop-soft', 7, 'CD', -13, 0.15)
    p.room(8).e('bloop-morph', 8, 'kopia', -13)
    p.e('pencil-scratch', 9, 'dać', -13).e('ding-soft', 9, 'pirat', -13)
    p.room(10).e('paper-slide', 10, '1997', -11, -0.2).e('crowd-murmur', 10, 'targach', -20).e('magic-shimmer', 10, 'Baldur', -14)
    p.e('pop-soft', 11, 'polsku', -13).e('pop-soft', 11, 'napisami', -14).e('pop-soft', 11, 'głosami', -12)
    p.e('magic-shimmer', 12, 'gwiazdy', -14).e('pop-soft', 12, 'Piotra', -16).e('pop-soft', 12, 'Wiktora', -16).e('pop-soft', 12, 'Krzysztofa', -16).e('pop-soft', 12, 'Mariana', -16)
    p.room(13).e('pen-tap', 13, 'umowie', -13).e('stamp', 13, '3000', -11)
    p.e('tape-box', 14, 'pudełku', -12).e('paper-rustle', 14, 'mapą', -14).e('paper-flip', 14, 'podręcznikiem', -13)
    p.e('ka-ching', 15, '18', -11).e('impact-soft', 15, '18', -14)
    p.e('ka-ching', 16, '100', -10).e('coins-scatter', 16, '100', -15, 0.1)
    # [tylko film]
    p.room(17).e('pop-soft', 17, '19', -12)
    p.e('slider-click', 18, 'piracka', -13)
    p.room(19).e('pencil-scratch', 19, 'cenę', -13)
    p.e('tape-box', 20, 'pudełko', -13).e('stamp', 20, 'skopiować', -10).e('ding-soft', 20, 'języku', -14)
    p.e('string-pluck', 21, 'dwa', -11).e('string-down', 21, 'razy', -10, 0.4)
    return p


def p_c2(keep=None):
    p = seg(2, keep)
    p.many('pop-soft', 0, None, 4, 0.13, -16, 0.1).e('ding-soft', 0, 'własne', -13)
    p.e('paper-slide', 1, '2002', -12, -0.2).e('impact-soft', 1, 'studio', -12).e('sign-creak', 1, 'RED', -13)
    p.e('paper-flip', 2, 'książek', -12).e('swoosh-fast', 2, 'Geralta', -15)
    # [tylko film] umowa z pisarzem
    p.room(3).e('pop-soft', 3, 'procent', -13)
    p.e('ding-soft', 4, 'jednorazową', -14).e('pencil-scratch', 4, 'wierzył', -14)
    p.e('paper-slide', 5, '2018', -12).e('ka-ching', 5, '60', -13)
    p.e('stamp', 6, 'porozumienie', -11)
    p.room(7).e('typing-keys', 7, 'zespół', -18).e('gear-turn', 7, 'silniku', -12)
    p.e('tape-box', 8, 'Wiedźmin', -12).e('paper-slide', 8, '2007', -13)
    p.e('tick-tock', 9, '3', -15).e('ka-ching', 9, '35', -12)
    p.room(10).e('door-open', 10, 'sklep', -14).e('pop-soft', 10, 'Good', -13)
    p.e('thunder', 11, 'kryzys', -13).e('rain-light', 11, 'finansowy', -20)
    p.room(12).e('pop-soft', 12, 'konsole', -13).e('pop-soft', 12, 'francuskiemu', -14)
    p.e('coins-scatter', 13, 'pieniądze', -14).e('deflate', 13, 'znikały', -12)
    p.e('stamp', 14, 'przerwano', -8).e('alert-buzz', 14, 'zaliczki', -15)
    p.e('mail-drop', 15, 'pensje', -14).e('string-down', 15, 'ledwo', -11)
    p.room(16).e('cash-drawer', 16, 'pożyczka', -13).e('ding-soft', 16, 'pomysł', -12)
    p.e('swoosh-fast', 17, 'połączył', -13).e('impact-soft', 17, 'Optimusem', -12).e('pop-soft', 17, 'komputerów', -15)
    p.room(18).e('door-creak', 18, 'bocznymi', -12)
    p.e('paper-slide', 19, '2010', -13)
    p.e('coins-scatter', 20, 'pieniędzy', -13)
    p.e('pop-soft', 21, 'cel', -12).e('tape-box', 21, 'Wiedźmina', -12).e('string-pluck', 21, 'drugiego', -11)
    return p


def p_z():
    p = Part(f'{OUT}/z.mp4', 'cdz')
    p.at('pop-soft', 0.05, -12).e('whoosh-soft', 0, None, -15, 0.15)
    p.many('pop-soft', 1, 'upadały', 3, 0.12, -15)
    p.e('pop-soft', 1, 'zasubskrybuj', -13, -0.2).e('touch-tap', 1, 'zasubskrybuj', -9, 0.4).e('bell-swing', 1, 'zasubskrybuj', -11, 0.55)
    p.e('coin-flip', 2, 'nic', -12).e('ding-soft', 2, 'zamówienia', -16)
    return p


def p_c3(keep=None):
    p = seg(3, keep)
    p.e('tape-box', 0, None, -13).e('paper-slide', 0, '2011', -13)
    p.e('plane-takeoff', 1, '10', -15).e('pop-soft', 1, 'Barack', -13)
    p.e('pop-soft', 2, 'Premier', -13).e('paper-rustle', 2, 'prezencie', -13)
    p.e('stamp', 3, 'dyplomatycznym', -10)
    # [tylko film]
    p.room(4).e('paper-slide', 4, 'trzy', -13).e('pop-soft', 4, 'przemówieniu', -13)
    p.e('men-laugh', 5, 'dobry', -20)
    p.room(6).e('tape-box', 6, 'Wiedźmin', -12).many('pop-soft', 6, 'setki', 4, 0.1, -16).e('ka-ching', 6, '81', -12)
    p.e('water-plunk', 7, 'zatopić', -11).e('cartoon-fall', 7, 'porażka', -16)
    p.room(8).e('crowd-murmur', 8, None, -21).e('ding-soft', 8, 'lekcję', -14)
    p.e('door-open', 9, 'GOG', -14).e('lock-click', 9, 'zabezpieczeń', -11)
    p.room(10).e('bowling-thud', 10, 'ofertą', -11)
    p.room(11).e('tape-box', 11, 'pełne', -12)
    p.e('paper-rustle', 12, 'Mapa', -13).e('string-pluck', 12, 'muzyką', -12).e('paper-flip', 12, 'kompendium', -13).e('pop-soft', 12, 'naklejki', -12)
    p.room(13).e('paper-slide', 13, '2015', -12)
    p.e('ka-ching', 14, '6 milionach', -11)
    p.e('ka-ching', 15, '65', -10).e('coins-scatter', 15, '65', -15, 0.1)
    p.room(16).e('pencil-scratch', 16, 'wycenę', -15)
    p.e('ka-ching', 17, '8', -11).e('impact-soft', 17, '8', -14)
    p.e('slider-click', 18, 'Ubisoft', -12)
    p.e('magic-shimmer', 19, 'najcenniejszym', -12).e('ding-soft', 19, 'Europie', -13)
    p.room(20).e('tv-on', 20, 'kolejną', -14).e('riser-short', 20, 'większą', -20, -0.6)
    return p


def p_c4(keep=None):
    p = seg(4, keep)
    p.e('electric-zap', 0, None, -16).e('paper-slide', 0, '2012', -13)
    p.many('balloon-inflate', 1, 'obietnice', 3, 0.5, -17).e('pop-soft', 1, 'miasto', -14).e('pop-soft', 1, 'wolność', -14)
    p.room(2).e('crowd-murmur', 2, 'pokazie', -20).e('applause', 2, 'Keanu', -15).e('magic-shimmer', 2, 'Keanu', -15)
    p.room(3).many('scribble-erase', 3, 'przekładano', 3, 0.35, -14)
    p.e('ka-ching', 4, '8', -11)
    p.e('slider-click', 5, 'pokryły', -12).e('stamp', 5, 'promocji', -11)
    p.room(6).e('pencil-scratch', 6, 'wart', -15).e('ka-ching', 6, '46', -11)
    p.e('tape-box', 7, '10', -12).e('applause', 7, 'sprzedaży', -20)
    p.room(8).e('tv-on', 8, 'mocnych', -13).e('ding-soft', 8, 'dobrze', -13)
    p.e('tv-on', 9, 'konsolach', -14).e('electric-zap', 9, 'błędów', -11).e('zap-small', 9, 'błędów', -13, 0.3)
    p.e('retro-beep', 10, 'zacinała', -14).e('power-down', 10, 'wyłączała', -13).e('boing', 10, 'zawisnąć', -13)
    p.room(11).e('cartoon-fall', 11, 'stracił', -11).e('impact-soft', 11, '20', -8).e('coins-scatter', 11, '20', -14, 0.1)
    p.room(12).e('paper-slide', 12, '18', -13).e('thud-wall', 12, 'cios', -8)
    p.e('door-slam', 13, 'usunęło', -10).e('coins-scatter', 13, 'pieniądze', -14)
    # [tylko film]
    p.room(14).e('tv-on', 14, 'przeprosił', -13)
    p.e('paper-rustle', 15, 'pozew', -13)
    p.e('gavel', 16, 'ugodą', -9).e('stamp', 16, '2', -11)
    p.room(17).e('ka-ching', 17, '14', -11)
    p.room(18).e('coins-scatter', 18, 'zgadzały', -14)
    p.e('cardboard-crack', 19, 'zaufanie', -9).e('string-down', 19, 'nie', -10)
    return p


def p_c5(keep=None):
    p = seg(5, keep)
    p.e('pop-soft', 0, 'porzucić', -13).e('pop-soft', 0, 'nowego', -14)
    p.e('bloop-morph', 1, 'odwrotnie', -12).e('gear-turn', 1, 'odwrotnie', -14, 0.2)
    p.many('pop-soft', 2, 'wypuszczało', 6, 0.33, -15).many('squish', 2, 'poprawki', 3, 0.27, -14)
    p.e('paper-slide', 3, '2021', -13).e('swoosh-fast', 3, 'wrócił', -12).e('ding-soft', 3, 'Sony', -13)
    p.room(4).e('sign-creak', 4, 'zwrot', -12).e('wheel-spin', 4, 'nieoczekiwanej', -14)
    p.room(5).e('paper-slide', 5, '2022', -13).e('tv-on', 5, 'Netflix', -12).e('magic-shimmer', 5, 'anime', -14)
    p.e('footsteps-run', 6, 'wracali', -17)
    p.e('ka-ching', 7, 'milion', -11).e('crowd-murmur', 7, 'dziennie', -20)
    p.room(8).e('electric-zap', 8, 'aktualizację', -14).e('tape-box', 8, 'Widmo', -12)
    # [tylko film]
    p.e('pop-soft', 9, 'postaci', -13).e('police-siren', 9, 'policję', -22).e('engine-sputter', 9, 'samochodach', -17)
    p.e('ka-ching', 10, '3', -11)
    p.room(11).e('slider-click', 11, '20', -12).e('slider-click', 11, '25', -12).e('slider-click', 11, '30', -12).e('slider-click', 11, '35', -12)
    p.e('ka-ching', 12, '40', -10).e('impact-soft', 12, '40', -14)
    p.e('pop-soft', 13, 'drugą', -12).e('ding-soft', 13, 'historii', -14)
    p.room(14).e('bloop-morph', 14, 'uczy', -13)
    p.e('slider-click', 15, 'więcej', -12)
    p.e('bowling-thud', 16, 'dał', -11).e('coins-scatter', 16, 'miliardami', -13)
    p.room(17).e('pencil-scratch', 17, 'zaufania', -14).e('magic-shimmer', 17, '3', -14)
    p.room(18).e('tape-box', 18, 'Wiedźminem', -13).e('tape-box', 18, 'Cyberpunka', -13).e('string-pluck', 18, 'Cyberpunka', -11, 0.4)
    return p


def p_fin():
    p = Part(f'{OUT}/final.mp4', 'cd6')
    p.e('pencil-scratch', 0, 'lekcje', -13)
    p.e('pop-soft', 1, None, -13).e('ding-soft', 1, 'wartością', -13).e('pop-soft', 1, 'zakazami', -15)
    p.e('pop-soft', 2, None, -13).e('paper-slide', 2, 'najgorszy', -14).e('ding-soft', 2, 'przetrwać', -13)
    p.e('pop-soft', 3, None, -13).e('stamp', 3, 'dług', -11)
    p.e('coin-flip', 4, 'spłacona', -13)
    p.e('swoosh-fast', 5, None, -13, -0.2)
    p.e('tape-box', 6, 'Grałeś', -14).e('tape-box', 6, 'czy', -14)
    p.e('pop-soft', 7, 'komentarzu', -12)
    p.e('whoosh-soft', 8, None, -12, -0.2).e('garage-door', 8, 'garażu', -15)
    return p


PARTS = [('hak', p_hak), ('c1', p_c1), ('c2', p_c2), ('z', p_z), ('c3', p_c3), ('c4', p_c4), ('c5', p_c5), ('fin', p_fin)]


def film(dry=False):
    parts = [(n, f()) for n, f in PARTS]
    if dry:
        for n, p in parts:
            print(n, len(p.ev), 'efektów; brak plików:', [e for e in p.ev if not os.path.exists(f'media/sfx/{e[0]}.wav')])
        return
    wavs = [render_part(p, 'cd_' + n) for n, p in parts]
    lst = f'{TMP}/cd_concat.txt'
    open(lst, 'w').write(''.join(f"file '{os.path.abspath(p.video)}'\n" for _, p in parts))
    vid = f'{TMP}/cd_film_video.mp4'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-c', 'copy', vid], check=True)
    alst = f'{TMP}/cd_concat_a.txt'
    open(alst, 'w').write(''.join(f"file '{w}'\n" for w in wavs))
    mix = f'{TMP}/cd_film_mix.wav'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', alst, '-c', 'pcm_s16le', mix], check=True)
    total = dur(vid)
    end_from = sum(dur(p.video) for _, p in parts[:-1]) + lines('cd6')[8]['s']
    bed_and_master(mix, vid, 'out/cdp_film.mp4', total, outro_at=end_from, bed_db=-17)


SHORTS = [(1, [17, 18]), (2, [3, 4, 5, 6]), (3, [4, 5]), (4, [14, 15, 16]), (5, [9])]
FNS = {1: p_c1, 2: p_c2, 3: p_c3, 4: p_c4, 5: p_c5}


def shorts(dry=False):
    for n, cut in SHORTS:
        L = lines(f'cd{n}')
        end = round(L[-1]['e'] * FPS) + 30
        keep = keep_from(L, cut, end)
        p = FNS[n](keep=keep)
        cta = sum(b - a for a, b in keep) / FPS
        p.at('whoosh-soft', cta - 0.1, -10)
        for k in range(5):
            p.at('pop-soft', cta + (k * 3) / FPS, -15)
        p.at('pop-soft', cta + 6 / FPS, -13).at('ding-soft', cta + 22 / FPS, -12).at('touch-tap', cta + 1.6, -13)
        if dry:
            print(f'c{n}', len(p.ev), 'efektów, długość sceny', round(cta, 1), 's')
            continue
        w = render_part(p, f'cd_c{n}v')
        bed_and_master(w, p.video, f'out/cdp_s{n}_final.mp4', dur(p.video), bed_db=-17)


if __name__ == '__main__':
    what = sys.argv[1] if len(sys.argv) > 1 else 'all'
    dry = '--dry' in sys.argv
    if what in ('film', 'all'):
        film(dry)
    if what in ('shorts', 'all'):
        shorts(dry)
