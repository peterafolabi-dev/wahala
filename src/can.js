import * as THREE from 'three';import {qr} from './qr.js';import {flat,small} from './gl.js';
const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
// studio light: soft boxes on a dark room, so the metal has something to reflect
let light;addEventListener('engineback',()=>light=null,true);export function studio(R){if(flat)return null;if(light)return light;const e=new THREE.Scene(),box=(x,y,z,w,h,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 e.background=new THREE.Color('#8d857e');box(-7,2,4,2.2,11,'#fff',7);box(7.5,1,2,1.5,10,'#fff',5);box(0,9,2,9,4,'#fff',4);box(0,-8,2,10,5,'#ffd9b8',1.2);box(3,3,9,1.6,3,'#fff',2.5);box(0,0,-9,14,8,'#3a3330',1);
 return light=new THREE.PMREMGenerator(R.real).fromScene(e,.03).texture}
const FACE={
 agbalumo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<16;i++){g.save();g.rotate(i/16*TAU);g.beginPath();g.moveTo(0,0);g.lineTo(s*.16,-s*1.55);g.lineTo(-s*.16,-s*1.55);g.fill();g.restore()}},
 zobo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<5;i++){g.save();g.rotate(i/5*TAU);g.beginPath();g.ellipse(0,-s*.95,s*.62,s*.8,0,0,TAU);g.fill();g.restore()}},
 rodo(g,s,f){g.fillStyle=f.pop;for(let i=0;i<9;i++){g.save();g.rotate(i/9*TAU);g.beginPath();g.moveTo(-s*.4,-s*.7);g.quadraticCurveTo(-s*.1,-s*1.1,s*.05,-s*1.65);g.quadraticCurveTo(s*.3,-s*1.1,s*.4,-s*.7);g.fill();g.restore()}},
 crown(g,s,f){g.fillStyle=f.pop;g.beginPath();g.moveTo(-s*.95,-s*.55);g.lineTo(-s*1.15,-s*1.6);g.lineTo(-s*.5,-s*1.15);g.lineTo(0,-s*1.85);g.lineTo(s*.5,-s*1.15);g.lineTo(s*1.15,-s*1.6);g.lineTo(s*.95,-s*.55);g.fill()},
 horns(g,s,f){g.fillStyle=f.pop;for(const k of[-1,1]){g.beginPath();g.moveTo(k*s*.3,-s*.85);g.quadraticCurveTo(k*s*.7,-s*1.5,k*s*1.25,-s*1.6);g.quadraticCurveTo(k*s*1.25,-s*.9,k*s*.85,-s*.4);g.fill()}},
 none(){}};
// one troublemaker, five moods
export const MOODS=['Wicked','Side eye','Laughing','Sleepy','Shocked'];
export function face(g,s,f){const D='#26050b',L='#fff3df',m=f.mood||0;FACE[f.top||f.id](g,s,f);g.fillStyle=L;g.beginPath();g.arc(0,0,s,0,TAU);g.fill();g.lineWidth=s*.085;g.strokeStyle=D;g.stroke();g.lineCap='round';
 for(const k of[-1,1]){g.save();g.translate(k*s*.38,-s*.16);g.fillStyle=g.strokeStyle=D;g.lineWidth=s*.13;
  if(m==2){g.beginPath();g.moveTo(-s*.22,s*.06);g.quadraticCurveTo(0,-s*.32,s*.22,s*.06);g.stroke()}
  else{const big=m==4?1.35:1;g.beginPath();g.ellipse(0,0,s*.2*big,s*.27*big,0,0,TAU);if(m==1||m==4){g.fillStyle='#fff';g.fill();g.lineWidth=s*.07;g.stroke();g.fillStyle=D;g.beginPath();g.arc(m==1?s*.09:0,m==1?s*.05:0,s*.11,0,TAU);g.fill()}else{g.fill();g.fillStyle=L;g.beginPath();g.arc(-s*.05,-s*.09,s*.07,0,TAU);g.fill()}
   if(m==3||m==1){g.fillStyle=L;g.fillRect(-s*.3,-s*.4,s*.6,s*(m==3?.42:.3));g.lineWidth=s*.09;g.beginPath();g.moveTo(-s*.24,m==3?s*.02:-s*.1);g.lineTo(s*.24,m==3?s*.02:-s*.1);g.stroke()}
   if(m==0){g.lineWidth=s*.13;g.beginPath();g.moveTo(-s*.27*k,-s*.3);g.lineTo(s*.25*k,-s*.5);g.stroke()}}
  g.restore()}
 g.fillStyle=g.strokeStyle=D;if(m==1||m==3){g.lineWidth=s*.1;g.beginPath();g.moveTo(-s*.35,s*.48);g.quadraticCurveTo(s*.1,m==3?s*.42:s*.6,s*.42,s*.3);g.stroke();return}
 if(m==4){g.beginPath();g.ellipse(0,s*.5,s*.2,s*.27,0,0,TAU);g.fill();return}
 g.beginPath();g.moveTo(-s*.6,s*.25);g.quadraticCurveTo(0,s*.5,s*.62,s*.12);g.quadraticCurveTo(s*.5,s*.86,0,s*.82);g.quadraticCurveTo(-s*.45,s*.78,-s*.6,s*.25);g.fill();
 g.save();g.clip();g.fillStyle='#ff2f4d';g.beginPath();g.ellipse(s*.1,s*.82,s*.34,s*.26,0,0,TAU);g.fill();g.fillStyle='#fff';g.fillRect(-s*.32,s*.22,s*.2,s*.17);g.restore()}
