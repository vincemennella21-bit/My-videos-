import {T,scene,R,M,m,basic,box,ball,cyl,plane,G,tex,noise,siding,brick,wood,person as person0,chars,door,win,tree,pine,house,grad,glow,glowTex} from '/avatar/lib.js';
const W=1080,H=1920,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p,ez=p=>p*p*(3-2*p);
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
const cam=new T.PerspectiveCamera(50,W/H,.1,260);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
const hemi=new T.HemisphereLight(0xffffff,0x88aa88,1.4);scene.add(hemi);
const pt=new T.PointLight(0xffc070,0,40,1.2),pv=new T.PointLight(0xc060ff,0,34,1.1);scene.add(pt,pv);
scene.fog=new T.Fog(0xffffff,50,150);
// ---- our own body shape: big head with ears and nose, slim body, chunky boots
const person=o=>{const c=person0(o),sk=m(o.skin),sh=m(o.shoe??0xf2f2f2);
 c.head.scale.setScalar(1.3);for(const s of[-1,1])ball(.17,sk,s*.7,.56,0,c.head,.6,1.1,.9);ball(.1,m(new T.Color(o.skin).multiplyScalar(.86).getHex()),0,.5,.69,c.head,1.1,.9,.7);
 c.body.scale.x=.84;for(const a of[c.aL,c.aR]){a.scale.set(.74,.96,.8);ball(.5,sk,0,-1.62,0,a,1,.8,1)}
 for(const l of[c.lL,c.lR]){l.scale.set(.88,1,.92);box(1.06,.5,1.5,sh,0,-1.74,.24,l,.16)}
 return c};
