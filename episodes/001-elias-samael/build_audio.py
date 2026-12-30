import json, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d=os.path.expanduser("~/.cache/kokoro/"); k=Kokoro(d+"kokoro-v1.0.onnx",d+"voices-v1.0.bin")
style=.65*k.get_voice_style("am_onyx")+.35*k.get_voice_style("af_nicole")
U="../../assets/private/"
A=U+"1a6bd8de-109075.mp4"; B=U+"f2625627-109077.mp4"
S=lambda sc,text,pause=.55:("say",sc,text,pause)
# footage: ("clip",group,file,from,to,caption,crop,size) plays; ("still",group,file,at,seconds,ring,crop,size) freezes
CB=("888:1480:0:250",[716,1193]); CA=("888:1240:0:250",[760,1062])
C=lambda gr,f,a,z,crop,cap="":("clip",gr,f,a,z,cap,crop)
F=lambda gr,f,at,dur,ring,crop:("still",gr,f,at,dur,ring,crop)
plan=[S("forest","December, twenty twenty-two. A man known online as Eli Dom Mar reportedly walks into a forest."),
S("forest","He called himself Elias Samael. He never comes back.",1.0),
S("phone","Weeks later, a video appears on his account."),
S("phone","If you are seeing this, he says, I am dead.",1.3),
S("dig","It began with a fence post."),
S("dig","While digging, Elias said, he struck a metal box."),
S("box","Inside were an amulet, a book in Latin, and a warning."),
S("box","Once you start reading, you must finish.",.9),
S("box","He did not believe any of it. He read it to the end.",1.0),
S("room","Then came the visitor."),
S("room","In the corner of his room. Watching.",1.2),
S("altar","Soon he was filming rituals at his own altar."),
S("altar","Tall candles, and a crucifix turned upside down.",1.2),
S("hotel","So he started recording."),
S("hotel","On night shifts as a hotel security guard, he filmed things moving on their own.",.9),
S("walk","One night, loud banging. He went to look.",.4),
C("A",A,1.5,11.6,CA),
S("watch","In the full video, Elias is panting, out of breath and terrified."),
S("watch","But then he went back, and left his phone to record the area.",.7),
C("B",B,13.5,21.0,CB,"Look above the door frame."),
C("B",B,34.0,40.0,CB),
C("B",B,67.5,76.0,CB),
C("B",B,63.2,66.6,CB),
C("B",B,28.5,33.0,CB),
S("comments","In the comments, opinions are mixed."),
S("comments","Some say one should never invoke or perform rituals."),
S("comments","He got what he wanted, then kept telling the demon to go away."),
S("comments","Some say this is the most terrifying paranormal case they have ever watched.",1.0),
S("end1","Elias reportedly went back into that forest. And then, he was gone.",1.2),
S("end2","He was reportedly found ten days after he went missing.",.8),
S("end2","Although his death has no confirmation online, this is one of Mexico's most haunting paranormal cases caught on tape.",2.5)]
# narration spoken over the footage, starting with the third piece of the door clip
OVER=["The original footage is ten minutes long, and uncut.",
 "What you can make out seems to be a dark, demon-like figure, peeking through the wall.",
 "Of everything he documented, this is by far the most chilling."]
SR=48000; t=0; tl=[]; voice=[]; clips=[]; n=0
def speak(text):
    a,sr=k.create(text,voice=style,speed=.92,lang="en-us")
    return np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a).astype(np.float32)
