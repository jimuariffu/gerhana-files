// ---- File 005: Enfield ----
function kid(s,strokes,{dim=false,k=.034,size=.76,aura=true}={}){const g=new THREE.Group();s.add(g);
 const geo=oneBody(strokes,.0085,k);
 const body=new THREE.ShaderMaterial({transparent:true,uniforms:{d_:{value:dim?1:0}},
  vertexShader:'varying vec3 n,p;void main(){n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);p=-mv.xyz;gl_Position=projectionMatrix*mv;}',
  fragmentShader:'uniform float d_;varying vec3 n,p;void main(){vec3 N=normalize(n),V=normalize(p);float f=clamp(abs(dot(N,V)),0.,1.);float d=max(dot(N,normalize(vec3(.35,.75,.55))),0.);vec3 c=vec3(.5,.11,.001)+vec3(.46,.17,.004)*d+vec3(.55,.3,.04)*pow(1.-f,2.2);if(d_>.5)c=vec3(.008,.002,.003)+vec3(.16,.012,.008)*pow(1.-f,2.5);gl_FragColor=vec4(c,1.);}'});
 const me=new THREE.Mesh(geo,body);me.renderOrder=10;me.frustumCulled=false;g.add(me);
 for(let i=0;i<12;i++){const a=Math.pow(1-(i+1)/13,2.1)*(dim?.45:1);const h=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.BackSide,blending:THREE.CustomBlending,blendEquation:THREE.MaxEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,
   uniforms:{g:{value:(i+1)*.0066},c:{value:new THREE.Color().setRGB(a*1.5,a*(dim?.12:.55),a*.02)}},vertexShader:'uniform float g;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normalize(normal)*g,1.);}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
  const c=new THREE.Mesh(geo,h);c.renderOrder=9;c.frustumCulled=false;g.add(c);}
 g.scale.setScalar(size);if(aura){const a=glow(g,dim?0x801000:0xff8a00,1.9,0,.6,.05,.16);a.renderOrder=11;a.material.depthTest=false;a.material.fog=false;}
 return g;}
const mir=(a)=>a.map(([p,r])=>[p.map(([x,y,z])=>[x,y,-z]),r]);
// poses: strokes of [points, radii]; origin at the floor under the hips
const head_=(x,y)=>[[[x,y,0],[x,y+.03,0]],[.108,.108]];
const STAND=[head_(0,1.06),[[[0,.97,0],[0,.9,0]],[.04,.045]],[[[0,.9,0],[0,.74,0],[0,.6,0]],[.1,.08,.095]],[[[0,.62,0],[0,.46,0],[0,.32,0]],[.09,.11,.135]],
 ...[-1,1].flatMap(d=>[[[[d*.06,.4,0],[d*.065,.22,0],[d*.07,.04,0]],[.052,.04,.028]],[[[d*.07,.035,0],[d*.085,.02,.07]],[.03,.022]],[[[d*.1,.87,0],[d*.22,.71,0],[d*.28,.55,0],[d*.31,.46,0]],[.045,.031,.022,.019]]]),
 [[[0,1.14,-.04],[-.09,1.07,-.05],[-.12,.93,-.04],[-.13,.82,-.02]],[.06,.065,.045,.008]],[[[0,1.14,-.04],[.09,1.07,-.05],[.12,.93,-.04],[.13,.82,-.02]],[.06,.065,.045,.008]],[[[0,1.1,-.07],[0,.95,-.09],[0,.8,-.08]],[.085,.075,.02]]];
// side view sitting, facing +x; seat height .42
const leg=z=>[[[[0,.45,z],[.17,.47,z],[.34,.47,z]],[.08,.062,.048]],[[[.34,.47,z],[.36,.27,z],[.37,.06,z]],[.046,.036,.027]],[[[.37,.045,z],[.47,.03,z]],[.032,.022]]];
const arm=z=>[[[[0,.8,z],[.03,.64,z*1.15],[.07,.55,z*1.1]],[.045,.032,.027]],[[[.07,.55,z*1.1],[.18,.53,z*.8],[.27,.53,z*.5]],[.027,.022,.02]]];
const SIT=[head_(.04,.99),[[[.03,.9,0],[.01,.82,0]],[.04,.046]],[[[.01,.82,0],[-.04,.66,0],[-.02,.48,0]],[.098,.082,.11]],...leg(.085),...leg(-.085),...arm(.11),...arm(-.11),
 [[[.03,1.08,0],[-.08,1.03,0],[-.1,.9,0],[-.14,.72,0]],[.08,.082,.058,.008]]];
