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
# the owner's two sound effects
U="../../assets/private/"
def load(f):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",U+f,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout,np.float32).copy()
    return a/np.abs(a).max()
def rising():                    # into the footage: the build and its peak, faded in and out
    a=load("64df4c74-universfield-rising-horror-tension-130803.mp3")[int(1.25*SR):int(4.95*SR)]
    i,o=int(1.2*SR),int(.45*SR); a[:i]*=np.linspace(0,1,i); a[-o:]*=np.linspace(1,0,o); return a
def metal():                     # shovel on the box, as recorded
    return load("01898e86-floraphonic-metal-hit-10-193281.mp3")
def beat():
    t=t_(.7); a=0*t
    for s,v in ((0,1),(.27,.7)):
        u=np.clip(t-s,0,None); a+=v*np.sin(2*np.pi*55*u)*np.exp(-u*16)*(u>0)*np.minimum(u*200,1)
    return a
def clang():                     # shovel on a metal box
    t=t_(1.6); a=.7*noise(len(t),2000,9000)*np.exp(-t*60)
    for f,v,d in ((523,1,4),(1187,.8,5),(1873,.6,6),(2911,.45,8),(4153,.3,11)): a+=v*np.sin(2*np.pi*f*t)*np.exp(-t*d)
    return echo(a/np.abs(a).max())
segs=[]
for i in T["items"]:
    k=i.get("group") or i["scene"]
    if segs and segs[-1]["key"]==k: segs[-1]["stop"]=i["stop"]
    else: segs.append(dict(key=k,start=i["start"],stop=i["stop"]))
S={s["key"]:s for s in segs}
for i in T['items']:
    if i.get('strike'): put(i['strike'],metal(),.55,.1)
# the opening: a hit on the real footage, a second one on the cut to the forest, one when he is watched
put(.03,hit(),.4); put(2.2,bang(),.3); put(8.9,hit(),.25)
# the demon appearing in his room
r=S["room"]; put(r["start"]+(r["stop"]-r["start"])*.3,hit(),.42)
# chair falling
h=S["hotel"]; put(h["start"]+(h["stop"]-h["start"])*.8,bang(),.3,.3)
# banging on the stairs, in step with the camera shake
w=S["walk"]; t=np.arange(w["start"],w["stop"],.001); k=(t-w["start"])/(w["stop"]-w["start"])
p=np.maximum(0,np.sin(t*6.5))**14*(k>.12)
for n,at in enumerate(t[1:-1][(p[1:-1]>p[:-2])&(p[1:-1]>=p[2:])&(p[1:-1]>.9)]): put(at,bang(),.34+.03*n,-.2+.1*(n%3))
for k in ("A","B"): put(S[k]["start"]-3.35,rising(),.5)
b=[i for i in T['items'] if i.get('group')=='B']; put(b[-1]['start'],hit(),.28)
# heartbeat under the ending
e=S["comments"]["start"]
for n,at in enumerate(np.arange(e,D-1.2,1.15)): put(at,beat(),.22+.012*n)
sf.write("sfx.wav",np.clip(y,-.95,.95),SR)
subprocess.run("ffmpeg -v error -y -i mix.wav -i sfx.wav -filter_complex '[0][1]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix_fx.wav",shell=True,check=True)
print("ok")
