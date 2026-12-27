import * as THREE from 'three';
import {F} from './data.js';import * as snd from './sound.js';import {initShop,addCan} from './shop.js';import {initViews} from './views.js';
let P=0,opened=false;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let hold=false,cur=0,heat=0,busy=false,spin=0,spinV=0,shake=0;
/* ---------- scene ---------- */
const cv=$('#gl'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:'high-performance'});
R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.2;
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(26,1,.1,80);C.position.set(0,0,15);
// studio light: soft boxes on a dark room, so the metal has something to reflect
{const e=new THREE.Scene(),box=(x,y,z,w,h,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 e.background=new THREE.Color('#8d857e');box(-7,2,4,2.2,11,'#fff',7);box(7.5,1,2,1.5,10,'#fff',5);box(0,9,2,9,4,'#fff',4);box(0,-8,2,10,5,'#ffd9b8',1.2);box(3,3,9,1.6,3,'#fff',2.5);box(0,0,-9,14,8,'#3a3330',1);
 S.environment=new THREE.PMREMGenerator(R).fromScene(e,.03).texture}
const key=new THREE.DirectionalLight('#fff',1.6);key.position.set(-4,6,8);S.add(key);
/* label */
const FACE={
 agbalumo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<16;i++){g.save();g.rotate(i/16*TAU);g.beginPath();g.moveTo(0,0);g.lineTo(s*.16,-s*1.55);g.lineTo(-s*.16,-s*1.55);g.fill();g.restore()}},
 zobo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<5;i++){g.save();g.rotate(i/5*TAU);g.beginPath();g.ellipse(0,-s*.95,s*.62,s*.8,0,0,TAU);g.fill();g.restore()}},
 rodo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<9;i++){g.save();g.rotate(i/9*TAU);g.beginPath();g.moveTo(-s*.4,-s*.7);g.quadraticCurveTo(-s*.1,-s*1.1,s*.05,-s*1.65);g.quadraticCurveTo(s*.3,-s*1.1,s*.4,-s*.7);g.fill();g.restore()}}};
// the troublemaker: one face, three moods
function face(g,s,f,mood){FACE[f.id](g,s,f);g.fillStyle='#fff3df';g.beginPath();g.arc(0,0,s,0,TAU);g.fill();g.lineWidth=s*.085;g.strokeStyle='#26050b';g.stroke();g.fillStyle='#26050b';
 for(const k of[-1,1]){g.save();g.translate(k*s*.38,-s*.16);g.fillStyle='#26050b';g.beginPath();g.ellipse(0,0,s*.2,s*.27,0,0,TAU);g.fill();g.fillStyle='#fff3df';g.beginPath();g.arc(-s*.05,-s*.09,s*.07,0,TAU);g.fill();g.lineCap='round';g.lineWidth=s*.13;g.strokeStyle='#26050b';g.beginPath();g.moveTo(-s*.27*k*1,-s*.3+(mood==2?-s*.2:0));g.lineTo(s*.25*k,-s*.5);g.moveTo(0,0);g.stroke();g.restore()}
 g.fillStyle='#26050b';g.beginPath();g.moveTo(-s*.6,s*.25);g.quadraticCurveTo(0,s*.5,s*.62,s*.12);g.quadraticCurveTo(s*.5,s*.86,0,s*.82);g.quadraticCurveTo(-s*.45,s*.78,-s*.6,s*.25);g.fill();
 g.save();g.clip();g.fillStyle='#ff2f4d';g.beginPath();g.ellipse(s*.1,s*.82,s*.34,s*.26,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-s*.32,s*.22,s*.2,s*.17);g.restore()}
