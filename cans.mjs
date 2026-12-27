import {createRequire} from 'module';const p=createRequire('/tmp/f/x.js')('puppeteer-core');import {execSync} from 'child_process';
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const g=await b.newPage();await g.setViewport({width:1100,height:1100,deviceScaleFactor:1});await g.evaluateOnNewDocument(()=>{window.requestAnimationFrame=()=>1});await g.goto('file:///home/claude/wahala/dist/index.html');await g.waitForFunction('window.__w',{timeout:60000});
await g.addStyleTag({content:'html,#hero{background:none!important}#word,header,.say,.pick,.meter{display:none!important}'});
for(const [i,n] of ['agbalumo','zobo','rodo'].entries()){await g.evaluate(i=>{__w.set(i);__w.solo&&__w.solo();__w.draw(.0001,0)},i);await g.screenshot({path:`/tmp/can-${n}.png`,omitBackground:true})}
await b.close();
