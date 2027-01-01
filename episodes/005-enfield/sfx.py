"""Synthesised effects (no third-party audio): bangs, deep hits, risers, heartbeat."""
import json, numpy as np, soundfile as sf, subprocess
SR=48000; g=np.random.default_rng(11); T=json.load(open("timeline.json")); D=T["duration"]
y=np.zeros((int(D*SR),2),np.float32)
def noise(n,lo,hi):
    f=np.fft.rfft(g.standard_normal(n)); fr=np.fft.rfftfreq(n,1/SR); f[(fr<lo)|(fr>hi)]=0
    a=np.fft.irfft(f,n); return a/np.abs(a).max()
def t_(d): return np.arange(int(d*SR))/SR
def echo(a,taps=((.11,.4),(.23,.22),(.41,.12),(.67,.06))):
    out=np.zeros(len(a)+SR)
    out[:len(a)]+=a
    for dt,v in taps: i=int(dt*SR); out[i:i+len(a)]+=a*v
    return out
def put(at,a,vol,pan=0.0):
    i=int(at*SR)
    if i<0: a=a[-i:]; i=0
    a=a[:len(y)-i]; y[i:i+len(a),0]+=a*vol*(1-pan); y[i:i+len(a),1]+=a*vol*(1+pan)
def bang():                      # fist on a heavy door
    t=t_(.6); a=np.sin(2*np.pi*(95*t-40*t*t))*np.exp(-t*11)+.8*noise(len(t),80,1400)*np.exp(-t*24)
    return echo(a/np.abs(a).max())
def hit():                       # deep impact with a dissonant tail
    t=t_(3.5); a=np.sin(2*np.pi*(52*t-4*t*t))*np.exp(-t*1.4)+.5*noise(len(t),40,500)*np.exp(-t*6)
    for f in (146.8,155.6,207.7): a+=.14*np.sin(2*np.pi*f*t)*np.exp(-t*1.1)*np.minimum(t*30,1)
    return echo(a/np.abs(a).max())
def riser(d=2.6):
    t=t_(d); k=t/d; a=noise(len(t),600,5000)*.35
    for f in (220,233): a+=.4*np.sin(2*np.pi*f*(t+t*k*.5))
    a*=k**2.5; a[-600:]*=np.linspace(1,0,600); return a/np.abs(a).max()
def beat():
    t=t_(.7); a=0*t
    for s,v in ((0,1),(.27,.7)):
        u=np.clip(t-s,0,None); a+=v*np.sin(2*np.pi*55*u)*np.exp(-u*16)*(u>0)*np.minimum(u*200,1)
    return a
def clang():                     # shovel on a metal box
    t=t_(1.6); a=.7*noise(len(t),2000,9000)*np.exp(-t*60)
    for f,v,d in ((523,1,4),(1187,.8,5),(1873,.6,6),(2911,.45,8),(4153,.3,11)): a+=v*np.sin(2*np.pi*f*t)*np.exp(-t*d)
    return echo(a/np.abs(a).max())
S={}
for i in T["items"]: S.setdefault(i["scene"],[]).append(i)
I=T["items"]
def at(sc,n=0): return S[sc][n]["start"]
def rec(f,a,d,fi,fo):          # a public-domain recording (archive.org, CC0), trimmed and faded
    x,sr=sf.read(f); assert sr==SR; x=x if x.ndim==1 else x.mean(1); x=x[int(a*SR):int((a+d)*SR)].astype(float)
    n=int(fi*SR); m=int(fo*SR); x[:n]*=np.linspace(0,1,n); x[-m:]*=np.linspace(1,0,m); return x/np.abs(x).max()
def knock():
    x=rec("snd/door.wav",3.43,.22,.002,.15); return echo(x,((.07,.18),(.15,.08)))
def shutter():
    t=t_(.35); a=noise(len(t),1500,9000)*(np.exp(-t*90)+.7*np.exp(-np.clip(t-.09,0,None)*80)*(t>.09)); return a/np.abs(a).max()
def hiss(d):
    t=t_(d); a=noise(len(t),300,6000)*.5+.5*np.sin(2*np.pi*100*t); a*=np.minimum(np.minimum(t/.3,(d-t)/.4),1); return a/np.abs(a).max()
put(.03,hit(),.35)
gl=S["globe"][0]; put(gl["start"]+(gl["stop"]-gl["start"])*.57,hit(),.22)
for n in (0,.38,.76,1.5,1.85): put(at("knocks")+.25+n,knock(),.55)
for a in ("drawers","chair","thrown","shadow","cinema","doubt","alone"): put(at(a)+.05,hit(),.18)
put(at("float")+1.7,shutter(),.6); put(at("float")+1.75,hit(),.24); put(at("spoon")+1.2,shutter(),.45)
for i in I:
    if i.get("bill"): put(i["start"]-.15,hiss(i["end"]-i["start"]+.5),.05)
D_=T["duration"]
for n,a in enumerate(np.arange(at("howmuch"),D_-1.2,1.15)): put(a,beat(),.18+.014*n)
put(I[-1]["end"]+.2,hit(),.4)
sf.write("sfx.wav",np.clip(y,-.95,.95),SR)
subprocess.run("ffmpeg -v error -y -i mix.wav -i sfx.wav -filter_complex '[0][1]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix_fx.wav",shell=True,check=True)