function label(f){const w=2048,h=1536,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=f.can;g.fillRect(0,0,w,h);
 // rays of trouble
 g.save();for(let q=0;q<2;q++){g.save();g.translate(w*(.25+.5*q),h*.5);g.fillStyle=f.can2;g.globalAlpha=.55;for(let i=0;i<22;i++){g.rotate(TAU/22);g.beginPath();g.moveTo(0,0);g.lineTo(90,-1400);g.lineTo(-90,-1400);g.fill()}g.restore()}g.restore();
 for(let q=0;q<2;q++){const x=w*(.25+.5*q);g.save();g.translate(x,h*.60);face(g,225,f);g.restore();
  g.save();g.translate(x,h*.235);g.rotate(-.075);g.textAlign='center';g.textBaseline='middle';g.font='218px Chango';const t='WAHALA',tw=g.measureText(t).width;g.scale(Math.min(1,900/tw),1.22);g.lineJoin='round';g.lineWidth=52;g.strokeStyle='#26050b';g.strokeText(t,0,0);g.fillStyle='#fff3df';g.fillText(t,0,0);g.restore();
  g.save();g.translate(x,h*.862);g.fillStyle='#26050b';const n=f.name.toUpperCase();g.font='74px Chango';const nw=g.measureText(n).width+90;g.beginPath();g.roundRect(-nw/2,-62,nw,124,62);g.fill();g.fillStyle=f.pop;g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,4);g.restore();
  g.fillStyle='#26050b';g.textAlign='center';g.font='700 40px "Bricolage Grotesque Variable"';g.fillText('Trouble in a can. 330 ml',x,h*.955)}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.wrapS=THREE.RepeatWrapping;return t}
/* can */
const metal=new THREE.MeshPhysicalMaterial({color:'#e9e7e4',metalness:1,roughness:.22,clearcoat:.3});
const paint=new THREE.MeshPhysicalMaterial({metalness:.12,roughness:.34,clearcoat:1,clearcoatRoughness:.12});
const can=new THREE.Group(),rig=new THREE.Group();rig.add(can);S.add(rig);
{const r=1.06,H=4.1,b=[];const P=(x,y)=>b.push(new THREE.Vector2(x,y));P(.80,-H/2);P(.92,-H/2+.1);P(1.02,-H/2+.2);P(r,-H/2+.32);for(let i=1;i<12;i++)P(r,-H/2+.32+i*(H-.86)/12);P(r,H/2-.54);P(1.045,H/2-.42);P(.985,H/2-.24);P(.9,H/2-.07);P(.86,H/2);
 const g=new THREE.LatheGeometry(b,128),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,(p.getY(i)+H/2)/H);can.add(new THREE.Mesh(g,paint));
 const T=[[.86,H/2],[.87,H/2+.05],[.905,H/2+.1],[.905,H/2+.16],[.87,H/2+.19],[.83,H/2+.17],[.80,H/2+.05],[.76,H/2+.02],[.7,H/2+.05],[0,H/2+.055]].map(v=>new THREE.Vector2(...v));const lid=new THREE.Mesh(new THREE.LatheGeometry(T,96),metal.clone());lid.material.side=2;can.add(lid);
 const B=[[0,-H/2+.22],[.6,-H/2+.12],[.72,-H/2-.03],[.77,-H/2-.03],[.8,-H/2]].map(v=>new THREE.Vector2(...v)),bm=metal.clone();bm.side=2;can.add(new THREE.Mesh(new THREE.LatheGeometry(B,96),bm));
 const s=new THREE.Shape();s.absellipse(0,0,.2,.33,0,TAU);const h=new THREE.Path();h.absellipse(0,-.13,.11,.13,0,TAU);s.holes.push(h);const tab=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:32}),metal);tab.rotation.x=-Math.PI/2;tab.position.set(0,H/2+.08,.1);can.add(tab);can.userData.tab=tab;
 // cold sweat
 const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.02,transparent:true,opacity:.34,clearcoat:1,envMapIntensity:1.6}),420),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
 for(let i=0;i<420;i++){const a=rnd(0,TAU),k=Math.pow(Math.random(),3)*.05+.012;e.set(0,a,0);q.setFromEuler(e);m.compose(new THREE.Vector3(Math.sin(a)*r,rnd(-H/2+.4,H/2-.6),Math.cos(a)*r),q,new THREE.Vector3(k,k*rnd(1,1.7),k*.5));drops.setMatrixAt(i,m)}can.add(drops)}