const OLD=[head_(.08,.99),[[[.05,.9,0],[-.01,.82,0]],[.05,.06]],[[[-.01,.82,0],[-.08,.66,0],[-.02,.48,0]],[.15,.125,.13]],...leg(.1),...leg(-.1),...arm(.15),...arm(-.15)];
const FLOAT=[
 [[[-.38,.18,-.08],[-.45,.03,-.11],[-.48,-.12,-.12]],[.05,.034,.028]],[[[-.48,-.12,-.12],[-.46,-.37,-.12],[-.46,-.47,-.12]],[.029,.02,.012]],
 [[[.07,.16,-.09],[.21,.31,-.11],[.35,.38,-.11]],[.09,.066,.046]],[[[.35,.38,-.11],[.44,.22,-.11],[.5,.05,-.11]],[.047,.038,.026]],[[[.5,.05,-.11],[.57,0,-.11],[.64,-.03,-.11]],[.03,.027,.018]],
 [[[.08,.14,0],[-.08,.23,0],[-.24,.25,0],[-.39,.17,0]],[.11,.082,.112,.084]],[[[-.39,.17,0],[-.48,.12,0],[-.58,.08,0]],[.05,.042,.05]],[[[-.6,.072,0],[-.625,.082,0]],[.11,.108]],
 [[[-.59,.06,.02],[-.66,0,.02],[-.68,-.13,.02],[-.7,-.27,.02],[-.66,-.4,.02]],[.08,.082,.06,.04,.006]],[[[-.62,.03,.05],[-.6,-.1,.06],[-.615,-.22,.06],[-.58,-.31,.06]],[.06,.045,.028,.005]],
 [[[-.14,.23,.01],[.03,.16,.01],[.17,.08,.02],[.29,0,.03]],[.092,.122,.115,.1]],[[[.04,.1,.02],[.1,-.03,.03],[.09,-.15,.03],[.13,-.24,.03]],[.09,.06,.03,.004]],
 [[[.07,.13,.09],[.25,.04,.11],[.41,-.08,.12]],[.096,.07,.048]],[[[.41,-.08,.12],[.41,-.27,.12],[.37,-.45,.12]],[.049,.04,.026]],[[[.37,-.45,.12],[.4,-.52,.12],[.47,-.58,.12]],[.03,.027,.017]],
 [[[-.39,.17,.12],[-.37,.01,.17],[-.31,-.13,.18]],[.045,.034,.029]],[[[-.31,-.13,.18],[-.27,-.28,.18],[-.23,-.48,.18]],[.03,.024,.016]]];

