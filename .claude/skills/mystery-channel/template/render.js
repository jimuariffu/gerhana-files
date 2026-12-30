const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
(async()=>{
 const beats=JSON.parse(fs.readFileSync('audio/beats.json')),dur=beats.at(-1).end+1.6,fps=30;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const pg=await b.newPage({viewport:{width:1080,height:1920}});
 pg.on('pageerror',e=>console.log(e.message));
 await pg.route('http://x/**',rt=>{const f=path.join(__dirname,new URL(rt.request().url()).pathname);
  rt.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'font/woff2'});});
 await pg.goto('http://x/index.html');await pg.waitForFunction('window.ready',null,{timeout:120000});
 await pg.evaluate(([b,d])=>setup(b,d),[beats,dur]);
 const stills=process.argv[2]==='stills';
 if(stills){for(const t of[1.5,beats[1].start+2.6,dur-1.2]){await pg.evaluate(t=>draw(t),t);await pg.screenshot({path:`s_${Math.round(t)}.png`});}}
 else{
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',''+fps,'-i','-','-i','audio/voiceover.wav',
  '-i','audio/ambient.wav','-filter_complex',
  '[1]aresample=48000,apad[v];[2]volume=0.7[w];[v][w]amix=inputs=2:duration=shortest:normalize=0,loudnorm=I=-15:TP=-1.5[a]',
  '-map','0:v','-map','[a]','-c:v','libx264','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-ar','48000','-t',''+dur,'look_test.mp4'],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<Math.ceil(dur*fps);i++){await pg.evaluate(t=>draw(t),i/fps);
   const img=await pg.screenshot({type:'jpeg',quality:93});if(!ff.stdin.write(img))await new Promise(r=>ff.stdin.once('drain',r));}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('done',dur.toFixed(1));
 }
 await b.close();
})();
