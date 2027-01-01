import re
s=open('scenes5.js').read()
def sub(name,body):
    global s
    m=re.search(r'^async function '+name+r'\(\)\{.*?(?=^(?:async function|const |function ))',s,re.M|re.S); assert m,name
    s=s[:m.start()]+body.strip('\n')+'\n'+s[m.end():]
# the old 3D figure code goes
a=s.index('function kid('); b=s.index('const NQ=')
s=s[:a]+open('child.js').read()+open('fig2d.js').read()+s[b:]
a=s.index('async function sitting('); b=s.index('async function voice(')
s=s[:a]+s[b:]
sub('corner','''async function corner(){const s=scene(0x040305,.06,.14),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',win:false,lampAt:[-.75,-.9],moon:5,lampI:2.4});
 armchair(s,.05,-.8);const old=fig2(s,oldMan,{w:1.1,h:1.6,col:GHOST}).at(.05,0,-.36,1);
 const sg=cap_(s,'RECONSTRUCTION',1.5,0,2.02,-.9,'#c8c0b4',70);
 return(t,k,it,g)=>{up(t);old.paint(t);old.op=g.start<2?ss(.6,2.4,t):ss(0,.5,k);sg.visible=!!it.sign;const a=g.start<2?k:1-k;look(V(.5-a*.35,1.3,3.9-a*1.0),V(0,.95,-.6));return s;};}''')
sub('stand','''async function stand(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:12,lampI:1.2,lampAt:[-1,-1.2]});posters(s);
 const j=kidFig(s,'girl',POSE.stand).at(0,0,-.4,.98);
 return(t,k,it,g)=>{up(t);j.pose(t);const u=t-g.start,dark=(u>3.1&&u<3.22)||(u>3.4&&u<3.6);j.op=dark?0:1;look(V(.15,1.15-k*.15,4.4-k*2.0),V(0,.68+k*.15,-.4));return s;};}''')
sub('family','''async function family(){const s=scene(0x07070f,.035,.4),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[1.05,-1.15],lampI:3.5});
 const mum=await grown(s,'woman',{k:.8});mum.at(-.5,0,-.6);
 const ks=[['girl',-.05,.82,-.6],['bob',.33,.9,-.6],['boy',.68,.76,-.6],['boy',-.9,.64,-.6]].map(([d,x,z,zz])=>[kidFig(s,d,POSE.stand).at(x,0,zz,z),x,z,zz]);
 return(t,k)=>{up(t);mum.pose(t,0);ks.forEach(([f,x,z,zz],i)=>{f.pose(t+i);const a=ss(.04+i*.1,.24+i*.1,k);f.op=a;f.at(x,Math.sin(t*2+i)*.006-(1-a)*.05,zz,z);});look(V(-.8+k*.9,1.25,4.4-k*.7),V(-.1,.7,-.5));return s;};}''')
sub('chair','''async function chair(){const s=scene(0x06060c,.04,.25),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-.85,-1.1],moon:8,lampI:3});
 const c=woodchair(s,.45,-.55);const p=await grown(s,'woman',{k:.8,cap:true});
 return(t,k,it,g)=>{up(t);const u=t-g.start,walk=1-ss(1.2,1.7,u),x=-1.5+ss(0,1.7,u)*.75;p.pose(t,walk>.5?1:0,walk>.5?Math.PI/2:0);p.at(x,0,-.45);
  const w=ss(1.9,2.4,u),m=ss(3.0,4.8,u);c.rotation.z=Math.sin(u*13)*.16*w*(1-m*.7);c.position.set(.5-m*.75,0,-.55+m*.4);c.rotation.y=m*.7;look(V(.35,1.5,4.4-k*.9),V(-.1,.68,-.55));return s;};}''')
sub('officer','''async function officer(){const s=scene(0x06060c,.04,.22),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-1.05,-1.1],moon:10,lampI:2});
 const c=woodchair(s,.35,-.4);const p=await grown(s,'woman',{k:.86,cap:true});p.at(-.42,0,-.5);
 const q=cap_(s,'?',1.9,.35,1.35,-.4,'#ffffff',200);
 return(t,k,it,g)=>{up(t);p.pose(t,0);const u=t-g.start,m=ss(.8,1.5,u);c.rotation.y=.6+m*1.2;c.position.x=.35+m*.18;q.visible=true;q.material.opacity=ss(.3,.65,k)*.85;q.position.y=1.3+Math.sin(t*2)*.04;look(V(.9-k*.5,1.35,3.6-k*.7),V(0,.85,-.45));return s;};}''')
