// ---- one flat figure style for everybody: amber fill, soft blurred glow ----
const AMBER=['#d08c18','rgba(255,105,0,.62)'],GHOST=['#240306','rgba(255,40,20,1)'],GREY=['#55647c','rgba(110,140,190,.9)'],BLACK=['#07070a','rgba(0,0,0,0)'];
const PX=300;
function fig2(s,draw,{w=1.6,h=1.9,col=AMBER}={}){
 const mk=()=>{const c=document.createElement('canvas');c.width=Math.round(w*PX);c.height=Math.round(h*PX);return c;};
 const mask=mk(),out=mk(),mx=mask.getContext('2d'),ox=out.getContext('2d');
 const tex_=new THREE.CanvasTexture(out);tex_.colorSpace=THREE.SRGBColorSpace;
 const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2-.12,0);
 const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex_,transparent:true,depthWrite:false,fog:false,toneMapped:false}));m.renderOrder=12;s.add(m);
 const tm=new THREE.CanvasTexture(mask);tm.colorSpace=THREE.SRGBColorSpace;const core=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tm,transparent:true,alphaTest:.5,depthWrite:true,fog:false,toneMapped:false}));core.renderOrder=13;core.position.z=.002;m.add(core);
 const paint=t=>{mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,mask.width,mask.height);mx.setTransform(PX,0,0,-PX,mask.width/2,mask.height-.12*PX);
  mx.fillStyle=mx.strokeStyle='#fff';mx.lineCap=mx.lineJoin='round';draw(mx,t);
  mx.setTransform(1,0,0,1,0,0);mx.globalCompositeOperation='source-in';mx.fillStyle=col[0];mx.fillRect(0,0,mask.width,mask.height);mx.globalCompositeOperation='source-over';
  ox.clearRect(0,0,out.width,out.height);ox.shadowColor=col[1];ox.shadowBlur=16;ox.drawImage(mask,0,0);ox.shadowBlur=0;ox.drawImage(mask,0,0);tex_.needsUpdate=true;tm.needsUpdate=true;};
 paint(0);
 return{m,paint,at(x,y,z,k=1){m.position.set(x,y,z);m.scale.setScalar(k);return this;},set op(v){m.material.opacity=v;core.material.opacity=v;core.material.alphaTest=v*.5;m.visible=v>.001;}};}
// shapes (metres, y up)
const C=(x,p,rx,ry=rx,a=0)=>{x.beginPath();x.ellipse(p[0],p[1],rx,ry,a,0,7);x.fill();};
const L=(x,pts,rad)=>{for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]],ra=rad[i],rb=rad[i+1],N=24;for(let j=0;j<=N;j++){const u=j/N;C(x,[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],ra+(rb-ra)*u);}}};
const P=(x,pts)=>{x.beginPath();x.moveTo(...pts[0]);for(const q of pts.slice(1))q.length>2?x.quadraticCurveTo(...q):x.lineTo(...q);x.closePath();x.fill();};
// the old man, facing us, sitting forward on the chair: knees wide, shins down in front of it
const oldMan=(x,t)=>{const b=Math.sin(t*.9)*.008;
 for(const d of[-1,1]){L(x,[[d*.07,.5],[d*.125,.47],[d*.13,.07]],[.062,.056,.032]);C(x,[d*.15,.04],.07,.034);
  L(x,[[d*.13,.9+b],[d*.235,.72],[d*.2,.585]],[.05,.033,.022]);C(x,[d*.19,.565],.03);}
 P(x,[[-.125,.48],[-.155,.9+b],[-.13,.99+b,-.045,1.0+b],[.045,1.0+b],[.13,.99+b,.155,.9+b],[.125,.48],[0,.43,-.125,.48]]);
 L(x,[[0,.99+b],[.012,1.05+b]],[.042,.042]);C(x,[.018,1.125+b],.085,.102);for(const d of[-1,1])C(x,[.018+d*.088,1.115+b],.018,.028);};
// flat silhouettes: render the lofted body as a mask, then colour and glow it like everyone else
function capture(s,build,{w,h,col,k,post,rot=0,piv=0}){
 const sc_=new THREE.Scene();sc_.background=new THREE.Color(0);
 const cam2=new THREE.OrthographicCamera(-w/2,w/2,h-.2,-.2,.1,20);cam2.position.set(0,0,6);
 const W=Math.round(w*220),H=Math.round(h*220),rt=new THREE.WebGLRenderTarget(W,H,{samples:4}),buf=new Uint8Array(W*H*4),tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
 const tx2=tmp.getContext('2d'),img=tx2.createImageData(W,H),white=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,fog:false,toneMapped:false});
 let clock=0,state=null;const pose_=build(sc_);
 const draw=x=>{pose_(clock,state);sc_.overrideMaterial=white;const old=r.getRenderTarget();r.setRenderTarget(rt);r.render(sc_,cam2);r.readRenderTargetPixels(rt,0,0,W,H,buf);r.setRenderTarget(old);
  for(let i=0;i<W*H;i++){img.data[i*4]=img.data[i*4+1]=img.data[i*4+2]=255;img.data[i*4+3]=buf[i*4];}tx2.putImageData(img,0,0);
  x.save();if(rot){x.translate(0,piv);x.rotate(rot);x.translate(0,-.55);}x.drawImage(tmp,-w/2,-.2,w,h);x.restore();if(post)post(x);};
 const f=fig2(s,draw,{w:rot?Math.max(w,h):w+.1,h:rot?Math.max(w,h):h+.05,col});
 const at=f.at.bind(f);f.at=(x,y,z,kk=k)=>at(x,y,z,kk);
 f.pose=(t,a_,b_)=>{clock=t;state=[a_,b_];f.paint(t);};return f;}
async function grown(s,kind,{col=AMBER,k=1,cap=false}={}){
 const tmpS=new THREE.Scene(),g_=await guy(tmpS,{kind,glowing:false});
 return capture(s,sc_=>{sc_.add(g_.g);return(t,st)=>{g_.g.rotation.y=(st&&st[1])||0;g_.pose(t,(st&&st[0])||0);};},
  {w:1.6,h:2.2,col,k,post:cap?x=>{P(x,[[-.13,1.66],[-.1,1.8,0,1.8],[.1,1.8,.13,1.66]]);L(x,[[-.15,1.665],[.15,1.665]],[.018,.018]);}:null});}
function kidFig(s,style,pose,{k=1,col=AMBER}={}){
 // the float pose is built upright and laid down, head to the left, hips over the anchor point
 const lay=pose===POSE.float;
 const f=capture(s,sc_=>{const c=makeChild(style,new THREE.MeshBasicMaterial({color:0xffffff}));sc_.add(c.group);return t=>c.set(pose(t));},{w:1.2,h:1.6,col,k,rot:lay?Math.PI/2:0,piv:.45});
 f.pose(0);return f;}
