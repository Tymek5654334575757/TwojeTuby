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
 # 5 zdań
 'tysiąc dziewięćset siedemdziesiątym ósmym':'1978','sześćdziesiąt procent':'60%','dziewięćdziesiąt cztery procent':'94%','dziewięćdziesiąt trzy procent':'93%',
 'dwadzieścia stron':'20 stron','dwadzieścia cztery procent':'24%','dziesięć procent':'10%','prawie czterdzieści osiem procent':'prawie 48%',
 'czterdzieści dwa badania':'42 badania','ponad dwadzieścia dwa tysiące osób':'ponad 22 000 osób','dwa tysiące dwudziestego pierwszego':'2021',
 'tysiąc dziewięćset siedemdziesiątym szóstym':'1976','dwadzieścia osiem i sześć dziesiątych procent':'28,6%','pięćdziesiąt procent':'50%',
 'tysiąc dziewięćset dziewięćdziesiątym dziewiątym':'1999','trzy dolary':'3 $','trzysta centów':'300 centów','trzysta groszy':'300 groszy',
 'trzystu sześćdziesięciu pięciu złotych':'365 zł','tysiąc dziewięćset osiemdziesiątym szóstym':'1986','siedemdziesiąt pięć centów':'75 centów',
 'siedemdziesiąt trzy procent':'73%','ośmiu kartek':'8 kartek','ellen langer':'Ellen Langer','nicolas guéguen':'Nicolas Guéguen',
 # 5 sztuczek, po których lubisz obcego
 'dwunastego maja':'12 maja','dwa tysiące czwartym':'2004','trzydzieści cztery procent':'34%','sześćdziesiąt dwa procent':'62%','dwa procent':'2%','osiemdziesiąt procent':'80%',
 'siedemdziesiąt siedem procent':'77%','trzydzieści osiem procent':'38%','dwa tysiące siódmym':'2007','dziewięćdziesiąt cztery pary':'94 pary','ponad trzysta stolików':'Ponad 300 stolików',
 'trzy procent':'3%','dwa tysiące dwudziestego trzeciego':'2023','tysiąc dziewięćset dziewięćdziesiątym':'1990','dwadzieścia pięć procent':'25%','dwadzieścia siedem i pół procent':'27,5%',
 'sześćdziesiąt dwa i pół':'62,5%','jedenaście procent':'11%','trzydzieści jeden procent':'31%','trzy tysiące':'3000 zł',
 # LEGO
 'tysiąc dziewięćset trzydziesty drugi':'1932','tysiąc dziewięćset trzydziestym czwartym':'1934','tysiąc dziewięćset czterdziestym dziewiątym':'1949',
 'dwudziestego ósmego stycznia tysiąc dziewięćset pięćdziesiątego ósmego':'28.01.1958','tysiąc dziewięćset sześćdziesiątym czwartym':'1964',
 'tysiąc dziewięćset sześćdziesiątym ósmym':'1968','trzystu tysięcy':'300 000','ponad sześćset tysięcy':'ponad 600 000',
 'ponad osiemset milionów koron':'ponad 800 mln koron','mniej więcej trzydzieści procent':'ok. 30%','prawie półtora miliarda koron':'prawie 1,5 mld koron',
 'około pięciu miliardów koron':'ok. 5 mld koron','dwa tysiące czwartym':'2004','dwa tysiące czwarty':'2004','trzydzieści pięć lat':'35 lat',
 'prawie dwa miliardy koron':'prawie 2 mld koron','dwa tysiące piątym':'2005','ponad pięćset milionów koron':'ponad 500 mln koron',
 'dziesięć tysięcy głosów':'10 000 głosów','jeden procent':'1%','dwa tysiące czternastym':'2014','sześćdziesiąt dziewięć milionów dolarów':'69 mln $',
 'dwa tysiące dwudziestym piątym':'2025','osiemdziesiąt trzy i pół miliarda koron':'83,5 mld koron','ponad jedenaście miliardów euro':'ponad 11 mld €',
 'szesnaście i siedem dziesiątych miliarda koron':'16,7 mld koron','czterech synów':'4 synów','kilkunastu tysięcy':'kilkunastu tysięcy',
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
    json.dump({'raw':f'audio/{p}_raw.mp3','words':f'audio/{p}_words.json','wav':f'public/{p}_vo.wav','ts':f'{d}/{p}.gen.ts','tempo':1.0,'soft':'velvet','lufs':-19.0,'minp':{'.':.52,'?':.6,':':.36,',':.2},'gaps':{'?':.75,':':.6,'.':.7,',':.45,'':.3},'cuts':cuts,'groups':groups,'keys':keys},open(f'audio/{p}_cfg.json','w'),ensure_ascii=False,indent=1)
    print(p,len(cuts),[g['shown'] for g in groups])