const NQ=()=>{let q=11;return()=>(q=(q*48271)%2147483647)/2147483647;};
const tx=(w,h,d,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;d(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t;};
const ph=o=>new THREE.MeshStandardMaterial(o);
const paperTx=(base,flower)=>{const N=NQ();return tx(512,512,x=>{x.fillStyle=base;x.fillRect(0,0,512,512);for(let i=0;i<8;i++){x.fillStyle='rgba(40,38,28,.35)';x.fillRect(i*64,0,18,512);}
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){const px=i*64+42,py=j*64+(i%2)*32+16;x.fillStyle=flower;for(let k=0;k<5;k++){x.beginPath();x.arc(px+Math.cos(k*1.256)*7,py+Math.sin(k*1.256)*7,5,0,7);x.fill();}x.fillStyle='#b59a6a';x.beginPath();x.arc(px,py,3.5,0,7);x.fill();}
 for(let i=0;i<90;i++){const px=N()*512,py=N()*512,r=10+N()*60,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(30,22,10,.22)');g.addColorStop(1,'rgba(30,22,10,0)');x.fillStyle=g;x.fillRect(px-r,py-r,2*r,2*r);}},3,2);};
// the shared dressed room: planks, wallpaper, rug, window with curtains, moonlight, dust, lamp
function dressed(s,{base='#6b6a55',flower='#8a6a52',lampAt=[.25,-1.2],moon=7,win=true,lampI=3}={}){const N=NQ();
 const planks=tx(512,512,x=>{for(let i=0;i<8;i++){x.fillStyle=`hsl(${22+N()*8},${38+N()*12}%,${17+N()*9}%)`;x.fillRect(i*64,0,64,512);x.fillStyle='#140b06';x.fillRect(i*64,0,3,512);x.fillRect(i*64,N()*512,64,3);
  for(let j=0;j<26;j++){x.strokeStyle=`rgba(0,0,0,${.06+N()*.16})`;x.lineWidth=1+N()*2;const px=i*64+N()*64;x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+N()*14-7,170,px+N()*14-7,340,px,512);x.stroke();}}},3,3);
 const f=mesh(s,new THREE.PlaneGeometry(14,14),ph({map:planks,bumpMap:planks,bumpScale:2,roughness:.38,metalness:.05}),0,0,0);f.rotation.x=-Math.PI/2;
 const paper=paperTx(base,flower);mesh(s,new THREE.BoxGeometry(8,4.6,.2),ph({map:paper,bumpMap:paper,bumpScale:1,roughness:.92}),0,2.3,-1.6);
 box(s,8,.16,.08,std(0x54402c),0,.08,-1.47);box(s,8,.07,.06,std(0x54402c),0,1.05,-1.48);
 const rug=tx(512,320,x=>{x.fillStyle='#4a1e22';x.fillRect(0,0,512,320);for(const[i,c]of[[14,'#a8844e'],[30,'#2a1214'],[46,'#8a5a3c']]){x.strokeStyle=c;x.lineWidth=9;x.strokeRect(i,i,512-2*i,320-2*i);}
  x.translate(256,160);for(let r=110;r>10;r-=22){x.strokeStyle=r%44?'#a8844e':'#6a2a30';x.lineWidth=7;x.beginPath();x.moveTo(0,-r);x.lineTo(r*1.6,0);x.lineTo(0,r);x.lineTo(-r*1.6,0);x.closePath();x.stroke();}});
 const rg=mesh(s,new THREE.PlaneGeometry(2.3,1.45),ph({map:rug,roughness:1,bumpMap:plasterTex,bumpScale:4}),.25,.006,.45);rg.rotation.x=-Math.PI/2;
 const curtains=[];
 if(win){box(s,1.06,1.16,.06,std(0x3a2a22),.75,1.85,-1.47);box(s,.92,1.02,.04,lit(0x9fb8e8),.75,1.85,-1.43);box(s,.04,1.04,.03,std(0x3a2a22),.75,1.85,-1.40);box(s,.94,.04,.03,std(0x3a2a22),.75,1.85,-1.40);
  glow(s,0x9fc0ff,1.7,.75,1.85,-1.3,.28);
  for(const[x,dir]of[[.14,1],[1.36,-1]]){const g=new THREE.PlaneGeometry(.36,1.4,28,20),b_=g.attributes.position.array.slice();mesh(s,g,ph({color:0x7a2f35,roughness:.9,side:THREE.DoubleSide}),x,1.72,-1.32);curtains.push({g,b_,dir});}
  cyl(s,.015,.015,1.6,std(0x9a7b3c),.75,2.46,-1.32).rotation.z=Math.PI/2;}
 const[lx,lz]=lampAt;box(s,.4,.5,.36,std(0x6a4428),lx,.25,lz);cyl(s,.03,.07,.2,std(0x9a7b3c),lx,.6,lz);
 const shade=cyl(s,.1,.18,.2,lit(0xffc27a),lx,.8,lz,true);shade.material.side=THREE.DoubleSide;glow(s,0xffa650,1.1,lx,.8,lz+.1,.5);const lampL=lamp(s,0xff9c48,lampI,lx,.86,lz+.15,4,true);
 const sp=new THREE.SpotLight(0x9fc0ff,moon,9,.5,.6,1.2);sp.position.set(1.25,2.7,-1.25);sp.target.position.set(-.35,0,.65);sp.castShadow=true;sp.shadow.mapSize.set(1024,1024);sp.shadow.bias=-.001;s.add(sp,sp.target);
 const beam=tx(64,256,x=>{const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,256);x.globalCompositeOperation='destination-in';const h=x.createLinearGradient(0,0,64,0);h.addColorStop(0,'rgba(0,0,0,0)');h.addColorStop(.5,'#000');h.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=h;x.fillRect(0,0,64,256);});
 const from=V(.75,2.0,-1.35),to=V(-.35,0,.65),dir=to.clone().sub(from),len=dir.length();
 if(win)for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.55+i*.06,len),new THREE.MeshBasicMaterial({map:beam,color:0x8fb0ff,transparent:true,opacity:.045,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  m.position.copy(from).addScaledVector(dir,.5);m.quaternion.setFromUnitVectors(V(0,-1,0),dir.clone().normalize());m.rotateY(i*.45-1.35);m.position.x+=(i-3)*.06;s.add(m);}
 const P=Array.from({length:130},()=>[N(),(N()-.5)*.6,(N()-.5)*.6,N()]),a=new Float32Array(390),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));
 const pts=new THREE.Points(g,new THREE.PointsMaterial({map:tex,color:0xcfe0ff,size:.028,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));pts.frustumCulled=false;s.add(pts);
 return t=>{for(const{g,b_,dir}of curtains){const p=g.attributes.position.array;for(let i=0;i<p.length;i+=3){const h=(.7-b_[i+1])/1.4;p[i+2]=Math.sin(b_[i]*48)*.035+Math.sin(t*1.7+b_[i+1]*3)*.09*h;p[i]=b_[i]+dir*h*h*(.08+.06*Math.sin(t*1.1));}g.attributes.position.needsUpdate=true;g.computeVertexNormals();}
  P.forEach(([u,dx,dz,w],i)=>{const k=(u+t*(.006+w*.012))%1;a[i*3]=from.x+dir.x*k+dx*(.4+k)+Math.sin(t*.6+i)*.03;a[i*3+1]=from.y+dir.y*k+Math.sin(t*.4+i*2)*.04;a[i*3+2]=from.z+dir.z*k+dz*(.4+k);});g.attributes.position.needsUpdate=true;
  lampL.intensity=lampI*(1-.55*(Math.sin(t*23)*Math.sin(t*7.3)>.55?1:0));};}
const bed_=(s,x=-.75,z=-.85)=>{const g=new THREE.Group();s.add(g);g.position.set(x,0,z);box(g,1.7,.3,.95,std(0x54402c),0,.22,0);box(g,1.65,.2,.9,std(0x9aa0b8),0,.47,0);box(g,.45,.15,.65,std(0xd4d8e6),-.58,.63,0);box(g,.1,.95,.98,std(0x54402c),-.9,.48,0);return g;};
const posters=s=>{const art=(a,b)=>tx(128,176,x=>{x.fillStyle=a;x.fillRect(0,0,128,176);x.fillStyle=b;x.beginPath();x.arc(64,70,34,0,7);x.fill();x.fillRect(18,130,92,10);x.fillRect(30,150,68,6);});
 for(const[x,y,a,b,r]of[[-1.15,1.75,'#c9b48a','#8a3a30',.04],[-.6,1.9,'#7a8a9a','#e0d0a0',-.05]]){const p=mesh(s,new THREE.PlaneGeometry(.36,.5),ph({map:art(a,b),roughness:1}),x,y,-1.47);p.rotation.z=r;}};
const teddy=(s,x,z)=>{const g=new THREE.Group();s.add(g);const fur=ph({color:0x8a6038,roughness:1,bumpMap:plasterTex,bumpScale:6});ball(g,.11,fur,0,.12,0);ball(g,.075,fur,0,.28,0);for(const d of[-.055,.055]){ball(g,.028,fur,d,.345,0);ball(g,.04,fur,d*1.8,.16,.03);ball(g,.046,fur,d*1.4,.04,.08);}g.position.set(x,0,z);g.rotation.y=-.5;return g;};
const armchair=(s,x,z,ry=0)=>{const g=new THREE.Group();s.add(g);g.position.set(x,0,z);g.rotation.y=ry;const m=ph({color:0x4e6a4a,roughness:.95,bumpMap:plasterTex,bumpScale:5});box(g,.7,.22,.66,m,0,.28,0);box(g,.58,.12,.56,m,0,.43,.04);box(g,.7,.82,.18,m,0,.7,-.32);for(const d of[-.4,.4])box(g,.16,.42,.72,m,d,.42,0);for(const d of[-.3,.3])for(const e of[-.25,.25])cyl(g,.03,.02,.18,std(0x3a2418),d,.09,e);return g;};
const woodchair=(s,x,z)=>{const g=new THREE.Group();s.add(g);g.position.set(x,0,z);const w=std(0x8a5a30);box(g,.46,.05,.44,w,0,.44,0);for(const a of[-.2,.2]){for(const b of[-.19,.19])box(g,.045,.44,.045,w,a,.22,b);box(g,.045,.55,.045,w,a,.73,-.19);}box(g,.44,.09,.035,w,0,.9,-.19);box(g,.44,.06,.035,w,0,.7,-.19);return g;};
const dresser=(s,x,z)=>{const g=new THREE.Group();s.add(g);g.position.set(x,0,z);box(g,.82,.92,.4,std(0x6a4428),0,.48,0);for(const y of[.24,.5,.76]){box(g,.72,.2,.03,std(0x54402c),0,y,.21);for(const d of[-.18,.18])ball(g,.025,std(0xc0a060),d,y,.24);}return g;};
const cap_=(s,text,w,x,y,z,col='#ffd9a0',size=88)=>{const m=sign(s,words(text,col,size),w,x,y,z);m.renderOrder=30;m.material.depthTest=false;m.material.fog=false;m.visible=false;return m;};
const ring=(s,x,y,z)=>{const m=mesh(s,new THREE.RingGeometry(.9,1,48),lit(0xffb040,{transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false}),x,y,z);m.renderOrder=20;m.castShadow=false;return m;};

// downstairs corner: the armchair and the old man who is not quite there
async function corner(){const s=scene(0x040305,.06,.14),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',win:false,lampAt:[-.75,-.9],moon:5,lampI:2.4});
 armchair(s,.05,-.8,.5);const old=kid(s,OLD,{dim:true,size:.9});old.position.set(.0,.02,-.72);old.rotation.y=-1.05;
 const sg=cap_(s,'RECONSTRUCTION',1.5,0,2.02,-.9,'#c8c0b4',70);
 return(t,k,it,g)=>{up(t);old.visible=g.start<2||k>.15;old.position.y=.02+Math.sin(t*.8)*.008;sg.visible=!!it.sign;const a=g.start<2?k:1-k;look(V(.9-a*.5,1.25,3.9-a*.9),V(-.08,.98,-.8));return s;};}
async function corner2(){const s=scene(0x040305,.05,.18),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',win:true,lampAt:[-.8,-1],moon:8,lampI:1.6});
 armchair(s,-.05,-.55,-.15);return(t,k)=>{up(t);look(V(-1.3+k*.6,1.9,3.5-k*.4),V(0,.75,-.7));return s;};}
async function stand(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:12,lampI:1.2,lampAt:[-1,-1.2]});posters(s);
 const j=kid(s,STAND,{size:.86});j.position.set(0,0,-.4);
 return(t,k)=>{up(t);j.position.y=.005*Math.sin(t*1.6);look(V(.15,1.15-k*.1,4.4-k*1.5),V(0,.68+k*.08,-.4));return s;};}
