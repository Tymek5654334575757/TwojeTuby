# Pomiar „szumu” i „skrzeczenia” głosu: python3 tools/vq.py plik...
import sys,subprocess,numpy as np,parselmouth
from parselmouth.praat import call
from scipy.signal import stft
def load(p,sr=48000): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',p,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
def vq(p,x=None,sr=48000):
    x=load(p) if x is None else x
    s=parselmouth.Sound(x,sr); f0=s.to_pitch_ac(time_step=.01,pitch_floor=50,pitch_ceiling=400,voicing_threshold=.35); F=f0.selected_array['frequency']; v=F>0
    med=np.median(F[v]); low=(F[v]<med*.62).mean()*100
    h=s.to_harmonicity_cc(time_step=.01,minimum_pitch=60); H=h.values[0]; H=H[H>-100]
    pp=call(s,'To PointProcess (periodic, cc)',60,350); jit=call(pp,'Get jitter (local)',0,0,.0001,.02,1.3)*100; shim=call([s,pp],'Get shimmer (local)',0,0,.0001,.02,1.3,1.6)*100
    f,t,Z=stft(x,sr,nperseg=2048,noverlap=1024); P=np.abs(Z)**2; E=P.sum(0); act=E>np.percentile(E,95)*.01; tot=P[:,act].mean(1)
    B=lambda a,b:10*np.log10(tot[(f>=a)&(f<b)].sum()/tot.sum())
    rms=np.sqrt(np.convolve(x*x,np.ones(960)/960,'same'))[::480]; ref=np.sqrt(np.mean(rms[rms>rms.max()*.05]**2)); nz=np.maximum(rms,1e-7)
    nf=20*np.log10(np.percentile(nz,8)/ref); nf2=20*np.log10(np.percentile(nz,18)/ref)
    return dict(f0=med,low=low,hnr=np.mean(H),h10=np.percentile(H,20),jit=jit,shim=shim,b25=B(2000,5000),b58=B(5000,8000),b8=B(8000,16000),p8=nf,p18=nf2)
if __name__=='__main__':
    for p in sys.argv[1:]: print(p.split('/')[-1].ljust(26),' '.join(f'{k}={v:.2f}' for k,v in vq(p).items()))
