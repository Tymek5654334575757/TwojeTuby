# Sprawdza wszystkie wywołania T(linia, 'słowo'[, nth]) w plikach TSX wobec *.gen.ts (bez renderu).
# Użycie: python3 tools/check_cues.py src/long/cdp/*.tsx
import json, re, sys, os
norm = lambda s: re.sub(r'[,.?:!„”"]', '', s.lower())
bad = 0
for path in sys.argv[1:]:
    src = open(path).read()
    d = os.path.dirname(path)
    imps = {m.group(2) or 'LINES': m.group(3) for m in re.finditer(r"import \{\s*LINES(\s+as\s+(\w+))?[^}]*\}\s*from\s*'\./(\w+)\.gen'", src)}
    al = {m.group(1): m.group(2) for m in re.finditer(r'const (\w+) = makeT\((\w+)\)', src)}
    for a, lv in al.items():
        gen = imps.get(lv)
        if not gen:
            print(path, 'brak importu dla', lv); bad += 1; continue
        L = json.loads(open(f'{d}/{gen}.gen.ts').read().split('LINES: VoLine[] = ')[1].rstrip().rstrip(';'))
        for m in re.finditer(r'\b' + a + r"\((\d+)(?:,\s*'([^']+)'(?:,\s*(\d+))?)?\)", src):
            li, w, nth = int(m.group(1)), m.group(2), int(m.group(3) or 0)
            if li >= len(L):
                print(path, f'{a}({li}) brak linii'); bad += 1; continue
            if w is None:
                continue
            hits = [x for x in L[li]['words'] if norm(x['w']).startswith(norm(w))]
            if len(hits) <= nth:
                print(path, f"{a}({li}, '{w}') brak; linia: {' '.join(x['w'] for x in L[li]['words'])}"); bad += 1
print('błędów:', bad)