// hair
const hcap=(h,k)=>ball(.77,k,0,1.15,-.01,h,1,.5,1);
// ---- cast
const tuft=(h,k)=>{hcap(h,k);ball(.75,k,0,.88,-.12,h,1,.72,1);for(let i=0;i<7;i++){const q=cyl(0,.2,.62,k,-.5+i*.165,1.32+.1*sin(i*2),.34-.05*abs(i-3),h,8);q.rotation.z=.5-i*.17;q.rotation.x=.5}};
const frost=(h,k)=>{hcap(h,k);ball(.75,k,0,.9,-.12,h,1,.7,1);for(let i=0;i<9;i++){const a=-1.9+i*.475,q=cyl(0,.17,.7,k,sin(a)*.72,.95,cos(a)*-.25-.3,h,7);q.rotation.z=-sin(a)*1.2;q.rotation.x=-.5}for(const s of[-1,1]){const b=box(.3,.11,.12,k,s*.24,.93,.66,h,.04);b.rotation.z=-s*.25;ball(.1,0x4f78b4,s*.2,.535,.63,h,1.15,.5,.4)}};
const wavy=(h,k)=>{hcap(h,k);ball(.76,k,0,.86,-.08,h,1,.72,1);for(let i=0;i<8;i++){const a=PI*.95+i*.3;ball(.32,k,cos(a)*.68,.45-(i%2)*.25,sin(a)*.5-.05,h)}ball(.3,k,-.3,1.18,.46,h);ball(.28,k,.18,1.22,.48,h)};
const mo=(h,k)=>{box(.34,1,1.3,k,0,1.15,-.08,h,.14)};
const pj=(bg,a,b)=>g=>{g.fillStyle=a;for(const[x,y]of[[50,60],[190,50],[70,190],[200,170]]){g.beginPath();g.arc(x,y,25,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.arc(x+11,y-7,21,0,7);g.fill();g.fillStyle=a}g.fillStyle=b;g.fillRect(122,0,12,256);for(let i=0;i<4;i++){g.beginPath();g.arc(128,30+i*62,10,0,7);g.fill()}};
const H0=person({skin:0xc98a58,shirt:0x2fae72,pants:0x2fae72,shoe:0xffa63a,hc:0x1a1420,hair:tuft,sc:.84,slv:.9,decal:pj('#2fae72','#ffe98a','#f4fff2')});
const I=person({skin:0x8fd0f2,shirt:0xffffff,pants:0x2d3f8c,shoe:0xffffff,hc:0xeaf8ff,hair:frost,sc:1.05,slv:.55,decal:g=>{g.fillStyle='#ff5fa2';for(let i=0;i<4;i++)g.fillRect(14+i*66,0,30,256);g.fillStyle='#2d3f8c';g.beginPath();g.moveTo(128,34);g.lineTo(84,8);g.lineTo(84,62);g.fill();g.beginPath();g.moveTo(128,34);g.lineTo(172,8);g.lineTo(172,62);g.fill()}});
const Na=person({skin:0x7a4a2e,shirt:0xff8a5a,pants:0x6a4ab0,hc:0x2a1410,hair:wavy,slv:.8,decal:g=>{g.fillStyle='#fff3d8';for(let i=0;i<16;i++){g.beginPath();g.arc(32+(i%4)*64,32+(i/4|0)*64,14,0,7);g.fill()}}});
const Nb=person({skin:0xf2c6a0,shirt:0x6a8cf0,pants:0x6a8cf0,hc:0xe0762a,hair:mo,sc:.86,freck:1,slv:.9,decal:pj('#6a8cf0','#ffffff','#dfe8ff')});
const mkHat=c=>{const h=G(c.head,0,1.42,.02);box(1.25,.5,.95,0xffffff,0,.1,0,h,.08);box(1.29,.16,.99,0xff5fa2,0,-.06,0,h,.05);h.rotation.z=.08;return h};
const hI=mkHat(I),hH=mkHat(H0);
const F9=(g,s,x,y,px,c)=>{g.font=`900 ${px}px Poppins`;g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
const gm=(c,e=.55)=>M(c,{emissive:c,emissiveIntensity:e});
const PK=0xff4fa8,TL=0x35e0e8;
const sets={},set=n=>sets[n]=G();
// ---- night street
const pave=M(0xffffff,{map:tex(256,256,g=>{g.fillStyle='#7f86b4';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${R()<.5?'0,0,20':'255,255,255'},${R()*.14})`;g.fillRect(i*64,j*64,64,64)}g.fillStyle='rgba(20,20,60,.6)';for(let i=0;i<4;i++){g.fillRect(i*64,0,4,256);g.fillRect(0,i*64,256,4)}},7,36)});
const st=set('street');{const gr=box(200,1,260,noise('#2f8a5a',.09,30,30),0,-.5,-40,st);gr.castShadow=false;box(20,.1,220,pave,0,.05,-30,st);for(const s of[-1,1])box(.6,.35,220,0xb8bce0,s*10.2,.15,-30,st);
 const cs=[['#5f8fd8',0x3a2c60],['#e88a70',0x40305a],['#6fc0a0',0x4a3060],['#e0b860',0x3a3a70],['#a07ad0',0x2c3a60],['#e07aa0',0x3a2c60],['#70a8c8',0x503050],['#c8a080',0x304060]];let k=0;
 for(const s of[-1,1])for(const z of[36,15,-6,-27]){const[c,r]=cs[k++],h=house(st,s*15,z,16,11+((k*3)%4),c,r,-s*PI/2);door(h,0,0,0,[0xf2c62e,0xe04a4a,0x2fb0a0,0x8a4ae0][k%4])}
 const e=house(st,0,-52,22,14,'#8a78d8',0x2a2050,0);door(e,0,0,0,0xe04a4a);
 for(const[x,z]of[[-12,-17],[12.4,4.5],[-12.4,25],[12,-17],[12,26]])pine(st,x,z,.95);
 st.lb=[];for(const s of[-1,1])for(const z of[13,-9,-30]){const p=G(st,s*9.2,0,z);cyl(.14,.22,9,0x23264a,0,4.5,0,p);cyl(.2,.75,.8,0x23264a,0,9.6,0,p);const b=ball(.55,basic(0xffd98a,{fog:false}),0,9,0,p);b.castShadow=false;st.lb.push([s*9.2,9,z])}
 for(const s of[-1,1])for(let i=0;i<12;i++)box(.18,1.6,.7,0xf4f0ff,s*11,.8,17+i*1.1,st)
 // warning sign
 const w=G(st,-3.3,0,8.6);st.sg=w;w.rotation.y=.18;box(.28,4,.28,0x8a5a34,0,2,0,w);box(3.5,2.5,.22,0xffd23a,0,4.3,.1,w,.08);plane(3.3,2.3,basic(0xffffff,{map:tex(660,460,g=>{g.fillStyle='#ffd23a';g.fillRect(0,0,660,460);g.strokeStyle='#1a1430';g.lineWidth=16;g.strokeRect(16,16,628,428);F9(g,'DO NOT EAT',330,150,96,'#1a1430');F9(g,'THE ICE',330,275,104,'#d8204a');F9(g,'CREAM',330,392,104,'#d8204a')})}),0,4.3,.23,w)}
const lamps=[0,1,2,3].map(()=>glow(0xffb050,8));
// ---- truck: front is +x, window is +z
const tk=G();const PKn=basic(PK,{fog:false}),TLn=basic(TL,{fog:false});{
 const cr=0xfff4e2,pk=0xff8cc0;box(11.6,.8,4.8,0x3a3f78,.1,1.3,0,tk,.1);
 for(const x of[-3.6,3.9])for(const s of[-1,1]){const w=cyl(1.05,1.05,.6,0x1a1a2a,x,1.05,s*2.35,tk);w.rotation.x=PI/2;const q=cyl(.5,.5,.66,TLn,x,1.05,s*2.35,tk);q.rotation.x=PI/2}
 box(8,.3,5,cr,-1.5,1.75,0,tk);box(8,7.4,.25,cr,-1.5,5.3,-2.4,tk);box(.25,7.4,5,cr,-5.4,5.3,0,tk);box(.25,7.4,5,pk,2.4,5.3,0,tk);box(8.4,.4,5.4,pk,-1.5,9.1,0,tk,.12);
 box(8,2.9,.25,cr,-1.5,3.1,2.4,tk);box(8,.8,.25,cr,-1.5,8.6,2.4,tk);box(.95,3.8,.25,cr,-5,6.4,2.4,tk);box(.95,3.8,.25,cr,2,6.4,2.4,tk);
 box(8,.8,.3,pk,-1.5,2,2.42,tk);box(7,.28,1.2,0xffffff,-1.5,4.62,2.9,tk,.08);
 const iw=plane(7.4,6.6,basic(0x2b6fd0),-1.5,5.3,-2.2,tk);for(let i=0;i<5;i++)for(let j=0;j<2;j++)ball(.32,gm([PK,TL,0xffd23a,0x9a6cff,0x7ae05a][(i+j*2)%5]),-4.2+i*1.35,7.6-j*1.4,-2,tk);
 for(let i=0;i<9;i++){const a=box(.76,.14,1.9,i%2?0xffffff:PK,-4.54+i*.76,8.25,3.2,tk);a.rotation.x=.35}
 tk.sh=box(6.3,3.8,.12,M(0xffffff,{map:tex(64,64,g=>{g.fillStyle='#c8d4f0';g.fillRect(0,0,64,64);g.fillStyle='#8f9cc8';g.fillRect(0,0,64,10)},1,9)}),-1.5,6.45,2.36,tk);
 plane(6.4,1.75,basic(0xffffff,{map:tex(1024,280,g=>{g.fillStyle='#2b1c66';g.fillRect(0,0,1024,280);g.shadowColor='#ff4fa8';g.shadowBlur=36;F9(g,'ICE CREAM',512,150,150,'#ff9ad0');g.shadowColor='#35e0e8';F9(g,'3 AM ONLY',512,250,84,'#a8fbff')})}),-1.5,3.35,2.56,tk);
 for(const y of[1.55,8.95]){box(8.1,.13,.13,y<3?TLn:PKn,-1.5,y,2.62,tk)}for(const s of[-1,1])box(.14,7.4,.14,PKn,2.6,5.3,s*2.5,tk);box(.14,.14,5.1,PKn,2.6,8.95,0,tk);
 box(3.3,2.9,4.9,cr,4.1,3,0,tk,.25);box(3.36,.8,4.96,pk,4.1,2,0,tk,.15);box(3,.35,4.9,pk,3.9,7.3,0,tk,.12);for(const s of[-1,1]){box(.25,3,.25,pk,5.2,5.8,s*2.25,tk)}box(1.4,2.6,2,0x4a3a90,3,5.2,0,tk,.15);
 const wh=new T.Mesh(new T.TorusGeometry(.72,.12,8,24),m(0x221a40));wh.rotation.y=PI/2;wh.position.set(4.9,4.5,0);tk.add(wh);tk.wh=wh;box(.1,.1,1.4,0x221a40,0,0,0,wh).rotation.y=PI/2;
 for(const s of[-1,1])ball(.5,basic(0xfff6d0,{fog:false}),5.7,3.2,s*1.65,tk);box(.3,.6,4.9,0xd8e0ff,5.85,1.6,0,tk,.1);for(let i=0;i<3;i++)box(.12,.13,2,TLn,5.8,2.7+i*.35,0,tk);
 const sg=plane(4.4,1.5,basic(0xffffff,{map:tex(600,205,g=>{g.fillStyle='#2b1c66';g.fillRect(0,0,600,205);g.shadowColor='#ff4fa8';g.shadowBlur=30;F9(g,'3 AM',300,160,170,'#ffe27a')})}),5.62,8.45,0,tk);sg.rotation.y=PI/2;box(.3,1.8,4.7,PKn,5.42,8.45,0,tk,.1);
 const c=G(tk,-.6,9.2,0);tk.cone=c;cyl(1.45,.35,3.4,M(0xffffff,{emissive:0x8a5020,emissiveIntensity:.5,map:tex(128,128,g=>{g.fillStyle='#e8a552';g.fillRect(0,0,128,128);g.strokeStyle='#9a5a24';g.lineWidth=6;for(let i=-4;i<9;i++){g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+128,128);g.moveTo(i*32,0);g.lineTo(i*32-128,128);g.stroke()}},2,1)}),0,1.7,0,c);
 ball(1.95,gm(PK,.75),0,4.2,0,c);for(let i=0;i<9;i++)ball(.5,gm(PK,.75),cos(i*.7)*1.6,3.5,sin(i*.7)*1.6,c);ball(1.5,gm(TL,.7),0,6.2,0,c);ball(.5,gm(0xff2a3c,.6),0,7.8,0,c);for(let i=0;i<14;i++){const q=box(.12,.42,.12,gm([0xffe14a,0xffffff,0x9a6cff][i%3],.7),cos(i*2.4)*1.35,6.3+.8*sin(i*1.9),sin(i*2.4)*1.35,c);q.rotation.set(i,i*2,0)}}
const tg=[glow(PK,15),glow(TL,10),glow(0xfff0b0,5),glow(0xfff0b0,5)],tv3=new T.Vector3();
const mist=[];for(let i=0;i<16;i++)mist.push(glow([0x5a6cff,0x40c8ff,0xff60c0][i%3],7));
const truck=(x,z,ry,t,o={})=>{tk.visible=true;tk.position.set(x,abs(sin(t*9))*(o.drive?.1:.02),z);tk.rotation.y=ry;tk.cone.rotation.z=sin(t*3)*.05;tk.wh.rotation.x=o.drive?sin(t*3)*.6:0;const op=o.open??1;tk.sh.visible=op<.98;tk.sh.scale.y=Math.max(.02,1-op);tk.sh.position.y=8.35-1.9*(1-op);
 [[-.6,13.4,0],[-.6,15.6,0],[6.1,3.2,1.65],[6.1,3.2,-1.65]].forEach((q,i)=>{tv3.set(...q);tk.localToWorld(tv3);tg[i].visible=!o.dim;tg[i].position.copy(tv3);tg[i].material.opacity=(i<2?.62:.75)+.08*sin(t*7+i)});
 mist.forEach((m,i)=>{m.visible=true;m.position.set(x+sin(i*2.4+t*.3)*(5+i%4),.5+.3*sin(t+i),z+cos(i*2.4+t*.3)*6);m.scale.set(8,3.4,1);m.material.opacity=.2});};
const inTk=(c,lx,y,lz,ry,f)=>{tv3.set(lx,y,lz);tk.updateMatrixWorld();tk.localToWorld(tv3);return c.at(tv3.x,tv3.y,tv3.z,tk.rotation.y+ry,f)};
// ---- nightmare wisps
const wisps=[];for(let i=0;i<11;i++){const c=[0x9a4cff,0x4cff9a,0xff4c8a][i%3],g=G();g.tr=[];const b=ball(.55,basic(new T.Color(c).multiplyScalar(.55).getHex(),{fog:false}),0,0,0,g,1,1.1,1);b.castShadow=false;for(const s of[-1,1]){const e=ball(.17,basic(0xffffff,{fog:false}),s*.21,.1,.46,g,1,1.3,.5);e.castShadow=false;ball(.07,basic(0x100018),s*.21,.08,.56,g).castShadow=false;const w=box(.3,.08,.1,basic(0x100018),s*.22,.36,.5,g);w.rotation.z=-s*-.4;w.castShadow=false}
 g.gl=glow(c,3.4);for(let k=0;k<5;k++)g.tr.push(glow(c,1.9-k*.3));wisps.push(g)}
const wisp=(i,f,u,s=1)=>{const g=wisps[i],p=f(u);g.visible=g.gl.visible=true;g.position.set(...p);g.scale.setScalar(s);g.gl.position.set(p[0],p[1],p[2]-.2);g.gl.scale.setScalar(3.4*s);g.gl.material.opacity=.75;g.tr.forEach((q,k)=>{q.visible=true;q.position.set(...f(u-.045*(k+1)));q.scale.setScalar((1.9-k*.3)*s);q.material.opacity=.6-.1*k})};
// ---- hand cone
const cn=G();{cyl(.42,.06,1.3,tk.cone.children[0].material,0,-.65,0,cn);cn.m=gm(0xffa62a,.55);cn.b=ball(.56,cn.m,0,.25,0,cn);for(let i=0;i<8;i++)ball(.16,cn.m,cos(i*.8)*.45,.02,sin(i*.8)*.45,cn);cn.e=G(cn,0,.3,0);for(const s of[-1,1]){ball(.17,basic(0xffffff),s*.2,.08,.46,cn.e,1,1.25,.6);ball(.075,basic(0x120018),s*.2,.07,.57,cn.e);box(.3,.08,.1,basic(0x120018),s*.22,.34,.5,cn.e).rotation.z=s*.45}cn.mo=box(.36,.13,.1,basic(0x120018),0,-.13,.52,cn.e,.04)}
const cg=glow(0xffa030,3);const setCone=(x,y,z,s=1,ry=0,ey=0)=>{cn.visible=cg.visible=true;cn.position.set(x,y,z);cn.scale.setScalar(s);cn.rotation.y=ry;cn.e.visible=ey>0;cn.e.scale.y=Math.max(.05,ey);cg.position.set(x,y+.2*s,z-.4);cg.scale.setScalar(4*s);cg.material.opacity=.7};
// ---- giant chicken, faces +z
const chick=()=>{const g=G(),w=m(0xfffaf0),r=m(0xff3a3a),o=m(0xffa81f);box(4.6,4.2,5.6,w,0,5.2,0,g,.7);box(3,2.6,1.6,w,0,6.6,-3.2,g,.4).rotation.x=.6;g.h=G(g,0,7,2.4);box(2.5,3.6,2.3,w,0,1.5,0,g.h,.5);for(let i=0;i<3;i++)box(.5,1.2+.3*(i==1),.9,r,0,3.7,.8-i*.8,g.h,.2);g.bk=box(1.2,.5,1.4,o,0,1.75,1.7,g.h,.12);g.jw=box(1,.35,1.1,o,0,1.25,1.5,g.h,.1);box(.7,1.1,.35,r,0,.5,1.25,g.h,.15);for(const s of[-1,1]){ball(.52,basic(0xffffff),s*.72,2.4,1.05,g.h,1,1.1,.6);ball(.2,basic(0x141020),s*.66,2.35,1.36,g.h);box(1,.24,.3,0x5a2a1a,s*.72,2.98,1.25,g.h,.08).rotation.z=s*.38}
 g.w=[-1,1].map(s=>{const p=G(g,s*2.3,6.6,.2);box(.6,3,3.6,w,s*.3,-1.3,-.2,p,.25);return p});g.l=[-1,1].map(s=>{const p=G(g,s*1.2,3.3,0);cyl(.28,.28,3,o,0,-1.5,0,p,10);box(1.5,.35,2,o,0,-3.1,.5,p,.1);return p});
 g.go=(x,y,z,ry,s,t,run=1)=>{g.visible=true;g.position.set(x,y+abs(cos(t*11))*.7*run*s,z);g.rotation.y=ry;g.scale.setScalar(s);g.l.forEach((l,i)=>l.rotation.x=(i?1:-1)*sin(t*11)*.9*run);g.w.forEach((q,i)=>q.rotation.z=(i?1:-1)*(.5+.5*sin(t*26))*run*1.1);g.h.rotation.x=.12*sin(t*11);g.jw.rotation.x=.2+.25*abs(sin(t*9))};return g};
const ch=chick(),ch2=chick();
// ---- curtain window
const wl=set('wall');{box(40,24,.5,siding('#6f8fe0',8,20),0,8,-.3,wl).castShadow=false;const hole=plane(6.4,7,basic(0xffcf80),0,5.5,.02,wl);for(const x of[-3.4,3.4])box(.5,7.8,.6,0xfff8ee,x,5.5,.3,wl);for(const y of[1.8,9.2])box(7.4,.5,.8,0xfff8ee,0,y,.35,wl);box(7,.9,1.4,0x8a5a34,0,1,.9,wl);for(let i=0;i<10;i++)ball(.42,[0xff5a9a,0xffd23a,0xffffff,0xb06cff][i%4],-3+i*.67,1.7,1.1,wl);
 wl.c=[-1,1].map(s=>{const g=G(wl,0,5.5,1.5);for(let i=0;i<5;i++)cyl(.36,.36,7,i%2?0xc8304a:0xe84560,s*(.3+i*.62),0,0,g,12);return g});box(40,1,30,0x2f8a5a,0,-1,10,wl)}
// ---- bedroom
const bed=set('bed');{box(20,.4,28,wood('#8a5a4a',3,4),0,-.2,4,bed);box(20,11,.4,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#3f5fc0';g.fillRect(0,0,128,128);g.fillStyle='#5f80e0';for(const[x,y]of[[32,32],[96,96]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}},8,5)}),0,5.5,-8,bed);for(const s of[-1,1])box(.4,11,28,0x3f5fc0,s*10,5.5,4,bed).castShadow=false;box(20,.6,.4,0xffffff,0,.3,-7.7,bed);
 bed.w=basic(0xffffff,{map:grad('#3a1c90','#d048c0','#ff8ad0')});win(bed,-5.4,6.2,-7.75,4.4,4.4,false,bed.w);for(const s of[-1,1])for(let i=0;i<3;i++)cyl(.26,.3,5.8,0x39d0c8,-5.4+s*(2.3+i*.42),6,-7.2,bed,10);
 const b=G(bed,2.6,0,-3);bed.b=b;box(5.6,4.6,.5,0xf2a03a,0,2.3,-4.4,b,.2);box(5.4,1.2,8.6,0xf2a03a,0,.8,0,b,.12);box(5,1,8.2,0xffffff,0,1.8,0,b,.3);box(3.8,.7,1.9,0xffffff,0,2.55,-3.1,b,.3);bed.bl=box(5.3,1.6,5.4,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#ff6f91';g.fillRect(0,0,128,128);g.fillStyle='#ffd166';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)},2,2)}),0,2.95,1.5,b,.4);
 box(2.2,3,2,0xf2a03a,-1.6,1.5,-6.5,bed,.08);const c=G(bed,-1.6,3.7,-6.1);bed.ck=c;box(2.1,1.3,.9,0x1c1838,0,0,0,c,.15);plane(1.8,.95,basic(0xffffff,{map:tex(360,190,g=>{g.fillStyle='#120c28';g.fillRect(0,0,360,190);g.shadowColor='#35e0e8';g.shadowBlur=20;F9(g,'3:00',180,145,140,'#7af6ff')}),fog:false}),0,0,.46,c);cyl(3.4,3.4,.1,0xffd166,-3.6,.06,-2,bed,36)}
// ---- tubs
const tb=set('tubs');{box(40,.6,8,0x5ab4f0,0,-.3,0,tb);box(40,16,.4,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#2c50c8';g.fillRect(0,0,128,128);g.strokeStyle='#5a86f0';g.lineWidth=6;g.strokeRect(0,0,128,128)},14,6)}),0,6,-4,tb);
 [[-8,0x3a7aff,'FALLING','FOREVER'],[0,0xff4f9a,'LATE FOR','SCHOOL'],[8,0xffb020,'GIANT','CHICKEN']].forEach(([x,c,a,b])=>{cyl(2.5,2.2,2.6,0xe8f2ff,x,1.3,0,tb,30);const k=gm(c,.5);for(let i=0;i<9;i++)ball(1.05,k,x+cos(i*.7)*1.35,2.7,sin(i*.7)*1.35,tb);ball(1.75,k,x,3.4,0,tb);const g=G(tb,x,1.25,2.55);box(4.4,2.3,.16,0xffffff,0,0,0,g,.05);plane(4.2,2.1,basic(0xffffff,{map:tex(840,420,q=>{q.fillStyle='#fffaf0';q.fillRect(0,0,840,420);F9(q,a,420,180,150,'#2b1c66');F9(q,b,420,345,150,'#'+c.toString(16).padStart(6,'0'))})}),0,0,.1,g)});
 const sp2=G(tb,-8,5.6,0);tb.s=sp2;for(let i=0;i<34;i++)ball(.2,basic(0xbfe0ff),cos(i*.55)*(.2+i*.045),i*.07-.6,sin(i*.55)*(.2+i*.045),sp2);
 const k=G(tb,0,6.2,0);tb.k=k;const f=cyl(1.35,1.35,.5,0xff3a4a,0,0,0,k,30);f.rotation.x=PI/2;const q=cyl(1.12,1.12,.54,basic(0xffffff),0,0,0,k,30);q.rotation.x=PI/2;tb.h1=G(k,0,0,.32);box(.14,.9,.06,0x201430,0,.4,0,tb.h1);tb.h2=G(k,0,0,.34);box(.18,.6,.06,0x201430,0,.28,0,tb.h2);for(const s of[-1,1])ball(.5,0xffd23a,s*.9,1.25,0,k)}
// ---- dream school hall
const hall=set('hall');hall.m=G(hall);{const lk=M(0xffffff,{map:tex(256,256,g=>{for(let i=0;i<4;i++){g.fillStyle=['#ff5fa8','#35c8e0','#ffc83a','#8a5cf0'][i];g.fillRect(i*64,0,64,256);g.fillStyle='rgba(0,0,40,.35)';g.fillRect(i*64,0,4,256);for(let k=0;k<4;k++)g.fillRect(i*64+16,30+k*14,34,5);g.fillStyle='#fff';g.fillRect(i*64+48,130,7,26)}},10,1)});
 for(const s of[-1,1]){const a=box(120,8,1,lk,s*8.4,4,-20,hall.m);a.rotation.y=-s*PI/2;box(1,10,120,0x6a4ad0,s*8.8,13,-20,hall.m).castShadow=false}
 box(18,.4,120,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#f0e4ff';g.fillRect(0,0,128,128);g.fillStyle='#7a5ae8';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)},3,20)}),0,-.2,-20,hall.m);box(18,.4,120,0x4a30a8,0,17.6,-20,hall.m).castShadow=false;for(let i=0;i<10;i++)box(5,.2,1.6,basic(0xfff0c0),0,17.3,36-i*12,hall.m).castShadow=false}
const eggs=[];for(let i=0;i<9;i++)eggs.push(ball(.6,0xfff4dc,0,0,0,scene,1,1.3,1));
const zz=[0,1,2].map(i=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,g=>F9(g,'Z',64,108,120,'#bff4ff')),transparent:true,depthWrite:false,fog:false}));scene.add(s);return s});
const zs=(x,y,z,t)=>zz.forEach((s,i)=>{const u=(t*.45+i/3)%1;s.visible=true;s.position.set(x+u*1.6+.3*sin(u*7),y+u*3,z);s.scale.setScalar(.6+u*.9);s.material.opacity=sin(u*PI)});
const scp=G();cyl(.13,.13,1.5,0xe83a6a,0,-.7,0,scp,10);ball(.55,0xd8e4f4,0,.35,0,scp,1,.8,1);
const moon=ball(5,basic(0xfdf6da,{fog:false}),-13,60,-110,scene);moon.castShadow=false;
const starG=new T.BufferGeometry(),sp=[];for(let i=0;i<260;i++)sp.push((R()-.5)*180,25+R()*120,-115);starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));const stars=new T.Points(starG,new T.PointsMaterial({color:0xffffff,size:.8,fog:false}));scene.add(stars);
// ---- lights
const nightWin=basic(0);
const L={night:{bg:grad('#0a1470','#1420a0','#4a3ad0'),s:[0x9fb0ff,1.7],d:[-10,24,18],h:[0x8a94ff,0x40408a,1.8],f:0x1c2aa8,w:0x2c3c9a},
 warm:{bg:grad('#0a1470','#1420a0'),s:[0xa8b4ff,1.5],d:[-8,16,20],h:[0xa0a8ff,0x50409a,1.7],f:0x141c70,w:0xffd070},
 rnight:{bg:grad('#0a1470','#1420a0'),s:[0xa8b4ff,1.3],d:[5,18,14],h:[0x98a4ff,0x503a80,1.6],f:0x141c70,w:0x2a48c0,p:[0xffb870,20]},
 tubs:{bg:grad('#1c3ab0','#1c3ab0'),s:[0xffffff,2.2],d:[-5,14,16],h:[0xd8ecff,0x5a7ad0,1.6],f:0x1c3ab0,w:0xffffff},
 dream:{bg:grad('#7a3cf0','#ff6ac0'),s:[0xfff0d8,2.3],d:[3,20,16],h:[0xffe4ff,0x9a6ad8,1.8],f:0xc060e8,w:0xffffff,fog:[24,80]}};
const PV=(x,y,z,i,c=PK)=>{pv.color.set(c);pv.position.set(x,y,z);pv.intensity=i};
const reset=()=>{chars.forEach(c=>c.reset());for(const k in sets)sets[k].visible=false;for(const o of[hI,hH,tk,cn,cg,ch,ch2,scp,moon,stars,...lamps,...tg,...mist,...eggs,...zz,...wisps])o.visible=false;for(const w of wisps){w.gl.visible=false;w.tr.forEach(q=>q.visible=false)}st.sg.visible=false;hH.position.y=1.42;bed.bl.scale.set(1,1,1);bed.bl.position.z=1.5;cam.up.set(0,1,0);pv.intensity=0};
const nt=()=>{moon.visible=stars.visible=true;lamps.forEach((l,i)=>{const b=st.lb[[0,1,3,4][i]];l.visible=true;l.position.set(...b);l.material.opacity=.6})};
let TM;const wAt=(id,n)=>{const s=TM.segs.find(q=>q[0]==id),w=TM.words.filter(q=>q[1]>=s[1]-.03&&q[1]<s[2]);return w[n]?.[1]??s[2]};
const F=-PI/2; // truck facing the camera
// lying in the bed, head on the pillow
const lie=(c,f)=>{c.at(2.6,2.75,-6+4.75*c.sc-.1,0,f);c.root.rotation.x=-PI/2;c.head.rotation.x=.32;c.head.position;return c};
const wBed=u=>[mix(2.6,-5.2,ez(cl(u)))+.5*sin(u*9)*(1-u),4.2+4*sin(cl(u,-.1,1)*2.2),mix(-5,-7.4,cl(u))];
const SV=[0,-3,0]; // serving position x,z,ry
const serve=(T,o)=>{nt();truck(...SV,T,o);PV(-1.5,7,3,22,0xffb8e0)};
const iceman=(f,o={})=>{hI.visible=o.hat??true;return inTk(I,-1.5,1.35,o.z??.2,0,f)};
// ---- shots
const SH={
hook1:[[1.75,'street','night',[2.4,1.3,13],[1.5,1.7,11],[0,8.2,-6],[0,6.6,-3],62,(t,p,T)=>{nt();truck(0,mix(-7,-2.6,p),F,T,{drive:1,open:0});PV(0,5,mix(0,5,p),30)}],
 [1,'bed','rnight',[-.4,6.2,4.6],[-.1,5.9,3],[.6,2.9,-6],0,48,(t,p,T)=>{lie(H0,p>.35?'shock':'sleep');PV(-5,6,-5,26+8*sin(T*8));bed.ck.rotation.z=0}]],
hook2:[[1.15,'street','night',[1.9,5.6,10.6],[.7,5.9,8.2],[0,5.2,-2],0,50,(t,p,T)=>{nt();truck(0,-5,F,T,{drive:1,open:0});PV(0,8,4,6)}],
 [1.3,'street','night',[-1.6,2,18.6],[-2,2.4,16.6],[-1.75,4.9,4],0,52,(t,p,T)=>{nt();st.sg.visible=true;truck(2,-7,F+.25,T,{open:0});PV(-1,6,11,14,0xffd8a0)}]],
curt:[[1,'wall','warm',[1.3,4.2,14.5],[.6,4.8,11.4],[0,5.3,0],0,50,(t,p,T)=>{const u=T-wAt('curt',2),k=ez(cl(u/.35)),o=mix(3.1,0,k);wl.c.forEach((g,i)=>g.position.x=(i?1:-1)*(o+.02));wl.c.forEach(g=>g.scale.x=mix(.35,1.02,k));Na.at(0,1.2,.35,0,'shock').arms(-1.2*(1-k),-1.2*(1-k),.5,.5);Na.root.scale.z=.3;PV(mix(-9,9,p),6,7,30);if(k>=1){const q=ez(cl((T-wAt('curt',6))/.3));wl.c[1].position.x+=.0+1.0*q;Na.at(.62,1.2,.35,0,'worry');Na.root.scale.z=.3;Na.head.rotation.z=.12}}]],
me:[[1,'bed','rnight',[-1.4,4.4,1.6],[-2.6,4.3,-.2],[-4.4,4,-5],0,50,(t,p,T)=>{H0.at(-4.9,0,-5.2,.35,p>.5?'happy':'smile').idle(t*1.5).arms(p>.5?-2.2+sin(t*14)*.2:-.2,p>.5?-2.2-sin(t*14)*.2:-.2,.4,.4);PV(-5.4,7,-4.6,18)}]],
go:[[1,'street','night',[1.5,1.3,18],[1,1.6,15.6],[-.2,5,0],0,54,(t,p,T)=>{nt();truck(0,-7,F,T,{open:0});H0.at(-.9,0,mix(9,6,p),PI+.1,'smile').walk(t,7,.5);H0.body.rotation.x=.18;H0.arms(-1,-1,.1,.1);PV(0,6,3,20)}],
 [.9,'street','night',[-1.5,2.2,8.6],[-1.1,2.5,7.6],[0,3.8,1],0,50,(t,p,T)=>{nt();H0.at(0,0,mix(-.5,2.2,p),-.1,'worry').walk(t,7,.5).look(0,sin(t*6)*.5);H0.body.rotation.x=.15;PV(2,5,8,13,0xffc890)}]],
win1:[[1,'street','night',[-1.9,3.6,15],[-1.3,4.6,13],[-1,5.4,0],0,52,(t,p,T)=>{const o=ez(cl((T-wAt('win1',2)+.1)/.45));serve(T,{open:o});if(o>.05)iceman('sleep');H0.at(.75,0,4.3,PI+.5,'smile').look(-.3)}]],
win2:[[1.1,'street','night',[-2.4,5.6,9.6],[-1.8,6.1,7.6],[-1.5,6.2,-2],0,50,(t,p,T)=>{serve(T);iceman(t%1.5<.75?'sleep':'worry').arms(-1.2,-1.2,.1,.1);I.head.rotation.x=.14+.16*sin(t*2.6);I.head.rotation.z=.12*sin(t*1.7);zs(-.6,7,-1,T)}],
 [1,'street','night',[-.9,6.3,5.2],[-1.2,6.3,4.3],[-1.5,6.35,-2],0,46,(t,p,T)=>{serve(T);iceman(p<.4?'sleep':'worry').arms(-1.3,-1.3,.1,.1);I.head.rotation.x=.06+.12*sin(t*3)*(1-p)}]],
menu:[[1,'tubs','tubs',[0,5.6,13],[0,5.4,12],[0,4.2,0],0,48,(t,p,T)=>{const a=wAt('menu',6)-.1,b=wAt('menu',8)-.1,c=wAt('menu',11)-.1,s=(u,w=.22)=>ez(cl((u+w/2)/w)),x=T<a-.3?mix(3.4,-3.4,cl(t/(a-.3-list0('menu')))):-8+8*s(T-b)+8*s(T-c);tb.s.rotation.y=-t*5;tb.k.rotation.z=.16*sin(t*30);tb.h1.rotation.z=-t*9;tb.h2.rotation.z=-t*2;ch2.go(8,4.6+.35*abs(sin(t*9)),0,sin(t*5)*.5,.3,T,.5);const k=T<a-.3?0:1;return{cam:[x+(k?.7:0),k?6.3:7,k?10.6-.4*p:15],look:[x,k?4:3.6,0]}}]],
lick:[[1,'street','night',[1.3,4.2,9.6],[.9,4.15,8.3],[0,3.7,3],0,46,(t,p,T)=>{serve(T);iceman('worry');const k=ez(cl(t/.7));H0.at(0,0,3.4,.15,p>.62?'shock':'happy').arms(0,mix(-1.35,-1.62,k),.1,-.42);H0.head.rotation.x=.12*k;setCone(-.36,mix(2.75,3.1,k),4.75,.68);PV(0,5,8,12,0xffc890)}]],
chick:[[1.2,'hall','dream',[1.2,1.1,10.5],[-.8,1.4,9],[0,5.4,-2],0,60,(t,p,T)=>{hall.m.position.z=-((t*22)%12);H0.at(sin(t*5)*.7,0,2.4,0,'yell').walk(t,15,1).arms(-2.7+sin(t*17)*.4,-2.7-sin(t*17)*.4,.3,.3);ch.go(sin(t*4)*.6,0,-6.4+1.2*p,0,1,T);eggs.forEach((e,i)=>{e.visible=true;const u=(t*1.3+i*.37)%1;e.position.set((i%2?1:-1)*(4+(i*1.3)%2.6),.8+5*sin(u*PI),-12+18*u);e.rotation.x=t*8+i})}],
 [1,'hall','dream',[5.6,3.4,11],[5,3.6,9.6],[-1,4.4,-1],0,60,(t,p,T)=>{hall.m.position.z=-((t*22+5)%12);H0.at(.8,0,4.2,-.05,'shock').walk(t,15,1).arms(-2.9+sin(t*17)*.4,-2.9-sin(t*17)*.4,.3,.3);ch.go(-1.2,0,-3.2+.8*sin(t*5),.12,.92,T);ch.h.rotation.x=.45*abs(sin(t*9))}]],
real1:[[1,'street','night',[.9,4.2,9],[.5,4.2,7.9],[0,3.9,3],0,46,(t,p,T)=>{serve(T);iceman('sleep');H0.at(0,0,3.4,.1,'shock').arms(-.6,-1.35,.4,.1);H0.head.rotation.x=.1;setCone(-1.35,3,5,.8);PV(0,5,8,12,0xffc890)}],
 [1.25,'street','night',[-.3,4.4,9.4],[.1,4.3,7.6],[0,4.35,4],0,44,(t,p,T)=>{serve(T);const u=T-wAt('real1',9);H0.at(1.1,0,1.6,-.3,'shock').arms(-2.3,-2.3,.4,.4);setCone(-.35+.04*sin(T*40)*(u>0),4.2,4.4,1.0+.25*ez(cl(u/.2)),0,ez(cl((u+.15)/.2))*(T%1.1<.1?.1:1));PV(0,5,8,10,0xffc890);if(u>0)for(let i=0;i<3;i++)wisp(i,v=>[cos(v*6+i*2.1)*2.1,6.4+.8*sin(v*9+i),3+sin(v*6+i*2.1)],T*.35,.7)}]],
real2:[[1,'bed','rnight',[-.6,7.2,3.4],[-.2,7,2.4],[1.2,4.1,-5.5],0,52,(t,p,T)=>{lie(Nb,p<.35?'worry':'sleep');wisp(1,wBed,p*.8-.02,1);PV(-4,6,-4,20)}],
 [1.35,'street','night',[3.4,2.2,18.5],[1.4,3.2,16.5],[0,7.6,-4],0,60,(t,p,T)=>{nt();truck(...SV,T,{});iceman('smile').arms(-2.7,-2.7,.3,.3);PV(-1.5,7,3,26,0xc890ff);for(let i=0;i<11;i++){const s=i%2?1:-1,o=i*.19;wisp(i,u=>{const k=((u+o)%1+1)%1;return[mix(s*10.5,-1.5,ez(k))+.7*sin(k*12+i),mix(6+i%3*2,6.6,k)+4.5*sin(k*PI),mix(6-(i%5)*5,1.2,ez(k))]},T*.5,.95)}}],
 [1,'street','night',[-3.4,6,8.6],[-2.4,6.3,7.4],[-1.4,6.6,-1],0,52,(t,p,T)=>{serve(T);iceman('smile').arms(-1,-2.3+.7*sin(p*6),.1,.2);scp.visible=true;const a=I.aR.rotation.x;scp.position.set(-3.25,6.0+1.6*sin(-a-1.57),.0+1.8*cos(-a-1.57)+.3);scp.rotation.x=.4;for(let i=0;i<3;i++)wisp(i,u=>{const k=((u+i/3)%1+1)%1;return[mix(2.4,-3.1,k)+.3*sin(k*9),6+3*sin(k*PI)+.6,mix(4,1.6,k)]},T*.8,.62)}]],
real3:[[1,'bed','rnight',[1.6,7.4,1.6],[1.9,6.9,.2],[2.6,3.4,-5.5],0,50,(t,p,T)=>{lie(Nb,'sleep');Nb.head.rotation.z=.08*sin(t*2);zs(3.2,4.4,-5.4,T);PV(-4,6,-4,14)}]],
ask1:[[1,'street','night',[.6,4.9,-.6],[.3,4.7,.4],[0,4,6],0,48,(t,p,T)=>{nt();H0.at(0,0,5.4,PI+.05,'worry').idle(t*1.5).look(-.22);H0.arms(-.7-.3*sin(t*6),-.7+.3*sin(t*6),.5,.5);PV(0,6,0,15,0xffc890)}]],
ask2:[[1,'street','night',[-2.1,5.8,6.6],[-1.7,6.1,4.9],[-1.5,6.25,-2],0,46,(t,p,T)=>{serve(T);iceman(p>.45?'sad':'worry').arms(-1.3,-1.3,.1,.1);I.head.rotation.x=.12*p;I.head.rotation.z=.1*sin(t*1.6)}]],
hat:[[1,'street','night',[1,4.3,8.8],[.5,4.3,7.8],[0,3.9,2.6],0,46,(t,p,T)=>{serve(T);hH.visible=p>.3;H0.at(0,0,2.6+.4,.1,p>.3?'happy':'smile').idle(t*1.5).arms(-.1,-2.7,.1,.05);hH.position.y=1.42+1.2*(1-ez(cl((p-.3)/.3)));PV(0,5,8,13,0xffc890)}],
 [1.15,'bed','rnight',[-.6,7.6,5.8],[-.1,7.2,4.6],[.9,3.2,-4.6],0,52,(t,p,T)=>{lie(I,'sleep');I.head.rotation.z=.07*sin(t*2);zs(3.4,4.6,-5.4,T);PV(-4,6,-4,14);bed.bl.scale.set(1,1.15,1.28);bed.bl.position.z=2.1;H0.at(-1.1,0,-2.9,.95,'happy');hH.visible=true;H0.arms(-1.1,-1.1,.1,.1)}]],
end1:[[1.35,'street','night',[2.6,1.3,14.5],[1.6,1.7,12.5],[0,7.4,-6],[0,6.2,-2],60,(t,p,T)=>{nt();truck(0,mix(-13,-4,p),F,T,{drive:1,open:0});hH.visible=true;inTk(H0,3.3,1.75,0,PI/2,'happy').sit().arms(-1.35,-1.35,-.2,-.2);H0.lL.visible=true;PV(0,6,mix(-3,5.4,p),24)}],
 [1,'street','night',[1.1,6.3,8],[.5,6.4,6.6],[0,5.7,-1.5],0,46,(t,p,T)=>{nt();truck(0,-4.6,F,T,{drive:1,open:0});hH.visible=true;inTk(H0,3.6,1.9,0,PI/2,'happy').sit().arms(-1.35,-2.75+sin(t*13)*.3,-.2,.25);H0.head.rotation.z=.08*sin(t*5);PV(0,8,4,6,0xffd0e8)}]],
end2:[[1.1,'street','night',[-.8,6,7.4],[-1.2,5.9,6],[-1.5,5.7,-1.5],0,48,(t,p,T)=>{serve(T);hH.visible=true;inTk(H0,-1.5,1.9,.5,0,p>.45?'yell':'worry').arms(-1.1,p>.4?-2+.3*sin(t*12):-1.1,.1,0)}],
 [1.35,'street','night',[2.2,1.4,16.5],[1.2,2.2,18.5],[0,7.4,-4],0,60,(t,p,T)=>{nt();truck(-1.9,mix(-7,1.5,p),F,T,{drive:1,open:0});hH.visible=true;inTk(H0,3.6,1.9,0,PI/2,'yell').sit().arms(-2.6+sin(t*14)*.3,-2.6-sin(t*14)*.3,.1,.1);PV(0,7,mix(0,9,p),26);ch.go(4.2,0,mix(-10,-2.2,p),-.15,.95,T);eggs.forEach((e,i)=>{return;e.visible=true;const u=(t*1.1+i*.2)%1;e.position.set(3+i*.8,.8+4*sin(u*PI),-6+12*u);e.rotation.x=t*8+i})}]]};
const list0=id=>TM.segs.find(q=>q[0]==id)[1];
TM=await(await fetch('/'+new URLSearchParams(location.search).get('ep')+'/time.json')).json();await document.fonts.load('900 60px Poppins').catch(()=>0);
const list=[];TM.segs.forEach(([id,a],i)=>{const e=i+1<TM.segs.length?TM.segs[i+1][1]:TM.dur;const s=SH[id],w=s.reduce((q,x)=>q+x[0],0);let c=i?a:0;const span=e-c;s.forEach(x=>{const d=span*x[0]/w;list.push([c,c+d,x,id]);c+=d})});
window.shots=list.map(x=>[x[0],x[1],x[3]]);window.dur=TM.dur;
const KEY=/^(3|am|except|never|driver|don't|eat|july|weird|falling|forever|late|school|giant|chicken\??|chickens|lick|nightmares|dreams|sleep|truck|hat|seriously|me|hundred)$/i;
const out=document.getElementById('o'),g=out.getContext('2d');const vg=g.createRadialGradient(360,600,420,360,640,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,0,40,.5)');
window.frame=(T0,q=.92)=>{const s=list.find(x=>T0>=x[0]&&T0<x[1])||list.at(-1),[a,b,x]=s,t=T0-a,p=cl(t/(b-a));reset();
 const l=L[x[2]];sets[x[1]].visible=true;scene.background=l.bg;sun.color.set(l.s[0]);sun.intensity=l.s[1];hemi.color.set(l.h[0]);hemi.groundColor.set(l.h[1]);hemi.intensity=l.h[2];scene.fog.color.set(l.f);[scene.fog.near,scene.fog.far]=l.fog||[45,170];win.mat.color.set(l.w);nightWin.color.set(l.w);
 const ca=x[3],cb=x[4]||ca,la=x[5],lb=x[6]||la,e=1-Math.pow(1-p,1.7);cam.fov=x[7]*1.26;cam.position.set(...ca.map((v,i)=>mix(v,cb[i],e)));const lk=la.map((v,i)=>mix(v,lb[i],e));
 if(l.p){pt.color.set(l.p[0]);pt.intensity=l.p[1];pt.position.set(1,7,-2)}else pt.intensity=0;
 const ov=x[8](t,p,T0);if(ov?.cam){cam.position.set(...ov.cam);lk.splice(0,3,...ov.look)}
 const wide=x[1]=='street'?26:15;const k=sun.shadow.camera;k.left=k.bottom=-wide;k.right=k.top=wide;k.near=1;k.far=120;k.updateProjectionMatrix();sun.target.position.set(lk[0],Math.min(lk[1],14),lk[2]);sun.position.set(lk[0]+l.d[0]*1.6,Math.min(lk[1],14)+l.d[1]*1.6,lk[2]+l.d[2]*1.6);
 cam.updateProjectionMatrix();cam.lookAt(...lk);ren.render(scene,cam);
 g.filter='saturate(1.18) contrast(1.07)';g.drawImage(ren.domElement,0,0);g.filter='none';g.save();g.scale(W/720,H/1280);g.fillStyle=vg;g.fillRect(0,0,720,1280);
 const wd=TM.words,i=wd.findLastIndex(w=>T0>=w[1]-.02);if(i>=0&&T0<Math.min(wd[i][2]+.22,(wd[i+1]||[0,1e9])[1])){const z=1+.16*Math.pow(1-cl((T0-wd[i][1]+.02)/.1),2);const key=KEY.test(wd[i][0]);g.save();g.translate(360,880);g.scale(z,z);g.font=`900 ${key?82:70}px Poppins,sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#000';g.strokeText(wd[i][0],0,0);g.fillStyle=/^(3|am|nightmares)$/i.test(wd[i][0])?'#ff8fd0':key?'#ffe03a':'#fff';g.fillText(wd[i][0],0,0);g.restore()}g.restore();
 return out.toDataURL('image/jpeg',q)};window.ready=1;
