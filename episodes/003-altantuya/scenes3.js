// ---- File 003 ----
const leafGeo=new THREE.IcosahedronGeometry(1,1);
function jungleSet(s,n=34){const trunk=std(0x6a5038),ls=[0x2c5a36,0x3a7044,0x4a8450].map(c=>std(c,{flatShading:true}));
 for(let i=0;i<n;i++){const x=(R()<.5?-1:1)*(1.3+R()*5),z=1-R()*13,h=2.2+R()*3.2;cyl(s,.05,.09,h,trunk,x,h/2,z);
  for(let j=0;j<6;j++){const b=mesh(s,leafGeo,ls[j%3],x+(R()-.5)*1.3,h+(R()-.5)*.8,z+(R()-.5));b.scale.set(.45+R()*.35,.2+R()*.2,.45+R()*.3);}}
 for(let i=0;i<150;i++){const x=(R()-.5)*13,z=2-R()*12;if(Math.abs(x)<1&&z>-4)continue;const b=mesh(s,leafGeo,ls[i%3],x,.08,z);b.scale.set(.15+R()*.3,.1+R()*.22,.15+R()*.3);}
 for(let i=0;i<14;i++){const b=mesh(s,leafGeo,ls[i%3],(R()-.5)*9,.6+R()*2.2,-10-R()*3);b.scale.setScalar(.9+R()*.8);}}
async function jungle(){const s=scene(0x091420,.065,.95);floor(s,0x3a3a28);jungleSet(s);
 lamp(s,0x9ab4ff,42,-1.5,5,-1,16);lamp(s,0x8fa8e0,6,1.5,1.5,2,8);
 // police tape
 const c=document.createElement('canvas');c.width=1024;c.height=64;{const x=c.getContext('2d');x.fillStyle='#e8c21a';x.fillRect(0,0,1024,64);x.fillStyle='#111';x.font='600 34px Mo';x.textBaseline='middle';x.fillText('DO NOT CROSS      DILARANG MELINTAS      DO NOT CROSS',20,34);}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const tape=mesh(s,new THREE.PlaneGeometry(3.6,.16),new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}),0,.95,-.4);tape.rotation.z=.04;
 for(const x of[-1.75,1.75])cyl(s,.03,.03,1.1,std(0x3a2f25),x,.55,-.4);
 const boom=lamp(s,0xff9a40,0,0,1.2,-7.5,16),fl=glow(s,0xffb060,7,0,1.3,-7.5,0),dust=snow(s,200);
 return(t,k,it)=>{dust(t*.1);const flash=it.v==='flash',a=u01(it.start,it.stop,t),b=flash&&a>.55?Math.exp(-(a-.55)*9):0;
  boom.intensity=60*b;fl.material.opacity=.85*b;tape.visible=!flash;
  look(V(.25-k*.5,1.7,4.6-k*1.1),V(0,1.25,-3));return s;};}
async function pair(){const s=scene(0x0a0d16,.04,.7);floor(s,0x20222c);
 const a=await dark(s),b=await dark(s);a.g.position.set(-.5,0,0);b.g.position.set(.5,0,-.15);
 glow(s,0x80101a,4,0,1.3,-1.4,.6);lamp(s,0xaabfff,10,0,4,1.5,9);const dust=snow(s,200);
 return(t,k)=>{dust(t*.15);a.pose(0,0);b.pose(1.7,0);look(V(.3-k*.6,1.3,5.3-k*.8),V(0,.75,0));return s;};}
async function woman(){const s=scene(0x080a14,.04,.6);floor(s,0x20222c);
 const p=await guy(s,{kind:'woman',scale:.95});lamp(s,0x9ab4ff,8,-2,3,1,9);const dust=snow(s,250);
 return(t,k)=>{dust(t*.15);p.pose(t,0);look(V(.5-k*.8,1.3,4.9-k*.7),V(0,.66,0));return s;};}
