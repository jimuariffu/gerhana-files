s=open('episode.html').read()
code='''async function artFig(s,file,hm,col){const img=new Image();img.src=file;await img.decode();
 const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const q=c.getContext('2d');q.drawImage(img,0,0);const d=q.getImageData(0,0,c.width,c.height),p=d.data;
 let x0=c.width,x1=0,y0=c.height,y1=0;for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++){const n=(j*c.width+i)*4,v=p[n];p[n]=p[n+1]=p[n+2]=255;p[n+3]=v;if(v>128){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}}
 q.putImageData(d,0,0);const cw=x1-x0+1,ch=y1-y0+1,w=hm*cw/ch;
 return fig2(s,x=>{x.save();x.scale(1,-1);x.drawImage(c,x0,y0,cw,ch,-w/2,-hm,w,hm);x.restore();},{w:w+.3,h:hm+.3,col});}
const footShade=(s,x,z,w)=>{const t=tx(128,128,q=>{const g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(0,0,0,.75)');g.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=g;q.fillRect(0,0,128,128);});
 const m=mesh(s,new THREE.PlaneGeometry(w,w*.45),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}),x,.012,z);m.rotation.x=-Math.PI/2;};
const room_=()=>{const s=scene(0x06060c,.028,.34),up=dressed(s,{base:'#6a5a48',flower:'#8a5a3c',lampAt:[-.95,-1.2],moon:9,lampI:3.4});return[s,up];};
async function t1(){const[s,up]=room_();const m=await artFig(s,'gen_figs/mum.png',1.66,AMBER),c=await artFig(s,'gen_figs/cop.png',1.85,AMBER);
 m.at(-.42,0,-.45);c.at(.42,0,-.35);footShade(s,-.42,-.45,.7);footShade(s,.42,-.35,.75);return t=>{up(t);look(V(0,1.45,4.9),V(0,.98,-.5));return s;};}
async function t2(){const[s,up]=room_();armchair(s,.08,-.8);const b=await artFig(s,'gen_figs/bill.png',1.36,GHOST);b.at(.08,0,-.34);footShade(s,.08,-.34,.8);
 return t=>{up(t);look(V(.35,1.35,3.5),V(.05,.92,-.6));return s;};}
const builders={t1,t2,'''
assert 'const builders={' in s
s=s.replace('const builders={',code,1)
open('episode_test.html','w').write(s)
