import * as T from 'three';
import {RoundedBoxGeometry as RB} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export {T};
export const scene=new T.Scene();
let seed=7;export const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
export const M=(c,o={})=>new T.MeshLambertMaterial({color:c,...o});
const mc={};export const m=c=>mc[c]??=M(c);
export const basic=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const sh=x=>{x.castShadow=x.receiveShadow=true;return x};
export function box(w,h,d,mat,x=0,y=0,z=0,p,r=0){const g=r?new RB(w,h,d,3,r):new T.BoxGeometry(w,h,d);const o=sh(new T.Mesh(g,typeof mat==='object'?mat:m(mat)));o.position.set(x,y,z);p?.add(o);return o}
export function ball(r,mat,x,y,z,p,sx=1,sy=1,sz=1){const o=sh(new T.Mesh(new T.SphereGeometry(r,20,14),typeof mat==='object'?mat:m(mat)));o.position.set(x,y,z);o.scale.set(sx,sy,sz);p?.add(o);return o}
export function cyl(a,b,h,mat,x,y,z,p,n=20){const o=sh(new T.Mesh(new T.CylinderGeometry(a,b,h,n),typeof mat==='object'?mat:m(mat)));o.position.set(x,y,z);p?.add(o);return o}
export function plane(w,h,mat,x,y,z,p){const o=new T.Mesh(new T.PlaneGeometry(w,h),mat);o.position.set(x,y,z);p?.add(o);return o}
export function G(p=scene,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
export function tex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');f(g,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t}
export const noise=(base,v,rx,ry)=>M(0xffffff,{map:tex(128,128,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<1600;i++){g.fillStyle=`rgba(${R()<.5?'0,0,0':'255,255,255'},${R()*v})`;g.fillRect(R()*w,R()*h,3,3)}},rx,ry)});
export const siding=(base,rx,ry)=>M(0xffffff,{map:tex(64,64,(g)=>{g.fillStyle=base;g.fillRect(0,0,64,64);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,0,64,5);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(0,5,64,6)},rx,ry)});
export const brick=(a,b,rx,ry)=>M(0xffffff,{map:tex(128,128,(g)=>{g.fillStyle=b;g.fillRect(0,0,128,128);for(let y=0;y<4;y++)for(let x=-1;x<3;x++){g.fillStyle=a;g.fillRect(x*64+(y%2)*32+3,y*32+3,58,26);g.fillStyle=`rgba(0,0,0,${R()*.2})`;g.fillRect(x*64+(y%2)*32+3,y*32+3,58,26)}},rx,ry)});
export const wood=(a,rx,ry)=>M(0xffffff,{map:tex(128,128,(g)=>{for(let i=0;i<4;i++){g.fillStyle=a;g.fillRect(0,i*32,128,32);g.fillStyle=`rgba(0,0,0,${R()*.22})`;g.fillRect(0,i*32,128,32);g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,i*32,128,2);g.fillRect(R()*128,i*32,2,32)}},rx,ry)});
// ---- faces
function face(kind,o={}){return tex(256,256,(g)=>{const k='#1c1210';g.lineCap='round';g.strokeStyle=g.fillStyle=k;g.lineWidth=9;
 const arc=(x,y,r,a,b)=>{g.beginPath();g.arc(x,y,r,a,b);g.stroke()},el=(x,y,a,b,c=k)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},ln=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.stroke()};
 const eye=()=>{for(const x of[82,174]){el(x,108,15,23);el(x+5,99,6,8,'#fff')}};
 if(kind=='smile'){eye();arc(128,142,42,.35,2.8);ln(64,68,96,62);ln(160,62,192,68)}
 if(kind=='happy'){arc(82,116,20,3.3,6.1);arc(174,116,20,3.3,6.1);g.fillStyle='#5a1420';g.beginPath();g.arc(128,146,44,0,3.1416);g.fill();el(128,176,22,11,'#f0647a');ln(62,72,96,62);ln(160,62,194,72)}
 if(kind=='shock'){for(const x of[80,176]){el(x,106,29,33,'#fff');g.lineWidth=5;g.beginPath();g.ellipse(x,106,29,33,0,0,7);g.stroke();el(x,108,10,12)}g.lineWidth=9;el(128,186,19,27,'#5a1420');ln(56,54,98,46);ln(158,46,200,54)}
 if(kind=='sad'||kind=='cry'){eye();arc(128,206,34,3.6,5.8);ln(58,76,98,60);ln(158,60,198,76);if(kind=='cry'){g.fillStyle='#6cc8ff';g.fillRect(74,134,15,66);g.fillRect(166,134,15,66);el(82,202,11,13,'#6cc8ff');el(174,202,11,13,'#6cc8ff')}}
 if(kind=='joycry'){arc(82,116,20,3.3,6.1);arc(174,116,20,3.3,6.1);arc(128,146,42,.3,2.85);el(62,146,9,15,'#6cc8ff');el(196,146,9,15,'#6cc8ff')}
 if(kind=='sleep'){arc(82,104,20,.3,2.85);arc(174,104,20,.3,2.85);el(128,172,12,9)}
 if(kind=='worry'){eye();ln(58,76,98,60);ln(158,60,198,76);g.beginPath();g.moveTo(94,180);g.quadraticCurveTo(111,164,128,180);g.quadraticCurveTo(145,196,162,180);g.stroke()}
 if(kind=='blow'){arc(82,104,20,.3,2.85);arc(174,104,20,.3,2.85);el(128,176,14,14,'#5a1420')}
 if(kind=='yell'){eye();g.lineWidth=11;ln(58,62,100,78);ln(156,78,198,62);el(128,180,34,29,'#5a1420');el(128,196,20,10,'#f0647a')}
 if(o.freck){for(const[x,y]of[[52,146],[66,154],[56,162],[192,154],[206,146],[202,162]])el(x,y,3.5,3.5,'#8a4a2a')}
 if(o.glass){g.lineWidth=8;g.strokeStyle='#3a3a44';for(const x of[82,174]){g.beginPath();g.arc(x,108,38,0,7);g.stroke()}ln(120,106,136,106)}
 if(o.shades){g.fillStyle='#15151c';g.fillRect(44,82,76,46);g.fillRect(136,82,76,46);g.fillRect(44,82,168,12)}
})}
const FK=['smile','happy','shock','sad','cry','joycry','sleep','worry','blow','yell'];
export const chars=[];
export function person(o){const root=G(),c={root,mats:{}};const sk=m(o.skin),shr=m(o.shirt),pn=m(o.pants);
 c.body=G(root,0,2,0);
 box(2,2,1,shr,0,1,0,c.body,.07);if(o.decal)plane(1.98,1.98,new T.MeshLambertMaterial({map:tex(256,256,o.decal),transparent:true}),0,1,.515,c.body);
 const limb=(x,y,par,a,b,cut,len=2)=>{const p=G(par,x,y,0),off=-len/2+(par===root?0:.25);box(.97,len*cut,.97,a,0,off+len/2-len*cut/2,0,p,.06);box(.95,len*(1-cut),.95,b,0,off-len/2+len*(1-cut)/2,0,p,.06);return p};
 c.aL=limb(1.49,1.75,c.body,shr,sk,o.slv??.45);c.aR=limb(-1.49,1.75,c.body,shr,sk,o.slv??.45);
 c.lL=limb(.5,2,root,pn,m(o.shoe??0xf2f2f2),.8);c.lR=limb(-.5,2,root,pn,m(o.shoe??0xf2f2f2),.8);
 c.head=G(c.body,0,2,0);
 const pts=[[0,0],[.5,0],[.6,.05],[.66,.14],[.66,1.06],[.6,1.17],[.5,1.22],[0,1.22]].map(a=>new T.Vector2(...a));sh(new T.Mesh(new T.LatheGeometry(pts,28),sk));const h=sh(new T.Mesh(new T.LatheGeometry(pts,28),sk));c.head.add(h);
 for(const k of FK)c.mats[k]=new T.MeshLambertMaterial({map:face(k,o),transparent:true});
 const f=new T.Mesh(new T.CylinderGeometry(.672,.672,1.12,20,1,true,-.84,1.68),c.mats.smile);f.position.y=.6;c.head.add(f);c.f=f;
 o.hair?.(c.head,m(o.hc??0x222222));c.sc=o.sc??1;
 c.reset=()=>{root.visible=false;root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.setScalar(c.sc);for(const q of[c.aL,c.aR,c.lL,c.lR,c.head,c.body])q.rotation.set(0,0,0);c.body.position.y=2;f.material=c.mats.smile};
 c.at=(x,y,z,ry=0,fc='smile')=>{root.visible=true;root.position.set(x,y,z);root.rotation.y=ry;f.material=c.mats[fc];return c};
 c.arms=(l,r,lz=0,rz=0)=>{c.aL.rotation.set(l,0,lz);c.aR.rotation.set(r,0,-rz);return c};
 c.walk=(t,sp=9,a=.7)=>{const s=Math.sin(t*sp)*a;c.lL.rotation.x=s;c.lR.rotation.x=-s;c.aL.rotation.x=-s;c.aR.rotation.x=s;root.position.y+=Math.abs(Math.cos(t*sp))*.14;return c};
 c.idle=t=>{c.body.rotation.z=Math.sin(t*3)*.025;c.head.rotation.z=Math.sin(t*2.4)*.06;return c};
 c.sit=()=>{c.lL.rotation.x=c.lR.rotation.x=-1.5;return c};
 c.kneel=()=>{c.lL.rotation.x=c.lR.rotation.x=1.5;root.position.y-=1.45*c.sc;return c};
 c.look=(x,y=0)=>{c.head.rotation.x=x;c.head.rotation.y=y;return c};
 chars.push(c);c.reset();return c}
