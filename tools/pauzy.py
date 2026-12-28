# Kontrola pauz i znaczników: python3 tools/pauzy.py src/long/lubie/lb*.gen.ts
import json,os,sys; sys.path.insert(0,'tools'); from vq import load; import numpy as np
g=lambda p:json.loads(open(p).read().split('LINES: VoLine[] = ')[1].rstrip().rstrip(';'))
al=[]
for p in sys.argv[1:]:
    n=os.path.basename(p)[:-7]; L=g(p); x=load(f'public/{n}_vo.wav'); r=np.sqrt(np.convolve(x*x,np.ones(480)/480,'same'))[::240]; q=r<np.percentile(r,95)*.03; err=[]
    for i,l in enumerate(L):
        if i+1<len(L):
            m=c=0
            for v in q[max(0,int((l['e']-.25)*200)):int((L[i+1]['s']+.25)*200)]: c=c+1 if v else 0; m=max(m,c)
            al.append(m/200)
            if m/200<.4: print(n,i,'cisza %.2f'%(m/200),l['words'][-1]['w'],'→',L[i+1]['words'][0]['w'])
        a=int(l['s']*200); o=max(0,a-60); s=q[o:a+60]; on=[k for k in range(4,len(s)-6) if s[k-4:k].all() and not s[k:k+6].any()]
        if on: err.append(min((abs(k+o-a) for k in on))/200)
        for w in l['words']:
            if w['e']<=w['s']: print('ZŁY CZAS',n,w)
    print(n,'start zdania: błąd mediana %.3f max %.2f'%(np.median(err),max(err)))
print('pauza między zdaniami: mediana %.2f min %.2f'%(np.median(al),min(al)))