sub('pair','''async function pair(){const s=scene(0x06060c,.04,.28),up=dressed(s,{base:'#55604e',flower:'#8a6a52',lampAt:[1.1,-1.15],moon:7,lampI:3});
 const a=await grown(s,'man',{k:.74}),b=await grown(s,'man',{k:.77});
 const na=cap_(s,'MAURICE GROSSE',1.15,-.38,1.62,-.4,'#ffd9a0',96),nb=cap_(s,'GUY LYON PLAYFAIR',1.3,-.08,1.86,-.4,'#ffd9a0',88);
 return(t,k,it,g)=>{up(t);const u=t-g.start,go=ss(0,2.6,u),walking=u<2.4;a.pose(t,walking?1:0,walking?Math.PI/2:0);b.pose(t+.6,walking?1:0,walking?-Math.PI/2:0);a.at(-1.6+go*1.18,0,-.5);b.at(1.55-go*1.17,0,-.6);
  fin(na,t,g.start+3.2,g.stop+1);fin(nb,t,g.start+4.6,g.stop+1);look(V(.3-k*.5,1.35,4.9-k*.7),V(-.08,.95,-.5));return s;};}''')
sub('float','''async function float(){const s=scene(0x05060c,.035,.22),up=dressed(s,{moon:7});bed_(s);posters(s);teddy(s,.82,.1);
 const f=kidFig(s,'girl',POSE.float);lamp(s,0xff9a20,2.2,-.4,1.3,0,4);
 const toys=[[-1.15,.6,.25,0xb03a34],[.55,.6,.05,0x2f6a90],[-.1,.6,.2,0xc09a40]].map(([x,y,z,c])=>({b:box(s,.13,.13,.13,ph({color:c,roughness:.5}),x,y,z),y}));
 const flash=mesh(s,new THREE.PlaneGeometry(12,16),lit(0xffffff,{transparent:true,depthWrite:false,depthTest:false,fog:false}),0,1.4,1.2);flash.renderOrder=50;
 return(t,k,it,g)=>{up(t);const u=t-g.start,rise=ss(.3,2.6,u);f.pose(t);f.at(-.5,.42+rise*.72+Math.sin(t*1.6)*.035,-.45,.98);f.m.rotation.z=Math.sin(t*.9)*.05;
  toys.forEach(({b,y},i)=>{b.position.y=y+ss(.5+i*.25,2+i*.25,u)*(.35+i*.18)+Math.sin(t*1.3+i*2)*.07;b.rotation.set(t*.9+i,t*.7,i);});
  const fl=u>2.7&&u<3.15?1-(u-2.7)/.45:0;flash.visible=fl>0;flash.material.opacity=fl*.85;look(V(1.0-k*.9,1.55-k*.15,5.1-k*1.4),V(-.3,1.05+rise*.15,-.6));return s;};}''')
# she sits in mid-air above the bed
sub('voice','''async function voice(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:11,lampI:1.4,lampAt:[.3,-1.2]});bed_(s);
 const f=kidFig(s,'girl',POSE.sit);lamp(s,0xff9a20,1.8,-.6,1.4,0,4);
 const toys=[0xb03a34,0x2f6a90,0xc09a40,0x6a7a3a].map(c=>box(s,.1,.1,.1,ph({color:c,roughness:.5}),0,0,0));
 return(t,k)=>{up(t);f.pose(t);f.at(-.6,.62+ss(0,1,k)*.38+Math.sin(t*1.8)*.03,-.55,1.05);f.m.rotation.z=Math.sin(t*1.1)*.06;
  toys.forEach((b,i)=>{const a=t*.9+i*1.57;b.position.set(-.6+Math.cos(a)*.75,1.3+Math.sin(a*1.3)*.25+k*.2,-.6+Math.sin(a)*.4);b.rotation.set(t+i,t*.7,0);});
  look(V(-.2,1.3,4.0-k*1.2),V(-.5,1.05,-.6));return s;};}''')