/* patterns wrap round the can, so each one must meet itself at the seam */
export const PATTERNS={rays(g,w,h){for(let q=0;q<2;q++){g.save();g.translate(w*(.25+.5*q),h*.5);g.globalAlpha=.55;for(let i=0;i<22;i++){g.rotate(TAU/22);g.beginPath();g.moveTo(0,0);g.lineTo(90,-1400);g.lineTo(-90,-1400);g.fill()}g.restore()}},
 danfo(g,w,h){g.save();g.globalAlpha=.85;for(let i=-4;i<18;i++){const x=i*w/8;g.beginPath();g.moveTo(x,h);g.lineTo(x+110,h);g.lineTo(x+110+h*.5,0);g.lineTo(x+h*.5,0);g.fill()}g.restore()},
 ankara(g,w,h){const n=8,s=w/n;for(let y=0;y<7;y++)for(let x=0;x<=n;x++){const X=x*s+(y%2?s/2:0),Y=y*s*.92+40;g.globalAlpha=.8;g.beginPath();g.arc(X,Y,s*.42,0,TAU);g.arc(X,Y,s*.3,0,TAU,true);g.fill();g.beginPath();g.arc(X,Y,s*.17,0,TAU);g.fill()}g.globalAlpha=1},
 bolts(g,w,h){g.globalAlpha=.8;for(let i=0;i<8;i++)for(let j=0;j<3;j++){g.save();g.translate((i+.5)*w/8,(j+.5)*h/3+(i%2?110:-110));g.beginPath();[[20,-190],[-85,30],[-12,30],[-34,190],[85,-46],[10,-46],[62,-190]].forEach((p,k)=>g[k?'lineTo':'moveTo'](...p));g.fill();g.restore()}g.globalAlpha=1},
 plain(){}};
export function draw(f){const w=2048,h=1536,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle=f.can;g.fillRect(0,0,w,h);g.save();g.fillStyle=f.can2;PATTERNS[f.pattern||'rays'](g,w,h);g.restore();
 {const x=w*.25;g.save();g.translate(x,h*.60);face(g,225,f);g.restore();
  g.save();g.translate(x,h*.235);g.rotate(-.075);g.textAlign='center';g.textBaseline='middle';g.font='218px Chango';const t=f.title||'WAHALA',tw=g.measureText(t).width;const k=Math.min(1.25,880/tw);g.scale(k,Math.min(1.35,Math.max(k,.85)*1.22));g.lineJoin='round';g.lineWidth=52;g.strokeStyle='#26050b';g.strokeText(t,0,0);g.fillStyle='#fff3df';g.fillText(t,0,0);g.restore();
  g.save();g.translate(x,h*.862);g.fillStyle='#26050b';const n=f.name.toUpperCase();g.font='74px Chango';const z=Math.min(1,740/g.measureText(n).width);g.scale(z,z);const nw=g.measureText(n).width+90;g.beginPath();g.roundRect(-nw/2,-62,nw,124,62);g.fill();g.fillStyle=f.pop;g.textAlign='center';g.textBaseline='middle';g.fillText(n,0,4);g.restore();
  g.fillStyle='#26050b';g.textAlign='center';g.font='700 40px "Bricolage Grotesque Variable"';g.fillText('Trouble in a can. 330 ml',x,h*.955)}
 /* the back: a real code to scan, and the small print */
 {const x=w*.75,D='#26050b';g.save();g.fillStyle='#fff3df';g.beginPath();g.roundRect(x-330,h*.13,660,h*.76,46);g.fill();g.fillStyle=D;g.textAlign='center';g.textBaseline='alphabetic';g.font='74px Chango';g.fillText('Scan for trouble',x,h*.13+104,590);qr(g,x-235,h*.13+140,470);g.font='800 40px "Bricolage Grotesque Variable"';g.fillText('Keep cold. Keep away from your ex.',x,h*.13+676,590);g.font='600 33px "Bricolage Grotesque Variable"';(f.inside?['Inside: '+f.inside.slice(0,3).join(', ')+',',f.inside.slice(3).join(', ')+'. 330 ml.']:['Inside: exactly what you think.','330 ml.']).concat(['A concept drink by Afolabi Peter. Not on sale.']).forEach((t,k)=>g.fillText(t,x,h*.13+738+k*46,590));
  g.fillStyle=D;let bx=x-200;for(let k=0;bx<x+200;k++){const b=[4,8,4,12,6][(k*7+k%3)%5];g.fillRect(bx,h*.13+880,b,120);bx+=b+[6,4,9][k%3]}g.restore()}
 return c}