async function family(){const s=scene(0x0b0a12,.035,.6);floor(s,0x2b2430);
 const m=await guy(s,{kind:'woman',scale:.95}),a=await guy(s,{kind:'man',scale:.66}),b=await guy(s,{kind:'woman',scale:.52});a.g.position.set(-.55,0,.15);b.g.position.set(.52,0,.2);
 lamp(s,0xffc890,7,1.6,2.8,1.2,9);const dust=snow(s,200);
 return(t,k)=>{dust(t*.1);[m,a,b].forEach((p,i)=>p.pose(t+i*1.3,0));look(V(-.4+k*.7,1.3,5.3-k*.6),V(0,.6,0));return s;};}
function car(s){const g=new THREE.Group();s.add(g);const body=std(0x1c2a4a,{metalness:.5,roughness:.35}),gl=std(0x0b0e18,{roughness:.15}),tyre=std(0x101014);
 box(g,3.3,.5,1.35,body,0,.58,0);box(g,1.8,.48,1.28,body,-.15,1.04,0);box(g,1.62,.34,1.3,gl,-.15,1.07,0);box(g,.07,.36,1.31,body,-.15,1.07,0);
 for(const x of[-1.1,1.1])for(const z of[-.66,.66]){const w=cyl(g,.3,.3,.2,tyre,x,.3,z);w.rotation.x=Math.PI/2;cyl(g,.13,.13,.22,std(0x8b8f96),x,.3,z).rotation.x=Math.PI/2;}
 for(const z of[-.45,.45]){ball(g,.07,lit(0xfff0c0),1.66,.62,z);ball(g,.06,lit(0xff2a10),-1.66,.62,z);}
 glow(g,0xff2a10,.7,-1.75,.62,.45,.6);glow(g,0xfff0c0,1.1,1.8,.62,.45,.5);return g;}
function hip(s,w,d,h,x,y,z,mat,edge){ // hipped tile roof: four slopes up to a short ridge
 const hw=w/2,hd=d/2,r=Math.max(0,hw-hd),P=[[-hw,0,hd],[hw,0,hd],[hw,0,-hd],[-hw,0,-hd],[-r,h,0],[r,h,0]],F=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4]],pos=[],uv=[];
 for(const f of F)for(const i of f){pos.push(...P[i]);uv.push((P[i][0]+P[i][2])*.6,P[i][1]*1.6);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 mesh(s,g,mat,x,y,z);box(s,w+.04,.09,d+.04,edge,x,y,z);}
function palm(s,x,z,h){const trunk=std(0x5a4a34),leaf=std(0x2f5a38,{flatShading:true,side:THREE.DoubleSide});
 for(let i=0;i<8;i++)cyl(s,.075-i*.004,.085-i*.004,h/8+.02,trunk,x+Math.sin(i*.22)*.05*i/2,h/16+i*h/8,z);
 const tx=x+Math.sin(1.54)*.18;for(let i=0;i<9;i++){const a=i/9*6.283,g=new THREE.Group();s.add(g);g.position.set(tx,h,z);g.rotation.y=a;
  for(let j=0;j<5;j++){const b=mesh(g,new THREE.ConeGeometry(.19-j*.028,.42,4),leaf,.18+j*.3,.14-j*j*.05,0);b.rotation.z=-Math.PI/2-.12-j*.24;b.scale.z=1;b.scale.x=.16;}}}
