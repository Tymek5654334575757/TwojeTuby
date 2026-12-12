# Tworzy audio/<p>_cfg.json: pauzy po pytaniach i dwukropkach, grupy liczb (mówione → pokazane), słowa kluczowe.
# Użycie: python3 tools/mkcfg.py <katalog src> <prefiks pliku gen> p1 p2 ...
import json,sys,re
G={
 # Psychorożek
 'dwa tysiące trzecim':'2003','osiemdziesiąt dwa procent':'82%','czterdzieści dwa':'42%','dwanaście procent':'12%','niemal sto procent':'niemal 100%',
 'ponad osiemdziesiąt procent':'ponad 80%','około trzydziestu procent':'ok. 30%','sto osób':'100 osób','trzydzieści pięć procent':'35%','czterdzieści cztery':'44%',
 'dwadzieścia jeden procent':'21%','czternaście procent':'14%','dwa i pół miliarda dolarów':'2,5 mld $','miliard kary':'1 mld kary','półtora miliarda':'1,5 mld',
 'dwa tysiące dwudziestego piątego':'2025','dwa tysiące dwudziestego drugiego':'2022','pięć sztuczek':'5 sztuczek','pięć':'5',
 'stabhab':'StubHub','prajm':'Prime','erik dżonson':'Eric Johnson','daniel goldstin':'Daniel Goldstein','noa goldstin':'Noah Goldstein','robert czaldini':'Robert Cialdini',
 'wladas griskewiczius':'Vladas Griskevicius','dankan simester':'Duncan Simester','mit':'MIT',
 # Nokia
 'dwutysięcznym':'2000','tysiąc osiemset sześćdziesiąty piąty':'1865','tysiąc osiemset dziewięćdziesiątego ósmego':'1898','tysiąc dziewięćset sześćdziesiątym siódmym':'1967',
 'tysiąc dziewięćset dziewięćdziesiątego pierwszego':'1991','tysiąc dziewięćset dziewięćdziesiątym drugim':'1992','tysiąc dziewięćset dziewięćdziesiątym ósmym':'1998',
 'tysiąc dziewięćset drugim':'1902','dwa tysiące siódmym':'2007','dwa tysiące siódmego':'2007','dwa tysiące dziesiątym':'2010','dwa tysiące jedenastego':'2011',
 'dwa tysiące trzynastego':'2013','dwa tysiące piętnastego':'2015','dwa tysiące szesnastego':'2016','cztery procent':'4%','trzydzieści miliardów euro':'30 mld €',
 'sześć miliardów':'6 mld','trzystu miliardów dolarów':'300 mld $','trzy tysiące trzysta dziesięć':'3310','stu dwudziestu sześciu milionach':'126 mln','tysiąc sto':'1100',
 'dwieście pięćdziesiąt milionów':'250 mln','czterdzieści procent':'40%','trzy miliardy siedemset dziewięćdziesiąt milionów euro':'3,79 mld €',
 'miliard sześćset pięćdziesiąt milionów':'1,65 mld €','pięć miliardów czterysta czterdzieści milionów euro':'5,44 mld €',
 'siedmiu miliardów sześciuset milionów dolarów':'7,6 mld $','siedmiu tysięcy ośmiuset':'7800','piętnaście miliardów sześćset milionów euro':'15,6 mld €',
 'miliard dolarów':'1 mld $','trzech procent':'3%','stiwen elop':'Stephen Elop','alkatela-lusenta':'Alcatel-Lucenta','iphonea':'iPhone’a','iphoneem':'iPhone’em',
}
strip=lambda x: x.lower().strip(',.?:!„”"')
d,gen=sys.argv[1],sys.argv[2]
for p in sys.argv[3:]:
    W=json.load(open(f'audio/{p}_words.json'))
    words=[strip(w[0]) for w in W]; text=' '.join(words)
    groups=[{'spoken':k,'shown':v} for k,v in sorted(G.items(),key=lambda kv:-len(kv[0].split())) if re.search(r'(^| )'+re.escape(k)+r'( |$)',text)]
    cuts=[]
    for i,(w,a,b) in enumerate(W[:-1]):
        if w.rstrip('”')[-1:] in '?:' : cuts.append([round((b+W[i+1][1])/2,3),0.45])
    keys=[g['shown'] for g in groups if any(c.isdigit() for c in g['shown'])]
    json.dump({'raw':f'audio/{p}_raw.mp3','words':f'audio/{p}_words.json','wav':f'public/{p}_vo.wav','ts':f'{d}/{p}.gen.ts','tempo':1.0,'cuts':cuts,'groups':groups,'keys':keys},open(f'audio/{p}_cfg.json','w'),ensure_ascii=False,indent=1)
    print(p,len(cuts),[g['shown'] for g in groups])
