# run after scenes6.py: true-to-life room and adults, new officer, new Bill, stacking money, one continuous living-room act
import re
s=open('episode.html').read()
def r(a,b,n=1):
    global s
    assert a in s,a; s=s.replace(a,b) if n==0 else s.replace(a,b,n)
# window sill at waist height, so a grown-up is not shorter than the window
r("box(s,1.06,1.16,.06,std(0x3a2a22),.75,1.85,-1.47);box(s,.92,1.02,.04,lit(0x9fb8e8),.75,1.85,-1.43);box(s,.04,1.04,.03,std(0x3a2a22),.75,1.85,-1.40);box(s,.94,.04,.03,std(0x3a2a22),.75,1.85,-1.40);",
  "box(s,1.06,1.02,.06,std(0x3a2a22),.75,1.5,-1.47);box(s,.92,.88,.04,lit(0x9fb8e8),.75,1.5,-1.43);box(s,.04,.9,.03,std(0x3a2a22),.75,1.5,-1.40);box(s,.94,.04,.03,std(0x3a2a22),.75,1.5,-1.40);")
r("glow(s,0x9fc0ff,1.7,.75,1.85,-1.3,.28)","glow(s,0x9fc0ff,1.6,.75,1.5,-1.3,.26)")
r("PlaneGeometry(.36,1.4,28,20)","PlaneGeometry(.36,1.28,28,20)");r("x,1.72,-1.32);curtains","x,1.41,-1.32);curtains");r("std(0x9a7b3c),.75,2.46,-1.32)","std(0x9a7b3c),.75,2.07,-1.32)")
r("from=V(.75,2.0,-1.35)","from=V(.75,1.65,-1.35)")
# a police helmet that sits on the head wherever the head is, plus a belt
r("if(post)post(x);};","""if(post){let top=0;for(let j=H-1;j>=0&&!top;j--)for(let i=0;i<W;i++)if(buf[(j*W+i)*4]>128){top=j;break;}
   let sum=0,n=0;for(let j=top;j>top-H*.06;j--)for(let i=0;i<W;i++)if(buf[(j*W+i)*4]>128){sum+=i;n++;}post(x,-w/2+sum/n/W*w,-.2+top/H*h);}};""")
a=s.index("{w:1.6,h:2.2,col,k,post:cap?"); b=s.index("}\n",s.index("L(x,[[-.15,1.665]",a))
s=s[:a]+"""{w:1.6,h:2.2,col,k,post:cap?(x,cx,top)=>{const y=top-.085;
   P(x,[[cx-.115,y],[cx-.115,y+.13,cx-.06,y+.185],[cx,y+.22,cx+.06,y+.185],[cx+.115,y+.13,cx+.115,y]]);L(x,[[cx-.15,y],[cx+.15,y]],[.02,.02]);C(x,[cx,y+.225],.022);
   x.save();x.globalCompositeOperation='destination-out';x.fillRect(cx-.4,top-.77,.8,.028);x.restore();}:null});"""+s[b:]
# Bill: the same male figure as everyone else, seated, hunched, head lowered, eyes lit
r("function dressed(","""function billMan(s){
 const B={Hips:[0,.6,-.05],Neck:[0,1.07,.07],Head:[0,1.12,.11]};
 for(const[S_,d]of[['Left',1],['Right',-1]])Object.assign(B,{[S_+'Arm']:[d*.2,1.02,.03],[S_+'UpLeg']:[d*.095,.58,0],[S_+'Leg']:[d*.19,.57,.4],[S_+'Foot']:[d*.18,.08,.43],[S_+'ToeBase']:[d*.19,.03,.55]});
 let fig;const body=capture(s,sc_=>{const rig=new THREE.Group();for(const[n,p]of Object.entries(B)){const o=new THREE.Bone();o.name=n;o.position.set(...p);rig.add(o);}
  fig=makeLoft('man',rig,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));sc_.add(fig.group);fig.posed=true;fig.nod=.42;
  fig.hold={Left:V(.33,.66,.2),Right:V(-.33,.66,.2)};
  return t=>{rig.getObjectByName('Head').position.y=1.12+Math.sin(t*.8)*.006;fig.update();};},{w:1.3,h:1.7,col:GHOST,k:1});
 const eyes=fig2(s,x=>{for(const d of[-1,1])P(x,[[d*.012,1.17],[d*.068,1.205],[d*.05,1.17]]);},{w:1.3,h:1.7,col:['#ffd2b0','rgba(255,50,10,1)']});
 eyes.m.renderOrder=16;eyes.m.children[0].renderOrder=17;
 let k_=1,op=1;return{paint:t=>body.pose(t),at(x,y,z,k=1){k_=k;body.at(x,y,z,k);eyes.at(x,y,z+.01,k);return this;},
  set op(v){op=v;body.op=v;eyes.op=v*v;}};}
function dressed(""")
s=s.replace("fig2(s,oldMan,{w:1.1,h:1.6,col:GHOST})","billMan(s)")
# indoor grown-ups at true height
for old in ["grown(s,'woman',{k:.8})","grown(s,'woman',{k:.8,cap:true})","grown(s,'woman',{k:.86,cap:true})","grown(s,'man',{k:.76})","grown(s,'man',{k:.82})"]:
    if old in s: s=s.replace(old,old.replace('.86','1').replace('.82','1').replace('.76','1').replace('.8,','1,').replace('.8}','1}'))