function gateSet(s){floor(s,0x1b2a1e);
 const wall=std(0xd8d2c2,{roughness:.9}),stone=std(0x6a5c4c),tile=std(0x8a3a24,{roughness:.6,side:THREE.DoubleSide}),trim=std(0x3a2418),grill=std(0x2a2c32,{metalness:.6,roughness:.4}),paving=std(0x3a3a40);
 box(s,3.6,.03,6,paving,-.3,.015,-2.6);
 // main house: two storeys on the right, a low wing on the left
 box(s,3.6,4.3,3,wall,1.9,2.15,-6.2);hip(s,4.6,4,1.25,1.9,4.33,-6.2,tile,trim);
 box(s,2.9,2.5,2.6,wall,-1.4,1.25,-6.5);hip(s,3.6,3.3,.85,-1.5,2.53,-6.5,tile,trim);
 // car porch with its own roof and two pillars
 hip(s,3.3,2.4,.6,-.35,2.45,-4.1,tile,trim);for(const x of[-1.8,1.1]){box(s,.22,2.4,.22,wall,x,1.2,-3.15);box(s,.34,.5,.34,stone,x,.25,-3.15);}
 ball(s,.07,lit(0xffe0a0),-.35,2.3,-4.1);lamp(s,0xffc070,7,-.35,2.1,-3.9,5);
 box(s,.95,2,.06,trim,-.35,1,-4.69);ball(s,.04,std(0xc0a060),-.02,1,-4.63);
 const pane=(x,y,z,w,h,on)=>{box(s,w+.1,h+.1,.05,trim,x,y,z);mesh(s,new THREE.PlaneGeometry(w,h),lit(on?0xffc870:0x10182a),x,y,z+.035);
  for(let i=1;i<6;i++)box(s,.02,h,.02,grill,x-w/2+i*w/6,y,z+.06);box(s,w,.02,.02,grill,x,y,z+.06);if(on)lamp(s,0xffb050,3,x,y,z+.5,3.5);};
 pane(1.95,3.25,-4.68,1.7,.95,true);pane(2.2,1.25,-4.68,1.6,1.05,false);pane(-2,1.3,-5.18,1,.9,false);
 // boundary wall with railings, and the sliding gate standing open
 for(const[x,w]of[[-3.3,3.4],[2.7,4]]){box(s,w,.75,.22,wall,x,.375,-.9);box(s,w,.07,.28,stone,x,.78,-.9);for(let i=0;i<w/.22;i++)box(s,.03,.62,.03,grill,x-w/2+.1+i*.22,1.12,-.9);box(s,w,.04,.04,grill,x,1.45,-.9);}
 for(const x of[-1.45,.6]){box(s,.34,1.75,.34,stone,x,.875,-.9);box(s,.44,.09,.44,trim,x,1.8,-.9);ball(s,.09,lit(0xffd890),x,1.93,-.9);}
 for(let i=0;i<9;i++)box(s,.035,1.3,.03,grill,.85+i*.2,.68,-1.1);for(const y of[.06,.75,1.33])box(s,1.75,.05,.04,grill,1.65,y,-1.1);
 palm(s,-2.9,-2.4,3.6);palm(s,3.5,-2.1,4.4);
 for(let i=0;i<26;i++){const x=(i%2?1:-1)*(1.9+R()*2.2),b=mesh(s,leafGeo,std(0x274a30,{flatShading:true}),x,.12,-1.4-R()*.7);b.scale.set(.2+R()*.22,.16+R()*.2,.2+R()*.2);}
 lamp(s,0xffc070,5,.6,2,-.5,6);lamp(s,0x8fa8e0,14,-3,5,2,16);}
async function gate(){const s=scene(0x070b16,.02,.65);gateSet(s);const p=await guy(s,{kind:'woman',scale:.95});p.g.position.set(-.35,0,0);p.g.rotation.y=Math.PI-.5;const dust=snow(s,150);
 return(t,k)=>{dust(t*.1);p.pose(0,0);look(V(2.2-k*.8,2.1,9.4-k*1.4),V(-.3,.9,-.9));return s;};}
async function carScene(){const s=scene(0x070b16,.025,.65);gateSet(s);const c=car(s);c.scale.setScalar(.8);const dust=snow(s,150);
 return(t,k)=>{dust(t*.1);c.position.set(-.5+5.5*ss(.3,1,k),0,.6);look(V(1.6+k*.8,2.4,10.6-k*.4),V(.2+k*.9,.8,-.5));return s;};}
async function empty_gate(){const s=scene(0x05080f,.03,.55);gateSet(s);const dust=snow(s,150);
 return(t,k)=>{dust(t*.08);look(V(1.5-k*.4,1.8,8-k*1.4),V(-.35,.8,-.9));return s;};}