const tex=F.map(()=>null);
/* fruit */
const skin=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.32,clearcoat:.7,clearcoatRoughness:.25,sheen:.2,...o});
function disc(draw,s=512){const c=document.createElement('canvas');c.width=c.height=s;const g=c.getContext('2d');g.translate(s/2,s/2);draw(g,s/2);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const curveStem=(c,h=.35,r=.05)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,0,0),new THREE.Vector3(0,h*.7,0),new THREE.Vector3(h*.5,h,0)),12,r,8),skin(c));
const make={
 agbalumo(){const out=[];const orange=skin('#ff7a08',{roughness:.45,clearcoat:.4}),flesh=disc((g,s)=>{const G=g.createRadialGradient(0,0,0,0,0,s);G.addColorStop(0,'#fff0d2');G.addColorStop(.72,'#ffe1b0');G.addColorStop(.9,'#ff9d3c');G.addColorStop(1,'#f0700f');g.fillStyle=G;g.fillRect(-s,-s,2*s,2*s);for(let i=0;i<5;i++){g.save();g.rotate(i/5*TAU);g.fillStyle='#fff8ea';g.beginPath();g.ellipse(0,-s*.42,s*.2,s*.36,0,0,TAU);g.fill();g.fillStyle='#4a1a0c';g.beginPath();g.ellipse(0,-s*.43,s*.105,s*.25,0,0,TAU);g.fill();g.fillStyle='#b06a48';g.beginPath();g.ellipse(-s*.03,-s*.48,s*.025,s*.12,0,0,TAU);g.fill();g.restore()}});
  for(let i=0;i<7;i++){const o=new THREE.Group();if(i%2){o.add(new THREE.Mesh(new THREE.SphereGeometry(.62,48,32,0,TAU,0,Math.PI/2),orange));o.children[0].scale.y=.92;const f=new THREE.Mesh(new THREE.CircleGeometry(.62,48),new THREE.MeshPhysicalMaterial({map:flesh,roughness:.25,clearcoat:.8}));f.rotation.x=Math.PI/2;o.add(f)}else{const b=new THREE.Mesh(new THREE.SphereGeometry(.62,48,32),orange);b.scale.y=.92;o.add(b);const k=curveStem('#5a7a22',.28,.045);k.position.y=.53;o.add(k)}out.push(o)}return out},
 zobo(){const out=[],pet=new THREE.PlaneGeometry(1,1.15,18,18),p=pet.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,y=(p.getY(i)+.575)/1.15;const w=Math.sin(Math.min(1,y*1.12)*Math.PI*.62+.12);p.setXYZ(i,x*.5*w,y*1.1*(1-.16*x*x),.42*y*y-.18*x*x*y+.05*Math.sin(x*9+y*5)*y)}pet.computeVertexNormals();
  const pt=new THREE.CanvasTexture((()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),G=g.createLinearGradient(0,256,0,0);G.addColorStop(0,'#4d0020');G.addColorStop(.35,'#e3105c');G.addColorStop(1,'#ff6fa8');g.fillStyle=G;g.fillRect(0,0,256,256);g.strokeStyle='rgba(90,0,40,.35)';for(let i=-6;i<7;i++){g.lineWidth=2;g.beginPath();g.moveTo(128,256);g.quadraticCurveTo(128+i*12,120,128+i*24,0);g.stroke()}return c})());pt.colorSpace=THREE.SRGBColorSpace;const pm=new THREE.MeshPhysicalMaterial({map:pt,side:2,roughness:.45,sheen:1,sheenColor:new THREE.Color('#ffb3d0')});
  for(let i=0;i<7;i++){const o=new THREE.Group();for(let k=0;k<5;k++){const h=new THREE.Group(),m=new THREE.Mesh(pet,pm);m.rotation.x=.25;h.add(m);h.rotation.z=k/5*TAU;o.add(h)}const st=new THREE.Mesh(new THREE.CylinderGeometry(.03,.045,.85,10),skin('#ffd7a0'));st.rotation.x=Math.PI/2;st.position.z=.45;o.add(st);const an=new THREE.InstancedMesh(new THREE.SphereGeometry(.045,8,6),skin('#ffcf2e'),26),mm=new THREE.Matrix4();for(let k=0;k<26;k++){const a=k*2.4;mm.makeTranslation(Math.cos(a)*.1,Math.sin(a)*.1,.5+k*.016);an.setMatrixAt(k,mm)}o.add(an);o.scale.setScalar(.78);out.push(o)}return out},
 rodo(){const out=[],g=new THREE.SphereGeometry(.6,64,48),p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const a=Math.atan2(v.z,v.x),y=v.y/.6,k=1+.13*Math.cos(a*4+y)*(1-y*y*.5)-.1*Math.max(0,-y);v.x*=k;v.z*=k;v.y*=y>0?.62-.12*(1-Math.hypot(v.x,v.z)):.95;p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
  const lime=disc((c,s)=>{c.fillStyle='#3f8f12';c.beginPath();c.arc(0,0,s,0,TAU);c.fill();c.fillStyle='#f5ffd4';c.beginPath();c.arc(0,0,s*.92,0,TAU);c.fill();for(let i=0;i<9;i++){c.save();c.rotate(i/9*TAU);c.fillStyle='#b7e33a';c.beginPath();c.moveTo(0,-s*.07);c.lineTo(-s*.27,-s*.72);c.quadraticCurveTo(0,-s*.93,s*.27,-s*.72);c.closePath();c.fill();c.fillStyle='#d9f57d';c.beginPath();c.ellipse(-s*.06,-s*.55,s*.04,s*.2,.15,0,TAU);c.fill();c.restore()}});
  const cols=['#ff2a14','#ffb400','#ff2a14','#ff6a00'];for(let i=0;i<7;i++){const o=new THREE.Group();if(i%3==1){const m=new THREE.MeshPhysicalMaterial({map:lime,roughness:.2,clearcoat:1});o.add(new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.16,64),[skin('#3f8f12'),m,m]))}else{o.add(new THREE.Mesh(g,skin(cols[i%4],{roughness:.18,clearcoat:1})));const k=curveStem('#4d8a1c',.45,.06);k.position.y=.27;o.add(k)}out.push(o)}return out}};