export function label(f,size=2048){let c=draw(f);if(size<2048){const d=document.createElement('canvas');d.width=size;d.height=size*.75;d.getContext('2d').drawImage(c,0,0,d.width,d.height);c=d}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.wrapS=THREE.RepeatWrapping;return t}
const metal=new THREE.MeshPhysicalMaterial({color:'#e9e7e4',metalness:1,roughness:.22,clearcoat:.3});
export const mkPaint=()=>new THREE.MeshPhysicalMaterial({metalness:.12,roughness:.34,clearcoat:1,clearcoatRoughness:.12});
export function mkCan(paint){const can=new THREE.Group();const r=1.06,H=4.1,b=[];const P=(x,y)=>b.push(new THREE.Vector2(x,y));P(.80,-H/2);P(.92,-H/2+.1);P(1.02,-H/2+.2);P(r,-H/2+.32);for(let i=1;i<12;i++)P(r,-H/2+.32+i*(H-.86)/12);P(r,H/2-.54);P(1.045,H/2-.42);P(.985,H/2-.24);P(.9,H/2-.07);P(.86,H/2);
 const g=new THREE.LatheGeometry(b,128),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setY(i,(p.getY(i)+H/2)/H);can.add(new THREE.Mesh(g,paint));
 const T=[[.86,H/2],[.87,H/2+.05],[.905,H/2+.1],[.905,H/2+.16],[.87,H/2+.19],[.83,H/2+.17],[.80,H/2+.05],[.76,H/2+.02],[.7,H/2+.05],[0,H/2+.055]].map(v=>new THREE.Vector2(...v));const lid=new THREE.Mesh(new THREE.LatheGeometry(T,96),metal.clone());lid.material.side=2;can.add(lid);
 const B=[[0,-H/2+.22],[.6,-H/2+.12],[.72,-H/2-.03],[.77,-H/2-.03],[.8,-H/2]].map(v=>new THREE.Vector2(...v)),bm=metal.clone();bm.side=2;can.add(new THREE.Mesh(new THREE.LatheGeometry(B,96),bm));
 const s=new THREE.Shape();s.absellipse(0,0,.2,.33,0,TAU);const h=new THREE.Path();h.absellipse(0,-.13,.11,.13,0,TAU);s.holes.push(h);const tab=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.03,bevelSize:.02,bevelThickness:.02,bevelSegments:3,curveSegments:32}),metal);tab.rotation.x=-Math.PI/2;tab.position.set(0,H/2+.08,.1);can.add(tab);can.userData.tab=tab;
 // cold sweat
 const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.02,transparent:true,opacity:.34,clearcoat:1,envMapIntensity:1.6}),small?240:420),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
 for(let i=0;i<(small?240:420);i++){const a=rnd(0,TAU),k=Math.pow(Math.random(),3)*.05+.012;e.set(0,a,0);q.setFromEuler(e);m.compose(new THREE.Vector3(Math.sin(a)*r,rnd(-H/2+.4,H/2-.6),Math.cos(a)*r),q,new THREE.Vector3(k,k*rnd(1,1.7),k*.5));drops.setMatrixAt(i,m)}can.add(drops);return can}