// a 1970s London council terrace
function terrace(s){floor(s,0x14161c,30,30);const brick=tx(256,256,x=>{x.fillStyle='#3a2520';x.fillRect(0,0,256,256);const N=NQ();for(let j=0;j<16;j++)for(let i=-1;i<8;i++){x.fillStyle=`hsl(${10+N()*10},${35+N()*15}%,${22+N()*10}%)`;x.fillRect(i*34+(j%2)*17,j*16,31,13);}},5,3);
 mesh(s,new THREE.BoxGeometry(5.4,2.5,1),ph({map:brick,bumpMap:brick,bumpScale:2,roughness:.95}),0,1.25,-2.4);box(s,5.7,.12,1.25,std(0x22242c),0,2.55,-2.35);const roof=box(s,5.7,.7,.9,std(0x2c2f3a),0,2.9,-2.7);roof.rotation.x=-.35;
 for(const x of[-1.9,.2,2.2])box(s,.22,.6,.22,std(0x5a352a),x,3.35,-2.8);const w=[];
 for(const[x,y]of[[-1.75,1.75],[-.45,1.75],[.85,1.75],[2.05,1.75],[-1.75,.75],[.85,.75],[2.05,.75]]){box(s,.68,.58,.05,std(0xd8d2c2),x,y,-1.9);const m=mesh(s,new THREE.PlaneGeometry(.58,.48),lit(0x10182a),x,y,-1.87);box(s,.025,.48,.02,std(0xd8d2c2),x,y,-1.86);w.push(m);}
 box(s,.56,1.12,.05,std(0x2a4a5a),-.45,.56,-1.89);ball(s,.028,std(0xc0a060),-.25,.56,-1.85);box(s,.7,.06,.35,std(0x6a6a70),-.45,1.2,-1.75);
 for(let i=0;i<24;i++)box(s,.04,.34,.04,std(0x3a3f4a),-2.6+i*.225,.17,-.75);box(s,5.4,.04,.04,std(0x3a3f4a),0,.3,-.75);
 cyl(s,.025,.035,2.2,std(0x2a2c32),1.55,1.1,-.6);ball(s,.09,lit(0xffd890),1.55,2.24,-.6);glow(s,0xffb050,1.4,1.55,2.24,-.55,.6);lamp(s,0xffb050,7,1.55,2.15,-.3,6,true);lamp(s,0x8fa8e0,12,-3,5,3,18);
 return{lit(i,c=0xffc46a){w[i].material.color.set(c);}};}
async function house5(){const s=scene(0x070b16,.03,.55),h=terrace(s);h.lit(1);h.lit(5);const dust=snow(s,220);
 return(t,k)=>{dust(t*.2);look(V(1.6-k*1.1,1.5+k*.1,8.2-k*2.2),V(-.1,1.5,-2));return s;};}
