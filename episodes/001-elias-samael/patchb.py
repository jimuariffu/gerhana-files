import json,subprocess,math,glob,os
B="../../assets/private/f2625627-109077.mp4"
T=json.load(open('timeline.json'))
starts=[13.5,34.0,67.5,63.2,28.5]
items=[i for i in T['items'] if i.get('group')=='B']
assert len(items)==len(starts)
for it,s in zip(items,starts):
    d=it['dir']
    for f in glob.glob(d+'/*.jpg'): os.remove(f)
    subprocess.run(["ffmpeg","-v","error","-y","-ss",str(s),"-t",str(round(it['stop']-it['start'],3)),"-i",B,"-vf","crop=888:1480:0:250,fps=30",d+"/%04d.jpg"],check=True)
    it['size']=[716,1193]; it['frames']=len(glob.glob(d+'/*.jpg'))
json.dump(T,open('timeline.json','w'),indent=1)
a=math.ceil(items[0]['start']*30-1e-6); c=[i for i in T['items'] if i.get('scene')=='comments'][0]
open('range','w').write(f"{a} {math.ceil(c['start']*30-1e-6)}")
