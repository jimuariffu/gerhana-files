// Channel format: after the hook, a globe spins and lands on where the case happened.
// Change PLACE for each episode.
const PLACE={country:'Japan',city:'TOKYO',lat:35.68,lon:139.69,title:'TOKYO, JAPAN'};
async function globe(){const s=scene(0x030409,.0,.6);
 const world=await (await fetch('world.json')).json();
 const c=document.createElement('canvas');c.width=4096;c.height=2048;const x=c.getContext('2d');
 x.fillStyle='#0b1428';x.fillRect(0,0,4096,2048);
 x.strokeStyle='rgba(120,150,210,.16)';x.lineWidth=2;for(let i=0;i<=12;i++){x.beginPath();x.moveTo(i*4096/12,0);x.lineTo(i*4096/12,2048);x.stroke();}for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*2048/6);x.lineTo(4096,i*2048/6);x.stroke();}
 for(const f of world.features){const hit=f.properties.name===PLACE.country,g=f.geometry;x.fillStyle=hit?'#e04a22':'#5d6478';x.strokeStyle=hit?'#ffb070':'#232a3c';x.lineWidth=hit?5:2;
  for(const poly of g.type==='Polygon'?[g.coordinates]:g.coordinates){x.beginPath();for(const ring of poly){let last=null,shift=0;ring.forEach(([lo,la],i)=>{if(last!==null){if(lo-last>180)shift-=360;else if(last-lo>180)shift+=360;}last=lo;
     const px=(lo+shift+180)/360*4096,py=(90-la)/180*2048;i?x.lineTo(px,py):x.moveTo(px,py);});x.closePath();}x.fill();x.stroke();}}
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const tilt=new THREE.Group();s.add(tilt);const ball_=new THREE.Mesh(new THREE.SphereGeometry(1.35,96,64),lit(0xffffff,{map:tx}));tilt.add(ball_);
 glow(s,0x4a78c8,4.6,0,0,-1.6,.55);
 const lat=PLACE.lat*Math.PI/180,lon=PLACE.lon*Math.PI/180,at_=r=>V(r*Math.cos(lat)*Math.cos(lon),r*Math.sin(lat),-r*Math.cos(lat)*Math.sin(lon));
 const p=at_(1.36),dot=ball(ball_,.018,lit(0xfff0d0),p.x,p.y,p.z);
 const halo=new THREE.Mesh(new THREE.RingGeometry(.05,.062,40),lit(0xffd0a0,{transparent:true,side:THREE.DoubleSide,depthWrite:false}));halo.position.copy(at_(1.365));halo.lookAt(at_(2));ball_.add(halo);
 const dust=snow(s,200);
 return(t,k)=>{dust(t*.1);const e=1-Math.pow(1-Math.min(1,k/.6),3);
  ball_.rotation.y=-(Math.PI/2+lon)-(1-e)*Math.PI*3.4;tilt.rotation.x=lat*e+.25*(1-e);
  const on=ss(.55,.7,k);dot.visible=halo.visible=on>0;const pulse=(t*1.1)%1;halo.scale.setScalar(1+pulse*2.6);halo.material.opacity=on*(1-pulse);
  const d=7.4-2.6*ss(.45,1,k);look(V(0,0,d),V(0,0,0));return s;};}
