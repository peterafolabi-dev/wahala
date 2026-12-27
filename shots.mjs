import {createRequire} from 'module';const p=createRequire('/tmp/f/x.js')('puppeteer-core');const only=process.argv[2];
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
for(const [n,w,h] of [['d',1440,810],['m',390,844]]){const g=await b.newPage();g.on('pageerror',e=>console.log('ERR',n,e.message,(e.stack||'').slice(0,200)));g.on('console',m=>m.type()=='error'&&console.log(m.text().slice(0,200)));await g.setViewport({width:w,height:h,isMobile:n=='m',hasTouch:n=='m'});
await g.evaluateOnNewDocument(()=>{window.requestAnimationFrame=()=>1});await g.goto('file:///home/claude/wahala/dist/index.html');await g.waitForFunction('window.__w',{timeout:60000});const S=async k=>g.screenshot({path:`/tmp/v-${n}-${k}.jpg`,type:'jpeg',quality:82});
await S('0door');await g.evaluate(()=>{__w.open(true);__w.set(0)});const at=async(q,i,k)=>{await g.evaluate((q,i)=>{if(i!=null)__w.set(i);const s=document.querySelector('#story');scrollTo(0,q*(s.offsetHeight-innerHeight));__w.onScroll();for(let k=0;k<3;k++)__w.draw(.016,2)},q,i);await S(k)};
await at(0,0,'1hero');await at(.27,0,'2b1');await at(.57,2,'3b2');await at(.9,1,'4b3');
for(const [s,k] of [['#bands','5bands'],['#test','6test'],['#box','7box'],['#map','8map'],['footer','9foot']]){await g.evaluate(s=>document.querySelector(s).scrollIntoView(),s);await new Promise(r=>setTimeout(r,700));await S(k)}
for(const [s,k] of [['#zobo','Aflav'],['#owner','Bowner']]){await g.evaluate(s=>location.hash=s,s);await new Promise(r=>setTimeout(r,900));await S(k);console.log(n,k,await g.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.body.scrollHeight]))}
await g.evaluate(()=>location.hash='');await new Promise(r=>setTimeout(r,300));console.log(n,'home',await g.evaluate(()=>document.documentElement.scrollWidth-innerWidth))}
await b.close()
