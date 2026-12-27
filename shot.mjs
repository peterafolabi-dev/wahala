import {createRequire} from 'module';const p=createRequire('/tmp/f/x.js')('puppeteer-core');
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for(const [n,w,h,d] of [['d',1440,810,1],['m',390,844,1.5]]){const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',e.message));g.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,300)));await g.setViewport({width:w,height:h,deviceScaleFactor:d,isMobile:n=='m',hasTouch:n=='m'});
await g.evaluateOnNewDocument(()=>{const q=[];window.requestAnimationFrame=f=>(q[0]=f,1);window.__q=q});await g.goto('file:///home/claude/wahala/dist/index.html');await g.waitForFunction('window.__w',{timeout:60000});
for(const i of (process.argv[2]||'0,1,2').split(',')){await g.evaluate(i=>{__w.set(+i);__w.draw(.016,2)},i);await g.screenshot({path:`/tmp/w-${n}${i}.jpg`,type:'jpeg',quality:88})}
if(process.argv[3]){await g.evaluate(()=>{__w.add([0,1,2,0]);document.querySelector('#pack').scrollIntoView()});await g.screenshot({path:`/tmp/w-${n}p.jpg`,type:'jpeg',quality:88});console.log(n,await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth))}}
await b.close()
