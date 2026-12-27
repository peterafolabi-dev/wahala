import {readFileSync as r,writeFileSync as w,mkdirSync} from 'fs';import {build} from 'esbuild';
const f=(n,p,u,wt)=>`@font-face{font-family:"${n}";font-weight:${wt};font-display:block;src:url(data:font/woff2;base64,${r('node_modules/'+p).toString('base64')}) format("woff2");unicode-range:${u}}`;
const L='U+0-FF,U+131,U+2000-206F',X='U+100-24F,U+20A0-20C0';
const css=f('Chango','@fontsource/chango/files/chango-latin-400-normal.woff2',L,400)+f('Bricolage Grotesque Variable','@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',L,'200 800')+f('Bricolage Grotesque Variable','@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-ext-wght-normal.woff2',X,'200 800');
const o=await build({entryPoints:['src/app.js'],bundle:true,minify:true,write:false,format:'iife',target:'es2022',loader:{'.webp':'dataurl'}});
const js=o.outputFiles[0].text.replace(/<\/script/g,'<\\/script');mkdirSync('dist',{recursive:true});
for(const f of ['og.jpg','ad-wide.mp4','ad-tall.mp4','ad-wide.jpg','ad-tall.jpg'])try{w('dist/'+f,r('src/'+f))}catch{};w('dist/index.html',r('src/index.html','utf8').replace('/*FONTS*/',()=>css).replace('/*APP*/',()=>js));console.log((r('dist/index.html').length/1024|0)+' kB');