sub('shadow_','''async function shadow_(){const s=scene(0x030308,.06,.14),up=dressed(s,{moon:12,lampI:1,lampAt:[1.1,-1.2],base:'#3e4450',flower:'#5a4a52'});bed_(s);
 const f=kidFig(s,'girl',POSE.sit);const old=await grown(s,'man',{col:GHOST,k:1.35});const sg=cap_(s,'BILL',1.6,.15,2.05,-1,'#ff6a50',150);
 return(t,k,it,g)=>{up(t);f.pose(t);f.at(-.3,.34,-.35,.9);old.pose(t,0);old.at(-.5,-.4+ss(0,.9,k)*.4,-1.25);old.op=ss(.05,.65,k);fin(sg,t,g.start+.8,g.stop+1);look(V(.5-k*.3,1.3,4.4-k*.9),V(-.15,1.15,-.9));return s;};}''')
sub('door_','''async function door_(){const s=scene(0x070b16,.035,.5),h=terrace(s);h.lit(5);const m=await grown(s,'man',{k:.62});
 return(t,k)=>{const go=ss(0,.9,k),walking=k<.85;m.pose(t,walking?1:0,walking?-Math.PI/2:0);m.at(.9-go*1.35,0,-1.3);look(V(.6-k*.6,1.15,4.2-k*1.5),V(-.25,.85,-1.7));return s;};}''')
sub('son','''async function son(){const s=scene(0x05050a,.045,.22),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',lampAt:[-1.05,-1],moon:8,lampI:2});
 armchair(s,.35,-.8);const m=await grown(s,'man',{k:.76});m.at(-.55,0,-.3);const o=fig2(s,oldMan,{w:1.1,h:1.6,col:GHOST}).at(.35,0,-.36,1);
 const sg=cap_(s,'BILL WILKINS',1.25,-.2,1.78,-.6);
 return(t,k,it,g)=>{up(t);m.pose(t,0);o.paint(t);o.op=ss(.35,.8,k);fin(sg,t,g.start+2.5,g.stop+1);look(V(-.4+k*.7,1.4,4.2-k*.6),V(-.08,.9,-.6));return s;};}''')
sub('cinema','''async function cinema(){const s=scene(0x030308,.02,.35);floor(s,0x14080a);
 box(s,2.4,1.5,.05,std(0x101014),0,2,-2.05);const scr=box(s,2.24,1.34,.03,lit(0x8a98b8),0,2,-2);const a=await grown(s,'man',{col:BLACK,k:.52}),b=await grown(s,'woman',{col:BLACK,k:.49});
 for(const[x,d]of[[-1.62,1],[1.62,-1]])for(let i=0;i<4;i++)cyl(s,.09,.09,3.6,std(0x5a1218),x+d*i*.12,1.8,-2+i*.03);
 const seat=std(0x4a1418),N=NQ();for(let r_=0;r_<4;r_++)for(let i=0;i<7;i++){const x=-1.8+i*.6+(r_%2)*.28,z=-.6+r_*.62,y=.5-r_*.06;box(s,.5,.6,.14,seat,x,y,z);if(N()<.34)ball(s,.14,std(0x101016),x,y+.48,z-.05);}
 lamp(s,0x9fb0ff,10,0,2.2,-.8,8);const sg=cap_(s,'THE CONJURING 2 (2016)',2.1,0,3.05,-1.9,'#e8e0d0',76);
 return(t,k)=>{const walking=k<.7;a.pose(t,walking?1:0,walking?Math.PI/2:0);b.pose(t+.5,walking?1:0,walking?Math.PI/2:0);a.at(-.95+ss(0,.75,k)*.65,1.35,-1.92);b.at(-.5+ss(0,.75,k)*.75,1.35,-1.92);
  scr.material.color.setScalar(1).multiplyScalar(.35+.05*Math.sin(t*13)+.04*Math.sin(t*7.7)).multiply(new THREE.Color(.8,.88,1.15));sg.visible=true;look(V(.5-k*.8,1.95,4.9-k*.9),V(0,1.75,-1.8));return s;};}''')