// ---- dog
export function dog(){const root=G(),c={root},b=m(0x9a5a2c),d=m(0x5e3216),w=m(0xf3dfc2),k=basic(0x120c0a);
 c.body=G(root,0,.72,-.6);box(.95,.9,1.7,b,0,.35,.6,c.body,.12);box(.7,.5,.1,w,0,.25,1.44,c.body,.04);
 c.l=[[-.3,1.2],[.3,1.2],[-.3,0],[.3,0]].map(([x,z],i)=>{const p=G(i<2?c.body:root,x,i<2?.1:.8,i<2?z:-.6);box(.3,.66,.32,b,0,-.36,0,p,.05);box(.32,.18,.38,w,0,-.72,.03,p,.05);return p});
 c.tail=G(c.body,0,.65,-.2);box(.2,.85,.2,b,0,.38,0,c.tail,.06);box(.21,.25,.21,w,0,.8,0,c.tail,.06);
 c.head=G(c.body,0,.95,1.3);box(1.15,1.02,.95,b,0,.35,.1,c.head,.14);box(.62,.46,.5,w,0,.12,.72,c.head,.1);ball(.13,k,0,.3,.99,c.head,1.3,1,1);box(.22,.6,.04,w,0,.55,.575,c.head,.02);
 for(const x of[-.32,.32]){ball(.14,k,x,.45,.56,c.head,1,1.25,.5);ball(.045,basic(0xffffff),x+.04,.51,.635,c.head)}
 c.brow=[-.32,.32].map(x=>box(.26,.07,.06,d,x,.74,.6,c.head));
 c.tongue=box(.24,.34,.07,m(0xff6f8a),0,-.2,.84,c.head,.03);
 c.eU=G(c.head,-.48,.8,.05);box(.34,.55,.16,d,0,.22,0,c.eU,.06);
 c.eF=G(c.head,.56,.78,.05);box(.16,.75,.5,d,.06,-.3,0,c.eF,.06);
 const col=box(.86,.18,.86,m(0xe02838),0,-.1,.0,c.head,.05);cyl(.14,.14,.05,m(0xffd23a),0,-.24,.46,c.head).rotation.x=1.57;
 c.pan=cyl(.75,.75,.13,m(0xe8a94a),0,-.12,1.05,c.head,24);
 c.reset=()=>{root.visible=false;root.position.set(0,0,0);root.rotation.set(0,0,0);root.scale.setScalar(1.05);for(const q of[...c.l,c.tail,c.head,c.body,c.eU,c.eF])q.rotation.set(0,0,0);c.tail.rotation.x=-.5;c.body.position.y=.72;c.tongue.visible=true;c.pan.visible=false;c.brow[0].rotation.z=c.brow[1].rotation.z=0};
 c.at=(x,y,z,ry=0)=>{root.visible=true;root.position.set(x,y,z);root.rotation.y=ry;return c};
 c.wag=(t,s=16)=>{c.tail.rotation.z=Math.sin(t*s)*.7;return c};
 c.run=(t,s=17)=>{const q=Math.sin(t*s)*.8;c.l[0].rotation.x=q;c.l[1].rotation.x=q*.7;c.l[2].rotation.x=-q;c.l[3].rotation.x=-q*.7;root.position.y+=Math.abs(Math.cos(t*s))*.25;c.eF.rotation.z=Math.abs(Math.sin(t*s))*.9;return c};
 c.sit=()=>{c.body.rotation.x=-.55;c.body.position.y=.45;c.head.rotation.x=.5;c.l[2].rotation.x=c.l[3].rotation.x=-1.3;root.children.forEach(()=>0);c.l[0].rotation.x=c.l[1].rotation.x=.5;c.tail.rotation.x=-1.2;return c};
 c.scratch=t=>{c.sit();c.body.rotation.x=-.85;c.head.rotation.x=.6;c.l[0].rotation.x=-1.1+Math.sin(t*20)*.45;c.l[1].rotation.x=-.4;return c};
 c.sad=()=>{c.brow[0].rotation.z=.45;c.brow[1].rotation.z=-.45;c.tongue.visible=false;c.eU.rotation.z=.9;return c};
 c.reset();return c}