async function family(){const s=scene(0x07070f,.035,.4),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[1.05,-1.15],lampI:3.5});
 const mum=await guy(s,{kind:'woman',scale:.78});mum.g.position.set(-.55,0,-.6);
 const ks=[[-.15,.62],[.17,.52],[.45,.58],[-.85,.48]].map(([x,z])=>{const c=kid(s,STAND,{size:z,aura:false});c.position.set(x,0,-.35);return c;});
 return(t,k)=>{up(t);mum.pose(t,0);look(V(-.8+k*.9,1.3,4.3-k*.5),V(-.15,.72,-.5));return s;};}
async function knocks(){const s=scene(0x04050b,.05,.18),up=dressed(s,{moon:12,lampI:3.2,lampAt:[-1.1,-1.15],base:'#4e5a60',flower:'#6a6a72'});
 box(s,.8,1.75,.04,std(0x3a2a22),-.3,.9,-1.47);box(s,.66,1.6,.03,std(0x54402c),-.3,.86,-1.44);ball(s,.035,std(0xc0a060),-.06,.86,-1.4);
 const rs=[0,1,2,3,4].map(()=>ring(s,-.3,1.25,-1.38)),times=[.25,.63,1.01,1.75,2.1];
 return(t,k,it,g)=>{up(t);const u=t-g.start;let hit=0;rs.forEach((r,i)=>{const a=u-times[i];r.visible=a>0&&a<.7;r.scale.setScalar(.05+a*.65);r.material.opacity=Math.max(0,.9-a*1.3);if(a>0&&a<.18)hit=1-a/.18;});
  look(V(.5+hit*.025*Math.sin(u*90),1.35+hit*.02*Math.sin(u*77),3.9-k*.6),V(-.15,1.1,-1));return s;};}
async function drawers(){const s=scene(0x04050b,.045,.2),up=dressed(s,{moon:16,lampI:4.5,lampAt:[1.05,-1.1],base:'#4e5a60',flower:'#6a6a72'});bed_(s,-1.25,-.85);
 const d=dresser(s,.55,-.95);const dustg=snow(s,60);
 return(t,k,it,g)=>{up(t);const u=t-g.start,m=ss(.25,1.9,u);d.position.x=.55-m*.75;d.position.z=-.95+m*.45;d.rotation.z=Math.sin(u*34)*.025*(m>0&&m<1?1:0);d.rotation.y=m*.25;look(V(1.1,1.5,3.9-k*.5),V(-.05,.65,-.7));return s;};}
async function police_(){const s=scene(0x070b16,.03,.5),h=terrace(s);h.lit(1);h.lit(5);h.lit(2);
 const c=police(s);c.g.traverse(o=>{const m=o.material;if(o.isMesh&&m&&m.color){const h=m.color.getHex();if(h===0x14161c){o.material=m.clone();o.material.color.set(0x2f5fa8);}if(h===0xff2010){o.material=lit(0x2050ff);}}});
 const fl=c.flash;c.flash=t=>{fl(t);c.g.traverse(o=>{const m=o.material;if(o.isMesh&&m&&m.isMeshBasicMaterial&&m.color.r>m.color.b&&m.color.g<.05)m.color.setRGB(0,0,m.color.r);});c.g.traverse(o=>{if(o.isLight&&o.color.getHex()===0xff2010)o.color.set(0x2050ff);if(o.isSprite&&o.material.color.getHex()===0xff2010)o.material.color.set(0x2050ff);});};c.g.scale.setScalar(.62);c.g.position.set(-.15,0,.5);c.g.rotation.y=.2;
 return(t,k)=>{c.flash(t);look(V(1-k*.9,1.8,7.6-k*1.4),V(-.05,1.05,-1));return s;};}
async function chair(){const s=scene(0x06060c,.04,.25),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-.85,-1.1],moon:8,lampI:3});
 const c=woodchair(s,.45,-.55);const p=await guy(s,{kind:'woman',scale:.8});p.g.position.set(-.85,0,-.45);p.g.rotation.y=.9;
 return(t,k,it,g)=>{up(t);p.pose(t,0);const u=t-g.start,w=ss(.9,1.4,u),m=ss(2.2,4.6,u);c.rotation.z=Math.sin(u*11)*.11*w*(1-m*.6);c.position.set(.45-m*.62,0,-.55+m*.35);c.rotation.y=m*.5;look(V(.35,1.5,4.3-k*.7),V(-.15,.68,-.55));return s;};}
async function officer(){const s=scene(0x06060c,.04,.22),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-1.05,-1.1],moon:10,lampI:2});
 const c=woodchair(s,.35,-.4);c.rotation.y=.6;const p=await guy(s,{kind:'woman',scale:.86});p.g.position.set(-.4,0,-.5);p.g.rotation.y=.55;
 const q=cap_(s,'?',1.9,.35,1.35,-.4,'#ffffff',200);
 return(t,k)=>{up(t);p.pose(t,0);q.visible=true;q.material.opacity=ss(.25,.6,k)*.85;look(V(.9-k*.4,1.35,3.5-k*.5),V(0,.85,-.45));return s;};}
const reel=(s,x,y,z)=>{const g=new THREE.Group();s.add(g);g.position.set(x,y,z);cyl(g,.2,.2,.04,std(0x9aa0a8,{metalness:.7,roughness:.35}),0,0,0).rotation.x=Math.PI/2;for(let i=0;i<3;i++){const a=i*2.094;cyl(g,.052,.052,.05,std(0x14161a),Math.cos(a)*.11,Math.sin(a)*.11,0).rotation.x=Math.PI/2;}cyl(g,.035,.035,.07,std(0xc0a060),0,0,0).rotation.x=Math.PI/2;return g;};
const recorder=(s,x,y,z)=>{const g=new THREE.Group();s.add(g);g.position.set(x,y,z);box(g,1.06,.62,.2,std(0x3a3d46),0,0,0);box(g,.98,.54,.02,std(0x6a6e78,{metalness:.5,roughness:.4}),0,0,.11);const a=reel(g,-.25,.07,.14),b=reel(g,.25,.07,.14);for(let i=0;i<5;i++)box(g,.1,.06,.05,std(0x101216),-.24+i*.12,-.22,.13);
 return t=>{a.rotation.z=-t*2.4;b.rotation.z=-t*2.4;};};