sub('warrens','''async function warrens(){const s=scene(0x070b16,.035,.5),h=terrace(s);h.lit(5);h.lit(1);const a=await grown(s,'man',{k:.6}),b=await grown(s,'woman',{k:.56});
 const sg=cap_(s,'ED AND LORRAINE WARREN',1.7,-.5,1.27,-.9,'#ffd9a0',70);
 return(t,k,it,g)=>{const u=t-g.start,go=ss(0,1.8,u),walking=u<1.7;a.pose(t,walking?1:0,walking?Math.PI/2:0);b.pose(t+.5,walking?1:0,walking?Math.PI/2:0);a.at(-1.9+go*1.15,0,-1.3);b.at(-1.35+go*1.2,0,-1.3);
  fin(sg,t,g.start+1.2,g.stop+1);look(V(-1.4+k*.8,1.2,3.9-k*.7),V(-.45,.95,-1.5));return s;};}''')
sub('money','''async function money(){const s=scene(0x06060c,.045,.25),up=dressed(s,{lampAt:[-.9,-1.1],moon:7,lampI:3,base:'#55604e',flower:'#8a6a52'});
 const a=await grown(s,'man',{k:.82});a.at(-.2,0,-.5);
 const N=NQ(),notes=Array.from({length:34},()=>({m:box(s,.17,.008,.09,std(0x5a8a5a),0,0,0),x:-.2+N()*1.5-.35,z:-.5+N()*.9,p:N()}));
 return(t,k)=>{up(t);a.pose(t,0);for(const n of notes){const u=(n.p+t*.34)%1;n.m.position.set(n.x+Math.sin(t*2+n.p*9)*.08,2.3-u*2.3,n.z);n.m.rotation.set(t*2+n.p*6,t+n.p*3,.4);}look(V(.9-k*.6,1.4,4.2-k*.9),V(0,.95,-.5));return s;};}''')
sub('doubt','''async function doubt(){const s=scene(0x05070c,.04,.3),up=dressed(s,{base:'#4e5a60',flower:'#6a6a72',win:false,lampAt:[1.2,-1.15],moon:14,lampI:2});
 const pp=[];for(const[kind,x,z]of[['man',-.7,-.3],['woman',0,-.75],['man',.72,-.35]]){const p=await grown(s,kind,{col:GREY,k:.74});pp.push([p,x,z]);}
 woodchair(s,0,.15);
 return(t,k)=>{up(t);pp.forEach(([p,x,z],i)=>{p.pose(t+i,0);p.at(x,0,z);p.op=ss(i*.15,.18+i*.15,k);});look(V(0,2.1-k*.6,4.6-k*1.0),V(0,.75,-.4));return s;};}''')
sub('throat','''async function throat(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:10,lampI:2,lampAt:[-.9,-1.1],base:'#4e5a60',flower:'#6a6a72'});
 const c=woodchair(s,-.22,-.45);c.rotation.y=Math.PI/2;const f=kidFig(s,'girl',POSE.sit);const rs=[0,1,2,3].map(()=>ring(s,-.1,.82,-.15));
 return(t,k)=>{up(t);f.pose(t);f.at(-.24,.1,-.18,1);rs.forEach((r_,i)=>{const a=(t*.9+i/4)%1;r_.scale.setScalar(.03+a*.38);r_.position.x=-.08+a*.55;r_.material.opacity=(1-a)*.85;});look(V(.25,1.15,3.3-k*.8),V(0,.72,-.4));return s;};}''')
sub('jump','''async function jump(){const s=scene(0x05060c,.035,.28),up=dressed(s,{moon:9});bed_(s,-.35,-.8);posters(s);
 const j=kidFig(s,'girl',POSE.jump),l=kidFig(s,'girl',POSE.stand);
 return(t,k,it,g)=>{up(t);const a=((t-g.start)%1.05)/1.05,h=Math.sin(a*3.14159),air=h>.4;const y=.5+h*.65;j.pose(t);l.pose(t);j.op=air?1:0;l.op=air?0:1;
  j.at(-.35,y,-.6,1);l.at(-.35,y,-.6,1);l.m.scale.y=1-.18*Math.max(0,1-h*4);look(V(.7-k*.5,1.6,4.9-k*.7),V(-.25,1.15,-.7));return s;};}''')
