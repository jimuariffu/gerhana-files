def sub(f,a,b):
    s=open(f).read(); assert a in s,(f,a[:40]); open(f,'w').write(s.replace(a,b,1))
def cut(f,a,z,new):
    s=open(f).read(); i=s.index(a); j=s.index(z); open(f,'w').write(s[:i]+new+s[j:])
b='build_audio.py'
# full width of the recording (only the strip holding the recorder's icon is left out)
sub(b,'CA=("888:1200:0:250",[860,1162]); CB=("560:840:328:240",[840,1260])','CA=CB=("888:1600:0:250",[716,1290])')
cut(b,'S("watch"','SR=48000;','''S("watch","In the full video, Elias is panting, out of breath and terrified."),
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
S("end1","Elias reportedly went back into that forest. And then, he was gone.",3.0)]
# narration spoken over the footage, starting with the third piece of the door clip
OVER=["The original footage is ten minutes long, and uncut.",
 "What you can make out seems to be a dark, demon-like figure, peeking through the wall.",
 "Of everything he documented, this is by far the most chilling."]
''')
sub(b,'sf.write("voice.wav"','''first=[e for e in tl if e.get("group")=="B"][2]; at=first["start"]+.3; over=[]; first["lines"]=[]
for text in OVER:
    a=speak(text); voice.append((at,a)); first["lines"].append([text,at,at+len(a)/SR]); over.append((at,at+len(a)/SR)); at+=len(a)/SR+.6
print("narration over footage ends",round(at,1),"footage ends",round([e for e in tl if e.get("group")=="B"][-1]["stop"],1))
sf.write("voice.wav"''')
sub(b,'sf.write("clips.wav",np.clip(track(clips,2.6),-.95,.95),SR)','''ct=np.clip(track(clips,2.6),-.95,.95); g=np.ones(len(ct),np.float32)
for a0,a1 in over: g[int((a0-.2)*SR):int((a1+.2)*SR)]=.3
sf.write("clips.wav",ct*np.convolve(g,np.ones(9600)/9600,mode="same"),SR)''')
h='episode.html'
sub(h,"if(!it.text)continue;","for(const [text,s0,e0] of it.lines||(it.text?[[it.text,it.start,it.end]]:[])){")
sub(h,"for(const w of it.text.split(' '))","for(const w of text.split(' '))")
sub(h,"const span=it.end-it.start,n=it.text.length;let at=it.start;","const span=e0-s0,n=text.length;let at=s0;")
sub(h,"caps.at(-1).b=Math.min(it.stop,caps.at(-1).b+.3);}","caps.at(-1).b+=.3;}}")
sub(h,"top:(875-h/2)+'px'","top:(860-h/2)+'px'")
sub(h,"#tag{font-family:Ws;top:180px;","#tag{font-family:Ws;top:150px;")
sub('sfx.py','e=S["end1"]["start"]','e=S["comments"]["start"]')
