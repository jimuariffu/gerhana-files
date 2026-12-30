// Seamless clothed silhouettes: every body part is a soft volume, fused into ONE surface each frame.
import * as THREE from 'three';
const H=.014, V=(x,y,z)=>new THREE.Vector3(x,y,z);
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
// capsule with tapering radius; flat = depth squash (1 = round)
const cap=(a,b,ra,rb,flat=1)=>{const dx=b.x-a.x,dy=b.y-a.y,dz=(b.z-a.z)/flat,L=dx*dx+dy*dy+dz*dz||1e-6,R=Math.max(ra,rb);
 return{min:V(Math.min(a.x,b.x)-R,Math.min(a.y,b.y)-R,Math.min(a.z,b.z)-R),max:V(Math.max(a.x,b.x)+R,Math.max(a.y,b.y)+R,Math.max(a.z,b.z)+R),
  d(x,y,z){const px=x-a.x,py=y-a.y,pz=(z-a.z)/flat;let t=(px*dx+py*dy+pz*dz)/L;t=t<0?0:t>1?1:t;const ex=px-dx*t,ey=py-dy*t,ez=pz-dz*t;return (Math.sqrt(ex*ex+ey*ey+ez*ez)-ra-(rb-ra)*t)*Math.min(1,flat);}};};
const ell=(c,rx,ry,rz)=>({min:V(c.x-rx,c.y-ry,c.z-rz),max:V(c.x+rx,c.y+ry,c.z+rz),
 d(x,y,z){const a=(x-c.x)/rx,b=(y-c.y)/ry,e=(z-c.z)/rz;return(Math.sqrt(a*a+b*b+e*e)-1)*Math.min(rx,ry,rz);}});
// torso: cross-sections [height 0=hips 1=neck, half width, half depth] along the spine
function trunk(a,b,rows){const ax=b.clone().sub(a),L=ax.length(),n=ax.clone().normalize(),lo=rows[0][0],hi=rows.at(-1)[0],W=Math.max(...rows.map(r=>Math.max(r[1],r[2])));
 const p0=a.clone().addScaledVector(ax,lo),p1=a.clone().addScaledVector(ax,hi);
 return{min:V(Math.min(p0.x,p1.x)-W,Math.min(p0.y,p1.y)-.05,Math.min(p0.z,p1.z)-W),max:V(Math.max(p0.x,p1.x)+W,Math.max(p0.y,p1.y)+.05,Math.max(p0.z,p1.z)+W),
  d(x,y,z){const px=x-a.x,py=y-a.y,pz=z-a.z,s=px*n.x+py*n.y+pz*n.z,t=s/L;let i=0;while(i<rows.length-2&&t>rows[i+1][0])i++;
   const r0=rows[i],r1=rows[i+1];let u=(t-r0[0])/(r1[0]-r0[0]);u=u<0?0:u>1?1:u;const w=r0[1]+(r1[1]-r0[1])*u,d=r0[2]+(r1[2]-r0[2])*u;
   const ex=(px-n.x*s)/w,ez=(pz-n.z*s)/d,side=(Math.sqrt(ex*ex+ez*ez+((py-n.y*s)/w)**2)-1)*Math.min(w,d),end=Math.max(lo*L-s,s-hi*L);
   return side>0&&end>0?Math.hypot(side,end):Math.max(side,end);}};}

function polygonise(groups){ // groups[0] = torso; every other limb blends into the torso but not into its neighbours
 const mn=V(1e9,1e9,1e9),mx=V(-1e9,-1e9,-1e9);for(const g of groups)for(const p of g){mn.min(p.min);mx.max(p.max);}
 mn.subScalar(.06);mx.addScalar(.06);const nx=Math.ceil((mx.x-mn.x)/H)+1,ny=Math.ceil((mx.y-mn.y)/H)+1,nz=Math.ceil((mx.z-mn.z)/H)+1,N=nx*ny*nz;
 const fields=groups.map(g=>{const f=new Float32Array(N).fill(1);for(const p of g){const r=(v,o,n)=>Math.max(0,Math.min(n-1,Math.round((v-o)/H)));
   for(let k=r(p.min.z-.05,mn.z,nz);k<=r(p.max.z+.05,mn.z,nz);k++)for(let j=r(p.min.y-.05,mn.y,ny);j<=r(p.max.y+.05,mn.y,ny);j++)for(let i=r(p.min.x-.05,mn.x,nx);i<=r(p.max.x+.05,mn.x,nx);i++){
    const q=i+nx*(j+ny*k);f[q]=smin(f[q],p.d(mn.x+i*H,mn.y+j*H,mn.z+k*H),.035);}}return f;});
 const F=new Float32Array(N);for(let q=0;q<N;q++){let v=fields[0][q];for(let g=1;g<fields.length;g++)v=Math.min(v,smin(fields[0][q],fields[g][q],.04));F[q]=v;}
 // surface nets
 const id=new Int32Array(N).fill(-1),pos=[],idx=[],off=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*ny+nx,nx*ny+nx+1],E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const q=i+nx*(j+ny*k);let m=0;for(let c=0;c<8;c++)if(F[q+off[c]]<0)m|=1<<c;if(m===0||m===255)continue;
  let x=0,y=0,z=0,n=0;for(const[a,b]of E){const u=F[q+off[a]],v=F[q+off[b]];if((u<0)===(v<0))continue;const t=u/(u-v);
   x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;n++;}
  id[q]=pos.length/3;pos.push(mn.x+(i+x/n)*H,mn.y+(j+y/n)*H,mn.z+(k+z/n)*H);}
 const d=[1,nx,nx*ny];
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const q=i+nx*(j+ny*k),a=F[q]<0;
  for(let ax=0;ax<3;ax++){if((F[q+d[ax]]<0)===a)continue;const u=d[(ax+1)%3],v=d[(ax+2)%3],A=id[q-u-v],B=id[q-v],C=id[q],D=id[q-u];
   if(A<0||B<0||C<0||D<0)continue;if(a)idx.push(A,B,C,A,C,D);else idx.push(A,C,B,A,D,C);}}
 return{pos,idx};}

