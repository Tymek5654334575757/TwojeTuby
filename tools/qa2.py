# Gęsta kontrola: qa2.py ENTRY outdir krok Id:genfile:offset[:v] ... → arkusz + lista prawie pustych klatek (z linią lektora)
import json,sys,subprocess,os,glob,shutil
import numpy as np
from PIL import Image,ImageDraw
entry,out,step=sys.argv[1],sys.argv[2],int(sys.argv[3]); spec={}; meta={}
for a in sys.argv[4:]:
    p=a.split(':'); L=json.loads(open(p[1]).read().split('LINES: VoLine[] = ')[1].rstrip().rstrip(';'))
    off=int(p[2]); end=off+round(L[-1]['e']*30); spec[p[0]]=list(range(off+6,end,step)); meta[p[0]]=(L,off,len(p)>3); shutil.rmtree(f'{out}/{p[0]}',ignore_errors=True)
json.dump(spec,open('/tmp/qa_spec2.json','w'))
subprocess.run(['node','tools/frames_multi.mjs','/tmp/qa_spec2.json',out,'0.17'],env={**os.environ,'ENTRY':entry},check=True)
for cid,frs in spec.items():
    L,off,v=meta[cid]; fs=sorted(glob.glob(f'{out}/{cid}/f*.png')); ims=[Image.open(x).convert('RGB') for x in fs]; w,h=ims[0].size
    cols=8 if not v else 14; rows=(len(ims)+cols-1)//cols; S=Image.new('RGB',(cols*w,rows*h),'white'); d=ImageDraw.Draw(S); blank=[]
    for i,(im,f) in enumerate(zip(ims,frs)):
        x=np.asarray(im).astype(int); top=x[:int(h*.76)] if not v else x[int(h*.13):int(h*.56)]
        bg=np.median(top.reshape(-1,3),0); ink=(np.abs(top-bg).sum(2)>60).mean()
        t=(f-off)/30; li=max([k for k,l in enumerate(L) if l['s']<=t+.05] or [0])
        S.paste(im,((i%cols)*w,(i//cols)*h)); d.text(((i%cols)*w+3,(i//cols)*h+2),f'{li} {t:.1f}',fill='red')
        if ink<.022: blank.append(f'{li}@{t:.1f}({ink*100:.1f}%)')
    S.save(f'{out}/{cid}.jpg',quality=82); print(cid,len(ims),'puste:',' '.join(blank))