// where each piece hangs: some in front of the can, some behind
const spots=[[-3.5,1.55,1.4,1.05],[2.75,-1.05,2.2,1.05],[-2.0,.15,3,.62],[2.75,1.85,-1.5,.9],[-5.2,-.6,-2.5,1],[5.3,.7,-2.5,1.1],[-1.5,-2.9,-2,.8]],spotsM=[[-1.45,2.05,1.6,.72],[1.35,.35,2.4,.6],[-1.35,-1.2,2.2,.55],[1.5,1.95,-1.4,.7],[-1.95,.2,-2.6,.75],[2.0,-1.1,-2.6,.75],[-1.9,-1.9,-2.6,.6]];
let fruit=[];const bag=new THREE.Group();S.add(bag);
function dress(i){const f=F[i];paint.map=tex[i]||(tex[i]=label(f));paint.needsUpdate=true;fruit.forEach(o=>bag.remove(o));fruit=(f.group||(f.group=make[f.id]())).map((o,k)=>{o.userData={r:[rnd(-.35,.35),rnd(-.4,.4),rnd(-.25,.25)],p:rnd(0,9),b:0,vx:0,vy:0,ox:0,oy:0};o.rotation.set(k%2?-.9:rnd(-.5,.5),rnd(-.6,.6),rnd(-.7,.7));if(f.id=='rodo'&&k%3==1)o.rotation.set(1.15,.3,.3);if(f.id=='zobo')o.rotation.set(rnd(-.4,.4),rnd(-.5,.5),rnd(0,3));bag.add(o);return o})}
/* ---------- page ---------- */
function skinPage(i){const f=F[i],s=document.documentElement.style;for(const k of['bg','deep','ink','pop'])s.setProperty('--'+k,f[k]);$('meta[name=theme-color]').content=f.bg;$('#name').textContent=f.name;$('#line').textContent=f.line;$('#side').innerHTML=f.side.map(x=>`<li>${x}</li>`).join('');$('#add b').textContent=f.name;$('#more').href='#'+f.id;$$('.beat').forEach((b,k)=>{b.children[0].textContent=f.beats[k][0];b.children[1].textContent=f.beats[k][1]});$$('.hot i').forEach((e,k)=>e.classList.toggle('on',k<f.heat));$$('.pick button').forEach((b,k)=>b.setAttribute('aria-pressed',k==i))}
const foam=$('#foam'),fx=foam.getContext('2d');let bubbles=[],phase=0,t0=0,nextI=0;
function burst(i){if(busy)return;busy=true;nextI=i;heat=0;const w=foam.width=innerWidth,h=foam.height=innerHeight,n=still?0:150;bubbles=Array.from({length:n},(_,k)=>{const a=rnd(0,TAU),d=Math.sqrt(Math.random());return{x:w/2+Math.cos(a)*d*w*.72,y:h*.42+Math.sin(a)*d*h*.75,r:rnd(.09,.24)*Math.max(w,h)*.62,s:d*.34+rnd(0,.1),c:k%5?'#fff6e6':'#ffe9c6'}}).sort((a,b)=>a.s-b.s);phase=1;t0=0;foam.style.display='block';snd.pop();if(navigator.vibrate)navigator.vibrate([30,40,120]);if(still){finish()}}
function finish(){cur=nextI;dress(cur);skinPage(cur);spinV=.34;phase=2;t0=0;can.userData.drop=1}
function drawFoam(dt){if(!phase)return;t0+=Math.min(.045,dt);const w=foam.width,h=foam.height,t=t0;fx.clearRect(0,0,w,h);
 if(phase==1){for(const b of bubbles){const k=Math.min(1,Math.max(0,(t-b.s)/.34));if(!k)continue;const e=1-Math.pow(1-k,3),r=b.r*e;fx.fillStyle=b.c;fx.beginPath();fx.arc(b.x,b.y,r,0,TAU);fx.fill();fx.strokeStyle='rgba(120,60,20,.13)';fx.lineWidth=3;fx.stroke();fx.fillStyle='rgba(255,255,255,.85)';fx.beginPath();fx.ellipse(b.x-r*.38,b.y-r*.4,r*.17,r*.1,-.7,0,TAU);fx.fill()}
  if(t>.85){fx.fillStyle='#fff6e6';fx.fillRect(0,0,w,h);finish()}}
 else{const k=Math.min(1,t/.95),e=k*k*(3-2*k),y=-90+(h+230)*e;fx.fillStyle='#fff6e6';fx.beginPath();fx.moveTo(0,h);const n=Math.max(7,Math.round(w/95)),st=w/n;fx.lineTo(0,y);for(let i=0;i<n;i++){const d=Math.sin(i*2.3)*46;fx.arc(i*st+st/2,y+d,st*.62,Math.PI,0)}fx.lineTo(w,h);fx.closePath();fx.fill();if(k==1){phase=0;foam.style.display='none';busy=false}}}
