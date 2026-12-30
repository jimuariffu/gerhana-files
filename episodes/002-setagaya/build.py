import json, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d=os.path.expanduser("~/.cache/kokoro/"); k=Kokoro(d+"kokoro-v1.0.onnx",d+"voices-v1.0.bin")
style=.65*k.get_voice_style("am_onyx")+.35*k.get_voice_style("af_nicole")
P=[("freezer","He had just killed a family of four. Then he opened their freezer, and ate their ice cream.",.9),
("globe","Tokyo, Japan. The thirtieth of December, two thousand.",1.1),
("home","The Miyazawa family is at home.",.4),
("home","Mikio, Yasuko, and their children, Niina, eight, and Rei, six.",.8),
("climb","Behind the house is a park. And above it, a small bathroom window.",.5),
("climb","Some time before midnight, a man climbs through it.",.8),
("lights","None of the four survive.",1.3),
("bunk","Rei, six, is strangled in his bed.",.9),
("stairs","His father, Mikio, is stabbed at the foot of the stairs. The killer's knife breaks during the attacks.",.9),
("loft","Yasuko and eight-year-old Niina are in the loft. He attacks them with the broken blade, then takes a knife from their own kitchen.",1.2),
("lights","And then, he does not run.",1.4),
("eat","He drinks their tea.",.4),
("eat","He eats four cups of ice cream, squeezing them straight into his mouth.",.7),
("kit","He uses their toilet. He treats his cut hand with their first aid kit.",.6),
("desk","He goes through their drawers. And after one in the morning, he sits down at their computer.",1.0),
("door","The next morning, Yasuko's mother, who lives next door, lets herself in.",.9),
("empty","Inside, she finds a horrifying scene. But the man who did it is gone.",.8),
("empty","He has left almost everything behind.",.6),
("items","His knife. His shirt. His jacket, his scarf, his bag. His fingerprints. His blood.",.9),
("sand","Inside the bag, investigators reportedly found sand from a desert in California.",.8),
("dna","Police have his DNA. They have checked it, and his prints, against millions of records.",.5),
("dna","Not one match.",1.3),
("who","So who was he? His DNA says male, with mixed ancestry somewhere in his family line.",.6),
("who","In twenty eighteen, police said he may have been as young as fifteen to twenty-two. Newer DNA analysis reportedly puts him in his thirties.",.9),
("skate","One theory is a grudge. The father had reportedly complained about noise from skaters in the park. It led nowhere.",.8),
("money","Another is money. The family had been paid to make way for the park, but much of their cash and valuables were left behind.",.8),
("hired","A journalist has claimed it was a hired killer from overseas. Police have never backed that.",.8),
("noname","Not one theory has put a name to him.",1.3),
("today","Twenty-six years later, police are still asking for help. The reward is twenty million yen.",.9),
("crowd","Somewhere, the man who stayed for ice cream may still be alive.",2.6)]
SR=48000; t=0; tl=[]; voice=[]
for sc,text,pause in P:
    a,sr=k.create(text,voice=style,speed=.92,lang="en-us")
    a=np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a).astype(np.float32)
    voice.append((t,a)); end=t+len(a)/SR
    tl.append(dict(type="say",scene=sc,text=text.replace("DNA","DNA").replace("In twenty eighteen","In 2018"),start=t,end=end,stop=end+pause)); t=end+pause
y=np.zeros(int(t*SR),np.float32)
for at,a in voice: i=int(at*SR); a=a[:len(y)-i]; y[i:i+len(a)]+=a
sf.write("voice.wav",y,SR)
subprocess.run(["python","ambient.py","amb.wav",str(t)],check=True)
subprocess.run("ffmpeg -v error -y -i voice.wav -i amb.wav -filter_complex '[1]volume=0.7[w];[0][w]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix.wav",shell=True,check=True)
json.dump(dict(duration=t,items=tl),open("timeline.json","w"),indent=1)
print(round(t,1),"s")