// ---- door
const glowM=basic(0xffe9a8,{fog:false});
export const doors=[];
export function door(p,x,y,z,color,w=2.6,h=5.4,ry=0){const g=G(p,x,y,z);g.rotation.y=ry;const fr=m(0xf4ead6);
 box(.3,h+.3,.35,fr,-w/2-.15,h/2+.15,.05,g);box(.3,h+.3,.35,fr,w/2+.15,h/2+.15,.05,g);box(w+.75,.35,.4,fr,0,h+.18,.05,g);
 const back=plane(w,h,glowM,0,h/2,.02,g);const hin=G(g,-w/2,0,.1);const c=new T.Color(color),dk=m(c.clone().multiplyScalar(.72).getHex());
 box(w,h,.16,color,w/2,h/2,0,hin);for(const[yy,hh]of[[.27,.36],[.73,.36]]){box(w*.7,h*hh,.05,dk,w/2,h*yy,.09,hin);box(w*.56,h*hh*.82,.05,color,w/2,h*yy,.12,hin)}
 ball(.15*Math.min(1,h/4),0xf6c343,w*.88,h*.47,.24,hin);box(.13,.3,.03,0x100c08,w*.88,h*.4,.12,hin);
 const d={g,hin,back,x,y,z,ry,reset(){g.visible=true;g.scale.setScalar(1);g.rotation.set(0,ry,d.rz||0);g.position.set(x,y,z);hin.rotation.y=0},open(a){hin.rotation.y=-a},shake(t,a=.05){g.rotation.z=(d.rz||0)+Math.sin(t*47)*a*.5;g.position.x=x+Math.sin(t*61)*a},pop(p){const q=Math.max(0,Math.min(1,p));const s=q<=0?.001:1+2.2*Math.pow(q-1,3)+1.2*Math.pow(q-1,2);g.scale.setScalar(Math.max(.001,s))}};doors.push(d);return d}