async function pair(){const s=scene(0x06060c,.04,.28),up=dressed(s,{base:'#55604e',flower:'#8a6a52',lampAt:[1.1,-1.15],moon:7,lampI:3});
 const a=await guy(s,{scale:.74}),b=await guy(s,{scale:.76});a.g.position.set(-.55,0,-.5);b.g.position.set(.4,0,-.6);a.g.rotation.y=.35;b.g.rotation.y=-.35;
 const na=cap_(s,'MAURICE GROSSE',1.25,-.45,1.62,-.4,'#ffd9a0',96),nb=cap_(s,'GUY LYON PLAYFAIR',1.35,.35,1.86,-.4,'#ffd9a0',88);
 return(t,k,it,g)=>{up(t);a.pose(t,0);b.pose(t+1.3,0);const u=t-g.start;fin(na,t,g.start+3.2,g.stop+1);fin(nb,t,g.start+4.6,g.stop+1);look(V(.3-k*.5,1.35,4.9-k*.7),V(-.08,.95,-.5));return s;};}
async function thrown(){const s=scene(0x05050c,.045,.25),up=dressed(s,{moon:12,lampI:2.5,lampAt:[1,-1.15]});bed_(s,-1,-.9);posters(s);
 const N=NQ(),things=Array.from({length:9},(_,i)=>{const c=[0xb03a34,0x2f6a90,0xc09a40,0x6a7a3a][i%4];const m=i%3===0?ball(s,.08,ph({color:c,roughness:.4}),0,0,0):box(s,i%3===1?.2:.12,i%3===1?.04:.12,.14,ph({color:c,roughness:.5}),0,0,0);return{m,d:i*.16,y:.5+N()*1.2,z:-1+N()*1.6,dir:i%2?1:-1};});
 const e=teddy(s,0,0);
 return(t,k,it,g)=>{up(t);const u=t-g.start;for(const o of things){const a=(u*.9-o.d+3)%1.9/1.9;o.m.position.set(o.dir*(-1.6+a*3.2),o.y+Math.sin(a*3.14)*.5,o.z);o.m.rotation.set(t*6+o.d,t*5,t*4);}
  const a=Math.min(1,u/2.4);e.position.set(1.2-a*2,.25+Math.sin(a*3.14)*1.1,.3);e.rotation.z=a*6;look(V(.15,1.45,4.6-k*.5),V(0,1,-.6));return s;};}
async function float(){const s=scene(0x05060c,.035,.22),up=dressed(s,{moon:7});bed_(s);posters(s);teddy(s,.82,.1);
 const f=kid(s,FLOAT,{aura:false});const a=glow(s,0xff8a00,1.8,-.5,1.15,-.4,.2);a.material.fog=false;lamp(s,0xff9a20,2.4,-.4,1.3,0,4);
 const toys=[[-1.15,.78,.25,0xb03a34],[.55,1.15,.05,0x2f6a90],[-.8,.85,.1,0xc09a40]].map(([x,y,z,c])=>({b:box(s,.13,.13,.13,ph({color:c,roughness:.5}),x,y,z),y}));
 const flash=mesh(s,new THREE.PlaneGeometry(12,16),lit(0xffffff,{transparent:true,depthWrite:false,depthTest:false,fog:false}),0,1.4,1.2);flash.renderOrder=50;
 return(t,k,it,g)=>{up(t);const u=t-g.start;f.position.set(-.48,1.12+Math.sin(t*1.3)*.035+.14*ss(0,1,k),-.5);f.rotation.z=Math.sin(t*.8)*.03;
  toys.forEach(({b,y},i)=>{b.position.y=y+Math.sin(t*.9+i*2)*.07;b.rotation.set(t*.4+i,t*.3,i);});
  const fl=u>1.7&&u<2.15?1-(u-1.7)/.45:0;flash.visible=fl>0;flash.material.opacity=fl*.85;look(V(1.0-k*.9,1.55-k*.15,5.1-k*1.1),V(-.22,1.15,-.7));return s;};}
async function sitting(s,x,z,ry,size=.78,y=0){const j=kid(s,SIT,{size});j.position.set(x,y,z);j.rotation.y=ry;return j;}
async function voice(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:9,lampI:1.4,lampAt:[.3,-1.2]});bed_(s);
 await sitting(s,-.6,-.5,-.75,.78,.27);
 return(t,k)=>{up(t);look(V(-.2,1.3,3.9-k*1.3),V(-.5,.85,-.6));return s;};}
async function shadow_(){const s=scene(0x030308,.06,.14),up=dressed(s,{moon:12,lampI:1,lampAt:[1.1,-1.2],base:'#3e4450',flower:'#5a4a52'});bed_(s);
 await sitting(s,-.35,-.35,-1.1,.72,.3);const old=kid(s,STAND,{dim:true,size:1.65,k:.07});old.position.set(-.5,0,-1.25);const sg=cap_(s,'BILL',1.6,.15,2.05,-1,'#ff6a50',150);
 return(t,k,it,g)=>{up(t);old.position.y=-.5+ss(0,.7,k)*.5;fin(sg,t,g.start+.7,g.stop+1);look(V(.5-k*.2,1.3,4.4-k*.6),V(-.15,1.15,-.9));return s;};}
