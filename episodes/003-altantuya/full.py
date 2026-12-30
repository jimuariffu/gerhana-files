import json,math,subprocess,concurrent.futures as cf
T=json.load(open('timeline.json')); N=int(T['duration']*30); n=10
jobs=[(N*i//n,N*(i+1)//n,f"p{i}.mp4") for i in range(n)]
def run(j):
    a,b,out=j
    with open(out+'.log','w') as log: subprocess.run(['node','render.js','part',str(a),str(b),out],check=True,stdout=log,stderr=log)
    print("done",out,flush=True)
with cf.ThreadPoolExecutor(4) as ex: list(ex.map(run,jobs))
open('list.txt','w').write(''.join(f"file '{o}'\n" for _,_,o in jobs))
subprocess.run("ffmpeg -v error -y -f concat -safe 0 -i list.txt -i mix_fx.wav -i wm.png -filter_complex '[0:v][2:v]overlay=W-w-40:56[v]' -map '[v]' -map 1:a -c:v libx264 -preset medium -crf 23 -maxrate 2500k -bufsize 5000k -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest gerhana_file003.mp4",shell=True,check=True)
subprocess.run("ffmpeg -v error -i gerhana_file003.mp4 -f null - && ffmpeg -v error -y -i gerhana_file003.mp4 -vf 'fps=1/4,scale=216:-1,tile=9x3' -frames:v 1 check.jpg",shell=True,check=True)
print("OK")
