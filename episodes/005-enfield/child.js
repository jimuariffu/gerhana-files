// Children, built exactly the way figure.js builds the mother (smooth lofted body, boots, sleeves), at child proportions.
function makeChild(style,mat){
 const g=new THREE.Group(),SG=28,parts=[];let J={};
 const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
 function loft(raw){
  const stations=()=>{const R=raw(),m=R.length-1,o=[],at=i=>R[Math.max(0,Math.min(m,i))];
   for(let i=0;i<=m;i++)for(let k=0;k<(i<m?5:1);k++){const t=k/5,[a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)];
    o.push([new THREE.Vector3(...['x','y','z'].map(q=>cr(a[0][q],b[0][q],c[0][q],d[0][q],t))),Math.max(.004,cr(a[1],b[1],c[1],d[1],t)),Math.max(.004,cr(a[2],b[2],c[2],d[2],t))]);}return o;};
  let n=0,geo,pos;const mesh=new THREE.Mesh(new THREE.BufferGeometry(),mat);mesh.frustumCulled=false;g.add(mesh);
  parts.push(()=>{const S=stations(),v=new THREE.Vector3();
   if(!n){n=S.length;geo=mesh.geometry;pos=new Float32Array((n*SG+2)*3);const idx=[];
    for(let i=0;i<n-1;i++)for(let j=0;j<SG;j++){const a=i*SG+j,b=i*SG+(j+1)%SG;idx.push(a,b,a+SG,b,b+SG,a+SG);}
    for(let j=0;j<SG;j++){idx.push(n*SG,(j+1)%SG,j);idx.push(n*SG+1,(n-1)*SG+j,(n-1)*SG+(j+1)%SG);}
    geo.setIndex(idx);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));}
   S.forEach(([c,w,d],i)=>{const t=S[Math.min(i+1,n-1)][0].clone().sub(S[Math.max(i-1,0)][0]).normalize();
    const side=new THREE.Vector3(1,0,0);side.addScaledVector(t,-side.dot(t));if(side.lengthSq()<1e-4)side.set(0,1,0);side.normalize();const fwd=new THREE.Vector3().crossVectors(side,t);
    for(let j=0;j<SG;j++){const a=j/SG*Math.PI*2;v.copy(c).addScaledVector(side,Math.cos(a)*w).addScaledVector(fwd,Math.sin(a)*d).toArray(pos,(i*SG+j)*3);}});
   S[0][0].toArray(pos,n*SG*3);S[n-1][0].toArray(pos,(n*SG+1)*3);geo.attributes.position.needsUpdate=true;});
 }
 const v=a=>new THREE.Vector3(...a);
 const limb=(joints,profile)=>loft(()=>{const c=new THREE.CatmullRomCurve3(joints(),false,'catmullrom',.15);return profile.map(([u,w,d])=>[c.getPoint(u),w,d??w]);});
 for(const i of[0,1]){
  limb(()=>J.arm[i].map(v),[[0,.022],[.07,.036],[.25,.033],[.5,.027],[.62,.028],[.9,.021],[.97,.02],[1,.018]]);
  const hd=()=>{const[,e,w]=J.arm[i].map(v),d=w.clone().sub(e).normalize();return[w,w.clone().addScaledVector(d,.045),w.clone().addScaledVector(d,.105)];};
  limb(hd,[[0,.018,.015],[.3,.027,.017],[.65,.023,.013],[1,.006,.006]]);
  limb(()=>J.leg[i].map(v),style==='boy'?[[0,.058],[.18,.052],[.48,.035],[.62,.037],[.85,.028],[1,.03]]:[[0,.052],[.18,.045],[.48,.03],[.62,.034],[.85,.024],[1,.025]]);
  limb(()=>{const f=v(J.leg[i][2]),d=v(J.toe||[0,0,0]);return[f.clone().add(v([0,.05,0])),f.clone().add(v([0,-.015,0])),f.clone().add(d).add(v([J.toe?0:(i?-.018:.018),-.022,.04]))];},
   [[0,.032],[.3,.035],[.55,.037],[.8,.04,.03],[1,.024,.018]]);
 }
 // torso (and pinafore for the girls), bottom to top: height between hips (0) and neck (1)
 const rows=style==='boy'?[[-.16,.05,.04],[-.08,.1,.072],[.15,.098,.07],[.45,.096,.068],[.72,.122,.076],[.88,.128,.072],[.98,.09,.058],[1.07,.045,.04]]
  :J.seated?[[-.2,.09,.08],[-.1,.115,.09],[-.02,.11,.084],[.16,.085,.065],[.35,.078,.06],[.6,.092,.07],[.82,.11,.062],[.94,.085,.055],[1.05,.04,.036]]
  :[[-.52,.168,.11],[-.34,.148,.1],[-.08,.118,.085],[.16,.085,.065],[.35,.078,.06],[.6,.092,.07],[.82,.11,.062],[.94,.085,.055],[1.05,.04,.036]];
 loft(()=>{const a=v(J.hip),b=v(J.neck),m=v(J.mid||a.clone().lerp(b,.5).toArray()),c=new THREE.QuadraticBezierCurve3(a,m.clone().multiplyScalar(2).sub(a.clone().add(b).multiplyScalar(.5)),b);
  return rows.map(([h,w,d])=>[h<0?a.clone().addScaledVector(b.clone().sub(a),h):h>1?b.clone().addScaledVector(b.clone().sub(a),h-1):c.getPoint(h),w,d]);});
 // head: chin sits right on the shoulders, so there is hardly any neck
 const HS=.8,head=f=>loft(()=>f().map(([p,w,d])=>[p,w*HS,d*HS]));const h=(y,z=0,x=0)=>{const a=J.tilt||0,q=y*HS;z*=HS;x*=HS;return v(J.neck).add(v([-Math.sin(a)*q+Math.cos(a)*x,Math.cos(a)*q+Math.sin(a)*x,z]));};
 limb(()=>[v(J.neck),h(.05)],[[0,.04],[1,.036]]);
 head(()=>[[h(.022,.03),.03,.03],[h(.045,.025),.078,.075],[h(.09,.015),.106,.102],[h(.15,.01),.118,.116],[h(.21,.005),.11,.11],[h(.26,0),.08,.085],[h(.29,0),.025,.03]]);
 if(style==='boy')head(()=>[[h(.17,-.015),.125,.12],[h(.235,.01),.118,.118],[h(.29,.02),.08,.09],[h(.315,.025),.02,.03]]);
 if(style==='bob')head(()=>[[h(.035,-.03),.09,.05],[h(.07,-.02),.145,.085],[h(.17,0),.14,.13],[h(.25,0),.11,.115],[h(.302,0),.05,.06],[h(.312,0),.008,.008]]);
 if(style==='girl'){head(()=>[[h(.15,-.01),.124,.12],[h(.23,0),.12,.125],[h(.285,0),.08,.09],[h(.305,0),.015,.02]]);
  for(const d of[-1,1])limb(()=>{const s=J.swing||0,a=J.bunch?J.bunch[d<0?0:1]:null;return a?a.map(v):[h(.22,-.03,d*.095),h(.2+s*d,-.03,d*.185),h(.04+s*d*1.5,-.03,d*.2)];},[[0,.018],[.25,.04],[.55,.044],[.85,.027],[1,.005]]);}
 return{group:g,set(j){J=j;g.updateMatrixWorld(true);parts.forEach(f=>f());}};}