async function tape(){const s=scene(0x050407,.05,.2),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',win:false,lampAt:[-.8,-.9],moon:9,lampI:3});
 box(s,1.4,.08,.7,std(0x54402c),.05,.62,-.5);for(const x of[-.55,.65])for(const z of[-.76,-.24])box(s,.07,.6,.07,std(0x3a2418),x,.3,z);
 const spin=recorder(s,.05,.99,-.55);const sg=cap_(s,'RECONSTRUCTION',1.25,.05,1.72,-.5,'#c8c0b4',70);
 const bars=Array.from({length:23},(_,i)=>box(s,.028,1,.02,lit(0xffa030),-.5+i*.05,1.5,-.6));
 return(t,k)=>{up(t);spin(t);sg.visible=true;bars.forEach((b,i)=>{b.scale.y=.02+Math.abs(Math.sin(t*9+i*1.7)*Math.sin(t*3.3+i*.4))*.2;b.position.y=1.48;});look(V(.6-k*.7,1.5,3.2-k*.5),V(.05,1.15,-.55));return s;};}
const doorway=(s,h)=>{h.lit(5,0xffd080);};
async function door_(){const s=scene(0x070b16,.035,.5),h=terrace(s);h.lit(5);const m=await guy(s,{scale:.62});m.g.position.set(-.45,0,-1.35);m.g.rotation.y=Math.PI;
 return(t,k)=>{m.pose(t,0);look(V(.6-k*.6,1.15,4.2-k*1.5),V(-.4,.85,-1.7));return s;};}
async function son(){const s=scene(0x05050a,.045,.22),up=dressed(s,{base:'#5a4a3c',flower:'#6a3a30',lampAt:[-1.05,-1],moon:8,lampI:2});
 armchair(s,.35,-.8,-.45);const m=await guy(s,{scale:.76});m.g.position.set(-.55,0,-.3);m.g.rotation.y=.9;const o=kid(s,OLD,{dim:true,size:.88});o.position.set(.35,.02,-.74);o.rotation.y=-2;
 const sg=cap_(s,'BILL WILKINS',1.25,-.2,1.78,-.6);
 return(t,k,it,g)=>{up(t);m.pose(t,0);o.visible=k>.35;fin(sg,t,g.start+2.5,g.stop+1);look(V(-.4+k*.7,1.4,4.2-k*.6),V(-.08,.9,-.6));return s;};}
async function cinema(){const s=scene(0x030308,.02,.35);floor(s,0x14080a);
 box(s,2.4,1.5,.05,std(0x101014),0,2,-2.05);const scr=box(s,2.24,1.34,.03,lit(0x8a98b8),0,2,-2);const a=await dark(s),b=await dark(s);a.g.scale.setScalar(.52);b.g.scale.setScalar(.49);a.g.position.set(-.35,1.33,-1.9);b.g.position.set(.25,1.33,-1.9);
 for(const[x,d]of[[-1.62,1],[1.62,-1]])for(let i=0;i<4;i++)cyl(s,.09,.09,3.6,std(0x5a1218),x+d*i*.12,1.8,-2+i*.03);
 const seat=std(0x4a1418),N=NQ();for(let r=0;r<4;r++)for(let i=0;i<7;i++){const x=-1.8+i*.6+(r%2)*.28,z=-.6+r*.62,y=.5-r*.06;box(s,.5,.6,.14,seat,x,y,z);if(N()<.34)ball(s,.14,std(0x101016),x,y+.48,z-.05);}
 lamp(s,0x9fb0ff,10,0,2.2,-.8,8);const sg=cap_(s,'THE CONJURING 2 (2016)',2.1,0,3.05,-1.9,'#e8e0d0',76);
 return(t,k)=>{a.pose(t,0);b.pose(t+1,0);scr.material.color.setScalar(1).multiplyScalar(.35+.05*Math.sin(t*13)+.04*Math.sin(t*7.7)).multiply(new THREE.Color(.8,.88,1.15));sg.visible=true;look(V(.5-k*.8,1.95,4.9-k*.7),V(0,1.75,-1.8));return s;};}
async function warrens(){const s=scene(0x070b16,.035,.5),h=terrace(s);h.lit(5);h.lit(1);const a=await guy(s,{scale:.6}),b=await guy(s,{kind:'woman',scale:.56});a.g.position.set(-.75,0,-1.3);b.g.position.set(-.15,0,-1.3);
 const sg=cap_(s,'ED AND LORRAINE WARREN',1.7,-.5,1.27,-.9,'#ffd9a0',70);
 return(t,k)=>{a.pose(t,0);b.pose(t+1,0);sg.visible=true;look(V(-1.4+k*.8,1.2,3.9-k*.7),V(-.45,.95,-1.5));return s;};}
async function money(){const s=scene(0x06060c,.045,.25),up=dressed(s,{lampAt:[-.9,-1.1],moon:7,lampI:3,base:'#55604e',flower:'#8a6a52'});
 const a=await guy(s,{scale:.82});a.g.position.set(-.2,0,-.5);a.g.rotation.y=.4;
 const N=NQ(),notes=Array.from({length:26},()=>({m:box(s,.17,.008,.09,std(0x5a8a5a),0,0,0),x:-.2+N()*1.3-.2,z:-.6+N()*.8,p:N()}));
 return(t,k)=>{up(t);a.pose(t,0);for(const n of notes){const u=(n.p+t*.28)%1;n.m.position.set(n.x+Math.sin(t*2+n.p*9)*.08,2.3-u*2.3,n.z);n.m.rotation.set(t*2+n.p*6,t+n.p*3,.4);}look(V(.9-k*.5,1.4,4.2-k*.6),V(0,.95,-.5));return s;};}
async function doubt(){const s=scene(0x05070c,.04,.3),up=dressed(s,{base:'#4e5a60',flower:'#6a6a72',win:false,lampAt:[1.2,-1.15],moon:14,lampI:2});
 const pp=[];for(const[x,z,r]of[[-.7,-.3,.6],[0,-.75,0],[.72,-.35,-.6]]){const p=await guy(s,{scale:.74,base:[.07,.09,.13],edge:[.2,.28,.45],glowing:false});p.g.position.set(x,0,z);p.g.rotation.y=r;pp.push(p);}
 const c=woodchair(s,0,.15);
 return(t,k)=>{up(t);pp.forEach((p,i)=>p.pose(t+i,0));look(V(0,2.1-k*.5,4.6-k*.8),V(0,.75,-.4));return s;};}