const size=()=>{const w=innerWidth,h=$('#hero').clientHeight;R.setPixelRatio(Math.min(devicePixelRatio,w<800?1.75:1.6));R.setSize(w,h,false);C.aspect=w/h;C.position.z=w/h<.8?18.5:15;C.updateProjectionMatrix()};
let mx=0,my=0,drag=null;
const clock=new THREE.Clock();let seen=true;
function tick(){requestAnimationFrame(tick);const now=performance.now(),dt=Math.min(.05,clock.getDelta());drawFoam(dt);if(!seen||!opened)return;draw(dt,now/1000)}
function draw(dt,t){const m=C.aspect<.8,sp=m?spotsM:spots;
 if(hold){stir(dt*.62);turnV+=rnd(-.02,.02)}if(!busy)heat=Math.max(0,heat-dt*.07);const h=heat;spinV*=Math.pow(.06,dt);spin+=spinV+(still?0:dt*.22*(drag?0:1));shake*=Math.pow(.02,dt);
 can.rotation.y=-Math.PI/2+Math.sin(spin*.6)*.42+(spin>50?0:0)+(drag?0:0)+turn;turnV*=Math.pow(.05,dt);turn+=turnV;if(!drag)turn+=(Math.round(turn/Math.PI)*Math.PI-turn)*Math.min(1,dt*2.2);
 const j=h*h*.12+shake*.1;rig.position.set((m?0:.0)+(Math.random()-.5)*j,(m?.72:-.05)+Math.sin(t*1.1)*.07+(Math.random()-.5)*j,0);rig.rotation.set(.1+my*.1,mx*.14,-.13+Math.sin(t*.9)*.025+(Math.random()-.5)*j*.6);rig.scale.setScalar(m?.9:1.08);
 {const e=k=>{const v=Math.min(1,Math.max(0,k));return v*v*(3-2*v)},A=e((P-.08)/.16),B=e((P-.38)/.16),D=e((P-.68)/.16),side=m?0:2.5;rig.position.x+=side*(A-2*B+2*D);rig.position.y+=m?.5*A:0;const k=1+(m?-.12:.06)*A+(m?.22:.5)*B-(m?.2:.5)*D;rig.scale.multiplyScalar(k);rig.rotation.z+=.3*A-.36*B+.2*D;can.rotation.y+=(A+B+D)*Math.PI;if(B)rig.position.y-=(m?.0:.25)*(B-D);bag.position.x=side*.5*(A-2*B+2*D);bag.scale.setScalar(1+.12*A)}
 let d=can.userData.drop||0;if(d>0){d=Math.max(0,d-dt*1.15);can.userData.drop=d;rig.position.y+=d*d*7;rig.rotation.x-=d*2.2}
 if(phase==1){const k=t0/.85;rig.position.y+=k*k*4;rig.rotation.z+=k*.7}
 can.userData.tab.rotation.x=-Math.PI/2+h*.25;
 fruit.forEach((o,i)=>{const s=sp[i],u=o.userData;u.vx+=-u.ox*dt*7;u.vy+=-u.oy*dt*7;u.vx*=Math.pow(.15,dt);u.vy*=Math.pow(.15,dt);u.ox+=u.vx*dt;u.oy+=u.vy*dt;const enter=d*(i%2?1:-1)*5;o.position.set(s[0]+u.ox+enter+mx*(s[2]*.16)+Math.sin(t*.6+u.p)*.09,s[1]+u.oy+(m?.9:0)+my*-(s[2]*.1)+Math.sin(t*.8+u.p*2)*.13,s[2]);o.scale.setScalar(s[3]*(F[cur].id=='zobo'?.78:1));if(!still){o.rotation.x+=u.r[0]*dt*(1+h*5);o.rotation.y+=u.r[1]*dt*(1+h*5);o.rotation.z+=u.r[2]*dt*(1+h*5)}});
 $('#gauge i').style.transform=`scaleX(${h})`;const lv=h<.04?'Calm':h<.35?'Small wahala':h<.7?'Big wahala':'WAHALA!';if($('#lv').textContent!=lv)$('#lv').textContent=lv;
 R.render(S,C);if(h>=.96)burst((cur+1)%3)}
