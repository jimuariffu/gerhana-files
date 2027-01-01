// Clothed silhouette figures, posed by the joints of a Mixamo-style skeleton.
import * as THREE from 'three';
const SEG=28;
export function makeFigure(kind,rig,mat){
 const fig={hold:null}, man=kind==='man', g=new THREE.Group(), J={}, parts=[];
 rig.traverse(o=>{if(o.isMesh)o.visible=false;if(o.isBone)J[o.name.replace(/^mixamorig:?/,'')]=o;});
 g.add(rig);
 // depth-only copy drawn first, so overlapping parts don't show through while the figure fades
 const depth=new THREE.MeshBasicMaterial({colorWrite:false,transparent:true,side:THREE.DoubleSide});
 const at=(n,x=0,y=0,z=0)=>g.worldToLocal(J[n].getWorldPosition(new THREE.Vector3())).add(new THREE.Vector3(x,y,z));
 // loft: stations() returns [centre, half width, half depth] rings, joined into one smooth shape with closed ends
 const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 function loft(raw){
  const stations=()=>{const R=raw(),m=R.length-1,o=[],at=i=>R[Math.max(0,Math.min(m,i))];
   for(let i=0;i<=m;i++)for(let k=0;k<(i<m?5:1);k++){const t=k/5,[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
    o.push([new THREE.Vector3(...['x','y','z'].map(q=>cr(a[0][q],b[0][q],c[0][q],d[0][q],t))),
     Math.max(.004,cr(a[1],b[1],c[1],d[1],t)),Math.max(.004,cr(a[2],b[2],c[2],d[2],t))]);}
   return o;};
  const n=stations().length, geo=new THREE.BufferGeometry(), pos=new Float32Array((n*SEG+2)*3), idx=[];
  for(let i=0;i<n-1;i++)for(let j=0;j<SEG;j++){const a=i*SEG+j,b=i*SEG+(j+1)%SEG;idx.push(a,b,a+SEG,b,b+SEG,a+SEG);}
  for(let j=0;j<SEG;j++){idx.push(n*SEG,(j+1)%SEG,j);idx.push(n*SEG+1,(n-1)*SEG+j,(n-1)*SEG+(j+1)%SEG);}
  geo.setIndex(idx);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;g.add(mesh);
  const pre=new THREE.Mesh(geo,depth);pre.frustumCulled=false;pre.renderOrder=1;mesh.renderOrder=2;g.add(pre);
  // one outline round the whole body: a slightly larger shell drawn first, so every part covers its neighbours' edges
  if(mat.userData.rim){const hull=new THREE.Mesh(geo,mat.userData.rim);hull.frustumCulled=false;hull.renderOrder=0;hull.onBeforeRender=()=>{mat.userData.rim.opacity=mat.opacity;};g.add(hull);}
  parts.push(()=>{const S=stations(),v=new THREE.Vector3();
   S.forEach(([c,w,d],i)=>{const t=S[Math.min(i+1,n-1)][0].clone().sub(S[Math.max(i-1,0)][0]).normalize();
    const side=new THREE.Vector3(1,0,0);side.addScaledVector(t,-side.dot(t)).normalize();const fwd=new THREE.Vector3().crossVectors(side,t);
    for(let j=0;j<SEG;j++){const a=j/SEG*Math.PI*2;v.copy(c).addScaledVector(side,Math.cos(a)*w).addScaledVector(fwd,Math.sin(a)*d).toArray(pos,(i*SEG+j)*3);}});
   S[0][0].toArray(pos,n*SEG*3);S[n-1][0].toArray(pos,(n*SEG+1)*3);geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();});
 }
 // smooth tube through joints: profile = [position along the chain 0..1, width, depth]
 const limb=(joints,profile)=>loft(()=>{const c=new THREE.CatmullRomCurve3(joints(),false,'catmullrom',.15);
  return profile.map(([u,w,d])=>[c.getPoint(u),w,d??w]);});
 for(const S of['Left','Right']){const x=S==='Left'?1:-1;
  // sleeve and hand: arms hang relaxed and swing against the opposite leg
  const O=x>0?'Right':'Left';
  const arm=()=>{const sh=at(S+'Arm',-x*.02,.01);
   if(fig.hold){const to=g.worldToLocal(fig.hold[S].clone()).sub(sh),d=Math.min(.552,to.length()),n=to.normalize();
    const q=(d*d+.29*.29-.265*.265)/(2*d),p=new THREE.Vector3(x,-.7,-.5);p.addScaledVector(n,-p.dot(n)).normalize();
    return[sh,sh.clone().addScaledVector(n,q).addScaledVector(p,Math.sqrt(Math.max(0,.29*.29-q*q))),sh.clone().addScaledVector(n,d)];}
   const a=Math.max(-.32,Math.min(.32,(at(O+'Foot').z-at('Hips').z)*.7));
   const el=sh.clone().add(new THREE.Vector3(x*.05,-Math.cos(a)*.29,Math.sin(a)*.29));
   const wr=el.clone().add(new THREE.Vector3(x*.008,-Math.cos(a+.14)*.265,Math.sin(a+.14)*.265));return[sh,el,wr];};
  limb(arm,man?[[0,.04],[.07,.068],[.25,.06],[.5,.047],[.62,.05],[.9,.038],[.97,.036],[1,.03]]
      :[[0,.03],[.07,.047],[.25,.043],[.5,.035],[.62,.036],[.9,.027],[.97,.026],[1,.022]]);
  const hd=()=>{const[,e,w]=arm();const d=w.clone().sub(e).normalize();return[w,w.clone().addScaledVector(d,.07),w.clone().addScaledVector(d,.165)];};
  const k=man?1:.82;limb(hd,[[0,.026*k,.022],[.3,.04*k,.024],[.65,.035*k,.018],[1,.008,.008]]);
  // trouser leg
  const under=(p,w)=>{if(fig.close)p.x=at('Hips').x+x*w;return p;};
  limb(()=>{const h_=at(S+'UpLeg',man?x*.005:0,.03),k_=under(at(S+'Leg',x*.004),man?.092:.075),f_=under(at(S+'Foot',x*.006,.07),man?.098:.072);
    if(!fig.posed)k_.z+=((h_.z+f_.z)/2-k_.z)*.6;return[h_,k_,f_];},
   man?[[0,fig.posed?.04:.085,fig.posed?.042:.1],[.18,fig.posed?.072:.088,fig.posed?.076:.098],[.48,.062,.068],[.62,.066,.074],[.85,.05,.055],[1,.052,.056]]
      :[[0,.082,.092],[.18,.075,.082],[.48,.048,.054],[.62,.053,.062],[.85,.038,.043],[1,.038,.042]]);
  // boot
  const k2=man?1:.85;
  limb(()=>[under(at(S+'Foot',x*.006,.12),man?.098:.072),under(at(S+'Foot',x*.006,-.03),man?.099:.073),under(at(S+'ToeBase',x*.012,.015,.05),man?.125:.095)],
   [[0,.05*k2],[.3,.055*k2],[.55,.058*k2],[.8,.062*k2,.045],[1,.035*k2,.028]]);
 }
 // torso and coat, listed bottom to top: [height between hips (0) and neck (1), half width, half depth]
 const rows=man
  ?[[-.44,.05,.062],[-.37,.13,.096],[-.2,.168,.112],[-.1,.172,.118],[.1,.156,.108],[.35,.158,.11],[.62,.19,.125],[.8,.218,.125],[.9,.214,.11],[.96,.165,.09],[1.02,.085,.072],[1.08,.06,.06]]
  :[[-.62,.205,.15],[-.4,.19,.138],[-.12,.172,.12],[.12,.128,.095],[.3,.108,.085],[.55,.13,.108],[.66,.138,.115],[.8,.168,.095],[.9,.165,.085],[.96,.12,.07],[1.02,.055,.05],[1.08,.043,.045]];
 loft(()=>{const a=at('Hips'),b=at('Neck');const R=fig.posed?[[-.1,.07,.045],[-.07,.11,.062],[-.04,.135,.072],[.03,.142,.08],[.1,.145,.086],...rows.filter(r=>r[0]>.3)]:rows;return R.map(([h,w,d])=>[a.clone().lerp(b,h),w,d]);});
 // neck and head
 const h=(y,z=0)=>{const n=fig.nod||0,q=y-.035;return at('Head',0,q*Math.cos(n)-z*Math.sin(n),q*Math.sin(n)+z*Math.cos(n));};
 limb(()=>[at('Neck'),h(.06,.01)],man?[[0,.068],[1,.058]]:[[0,.048],[1,.042]]);
 const k=man?1:.93;
 loft(()=>[[h(.015,.035),.02,.02],[h(.035,.03),.05*k,.055],[h(.07,.02),.072*k,.082],[h(.12,.012),.082*k,.096],[h(.17,.008),.08*k,.097],[h(.215,0),.062*k,.078],[h(.24,0),.02,.03]]);
 if(man) // short hair with a little volume on top
  loft(()=>[[h(.13,-.015),.089,.096],[h(.19,.005),.09,.108],[h(.235,.018),.07,.085],[h(.262,.025),.02,.03]]);
 else    // long hair falling over the shoulders
  loft(()=>[[h(-.33,-.075),.02,.012],[h(-.27,-.07),.105,.035],[h(-.14,-.065),.13,.052],[h(-.02,-.04),.11,.065],[h(.06,-.02),.1,.088],[h(.14,-.005),.104,.108],[h(.21,0),.09,.1],[h(.255,0),.045,.055],[h(.265,0),.008,.008]]);
 Object.assign(fig,{group:g,update(){g.updateMatrixWorld(true);parts.forEach(f=>f());}});
 return fig;
}