async function throat(){const s=scene(0x03040a,.06,.16),up=dressed(s,{moon:10,lampI:2,lampAt:[-.9,-1.1],base:'#4e5a60',flower:'#6a6a72'});
 await sitting(s,-.2,-.4,0,.95,0);const c=woodchair(s,-.22,-.4);c.rotation.y=Math.PI/2;const rs=[0,1,2,3].map(()=>ring(s,-.14,.88,-.28));
 return(t,k)=>{up(t);rs.forEach((r,i)=>{const a=(t*.9+i/4)%1;r.scale.setScalar(.03+a*.38);r.position.x=-.08+a*.5;r.material.opacity=(1-a)*.85;});look(V(.25,1.15,3.2-k*.6),V(0,.75,-.4));return s;};}
async function jump(){const s=scene(0x05060c,.035,.28),up=dressed(s,{moon:9});bed_(s,-.35,-.8);posters(s);
 const j=kid(s,STAND,{size:.78});
 return(t,k,it,g)=>{up(t);const a=((t-g.start)%1.05)/1.05,h=Math.sin(a*3.14159);j.position.set(-.35,.56+h*.62,-.7);j.scale.set(.78,.78*(1-.16*Math.max(0,1-h*5)),.78);look(V(.7-k*.5,1.6,4.9-k*.5),V(-.25,1.15,-.7));return s;};}
async function spoon(){const s=scene(0x06060c,.045,.24),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-1.1,-1.1],moon:9,lampI:3.2});
 box(s,.95,.07,.65,std(0x6a4428),.22,.56,-.4);for(const x of[-.18,.62])for(const z of[-.65,-.15])box(s,.06,.54,.06,std(0x3a2418),x,.27,z);
 const c=woodchair(s,-.45,-.4);c.rotation.y=Math.PI/2;await sitting(s,-.42,-.4,0,.86,.02);
 const sil=std(0xd8dce4,{metalness:.9,roughness:.2});const sp=new THREE.Group();s.add(sp);sp.position.set(-.08,.82,-.22);const h1=box(sp,.03,.2,.02,sil,0,.1,0);const top=new THREE.Group();sp.add(top);top.position.y=.2;box(top,.03,.14,.02,sil,0,.07,0);ball(top,.045,sil,0,.17,0).scale.z=.35;
 const cam_=new THREE.Group();s.add(cam_);cam_.position.set(.85,1.55,-1.2);cam_.rotation.y=-.5;box(cam_,.3,.2,.18,std(0x14161a),0,0,0);cyl(cam_,.065,.065,.12,std(0x2a2c32),0,0,.14).rotation.x=Math.PI/2;const led=ball(cam_,.018,lit(0xff2010),.1,.07,.1);
 const vf=cap_(s,'● REC',.9,.25,1.75,-.7,'#ff4030',120);
 return(t,k,it,g)=>{up(t);const u=t-g.start;top.rotation.z=-ss(1.2,3.2,u)*1.9;vf.visible=Math.sin(t*5)>-.4;led.visible=vf.visible;look(V(.6-k*.3,1.3,3.5-k*.6),V(-.05,.9,-.4));return s;};}
async function alone_(){const s=scene(0x03040a,.06,.14),up=dressed(s,{moon:13,lampI:.6,lampAt:[1.15,-1.2]});bed_(s,.55,-.95);
 await sitting(s,-.35,.05,-1.15,.72,0);teddy(s,.3,.25);
 return(t,k)=>{up(t);look(V(-.5+k*.4,2.2-k*.4,3.6-k*.5),V(-.1,.5,-.3));return s;};}
async function howmuch(){const s=scene(0x030308,.04,.1);const dust=snow(s,160);
 const R0=.72,arc=(a0,a1,c)=>{const m=mesh(s,new THREE.RingGeometry(R0-.13,R0,96,1,a0,a1),lit(c,{side:THREE.DoubleSide,fog:false}),0,1.3,0);m.castShadow=false;return m;};
 arc(0,6.2832,0x2a2630);arc(Math.PI/2-.1257,.1257,0xffa030);const n=cap_(s,'2%',1.9,0,1.3,.05,'#ffb040',190);glow(s,0xff8a00,1.4,.06,2.0,-.1,.25);
 return(t,k,it,g)=>{dust(t*.05);fin(n,t,g.start+.9,g.stop+1);look(V(0,1.3,4.6-k*.6),V(0,1.3,0));return s;};}
async function end5(){const s=scene(0x020208,.06,.1),up=dressed(s,{moon:14,lampI:1.4,lampAt:[-.85,-1.1],base:'#3e4450',flower:'#5a4a52'});
 armchair(s,.25,-.85,-.4);const o=kid(s,OLD,{dim:true,size:.92});o.position.set(.25,.02,-.78);o.rotation.y=-1.95;const sg=cap_(s,'98%',1.8,0,2.0,-.8,'#ff6a50',180);
 return(t,k,it,g)=>{up(t);fin(sg,t,g.start+.4,g.stop+5);o.visible=k>.3;look(V(-.5+k*.5,1.25,4.6-k*1.2),V(.05,1.1,-.8));return s;};}
const builders={corner,corner2,stand,house:house5,family,knocks,drawers,police:police_,chair,officer,pair,thrown,float,voice,shadow:shadow_,tape,door:door_,son,cinema,warrens,money,doubt,throat,jump,spoon,alone:alone_,howmuch,end:end5};
Object.assign(builders,{globe});
