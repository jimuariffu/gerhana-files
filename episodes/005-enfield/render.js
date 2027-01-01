const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{
 const tl=JSON.parse(fs.readFileSync(process.env.TL||'timeline.json')),[mode,...args]=process.argv.slice(2);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const pg=await b.newPage({viewport:{width:1080,height:1920}});
 pg.on('pageerror',e=>console.log(e.message));
 await pg.route('http://x/**',rt=>{const f=path.join(__dirname,new URL(rt.request().url()).pathname);
  const type={'.js':'text/javascript','.html':'text/html','.jpg':'image/jpeg'}[path.extname(f)]||'application/octet-stream';
  rt.fulfill({body:fs.readFileSync(f),contentType:type});});
 await pg.goto('http://x/episode.html');await pg.waitForFunction('window.ready',null,{timeout:120000});
 await pg.evaluate(t=>setup(t),tl);
 if(mode==='stills'){for(const [i,t] of args.map(Number).entries()){await pg.evaluate(t=>draw(t),t);await pg.screenshot({path:`look_${String(i).padStart(2,'0')}.png`});}}
 else{const[from,to,out]=[+args[0],+args[1],args[2]];
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-crf','20','-pix_fmt','yuv420p',out],{stdio:['pipe','inherit','inherit']});
  for(let i=from;i<to;i++){await pg.evaluate(t=>draw(t),i/30);const img=await pg.screenshot({type:'jpeg',quality:93});
   if(!ff.stdin.write(img))await new Promise(r=>ff.stdin.once('drain',r));if((i-from)%150==0)console.log(out,i-from,'/',to-from);}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));}
 await b.close();
})();