# money: falls once, comes to rest, and piles up
a=s.index("const N=NQ(),notes=Array.from({length:34}"); b=s.index("async function doubt()")
s=s[:a]+"""const N=NQ(),piles=[[.32,-.15],[.55,.1],[.2,.22],[-.75,.05],[.5,-.4],[-.6,-.3]],notes=Array.from({length:110},(_,i)=>{const p=i%piles.length;return{m:box(s,.17,.009,.085,std(i%3?0x5a8a5a:0x6fa06a),0,0,0),x:piles[p][0]+(N()-.5)*.07,z:piles[p][1]+(N()-.5)*.05,y:.012+Math.floor(i/piles.length)*.0095,d:i*.028,r:(N()-.5)*.5,p:N()*9};});
 return(t,k,it,g)=>{up(t);a.pose(t,0);const u=t-g.start;for(const n of notes){const q=Math.min(1,Math.max(0,(u-n.d)/1.1)),air=1-q;n.m.visible=u>n.d;n.m.position.set(n.x+Math.sin(air*7+n.p)*.22*air,n.y+(2.2-n.y)*(1-q*q),n.z);n.m.rotation.set(air*6+n.p*air,n.r+air*4,air*2);}
  look(V(.7-k*.4,1.7,4.6-k*.9),V(0,.75,-.4));return s;};}
"""+s[b:]
# one room, one continuous camera, from the family to the officer
r("const builders={","""async function act1(){const s=scene(0x06060c,.028,.34),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-.72,-1.25],moon:9,lampI:3.4});
 const DX=-1.62;box(s,.98,2.08,.05,std(0x2a1c14),DX,1.04,-1.47);box(s,.84,1.98,.04,std(0x6a4a32),DX,.99,-1.44);ball(s,.035,std(0xc0a060),DX+.3,.99,-1.4);
 const dr=dresser(s,1.75,-1.2),c=woodchair(s,.62,.05);
 const mum=await grown(s,'woman',{k:1}),cop=await grown(s,'man',{k:1,cap:true});
 const kids=[['girl',.3,1.02,-.6],['bob',.72,1.12,-.75],['boy',1.08,.95,-.55],['boy',-.6,.8,-.5]].map(([d,x,z,zz])=>[kidFig(s,d,POSE.stand),x,z,zz]);
 const rs=[0,1,2,3,4].map(()=>ring(s,DX,1.35,-1.36));
 const q=cap_(s,'?',1.6,.45,1.45,0,'#ffffff',190);
 return(t,k,it,g)=>{up(t);const I=g.items,u=t-g.start,at=n=>I[n].start-g.start;
  const[fam,knock,drw,pol,chr,nocause]=[at(1),at(2),at(3),at(4),at(5),at(6)];
  mum.pose(t,0);mum.at(-.22,0,-.8);
  kids.forEach(([f,x,z,zz],i)=>{f.pose(t+i);const a=ss(fam+i*.22,fam+.5+i*.22,u),leave=ss(pol,pol+1,u);f.op=a*(1-leave*(i==3?1:.0))*(1-ss(chr,chr+.8,u)*.75);f.at(x+ss(pol,pol+1.4,u)*.22,Math.sin(t*2+i)*.006,zz,z);});
  let hit=0;rs.forEach((r_,i)=>{const a=u-knock-[.25,.63,1.01,1.75,2.1][i];r_.visible=a>0&&a<.7;r_.scale.setScalar(.05+a*.6);r_.material.opacity=Math.max(0,.9-a*1.3);if(a>0&&a<.18)hit=1-a/.18;});
  const m=ss(drw+.1,drw+1.6,u);dr.position.set(1.75-m*.4,0,-1.2+m*.45);dr.rotation.z=Math.sin(u*34)*.022*(m>0&&m<1?1:0);dr.rotation.y=-m*.35;
  const go=ss(pol+.2,pol+2.4,u),walking=go>0&&go<.97;cop.pose(t,walking?1:0,walking?Math.PI/2:.25);cop.op=ss(pol+.1,pol+.6,u);cop.at(-1.9+go*1.15,0,-.15);
  const w=ss(chr+.6,chr+1.1,u),sl=ss(chr+1.8,chr+3.6,u);c.rotation.z=Math.sin(u*13)*.15*w*(1-sl*.8);c.position.set(.62+sl*.12,0,.05+sl*.4);c.rotation.y=-.2-sl*.8;
  q.material.opacity=ss(nocause+.3,nocause+.9,u)*.85;q.visible=u>nocause+.3;
  // camera keys: time, position, target
  const K=[[0,[-.15,1.5,5.6],[-.2,1.05,-.7]],[fam+1.6,[.15,1.5,6.2],[.2,.95,-.7]],[knock+1,[-.9,1.45,5.5],[-1.05,1.05,-1]],[drw+.9,[.9,1.55,5.6],[.85,.9,-.8]],
   [pol+.9,[-.65,1.55,5.8],[-.6,1,-.5]],[pol+2.8,[-.05,1.6,5.6],[0,.95,-.3]],[chr+3.4,[.5,1.7,5.0],[.3,.8,0]],[at(6)+2.6,[.35,1.5,4.3],[.2,.95,-.1]]];
  let i=0;while(i<K.length-2&&u>K[i+1][0])i++;const a=ss(K[i][0],K[i+1][0],u),mix=j=>V(...K[i][j].map((v,n)=>v+(K[i+1][j][n]-v)*a));
  const p=mix(1);p.x+=hit*.02*Math.sin(u*90);p.y+=hit*.016*Math.sin(u*77);look(p,mix(2));return s;};}
const builders={living:act1,""")
open('episode.html','w').write(s)