for it in plan:
    if it[0]=="say":
        _,sc,text,pause=it; a=speak(text); dur=len(a)/SR+pause
        voice.append((t,a)); tl.append(dict(type="say",scene=sc,text=text,start=t,end=t+len(a)/SR,stop=t+dur))
    elif it[0]=="clip":
        _,gr,f,s,e,cap,(crop,size)=it; dur=e-s; out=f"frames/v{n}"; os.makedirs(out,exist_ok=True)
        subprocess.run(["ffmpeg","-v","error","-y","-ss",str(s),"-t",str(dur),"-i",f,"-vf",f"crop={crop},fps=30",f"{out}/%04d.jpg"],check=True)
        subprocess.run(["ffmpeg","-v","error","-y","-ss",str(s),"-t",str(dur),"-i",f,"-vn","-ac","1","-ar",str(SR),f"{out}/a.wav"],check=True)
        c,_=sf.read(f"{out}/a.wav",dtype="float32"); clips.append((t,c))
        if cap: voice.append((t+.3,speak(cap)))
        tl.append(dict(type="clip",group=gr,dir=out,size=size,frames=len([x for x in os.listdir(out) if x.endswith('jpg')]),text=cap,start=t,end=t+(3.0 if cap else 0),stop=t+dur)); n+=1
    else:
        _,gr,f,at,dur,ring,(crop,size)=it; out=f"frames/v{n}"; os.makedirs(out,exist_ok=True)
        subprocess.run(["ffmpeg","-v","error","-y","-ss",str(at),"-i",f,"-frames:v","1","-vf",f"crop={crop}",f"{out}/0001.jpg"],check=True)
        tl.append(dict(type="clip",still=True,group=gr,dir=out,size=size,frames=1,ring=ring,text="",start=t,end=t,stop=t+dur)); n+=1
    t+=dur
    if it[0]=="say" and "metal box" in it[2]: tl[-1]["strike"]=tl[-1]["end"]-.75; tl[-1]["stop"]+=1.0; t+=1.0
N=int(t*SR)+SR
def track(items,gain):
    y=np.zeros(N,np.float32)
    for at,a in items:
        i=int(at*SR); a=a[:N-i].copy(); f=min(len(a)//2,2400); a[:f]*=np.linspace(0,1,f); a[-f:]*=np.linspace(1,0,f); y[i:i+len(a)]+=a*gain
    return y[:int(t*SR)]
first=[e for e in tl if e.get("group")=="B"][2]; at=first["start"]+.3; over=[]; first["lines"]=[]
for text in OVER:
    a=speak(text); voice.append((at,a)); first["lines"].append([text,at,at+len(a)/SR]); over.append((at,at+len(a)/SR)); at+=len(a)/SR+.6
print("narration over footage ends",round(at,1),"footage ends",round([e for e in tl if e.get("group")=="B"][-1]["stop"],1))
a_it=[e for e in tl if e.get("group")=="A"][0]
a_it["lines"]=[[x,a_it["start"]+s-1.5,a_it["start"]+e-1.5] for x,s,e in (('"What is that? God..."',6.3,7.9),('"Holy God, no!"',8.2,9.7),('"My God, no!"',10.0,11.2))]
sf.write("voice.wav",track(voice,1.0),SR)
ct=np.clip(track(clips,2.6),-.95,.95); g=np.ones(len(ct),np.float32)
for a0,a1 in over: g[int((a0-.2)*SR):int((a1+.2)*SR)]=.3
sf.write("clips.wav",ct*np.convolve(g,np.ones(9600)/9600,mode="same"),SR)
subprocess.run(["python","ambient.py","amb.wav",str(t)],check=True)
amb,_=sf.read("amb.wav",dtype="float32"); duck=np.ones(len(amb),np.float32)
for e in tl:
    if e["type"]=="clip": duck[int(e["start"]*SR):int(e["stop"]*SR)]=.18
duck=np.convolve(duck,np.ones(12000)/12000,mode="same")
sf.write("amb_d.wav",amb*duck[:,None],SR)
subprocess.run("ffmpeg -v error -y -i voice.wav -i clips.wav -i amb_d.wav -filter_complex '[2]volume=0.7[w];[0][1][w]amix=inputs=3:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix.wav",shell=True,check=True)
json.dump(dict(duration=t,items=tl),open("timeline.json","w"),indent=1)
print(round(t,1),"s")