async function dna(){const s=scene(0x030508,.015,.5);
 const h=new THREE.Group();s.add(h);h.position.set(0,.3,0);const c1=std(0x2a8ac0,{emissive:0x0a3048}),c2=std(0xc07028,{emissive:0x401c04}),bar=std(0x8b8f96);
 for(let i=0;i<34;i++){const a=i*.42,y=i*.14,x=Math.cos(a)*.6,z=Math.sin(a)*.6;ball(h,.1,c1,x,y,z);ball(h,.1,c2,-x,y,-z);if(i%2==0){const r=cyl(h,.025,.025,1.2,bar,0,y,0);r.rotation.z=Math.PI/2;r.rotation.y=-a;}}
 const yes=sign(s,words('DNA MATCH','#ffb050',150),3.1,0,2.7,1.4);lamp(s,0x9fd4ff,16,2,4,3,12);lamp(s,0xffa050,12,-2,1,2,10);
 return(t,k,it)=>{h.rotation.y=t*.55;fin(yes,t,it.start+.4,it.stop);look(V(0,2.8,9-k*.8),V(0,2.5,0));return s;};}
async function court(){const s=scene(0x08070a,.02,.55);floor(s,0x3b2517);box(s,9,8,.2,std(0x4a3a30),0,4,-3.8);
 const stone=std(0xb8a890),wd=std(0x4a2f1e),br=std(0xc0a060);
 for(const x of[-2.1,2.1]){cyl(s,.2,.22,3.8,stone,x,1.9,-3.3);box(s,.6,.18,.6,stone,x,3.86,-3.3);box(s,.6,.2,.6,stone,x,.1,-3.3);}
 box(s,3.2,1.15,.7,wd,0,.575,-2.3);box(s,3.4,.1,.85,std(0x6a4428),0,1.2,-2.3);for(const x of[-1,0,1])box(s,.7,.7,.03,std(0x35130d),x,.6,-1.93);
 // scales of justice
 const g=new THREE.Group();s.add(g);g.position.set(0,1.25,-2.3);cyl(g,.22,.26,.08,br,0,.04,0);cyl(g,.035,.035,1.0,br,0,.55,0);ball(g,.07,br,0,1.08,0);
 const beam=new THREE.Group();g.add(beam);beam.position.y=1.0;box(beam,1.2,.035,.035,br,0,0,0);
 const pans=[-.58,.58].map(x=>{const p=new THREE.Group();g.add(p);for(const d of[-.14,.14]){const c=cyl(p,.006,.006,.46,br,d/2,-.22,0);c.rotation.z=d>0?.31:-.31;}cyl(p,.2,.15,.05,br,0,-.46,0);return{p,x};});
 const signs={};for(const n of['NO MOTIVE','2013 · ACQUITTED','2015 · GUILTY','2026 · CIVILLY LIABLE']){const m=sign(s,words(n,/GUILTY|LIABLE|NO /.test(n)?'#ff6a50':'#ffd9a0',80),n.length>18?2.3:2.8,0,3.15,-2);m.visible=false;signs[n]=m;}
 lamp(s,0xffd8a0,14,-1.2,3.6,0,9,true);lamp(s,0x8fa8e0,6,2.4,2,1,9);
 return(t,k,it)=>{for(const[n,m]of Object.entries(signs)){if(n===it.sign)fin(m,t,it.start+.15,it.stop);else m.visible=false;}
  const tilt=Math.sin(t*1.1)*.09;beam.rotation.z=tilt;pans.forEach(({p,x})=>p.position.set(x*Math.cos(tilt),1.0+x*Math.sin(tilt),0));
  look(V(.35-k*.6,2.1,4.3-k*.7),V(0,2.0,-2.6));return s;};}
