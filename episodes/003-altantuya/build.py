import json, os, subprocess, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d=os.path.expanduser("~/.cache/kokoro/"); k=Kokoro(d+"kokoro-v1.0.onnx",d+"voices-v1.0.bin")
style=.65*k.get_voice_style("am_onyx")+.35*k.get_voice_style("af_nicole")
def L(sc,text,pause,say=None,**kw): return dict(scene=sc,text=text,pause=pause,say=say or text,**kw)
def P_(file,label,text,pause,say=None): return L("ph_"+file,text,pause,say,photo=f"broll/{file}.jpg",label=label)
P=[
 P_("01_victim_police_tape","Altantuya Shaariibuu","Someone tried to make sure she would never be found.",.5),
 L("jungle","They used military-grade explosives.",.7,v="flash"),
 L("pair","The men convicted of killing her were police officers, trained to protect the country's leaders.",1.0),
 L("globe","Shah Alam, Malaysia. Two thousand and six.",1.1),
 L("woman","Her name is Altantuya Shaariibuu. She is twenty-eight, from Mongolia.",.5),
 L("family","A translator, and a mother of two.",1.0),
 P_("02_razak_baginda","Abdul Razak Baginda\nAcquitted of abetment 2008 · Found civilly liable 2026","In October, she is in Kuala Lumpur, looking for Abdul Razak Baginda, a political analyst close to the Deputy Prime Minister.",.9),
 L("gate","On the nineteenth, she goes to his house.",.6,v="wait"),
 L("car","A private investigator later tells police he saw her taken away in a car.",.6),
 L("empty_gate","She is never seen alive again.",1.3),
 P_("04_scene_with_portrait","The search site, Shah Alam","Weeks later, in jungle near Subang Dam, police find fragments of bone.",.6),
 L("dna","DNA shows they are hers.",.6),
 L("jungle","News reports say she was shot before the explosives were used.",1.1,v="quiet"),
 P_("03_azilah_sirul","Azilah Hadri (left) · Sirul Azhar Umar (right)\nConvicted of murder","The trail leads to two officers of an elite police unit: Azilah Hadri and Sirul Azhar Umar.",1.0),
 P_("05_razak_at_court","Abdul Razak Baginda at court\nAcquitted of abetment · 2008","Razak Baginda is charged with abetting the murder. In two thousand and eight, he is acquitted without having to present a defence.",.9),
 P_("06_two_accused_escorted","The two officers, taken to court","In two thousand and nine, both officers are sentenced to death.",.5),
 L("court","But the court finds no motive.",1.0,sign="NO MOTIVE"),
 L("court","In twenty thirteen, an appeals court sets them free.",.7,sign="2013 · ACQUITTED"),
 L("court","In twenty fifteen, the highest court reverses that. Guilty.",1.0,sign="2015 · GUILTY"),
 P_("07_sirul_australia","Sirul Azhar Umar\nReleased from detention in Australia · 2023","By then, Sirul has left for Australia. He is held in immigration detention there until twenty twenty-three. He says he did not kill her.",1.0),
 P_("08_statutory_declaration","Azilah's sworn statement, 2019 · An allegation","In twenty nineteen, from death row, Azilah makes a sworn statement.",.5),
 P_("11_nst_front_page","Najib Razak\nDenies the allegation · Never proven","He claims the order came from Najib Razak, then Deputy Prime Minister, who he says called her a foreign spy. Najib denies it completely.",.6),
 L("cell","No court has ever proven it, and Azilah was refused a retrial.",.8),
 L("cell","In twenty twenty-four, his death sentence is changed to forty years in prison.",1.1,sign="40 YEARS"),
 L("sub","Then there are the submarines.",.6),
 L("sub","Reports say she had worked as Razak's translator during Malaysia's purchase of two from France.",.5),
 L("sub","French investigators later charged him over alleged kickbacks, which he denies.",.5),
 L("sub","No court has ruled that her death was connected.",1.2),
 L("court","In January twenty twenty-six, in a civil case brought by her family, the Court of Appeal found Razak liable for conspiracy in her death.",.6,sign="2026 · CIVILLY LIABLE"),
 L("family","The family is still fighting over the damages.",1.1),
 L("cell","Two men were convicted.",.6,v="two"),
 L("end","But twenty years later, one question has no answer.",.9),
 L("end","Who wanted her dead, and why?",2.8),
]
# spoken respellings for names and years; captions keep the real spelling
SAY={"Altantuya":"Altahn-tooya","Shaariibuu":"Sha-reeboo","Azilah":"Ah-zeela","Hadri":"Hahdree","Sirul":"Seerool","Azhar":"Ahz-har","Umar":"Oomar","Razak":"Rahzahk","Baginda":"Ba-ginda","Najib":"Nah-jeeb","Subang":"Soobahng","Shah Alam":"Shah Ahlum"}
CAP={"Two thousand and six":"2006","two thousand and eight":"2008","two thousand and nine":"2009","twenty thirteen":"2013","twenty fifteen":"2015","twenty twenty-three":"2023","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-six":"2026"}
SR=48000; t=0; tl=[]; voice=[]
for p in P:
    say=p.pop("say"); pause=p.pop("pause"); cap=p["text"]
    for a_,b in SAY.items(): say=say.replace(a_,b)
    for a_,b in CAP.items(): cap=cap.replace(a_,b)
    a,sr=k.create(say,voice=style,speed=.92,lang="en-us")
    a=np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a).astype(np.float32)
    voice.append((t,a)); end=t+len(a)/SR
    tl.append(dict(p,type="say",text=cap,start=t,end=end,stop=end+pause)); t=end+pause
y=np.zeros(int(t*SR),np.float32)
for at,a in voice: i=int(at*SR); a=a[:len(y)-i]; y[i:i+len(a)]+=a
sf.write("voice.wav",y,SR)
subprocess.run(["python","ambient.py","amb.wav",str(t)],check=True)
subprocess.run("ffmpeg -v error -y -i voice.wav -i amb.wav -filter_complex '[1]volume=0.7[w];[0][w]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-15:TP=-1.5[a]' -map '[a]' -ar 48000 mix.wav",shell=True,check=True)
json.dump(dict(duration=t,items=tl),open("timeline.json","w"),indent=1)
print(round(t,1),"s")