export function makeFigure(kind,rig,mat){
 const man=kind==='man',g=new THREE.Group(),J={};const fig={group:g,hold:null,stand:false,stance:0,horns:false,t:0,headPos:V(0,1.6,0)};
 rig.traverse(o=>{if(o.isMesh)o.visible=false;if(o.isBone)J[o.name.replace(/^mixamorig:?/,'')]=o;});g.add(rig);
 const geo=new THREE.BufferGeometry(),mesh=new THREE.Mesh(geo,mat),pre=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({colorWrite:false,transparent:true}));
 mesh.frustumCulled=pre.frustumCulled=false;pre.renderOrder=1;mesh.renderOrder=2;g.add(mesh,pre);
 const at=n=>g.worldToLocal(J[n].getWorldPosition(V(0,0,0)));
 function joints(){
  if(fig.stand){const b=Math.sin(fig.t*1.7)*.004,o={hips:V(0,.98,0),neck:V(0,1.5+b,0),head:V(0,1.57+b,.01)};
   for(const[S,x]of[['L',1],['R',-1]]){const z=fig.stance*x;o[S]={sh:V(x*.17,1.42+b,0),up:V(x*.092,.95,0),knee:V(x*.108,.52,z*.55+Math.abs(z)*.12),foot:V(x*.122,.09,z),toe:V(x*.14,.045,z+.13)};}return o;}
  const o={hips:at('Hips'),neck:at('Neck'),head:at('Head').add(V(0,-.035,0))};
  for(const[S,n,x]of[['L','Left',1],['R','Right',-1]])o[S]={sh:at(n+'Arm').add(V(-x*.02,.01,0)),up:at(n+'UpLeg').add(V(0,.03,0)),knee:at(n+'Leg'),foot:at(n+'Foot').add(V(0,.02,0)),toe:at(n+'ToeBase').add(V(x*.012,.02,.03))};
  return o;}
 function arm(o,S,x){const sh=o[S].sh;
  if(fig.hold){const to=g.worldToLocal(fig.hold[x>0?'Left':'Right'].clone()).sub(sh),d=Math.min(.552,to.length()),n=to.normalize(),q=(d*d+.29*.29-.265*.265)/(2*d),p=V(x,-.7,-.5);p.addScaledVector(n,-p.dot(n)).normalize();
   return[sh,sh.clone().addScaledVector(n,q).addScaledVector(p,Math.sqrt(Math.max(0,.29*.29-q*q))),sh.clone().addScaledVector(n,d)];}
  const O=x>0?'R':'L',a=fig.stand?0:Math.max(-.32,Math.min(.32,(o[O].foot.z-o.hips.z)*.7)),sp=man?.085:.07;
  const el=sh.clone().add(V(x*sp,-Math.cos(a)*.285,Math.sin(a)*.285));return[sh,el,el.clone().add(V(x*.022,-Math.cos(a+.16)*.262,Math.sin(a+.16)*.262))];}
 fig.update=()=>{g.updateMatrixWorld(true);const o=joints(),k=man?1:.85,h=o.head,P=(y,z=0)=>V(h.x,h.y+y,h.z+z);
  const rows=man?[[-.16,.15,.102],[-.04,.168,.115],[.12,.15,.105],[.34,.152,.108],[.62,.188,.122],[.82,.212,.12],[.92,.19,.102],[1,.09,.07]]
   :[[-.62,.2,.145],[-.4,.185,.133],[-.1,.165,.116],[.12,.122,.092],[.3,.104,.083],[.56,.13,.106],[.68,.135,.112],[.82,.162,.092],[.92,.15,.08],[1,.07,.055]];
  const head=[cap(o.neck,P(.06,.01),.064*k,.058*k),ell(P(.065,.035),.056*k,.05*k,.062*k),ell(P(.11,.012),.08*k,.112*k,.094*k)];
  head.push(man?ell(P(.165,-.004),.088,.075,.102):ell(P(.11,-.03),.112,.14,.095));
  if(!man)head.push(cap(P(.08,-.06),P(-.24,-.075),.09,.07,.5));
  if(fig.horns)for(const x of[-1,1]){const a=P(.18,.01).add(V(x*.055,0,0)),b=a.clone().add(V(x*.08,.1,0));head.push(cap(a,b,.032,.018),cap(b,b.clone().add(V(x*.01,.11,0)),.018,.004));}
  const groups=[[trunk(o.hips,o.neck,rows)],head];
  for(const[S,x]of[['L',1],['R',-1]]){const[sh,el,wr]=arm(o,S,x),dir=wr.clone().sub(el).normalize(),j=o[S];
   groups.push([cap(sh,el,.062*k,.045*k),cap(el,wr,.047*k,.033*k),cap(wr,wr.clone().addScaledVector(dir,.085),.034*k,.038*k,.62),cap(wr.clone().addScaledVector(dir,.085),wr.clone().addScaledVector(dir,.155),.038*k,.014,.55)]);
   groups.push([cap(j.up,j.knee,.092*k,.062*k),cap(j.knee,j.foot,.063*k,.05*k),cap(j.foot,j.toe,.058*k,.038*k,.9)]);}
  const s=polygonise(groups);geo.dispose();geo.setAttribute('position',new THREE.Float32BufferAttribute(s.pos,3));geo.setIndex(s.idx);geo.computeVertexNormals();pre.visible=!fig.horns;fig.headPos.copy(P(.11));};
 return fig;}
