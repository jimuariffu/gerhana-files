import re
src=open('../002-setagaya/episode.html').read().split('\n')
idx=lambda s:next(i for i,l in enumerate(src) if l.startswith(s))
head=src[:idx('async function freezer(')]
house=src[idx('function house(s){'):idx('async function home(')]
glob_=src[idx('// Channel format'):] if any(l.startswith('// Channel format') for l in src) else src[idx('const PLACE=')-2:]
g=[]
for l in glob_:
    if l.startswith('async function empty') or l.startswith('async function desert') or l.startswith('Object.assign(builders,{globe') or l.startswith('let T,SEG'): break
    g.append(l)
g='\n'.join(g)
g=re.sub(r"const PLACE=\{.*?\};","const PLACE={country:'Malaysia',city:'SHAH ALAM',lat:3.07,lon:101.52,title:'SHAH ALAM, MALAYSIA'};",g)
tail='\n'.join(src[idx('Object.assign(builders,{globe'):]).split('\n',1)[1]
tail=tail.replace("const key=it.type==='clip'?it.group:it.scene","const key=it.scene")
tail=tail.replace(" for(const[k,f]of Object.entries(builders))S[k]=await f();"," for(const[k,f]of Object.entries(builders))S[k]=await f();\n for(const it of tl.items)if(it.photo){const i=new Image();i.src=it.photo;await i.decode();it.size=[i.naturalWidth,i.naturalHeight];}")
a=tail.index("const clip=it.type==='clip';"); b=tail.index("const c=caps.find")
tail=tail[:a]+'''it=g.items.filter(x=>t>=x.start).at(-1)||it;const photo=!!it.photo;foot.style.display=photo?'block':'none';
 if(photo){if(fg.getAttribute('src')!==it.photo){fg.src=bg.src=it.photo;await fg.decode();await bg.decode();}
  const [nw,nh]=it.size,sc=Math.min(920/nw,880/nh),w=nw*sc,h=nh*sc,top=800-h/2;
  Object.assign(card.style,{width:w+'px',height:h+'px',left:(1080-w)/2+'px',top:top+'px'});
  const u=Math.min(1,(t-g.start)/.45);card.style.transform=`translateY(${(1-ss(0,1,u))*40}px)`;card.style.opacity=ss(0,.8,u);
  lbl.textContent=it.label;lbl.style.top=top+h+34+'px';lbl.style.opacity=ss(.25,.7,t-g.start)*(1-ss(g.stop-.3,g.stop,t));
  cap.style.textShadow='0 1px 4px rgba(0,0,0,.9)';
 }else{lbl.textContent='';finish(S[it.scene](t,k,it),t,aim);cap.style.textShadow=shade(H-1575);}
 tag.textContent='';vig.style.display=photo?'none':'block';
 '''+tail[b:]
a=tail.index("const at=key=>") if "const at=key=>" in tail else None
a=tail.index("title.textContent=PLACE.title;")
tail=tail.replace(" if(t<at('globe')){tag.textContent='';}\n","")
a=tail.index(" // dip to black"); b=tail.index(" f=Math.max(f,ss(T.duration-1")
tail=tail[:a]+''' const prev=SEG[i-1],next=SEG[i+1];let f=1-ss(0,.12,t);
 if(prev)f=Math.max(f,1-ss(0,.25,t-g.start));if(next)f=Math.max(f,ss(g.stop-.25,g.stop,t));
'''+tail[b:]
head='\n'.join(head)
head=head.replace("#vig{","#lbl{font-family:Ws;font-size:31px;line-height:1.55;letter-spacing:1px;white-space:pre-line;color:#ffd9a0;text-shadow:0 1px 4px #000}\n#vig{")
head=head.replace('<div class="t" id="title"></div>','<div class="t" id="lbl"></div><div class="t" id="title"></div>')
open(__import__('os').environ.get('OUT','episode.html'),'w').write('\n'.join([head,'\n'.join(house),open('scenes3.js').read(),g,"Object.assign(builders,{globe});",tail]))
