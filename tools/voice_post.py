# Obróbka lektora: pauzy, tempo, de-esser, normalizacja; potem napisy (cyfry) i vo.gen.ts.
import json,subprocess,sys,re
cfg=json.load(open(sys.argv[1]))
T=cfg['tempo']; src=cfg['raw']
# 28.12: naturalny głos. Bez wstawiania cyfrowej ciszy i twardych cięć: przerwy tylko skracamy (zależnie od interpunkcji),
# w najcichszym miejscu, z przenikaniem 14 ms; oddech i tło nagrania zostają. Tempo: PSOLA zamiast atempo.
import os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voice_chain import process
SR=48000; XF=int(.014*SR)
x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',src,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
_W=json.load(open(cfg['words'])); GAPS=cfg.get('gaps',{'?':.36,':':.28,'.':.24,',':.13,'':.08})
MINP=cfg.get('minp',{}); ins=[]   # 28.12: minimalne pauzy (s) po znaku; za krótkie wydłużamy w najcichszym miejscu
hop=int(.005*SR); env=np.sqrt(np.convolve(x**2,np.ones(hop*2)/(hop*2),'same'))[::hop]
floor=np.percentile(env[env>0],60)*.05
dels=[]
for k in range(len(_W)-1):
    b0,a1=_W[k][2],_W[k+1][1]
    want=GAPS.get(_W[k][0].rstrip('„”"')[-1:],GAPS[''])*T
    # prawdziwa cisza (wg obwiedni) w okolicy przerwy; znaczniki czasu słów bywają niedokładne
    lo,hi=int(max(0,b0-.06)*SR/hop),int((a1+.06)*SR/hop)
    q=env[lo:hi]<max(floor,env[lo:hi].min()*2.0 if hi>lo else 0)
    best=(0,0);s=None
    for n,v in enumerate(list(q)+[False]):
        if v and s is None: s=n
        if not v and s is not None:
            if n-s>best[1]-best[0]: best=(s,n)
            s=None
    g0,g1=(lo+best[0])*hop/SR,(lo+best[1])*hop/SR
    mn=MINP.get(_W[k][0].rstrip('„”"')[-1:],0)
    if mn and g1>g0 and g1-g0<mn-.02: ins.append(((g0+g1)/2,mn-(g1-g0)))
    elif g1-g0>want+.03:
        d0=g0+want*.6
        if (not dels or d0>dels[-1][1]+.05) and g1-want*.4<len(x)/SR-.1: dels.append((d0,g1-want*.4))
out=np.zeros(0,np.float32); prev=0; w=np.linspace(0,1,XF,dtype=np.float32)
ev=sorted([(s,e,0) for s,e in dels]+[(c,c,d) for c,d in ins])
for s,e,add in ev+[(len(x)/SR,None,0)]:
    a,b=int(prev*SR),int(s*SR)
    seg=x[a:min(len(x),b+XF)].copy()      # dodatkowe XF próbek na przenikanie
    if len(out):
        seg[:XF]*=np.sqrt(w); out[-XF:]*=np.sqrt(1-w); out[-XF:]+=seg[:XF]; seg=seg[XF:]
    out=np.concatenate([out,seg])
    if add: out=np.concatenate([out,np.zeros(int(add*SR),np.float32)])
    if e is not None: prev=e
tmp = cfg['wav'].replace('.wav', '_cut.wav')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s24le',tmp],input=(out*.7).tobytes(),check=True)
if abs(T-1)>1e-3:   # PSOLA (Praat): z porównania 28.12 najczystszy głos; rubberband i atempo dodawały „metaliczność”. pip: praat-parselmouth
    import parselmouth
    from parselmouth.praat import call
    call(parselmouth.Sound(tmp),"Lengthen (overlap-add)",70,320,1/T).save(tmp,'WAV')
process(tmp, cfg['wav'], lufs=cfg.get('lufs', -18.0), soft=cfg.get('soft', False))
os.remove(tmp)
W=json.load(open(cfg['words']))
m=lambda t: round((t-sum(min(e,max(t,s))-s for s,e in dels)+sum(d for c,d in ins if c<=t))/T,3)
W=[[w,m(a),m(b)] for w,a,b in W]
groups=[(g['spoken'].split(),g['shown']) for g in cfg['groups']]
Q='„”"'
strip=lambda x: x.lower().strip(',.?:!'+Q)
isend=lambda w: w.rstrip(Q)[-1:] in ('.','?','!')
# end = czy słowo kończy zdanie (liczone z mówionego słowa, więc skrót „P.” w pokazanym tekście nie tnie linii)
disp=[];i=0
while i<len(W):
    hit=False
    for pat,rep in groups:
        n=len(pat)
        if [strip(x[0]) for x in W[i:i+n]]==pat:
            tail=W[i+n-1][0]; punct=tail[len(tail.rstrip(',.?:!'+Q)):]
            head=W[i][0]; lead=head[:len(head)-len(head.lstrip(Q))]
            shown=lead+rep+(punct[1:] if rep.endswith('.') and punct.startswith('.') else punct)
            disp.append([shown,W[i][1],W[i+n-1][2],isend(tail)]); i+=n; hit=True; break
    if not hit: disp.append([*W[i],isend(W[i][0])]); i+=1
KEYS=set(k.lower() for k in cfg['keys'])
lines=[];cur=[]
for w,s,e,end in disp:
    cur.append({"w":w,"s":s,"e":e,"key":strip(w) in KEYS})
    if end:
        lines.append({"s":cur[0]["s"],"e":cur[-1]["e"],"words":cur}); cur=[]
if cur: lines.append({"s":cur[0]["s"],"e":cur[-1]["e"],"words":cur})
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',cfg['wav']]))
open(cfg['ts'],'w').write(f"// AUTO-GENERATED przez tools/voice_post.py. Nie edytować ręcznie.\nexport type VoWord={{w:string;s:number;e:number;key:boolean}};\nexport type VoLine={{s:number;e:number;words:VoWord[]}};\nexport const VO_DURATION={dur:.2f};\nexport const LINES: VoLine[] = "+json.dumps(lines,ensure_ascii=False)+";\n")
for k,l in enumerate(lines): print(k, round(l['s'],2), round(l['e'],2), ' '.join(('*' if x['key'] else '')+x['w'] for x in l['words']))
print('dur',dur)