sub('spoon','''async function spoon(){const s=scene(0x06060c,.045,.24),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-1.1,-1.1],moon:9,lampI:3.2});
 box(s,.95,.07,.65,std(0x6a4428),.27,.56,-.4);for(const x of[-.13,.67])for(const z of[-.65,-.15])box(s,.06,.54,.06,std(0x3a2418),x,.27,z);
 const c=woodchair(s,-.45,-.45);c.rotation.y=Math.PI/2;const f=kidFig(s,'girl',POSE.sit);
 const sil=std(0xd8dce4,{metalness:.9,roughness:.2});const sp=new THREE.Group();s.add(sp);sp.position.set(-.02,.82,-.18);box(sp,.03,.2,.02,sil,0,.1,0);const top=new THREE.Group();sp.add(top);top.position.y=.2;box(top,.03,.14,.02,sil,0,.07,0);ball(top,.045,sil,0,.18,0).scale.set(.85,1.45,.35);
 const vf=cap_(s,'● REC',.8,-.05,1.75,-.7,'#ff4030',120);
 return(t,k,it,g)=>{up(t);const u=t-g.start;f.pose(t);f.at(-.45,.1,-.18,1);top.rotation.z=-ss(1.2,3.2,u)*.6;vf.visible=Math.sin(t*5)>-.4;look(V(.35-k*.2,1.3,3.8-k*.5),V(-.14,.9,-.4));return s;};}''')
sub('alone_','''async function alone_(){const s=scene(0x03040a,.06,.14),up=dressed(s,{moon:13,lampI:.6,lampAt:[1.15,-1.2]});bed_(s,.55,-.95);
 const f=kidFig(s,'girl',POSE.sit);teddy(s,.35,.25);
 return(t,k)=>{up(t);f.pose(t*.4);f.at(-.35,-.11,.05,.95);look(V(-.5+k*.4,2.2-k*.5,3.8-k*.8),V(-.15,.45,-.3));return s;};}''')
sub('end5','''async function end5(){const s=scene(0x020208,.06,.1),up=dressed(s,{moon:14,lampI:1.4,lampAt:[-.85,-1.1],base:'#3e4450',flower:'#5a4a52'});
 armchair(s,.25,-.85);const o=fig2(s,oldMan,{w:1.1,h:1.6,col:GHOST}).at(.25,0,-.41,1);const sg=cap_(s,'98%',1.8,0,2.0,-.8,'#ff6a50',180);
 return(t,k,it,g)=>{up(t);o.paint(t);o.op=ss(.25,.75,k);fin(sg,t,g.start+.4,g.stop+5);look(V(-.5+k*.5,1.25,4.6-k*1.4),V(.15,1.05,-.6));return s;};}''')
open('scenes6.js','w').write(s)
e=open('../ep4/episode.html').read()
head=e[:e.index('const builders={bedroom')]; tail=e[e.index('// Channel format'):]
i=tail.index('const PLACE='); tail=tail[:i]+"const PLACE={country:'United Kingdom',city:'ENFIELD',lat:51.65,lon:-.08,title:'ENFIELD, LONDON'};"+tail[tail.index('\n',i):]
j=tail.index('Object.assign(builders,{globe});'); tail=tail[:j]+s+tail[j+len('Object.assign(builders,{globe});'):]
old=open('episode_v2.html').read()
# carry over the police recolour from the last build
pa=old.index('async function police_()'); pb=old.index('async function chair()')
na=(head+tail).index('async function police_()'); nb=(head+tail).index('async function chair()')
h=head+tail; h=h[:na]+old[pa:pb]+h[nb:]
h=h.replace("const m=sign(s,words(text,col,size),w,x,y,z);m.renderOrder=30;",re.search(r"const cv=document\.createElement\('canvas'\);cv\.width=1024.*?m\.renderOrder=30;",old).group(0))
for a,b in [("moon:11,lampI:2,lampAt:[1.05,-1.1]","moon:16,lampI:4.5,lampAt:[1.05,-1.1]"),("moon:9,lampI:1.5,lampAt:[-1.1,-1.15]","moon:12,lampI:3.2,lampAt:[-1.1,-1.15]"),("lit(0xffd0a0,{transparent:true,depthWrite:false,side:THREE.DoubleSide}),x,y,z);m.castShadow","lit(0xffb040,{transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}),x,y,z);m.renderOrder=20;m.castShadow"),
             ("async function house(){const s=scene(0x070b16,.03","async function house5(){const s=scene(0x070b16,.03"),("stand,house,family","stand,house:house5,family"),("howmuch,end};","howmuch,end:end5};")]:
    if a in h: h=h.replace(a,b)
h=h.replace('const builders={corner',open('body.js').read()[:0]+'const builders={corner',1)
open('episode.html','w').write(h)
