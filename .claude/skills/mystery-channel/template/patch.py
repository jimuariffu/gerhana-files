"""Change part of a finished video without rendering the rest.
  picture: python patch.py old.mp4 out.mp4 old:0-450 new.mp4 old:600-      (frame numbers, end not included)
  sound:   python patch.py old.mp4 out.mp4 --audio mix.wav                 (picture is copied untouched)
Pieces are joined in the order given; the old sound is kept unless --audio is given."""
import subprocess, sys
a=sys.argv[1:]; audio=None
if "--audio" in a: i=a.index("--audio"); audio=a[i+1]; del a[i:i+2]
old,out,pieces=a[0],a[1],a[2:]
cmd=["ffmpeg","-v","error","-y","-i",old]
if pieces:
    f=[]; n=1
    for k,p in enumerate(pieces):
        if p.startswith("old:"):
            s,e=p[4:].split("-"); src="[0:v]"; cut=f"trim=start_frame={s or 0}"+(f":end_frame={e}" if e else "")+","
        else:
            cmd+=["-i",p]; src=f"[{n}:v]"; cut=""; n+=1
        f.append(f"{src}{cut}setpts=PTS-STARTPTS,fps=30,format=yuv420p[v{k}]")
    f.append("".join(f"[v{k}]" for k in range(len(pieces)))+f"concat=n={len(pieces)}:v=1[v]")
    if audio: cmd+=["-i",audio]
    cmd+=["-filter_complex",";".join(f),"-map","[v]","-map",f"{n}:a" if audio else "0:a?","-c:v","libx264","-crf","18"]
else:
    cmd+=["-i",audio,"-map","0:v","-map","1:a","-c:v","copy"]
subprocess.run(cmd+["-c:a","aac","-b:a","192k",out],check=True)