export function win(p,x,y,z,w=2.8,h=3,box_=true,lit){box(w+.4,h+.4,.2,0xf7f3ea,x,y,z,p);const gl=plane(w,h,lit||win.mat,x,y,z+.12,p);box(.12,h,.1,0xf7f3ea,x,y,z+.14,p);box(w,.12,.1,0xf7f3ea,x,y,z+.14,p);if(box_){box(w+.3,.5,.6,0x7a4a2c,x,y-h/2-.35,z+.35,p);for(let i=0;i<6;i++)ball(.22,[0xff5a7a,0xffd23a,0xffffff,0xb06cff][i%4],x-w/2+.2+i*w/5.6,y-h/2-.02,z+.4,p)}}
win.mat=basic(0x9fc4dd);
export function tree(p,x,z,s=1){const g=G(p,x,0,z);g.scale.setScalar(s);cyl(.45,.6,4,0x6e4526,0,2,0,g);const l=m(0x2fa83c),l2=m(0x3cc04a);ball(2.4,l,0,5.6,0,g);ball(1.8,l2,1.5,5,.6,g);ball(1.8,l,-1.5,5.1,-.3,g);ball(1.7,l2,.2,7,.3,g);return g}
export function pine(p,x,z,s=1){const g=G(p,x,0,z);g.scale.setScalar(s);cyl(.35,.45,2,0x5c3a20,0,1,0,g);for(let i=0;i<3;i++)cyl(0,2.4-i*.55,3,0x1f7a3f,0,3+i*1.8,0,g,14);return g}
export function house(p,x,z,w,h,col,roof,ry=0,bare){const g=G(p,x,0,z);g.rotation.y=ry;box(w,h,12,siding(col,1,h/1.1),0,h/2,-6,g);
 const s=new T.Shape();s.moveTo(-w/2-1,0);s.lineTo(0,w*.27);s.lineTo(w/2+1,0);const r=sh(new T.Mesh(new T.ExtrudeGeometry(s,{depth:13.6,bevelEnabled:false}),m(roof)));r.position.set(0,h,-12.8);g.add(r);box(w+.4,.6,12.3,0x8d8d94,0,.3,-6,g);
 if(!bare){win(g,-w*.3,h*.72,0);win(g,w*.3,h*.72,0);win(g,-w*.3,h*.27,0);win(g,w*.3,h*.27,0)}return g}
export const grad=(...st)=>tex(16,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);st.forEach((c,i)=>q.addColorStop(i/(st.length-1),c));g.fillStyle=q;g.fillRect(0,0,w,h)});
export const glowTex=tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.3,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
export function glow(c,s){const o=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}));o.scale.setScalar(s);scene.add(o);return o}