async function cell(){const s=scene(0x05060a,.035,.45);floor(s,0x22242a);box(s,7,6,.2,std(0x34384b),0,3,-3);
 const m=await dark(s),m2=await dark(s);
 box(s,1.7,.12,.6,std(0x54402c),-.9,.45,-2.6);box(s,.5,.35,.04,lit(0x8fb0e0),.9,2.5,-2.89);for(const x of[.75,.9,1.05])box(s,.025,.38,.03,std(0x14161c),x,2.5,-2.86);
 const bar=std(0x6f747c,{metalness:.7,roughness:.35});for(let i=0;i<13;i++)cyl(s,.022,.022,3.4,bar,-1.8+i*.3,1.7,.55);for(const y of[.25,2.6])box(s,3.9,.06,.06,bar,0,y,.55);
 const yrs=sign(s,words('40 YEARS','#ffd9a0',140),2.6,0,2.75,.7);lamp(s,0x9ab4ff,12,1.4,3,-1.6,8,true);lamp(s,0xff3018,3,-1.6,1.4,-1,5);
 return(t,k,it)=>{const two=it.v==='two';m.g.position.set(two?-.45:.05,0,-1.2);m2.g.position.set(.5,0,-1.4);m2.g.visible=two;m.pose(0,0);m2.pose(1.7,0);
  if(it.sign)fin(yrs,t,it.start+.4,it.stop);else yrs.visible=false;look(V(-.55+k*.9,1.5,4.6-k*.8),V(0,1.3,-1));return s;};}
async function sub(){const s=scene(0x06364a,.038,1.6);
 const hull=std(0x5a7088,{metalness:.45,roughness:.45}),g=new THREE.Group();s.add(g);
 const body=mesh(g,new THREE.CapsuleGeometry(.5,3.6,12,32),hull,0,0,0);body.rotation.z=Math.PI/2;box(g,.8,.62,.3,hull,.35,.65,0);cyl(g,.025,.025,.5,hull,.5,1.15,0);cyl(g,.02,.02,.35,hull,.3,1.08,0);
 box(g,.45,.06,1.6,hull,-1.8,0,0);box(g,.45,1.3,.06,hull,-1.9,0,0);const prop=new THREE.Group();g.add(prop);prop.position.x=-2.42;for(let i=0;i<5;i++){const b=box(prop,.05,.36,.1,std(0x9a7b3c),0,0,0);b.rotation.x=i*1.2566;b.translateY(.2);}
 const g2=g.clone();s.add(g2);g2.scale.setScalar(.45);
 lamp(s,0x9fd4ff,70,1,4,3,18);lamp(s,0x3080a0,10,-3,-2,1,12);for(let i=0;i<4;i++){const m=glow(s,0x60c0e0,3.5,-2+i*1.4,3.6,-3,.16);m.scale.set(.8,6,1);}
 const n=350,pos=new Float32Array(n*3),geo=new THREE.BufferGeometry(),seed=Array.from({length:n},()=>[R(),R(),R()]);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const bub=new THREE.Points(geo,new THREE.PointsMaterial({map:tex,color:0x9fd4ff,size:.05,transparent:true,opacity:.7,depthWrite:false}));bub.frustumCulled=false;s.add(bub);
 return(t,k,it)=>{seed.forEach(([x,y,z],i)=>{pos[i*3]=(x-.5)*9;pos[i*3+1]=((y+t*.03)%1)*7-2.5;pos[i*3+2]=(z-.5)*7;});geo.attributes.position.needsUpdate=true;
  const x=-.5+.9*k;g.position.set(x,1.2+Math.sin(t*.7)*.05,0);g.rotation.y=-.45;g2.position.set(x-.7,-.1,-2.4);g2.rotation.y=-.45;prop.rotation.x=t*5;
  look(V(0,1.6,16-k*1.2),V(0,.6,0));return s;};}
async function end(){const s=scene(0x091420,.072,.85);floor(s,0x3a3a28);jungleSet(s);
 const p=await guy(s,{kind:'woman',scale:.95});p.g.position.set(0,0,-1.6);lamp(s,0x9ab4ff,32,-1.5,5,-1,16);const dust=snow(s,250);
 return(t,k)=>{dust(t*.1);p.pose(t,0);look(V(.2-k*.3,1.5,3.2+k*1.6),V(0,1.05,-1.6));return s;};}
const fin=(o,t,a,b)=>{const v=ss(a,a+.45,t)*(1-ss(b-.4,b,t));o.material.opacity=v;o.visible=v>.001;};
const builders={jungle,pair,woman,family,gate,car:carScene,empty_gate,dna,court,cell,sub,end};