let turn=0,turnV=0;
function stir(v){if(busy||P>.12)return;snd.rattle(heat);heat=Math.min(1,heat+v);shake=Math.min(1,shake+v*3);for(const o of fruit){o.userData.vx+=rnd(-1,1)*v*9;o.userData.vy+=rnd(-1,1)*v*9}}
/* ---------- hands ---------- */
cv.addEventListener('pointerdown',e=>{snd.wake();drag={x:e.clientX,y:e.clientY,dir:0};cv.setPointerCapture(e.pointerId)});
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dir=Math.sign(dx);turnV=dx*.0022;turn+=dx*.006;stir(Math.min(.03,Math.hypot(dx,dy)*.00055)*(dir&&dir!=drag.dir?3.5:1));drag={x:e.clientX,y:e.clientY,dir}});
const up=()=>drag=null;addEventListener('pointerup',up);addEventListener('pointercancel',up);
let last=null;const motion=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;if(last){const d=Math.abs(a.x-last.x)+Math.abs(a.y-last.y)+Math.abs(a.z-last.z);if(d>13)stir(Math.min(.09,d*.0022))}last={x:a.x,y:a.y,z:a.z}};
const sb=$('#shake');
sb.addEventListener('pointerdown',async()=>{snd.wake();stir(.05);hold=true;const D=window.DeviceMotionEvent;if(D?.requestPermission&&!sb.dataset.ok){sb.dataset.ok=1;try{if(await D.requestPermission()=='granted')addEventListener('devicemotion',motion)}catch{}}});
for(const n of['pointerup','pointerleave','pointercancel'])sb.addEventListener(n,()=>hold=false);sb.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();stir(.12)}});sb.addEventListener('contextmenu',e=>e.preventDefault());
if(window.DeviceMotionEvent&&!DeviceMotionEvent.requestPermission)addEventListener('devicemotion',motion);
const go=i=>{if(i!=cur)burst(i)};
function open(fast){if(opened)return;opened=true;const d=$('#door');document.documentElement.classList.remove('shut');try{sessionStorage.wh_open=1}catch{}can.userData.drop=still?0:1;if(fast||still)return d.remove();snd.wake();snd.door();d.classList.add('go');setTimeout(()=>{d.remove();$('#shake').focus({preventScroll:true})},1500)}
const story=$('#story'),beats=$$('.beat'),ui=$('#ui');
const D='#26050b',L='#fff3df';function head(){const v=$('#view');let c;if(!v.hidden)c=v.className=='flav'?[v.style.getPropertyValue('--ink'),v.style.getPropertyValue('--bg')]:[D,L];else{const el=[...$('#main').children,...$$('footer')].find(e=>{const r=e.getBoundingClientRect();return r.top<=34&&r.bottom>34}),id=el?.id;c=id=='test'||id=='fx'?[L,D]:id=='bands'||id=='box'?[D,L]:null}const s=$('header').style;if(c){s.setProperty('--hc',c[0]);s.setProperty('--hb',c[1])}else{s.removeProperty('--hc');s.removeProperty('--hb')}}
function onScroll(){head();if($('#main').hidden)return;const r=story.getBoundingClientRect(),n=story.offsetHeight-innerHeight;P=n>0?Math.min(1,Math.max(0,-r.top/n)):0;const o=Math.max(0,1-P/.07);ui.style.opacity=o;ui.inert=o<.3;$('#word').style.opacity=1-Math.min(1,Math.max(0,(P-.02)/.08))*.55;beats.forEach((b,k)=>{const c=.27+k*.3,v=Math.max(0,1-Math.pow(Math.abs(P-c)/.13,4)),end=k==2&&P>c?1:v;b.style.opacity=end;b.style.transform=`translateY(${(c-P)*(k==2&&P>c?0:260)}px)`});}
(async()=>{await Promise.all([document.fonts.load('100px Chango','WAHALA'),document.fonts.load('700 40px "Bricolage Grotesque Variable"','₦330')]);
 $$('.pick button').forEach((b,i)=>{b.querySelector('img').src=F[i].img;b.addEventListener('click',()=>go(i))});$('#add').addEventListener('click',()=>{addCan(cur);can.userData.nod=1});
 initShop({flavour:()=>cur});initViews({go,burst,cur:()=>cur});addEventListener('hashchange',()=>setTimeout(head));skinPage(0);dress(0);size();onScroll();draw(.016,0);addEventListener('resize',()=>{size();onScroll()});addEventListener('scroll',onScroll,{passive:true});new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(cv);
 let skip=/order=|#./.test(location.search+location.hash);try{skip||=!!sessionStorage.wh_open}catch{}if(skip)open(true);else{const b=$('#open');b.disabled=false;b.textContent='Open the fridge';$('#door').addEventListener('click',()=>open())}
 $('#snd').addEventListener('click',e=>{const v=snd.toggle();e.currentTarget.setAttribute('aria-pressed',v);e.currentTarget.textContent=v?'Sound on':'Sound off'});$('#snd').textContent=snd.isOn()?'Sound on':'Sound off';$('#snd').setAttribute('aria-pressed',snd.isOn());
 tick();let w=0;const warm=()=>{if(++w>2)return;if(busy)return w--,setTimeout(warm,900);const f=F[w];tex[w]||=label(f);f.group||=make[f.id]();const g=new THREE.Group();f.group.forEach(o=>o.parent||g.add(o));R.initTexture(tex[w]);const k=new THREE.Scene();k.environment=S.environment;k.add(g,new THREE.DirectionalLight());R.compile(k,C);[...g.children].forEach(o=>g.remove(o));setTimeout(warm,500)};setTimeout(warm,900);
 window.__w={burst,draw,open,onScroll,cur:()=>cur,set:i=>{cur=i;dress(i);skinPage(i);can.userData.drop=0}}})();