const both=f=>[-1,1].map(f);
const POSE={
 stand:t=>{const w=Math.sin(t*1.7)*.012;return{hip:[0,.55,0],neck:[0,.86,0],swing:w,leg:both(d=>[[d*.055,.53,0],[d*.058,.31,0],[d*.062,.07,0]]),arm:both(d=>[[d*.105,.82,0],[d*.16+w,.67,0],[d*.18+w*2,.52,0]])};},
 sit:t=>{const s=Math.sin(t*2.1)*.02;return{seated:true,hip:[-.04,.4,0],neck:[-.01,.71,0],toe:[.07,0,0],
   leg:[[[-.02,.42,-.06],[.2,.41,-.06],[.22+s,.17,-.06]],[[-.02,.42,.06],[.25,.43,.06],[.29-s,.19,.06]]],arm:[[[-.03,.67,-.09],[-.03,.52,-.09],[.1,.46,-.09]],[[-.01,.67,.09],[.0,.51,.09],[.15,.46,.09]]],
   bunch:[[[-.06,.93,-.05],[-.17,.9+s*.3,-.05],[-.19,.74+s*.5,-.05]],[[-.03,.92,.07],[-.13,.86,.07],[-.13,.72+s*.4,.07]]]};},
 jump:t=>({hip:[0,.56,0],neck:[0,.87,0],leg:both(d=>[[d*.055,.54,0],[d*.17,.36,0],[d*.11,.2,0]]),arm:both(d=>[[d*.105,.83,0],[d*.22,.93,0],[d*.27,1.1,0]]),bunch:both(d=>[[d*.095,1.08,0],[d*.2,1.17,0],[d*.3,1.1,0]])}),
 // drawn upright and turned on its side: back arched, head thrown back, arm and bunches hanging (+x becomes down)
 float:t=>{const a=Math.sin(t*1.4)*.025;return{seated:true,hip:[0,.5,0],mid:[.1,.66,0],neck:[0,.82,0],tilt:.6,toe:[-.05,-.02,0],
   leg:[[[0,.5,-.07],[.17,.3,-.07],[-.02+a,.14,-.07]],[[.02,.5,.07],[.25,.34,.07],[.08+a,.13,.07]]],arm:[[[.03,.79,-.1],[-.17-a,.8,-.1],[-.36-a,.8,-.1]],[[.03,.79,.1],[-.14,.7,.1],[-.3-a,.62,.1]]],
   bunch:[[[-.17,.96,-.06],[-.36-a,1.0,-.06],[-.54-a,.97,-.06]],[[-.16,1.02,.08],[-.32-a,1.1,.08],[-.47-a,1.14,.08]]]};}};
