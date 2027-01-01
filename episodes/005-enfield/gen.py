import json, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d=os.path.expanduser("~/.cache/kokoro/"); k=Kokoro(d+"kokoro-v1.0.onnx",d+"voices-v1.0.bin")
style=.65*k.get_voice_style("am_onyx")+.35*k.get_voice_style("af_nicole")
def L(sc,text,pause=.6,say=None,**kw): return dict(scene=sc,text=text,pause=pause,say=say or text,**kw)
def B(sc,text,pause=.8,**kw): return L(sc,text,pause,bill=True,sign="RECONSTRUCTION",**kw)
P=[
 B("corner","\u201cJust before I died, I went blind.\u201d",.9),
 L("corner2","That was a gruff old man's voice.",.5),
 L("stand","It was reportedly coming from an eleven-year-old girl.",1.1),
 L("globe","Enfield, north London. August, nineteen seventy-seven.",1.0),
 L("house","Peggy Hodgson was raising four children",.05),
 L("family","in a small council house.",.7),
 L("knocks","Her children said there were knocks,",.15),
 L("drawers","and furniture moving.",.8),
 L("police","So she called the police.",.9),
 L("chair","One officer reported seeing a chair wobble and slide across the floor.",.5),
 L("officer","She could not find a cause.",.9),
 L("pair","Two investigators moved in on the case: Maurice Grosse and Guy Lyon Playfair.",.9,say="Two investigators moved in on the case: Maurice Grohss, and Guy Lyon Playfair."),
 L("thrown","Things were reportedly thrown.",.6),
 L("float","And a camera caught young Janet in mid-air above her bed.",1.3),
 L("voice","Then came the voice.",.5),
 L("shadow","It called itself Bill.",.9,sign="BILL"),
 B("tape","\u201cJust before I died, I went blind, and then I had a haemorrhage, and I fell asleep,",.1),
 B("corner","and I died in the chair in the corner downstairs.\u201d",1.4),
 L("door","Later, a man came forward.",.5),
 L("son","He said the voice was describing his father, Bill Wilkins,",.15),
 L("corner2","who had died in that house.",1.1),
 L("cinema","If you've seen The Conjuring Two, you'd think Ed and Lorraine Warren led the fight.",.6),
 L("warrens","Playfair said they turned up uninvited,",.15),
 L("money","and that Ed Warren talked about making money from the case.",1.1),
 L("doubt","But not everyone believed it.",.7),
 L("throat","Sceptics said the voice was a trick of the throat,",.2),
 L("jump","and the floating girl was simply jumping.",.9),
 L("spoon","A camera reportedly caught Janet bending spoons.",.8),
 L("alone","And Janet herself later admitted that some of it was faked.",.9),
 L("howmuch","How much? About two per cent, she said.",1.1,sign="2%"),
 L("end","So what was the other ninety-eight?",1.2),
 L("corner2","By nineteen seventy-nine, it had mostly gone quiet.",.5),
 L("corner2","No one ever proved what it was.",2.8),
]
CAP={"nineteen seventy-nine":"1979","nineteen seventy-seven":"1977","eleven-year-old":"11-year-old","The Conjuring Two":"The Conjuring 2","two per cent":"2%","ninety-eight":"98%"}
BILL=[0,1,2]; SR=48000; t=0; tl=[]; voice=[]
for p in P:
    say=p.pop("say").strip("\u201c\u201d"); pause=p.pop("pause"); cap=p["text"]; bill=p.pop("bill",False)
    for a_,b in CAP.items(): cap=cap.replace(a_,b)
    if bill:   # the whispered, glitched takes
        a,_=sf.read(f"snd/b{BILL.pop(0)}.wav",dtype="float32")
    else:
        a,sr=k.create(say,voice=style,speed=.92,lang="en-us")
        a=np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a).astype(np.float32)
    voice.append((t,a)); end=t+len(a)/SR
    tl.append(dict(p,type="say",text=cap,start=t,end=end,stop=end+pause,bill=bill)); t=end+pause
y=np.zeros(int(t*SR),np.float32)
for at,a in voice: i=int(at*SR); a=a[:len(y)-i]; y[i:i+len(a)]+=a
sf.write("voice.wav",np.clip(y,-.98,.98),SR)
subprocess.run(["python","ambient.py","amb.wav",str(t)],check=True)
subprocess.run("ffmpeg -v error -y -i voice.wav -i amb.wav -filter_complex '[1]volume=0.55[b];[b][0]sidechaincompress=threshold=0.04:ratio=3:attack=80:release=700[w];[0][w]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix.wav",shell=True,check=True)
json.dump(dict(duration=t,items=tl),open("timeline.json","w"),indent=1)
print(round(t,1),"s")
for i in tl: print(round(i["start"],2),i["scene"])
