# Obróbka lektora (wersja 3, 28.12): naturalny głos bez syczenia.
#   Wersja 2 podbijała 3,2 kHz i kompresją unosiła sybilanty o ok. 2 dB względem surowego nagrania. Teraz:
#   highpass 70 Hz, -1,5 dB półka 160 Hz, łagodna kompresja 1,6:1, miękki de-esser pasmowy (deess: działa tylko na „s/sz/c”,
#   najwyżej -7 dB, reszta góry bez zmian), łagodna półka -2,5 dB powyżej 9 kHz, stałe wzmocnienie do celu, limiter na szczyty.
# Użycie: python3 tools/voice_chain.py wejście wyjście.wav [--lufs -18] [--tempo 1.0]
import json, subprocess, sys, argparse, os
import numpy as np
from scipy.signal import butter, sosfiltfilt
from scipy.ndimage import maximum_filter1d, uniform_filter1d

EQ = ("highpass=f=70:poles=2,"
      "bass=g=-1.5:f=160:w=0.7,"
      "treble=g=-2.5:f=9000:w=0.7,"
      "acompressor=threshold=-22dB:ratio=1.6:attack=15:release=180:knee=6:makeup=1")


def deess(src, dst, sr=48000, lo=4200, hi=12000, thr=-9.0, slope=.75, maxred=7.0):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', src, '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
    band = sosfiltfilt(butter(2, [lo, hi], 'band', fs=sr, output='sos'), x)
    rms = lambda y, ms: np.sqrt(uniform_filter1d(y * y, int(ms * sr / 1000)) + 1e-12)
    # próg względem typowej głośności mowy, więc działa tak samo w każdym rozdziale
    full = rms(x, 30); ref = np.sqrt(np.mean(full[full > full.max() * .05] ** 2))
    over = np.maximum(0, 20 * np.log10(rms(band, 4) / ref) - thr)
    red = np.minimum(maxred, over * slope)
    red = uniform_filter1d(maximum_filter1d(red, int(.006 * sr)), int(.008 * sr))
    y = x - band * (1 - 10 ** (-red / 20))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', dst], input=y.astype(np.float32).tobytes(), check=True)


def measure(src, pre):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', src, '-af',
                        pre + ',loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    txt = r.stderr
    return json.loads(txt[txt.rfind('{'):txt.rfind('}') + 1])


# 28.12 (15:15, uwaga: „krzykliwy, męczy w słuchawkach”): wersja łagodna. Mniej 2–5 kHz, miękka góra, wolna i lekka kompresja, cieplejszy dół.
SOFT = ("highpass=f=60:poles=2,"
        "equalizer=f=3200:t=q:w=0.9:g=-2.5,"
        "treble=g=-3:f=8000:w=0.7,"
        "acompressor=threshold=-26dB:ratio=1.8:attack=25:release=260:knee=8:makeup=1")


def process(src, dst, lufs=-18.0, tempo=1.0, extra='', soft=False):
    ds = dst.replace('.wav', '_ds.wav')
    deess(src, ds)
    src = ds
    pre = 'aformat=channel_layouts=mono,aresample=48000' + (f',atempo={tempo}' if abs(tempo - 1) > 1e-3 else '') + ',' + (SOFT if soft else EQ) + (',' + extra if extra else '')
    m = measure(src, pre)
    gain = lufs - float(m['input_i'])
    for _ in range(3):  # limiter obniża głośność przy dużym crest factor, więc korygujemy wzmocnienie
        chain = pre + f',volume={gain:.2f}dB,alimiter=limit=0.79:attack=3:release=60:level=false'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', chain, '-ar', '48000', '-c:a', 'pcm_s24le', dst], check=True)
        out = float(measure(dst, 'anull')['input_i'])
        if abs(out - lufs) < 0.3:
            break
        gain += lufs - out
    os.remove(ds)
    return gain


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--lufs', type=float, default=-18.0)
    ap.add_argument('--tempo', type=float, default=1.0)
    ap.add_argument('--soft', action='store_true')
    a = ap.parse_args()
    g = process(a.src, a.dst, a.lufs, a.tempo, soft=a.soft)
    print(f'gain {g:+.2f} dB ->', a.dst)
