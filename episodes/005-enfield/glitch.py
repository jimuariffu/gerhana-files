# whispered "Bill" takes: quieter, with stutters, crushed bursts, short drop-outs and pitch slips
import numpy as np, soundfile as sf, subprocess
SR=48000
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).copy()
# 30% deeper: drop the pitch to 0.7 and stretch back to the same length
_load=load
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-af',f'aresample={SR},asetrate={int(SR*.7)},aresample={SR},atempo={1/.7:.6f}','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).copy()
def glitch(a,seed):
    g=np.random.default_rng(seed); out=a.copy(); n=len(a)
    for k,at in enumerate(np.arange(.35,n/SR-.3,.62)):
        i=int((at+g.uniform(-.12,.12))*SR); m=int(g.uniform(.07,.16)*SR)
        if i<0 or i+m>=n: continue
        s=out[i:i+m]; mode=k%4
        if mode==0: c=s[:int(.035*SR)]; s=np.resize(c,m)                                   # stutter
        elif mode==1: q=np.round(s*14)/14; s=np.repeat(q[::9],9)[:m]                       # crushed, low sample rate
        elif mode==2: s=s*((np.arange(m)//int(.018*SR))%2)                                 # chopped drop-outs
        else: s=np.interp(np.clip(np.arange(m)*.62,0,m-1),np.arange(m),s)                  # pitch slip
        r=int(.003*SR); w=np.ones(m); w[:r]=np.linspace(0,1,r); w[-r:]=np.linspace(1,0,r)
        out[i:i+m]=s*w+out[i:i+m]*(1-w)
    out=out+.18*out*np.sin(2*np.pi*61*np.arange(n)/SR)
    loud=np.sqrt((out[np.abs(out)>.01]**2).mean()); return np.clip(out*(.085/loud),-.9,.9).astype(np.float32)
hook=glitch(load('snd/bill_hook.mp3'),3); long_=load('snd/bill_long.mp3'); cut=int(6.99*SR)
sf.write('snd/b0.wav',hook,SR); sf.write('snd/b1.wav',glitch(long_[:cut],5),SR); sf.write('snd/b2.wav',glitch(long_[cut:],8),SR)
