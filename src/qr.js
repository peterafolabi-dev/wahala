import make from 'qrcode-generator';
/** Printed codes cannot be changed later, so they always use the main address. */
export const HOME='https://drink-wahala.vercel.app/';
export function qr(g,x,y,size,{to='',ink='#26050b',paper='#fff3df',mark}={}){const q=make(0,mark?'H':'M');q.addData(HOME+to);q.make();const n=q.getModuleCount(),m=size/(n+4);g.save();g.fillStyle=paper;g.fillRect(x,y,size,size);g.translate(x+2*m,y+2*m);g.fillStyle=ink;for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))g.fillRect(c*m,r*m,m+.6,m+.6);if(mark){const k=n*m*.2;g.translate(n*m/2,n*m/2);g.fillStyle=paper;g.beginPath();g.arc(0,0,k*.62,0,7);g.fill();mark(g,k*.5)}g.restore()}
