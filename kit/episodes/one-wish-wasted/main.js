import {T,scene,R,M,m,basic,box,ball,cyl,plane,G,tex,noise,siding,brick,wood,person as person0,chars,door,win,tree,pine,house,grad,glow,glowTex} from '/avatar/lib.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';const RBx=function(w,h,d){return new RoundedBoxGeometry(w,h,d,2,.1)};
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
// ---- cast
const curls=(h,k)=>{hcap(h,k);ball(.76,k,0,.92,-.12,h,1,.72,1);for(let i=0;i<9;i++){const a=PI+i*PI/8;ball(.3,k,cos(a)*.72,.95+.1*(i%2),sin(a)*.55-.02,h)}for(let i=0;i<5;i++)ball(.27,k,-.5+i*.25,1.24+.06*(i%2),.4,h);for(let i=0;i<6;i++)ball(.32,k,cos(i*1.05)*.45,1.45,sin(i*1.05)*.4-.05,h)};
const pony=(h,k)=>{hcap(h,k);ball(.76,k,0,.88,-.1,h,1,.72,1);for(let i=0;i<4;i++)ball(.27,k,-.45+i*.3,1.2,.44-.05*abs(i-1.5),h);cyl(.2,.2,.2,0xffd23a,0,1.35,-.72,h).rotation.x=-1;for(const s of[-1,1]){ball(.2,0xffd23a,s*.82,.95,-.1,h);ball(.36,k,s*1.08,.75,-.1,h);ball(.3,k,s*1.18,.32,-.08,h);ball(.22,k,s*1.2,-.02,-.05,h)}};
const mayH=(h,k)=>{hcap(h,k);for(const s of[-1,1])box(.2,.75,.5,k,s*.68,.45,.12,h,.09);box(.95,.34,.3,k,0,.05,.62,h,.12);cyl(.98,.98,.1,0x4a2a90,0,1.3,0,h,30);cyl(.66,.72,.85,0x4a2a90,0,1.75,0,h,30);cyl(.735,.74,.2,0xffd23a,0,1.45,0,h,30)};
const penH=(h,k)=>{for(const s of[-1,1])for(let i=0;i<3;i++)ball(.25,k,s*.72,.5+i*.2,-.2-i*.1,h);for(let i=0;i<4;i++)ball(.22,k,-.4+i*.27,.75,-.66,h);for(const s of[-1,1]){const b=box(.36,.13,.14,k,s*.27,.96,.64,h,.05);b.rotation.z=s*.15}};
const wavy=(h,k)=>{hcap(h,k);ball(.76,k,0,.86,-.08,h,1,.72,1);for(let i=0;i<8;i++){const a=PI*.95+i*.3;ball(.32,k,cos(a)*.68,.45-(i%2)*.25,sin(a)*.5-.05,h)}ball(.3,k,-.3,1.18,.46,h);ball(.28,k,.18,1.22,.48,h)};
const beanie=c=>(h,k)=>{ball(.72,k,0,.72,-.12,h,1,.8,1);ball(.78,c,0,1,0,h,1,.72,1);cyl(.8,.8,.26,0xffffff,0,.98,0,h,26);ball(.22,0xffffff,0,1.62,0,h)};
const me=person({skin:0xb87446,shirt:0xf0483c,pants:0x3f62c8,shoe:0xffffff,hc:0x2c1610,hair:curls,sc:.84,slv:.86,freck:1,decal:g=>{g.fillStyle='#ffd23a';g.fillRect(0,96,256,34);g.fillStyle='#fff';g.fillRect(0,134,256,14);g.fillRect(100,0,9,74);g.fillRect(147,0,9,74);g.fillStyle='#c8342c';g.fillRect(62,176,132,66)}});
const sis=person({skin:0xb87446,shirt:0x2fd0c0,pants:0x8a50e0,shoe:0xffd23a,hc:0x2c1610,hair:pony,sc:.9,slv:.4,decal:g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(40,120);g.quadraticCurveTo(80,60,128,130);g.quadraticCurveTo(176,60,216,120);g.quadraticCurveTo(170,110,128,176);g.quadraticCurveTo(86,110,40,120);g.fill()}});
const cape=G(sis.body,0,1.9,-.55);{const c=box(2.1,3,.1,0xffc82a,0,-1.5,0,cape,.04)}
const mayor=person({skin:0xe9b08c,shirt:0x7a3fd0,pants:0x38285c,shoe:0x201830,hc:0xe07a2a,hair:mayH,slv:.9,decal:g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(80,0);g.lineTo(176,0);g.lineTo(128,120);g.fill();g.fillStyle='#ffd23a';g.beginPath();g.moveTo(0,30);g.lineTo(0,90);g.lineTo(200,256);g.lineTo(256,256);g.lineTo(256,240);g.fill()}});
const pen=person({skin:0xf4c8a8,shirt:0x2f9a5a,pants:0x4a4038,shoe:0x2a2018,hc:0xf4f4f8,hair:penH,slv:.8,glass:1,decal:g=>{g.fillStyle='#fff';g.fillRect(96,0,64,256);g.fillStyle='#e0b020';g.beginPath();g.moveTo(128,34);g.lineTo(88,10);g.lineTo(88,58);g.fill();g.beginPath();g.moveTo(128,34);g.lineTo(168,10);g.lineTo(168,58);g.fill();for(const y of[110,160,210]){g.beginPath();g.arc(128,y,8,0,7);g.fill()}}});
const T1=person({skin:0x6e4326,shirt:0xffb03a,pants:0x2a7a9a,hc:0x181010,hair:wavy,sc:.9}),T2=person({skin:0xf3c9a4,shirt:0x4a90e2,pants:0x494f5a,hc:0xb05a24,hair:beanie(0xe84a8a),sc:.95}),T3=person({skin:0xd49a68,shirt:0xf07ab0,pants:0x3a3a78,hc:0x3a2316,hair:pony,sc:.86}),T4=person({skin:0x8a5636,shirt:0x7ad04a,pants:0x5a4a3a,hc:0x181010,hair:beanie(0x35a0e8),sc:1});
const crowd=[T1,T2,T3,T4];
const scarfs=[[me,0x35c8e0],[sis,0xff5a8a],[pen,0xe03a3a],[mayor,0x35c8e0],[T1,0xe03a3a],[T2,0xffd23a],[T3,0x35c8e0],[T4,0xff8a3a]].map(([c,k])=>{const s=G(c.body,0,2.02,0);cyl(.98,1.02,.36,k,0,0,0,s,24);box(.4,1.2,.16,k,.42,-.6,.62,s,.05);return s});
const F9=(g,s,x,y,px,c)=>{g.font=`900 ${px}px Poppins`;g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
const gm=(c,e=.55)=>M(c,{emissive:c,emissiveIntensity:e});
const sets={},set=n=>sets[n]=G();
// ---- street
const pave=M(0xffffff,{map:tex(256,256,g=>{g.fillStyle='#6f7ab8';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=-1;x<3;x++){g.fillStyle=`rgba(${R()<.5?'0,0,30':'255,255,255'},${.04+R()*.16})`;g.fillRect(x*96+(y%2)*48+4,y*64+4,88,56)}g.fillStyle='rgba(16,16,60,.65)';for(let y=0;y<4;y++){g.fillRect(0,y*64,256,5);for(let x=0;x<4;x++)g.fillRect(x*96+(y%2)*48-2,y*64,5,64)}},6,40)});
const st=set('street'),roofs=[],white=M(0xeaf2ff);{const gr=box(200,1,260,noise('#2a8a62',.09,30,30),0,-.5,-40,st);gr.castShadow=false;box(20,.1,220,pave,0,.05,-30,st);for(const s of[-1,1])box(.6,.35,220,0xb8bce0,s*10.2,.15,-30,st);
 const cs=[['#e07a5a',0x3a2c60],['#5fb0d8',0x40305a],['#e8b84a',0x4a3060],['#9a70d0',0x3a3a70],['#58c08a',0x2c3a60],['#e88ab0',0x3a2c60],['#d89060',0x503050],['#6a8ae0',0x304060]];let k=0;
 const hs=(x,z,w,h,c,r,ry)=>{const q=house(st,x,z,w,h,c,r,ry);roofs.push([q.children[1],q.children[1].material]);return q};
 for(const s of[-1,1])for(const z of[36,15,-6,-27]){const[c,r]=cs[k++],h=hs(s*15,z,16,11+((k*5)%4),c,r,-s*PI/2);door(h,0,0,0,[0xf2c62e,0xe04a4a,0x2fb0a0,0x8a4ae0][k%4])}
 door(hs(0,-52,22,14,'#d86a8a',0x2a2050,0),0,0,0,0x2fb0a0);
 for(const[x,z]of[[-12.2,-17],[12.6,4.5],[-12.4,25],[12.2,-17],[12,26]])tree(st,x,z,.8);
 st.lb=[];for(const s of[-1,1])for(const z of[13,-9,-30]){const p=G(st,s*9.2,0,z);cyl(.14,.22,9,0x23264a,0,4.5,0,p);cyl(.2,.75,.8,0x23264a,0,9.6,0,p);ball(.55,basic(0xffd98a,{fog:false}),0,9,0,p).castShadow=false;st.lb.push([s*9.2,9,z])}
 for(const z of[-9,-30])for(let i=1;i<12;i++){const u=i/12,b=ball(.2,basic([0xffd98a,0xff9ac0,0x9ae8ff][i%3],{fog:false}),mix(-9.2,9.2,u),9.4-5*u*(1-u)*1.6,z,st);b.castShadow=false}
 st.sn=G(st);box(200,.9,260,white,0,0,-40,st.sn).castShadow=false;for(let i=0;i<34;i++){const s=i%2?1:-1;ball(2.6+R()*1.8,white,s*(12.6+R()*1.4),.3,40-i*2.7,st.sn,1.1,.75+R()*.5,1.1)}for(let i=0;i<9;i++)ball(4.5,white,-12+i*3,.3,-48+R()*2,st.sn,1,.8,1);
 for(const[x,,z]of st.lb)ball(.8,white,x,10.1,z,st.sn,1.1,.5,1.1)
 // mailbox and car almost buried
 const c=G(st.sn,-6.8,.2,-2);c.rotation.y=.25;box(3.6,1.6,7,0x35a0e8,0,.8,0,c,.4);box(3,1.5,3.6,0x9fd4ff,0,2.1,-.3,c,.4);box(3.3,.7,4,white,0,3.1,-.3,c,.3);box(3.5,.6,2,white,0,1.8,2.6,c,.25)}
const lamps=[0,1,2,3].map(()=>glow(0xffb050,8));
// ---- sandwich. thin along z, faces the camera
const lay=(pts,d,mat,z,p,b=.09)=>{const s=new T.Shape(pts.map(q=>new T.Vector2(...q))),o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3}),mat);o.position.z=z;o.castShadow=o.receiveShadow=true;p.add(o);return o};
const outline=(bit,k=1)=>{const p=[[-.8,-.95],[.8,-.95],[.93,-.82],[.88,.15]];const arc=(cx,cy,r,a,b,n=9)=>{for(let i=0;i<=n;i++){const q=mix(a,b,i/n);p.push([cx+cos(q)*r,cy+sin(q)*r])}};
 if(bit){for(const[a,b]of[[[.88,.12],[.42,.12]],[[.42,.12],[.2,.5]],[[.2,.5],[.0,.98]]]){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);for(let i=1;i<=8;i++){const u=i/8,q=sin(u*PI)*.17;p.push([a[0]+dx*u-dy/l*q*1,a[1]+dy*u+dx/l*q*1])}}}
 else{arc(.62,.55,.4,-.5,1.9);p.push([0,.84])}
 arc(-.62,.55,.4,PI-1.9,PI+.5);p.push([-.93,-.82]);return p.map(q=>[q[0]*k,q[1]*k])};
const crust=gm(0xb8641c,.16),toast=gm(0xf2ab42,.22),chs=gm(0xffd21a,.8),grl=gm(0x9a4c12,.1);
const sand=()=>{const g=G();g.v=[0,1].map(b=>{const q=G(g);lay(outline(b),.2,crust,-.38,q);lay(outline(b,.97),.12,chs,-.06,q,.08);lay(outline(b),.2,crust,.18,q);const f=lay(outline(b,.86),.02,toast,.47,q,.02);lay(outline(b,.86),.02,toast,-.5,q,.02);
  for(const[x,h]of[[-.6,.3],[-.1,.5],[.45,.25],[.7,.4]])box(.24,h,.16,chs,x,-1-h/2+.12,0,q,.08);for(const[x,y,w]of b?[[-.4,.3,.6],[-.25,-.12,1],[-.05,-.52,1.3]]:[[-.05,.42,1.15],[0,0,1.4],[0,-.42,1.4]]){const l=box(w,.09,.03,grl,x,y,.51,q);l.rotation.z=.22}return q});
 g.gl=glow(0xffb020,5);g.bit=b=>{g.v[0].visible=!b;g.v[1].visible=b};return g};
const S4=[sand(),sand(),sand(),sand()],sw=S4[0];
const V=new T.Vector3(),UP=new T.Vector3(0,1,0);
const put=(s,x,y,z,k=1,ry=0,rz=0,bit=0)=>{s.visible=s.gl.visible=true;s.position.set(x,y,z);s.scale.setScalar(k);s.rotation.set(0,ry,rz);s.bit(!!bit);s.gl.position.set(x,y,z-.5);s.gl.scale.setScalar(5*k);s.gl.material.opacity=.6};
const loc=(c,x,y,z)=>{const k=c.root.scale.x;V.set(x*k,y*k,z*k).applyAxisAngle(UP,c.root.rotation.y).add(c.root.position);return V};
const hold=(s,c,k=.8,o={})=>{c.arms(o.a??-1.15,o.a??-1.15,-.18,-.18);const v=loc(c,0,o.y??3.25,o.z??1.75);put(s,v.x,v.y,v.z,k,c.root.rotation.y+(o.ry??.35),o.rz??0,o.bit)};
// little sandwiches (instanced)
const NN=420,ib=new T.InstancedMesh(new RBx(1,1,.5),crust,NN),ic=new T.InstancedMesh(new RBx(1.12,1.1,.16),chs,NN),ifc=new T.InstancedMesh(new RBx(.8,.8,.56),toast,NN);for(const o of[ib,ic,ifc]){o.frustumCulled=false;o.castShadow=true;scene.add(o)}
const E0=new T.Object3D(),rnd=[...Array(NN)].map(()=>[R(),R(),R(),R()]);
const minis=f=>{for(const o of[ib,ic,ifc])o.visible=true;for(let i=0;i<NN;i++){const q=f(i,rnd[i]);if(q){E0.position.set(q[0],q[1],q[2]);E0.rotation.set(q[3]??0,q[4]??0,q[5]??0);E0.scale.setScalar(q[6]??.9)}else E0.scale.setScalar(.0001);E0.updateMatrix();for(const o of[ib,ic,ifc])o.setMatrixAt(i,E0.matrix)}for(const o of[ib,ic,ifc])o.instanceMatrix.needsUpdate=true};
// ---- wishing star (faceted crystal, long bottom ray)
const star=G();{const g=G(star);star.in=g;const mt=M(0xfff2b0,{emissive:0xffc84a,emissiveIntensity:.75,flatShading:true});for(let i=0;i<6;i++){const a=i*PI/3,o=new T.Mesh(new T.ConeGeometry(.36,i==3?1.7:1.05,4),mt);const L=i==3?.95:.66;o.position.set(sin(a)*L,cos(a)*L,0);o.rotation.z=-a;g.add(o)}g.add(new T.Mesh(new T.OctahedronGeometry(.62),mt))}
const sg=[glow(0xffd060,8),glow(0xffffff,3.4)],trail=[...Array(14)].map((_,i)=>glow([0xffe28a,0xff9ad0,0x8ae0ff][i%3],1.2));
const setStar=(x,y,z,k,T,tr=0)=>{star.visible=true;star.position.set(x,y,z);star.scale.setScalar(k);star.in.rotation.y=T*1.6;sg.forEach((q,i)=>{q.visible=true;q.position.set(x,y,z-.3);q.scale.setScalar((i?2.6:6)*k*(1+.08*sin(T*9)));q.material.opacity=i?.6:.55});trail.forEach((q,i)=>{q.visible=tr>0;q.position.set(x+sin(i*2+T*6)*.35*(1+i*.12),y+i*tr*.55+.4,z-.2);q.scale.setScalar(1.7*k*(1-i/16));q.material.opacity=.8*(1-i/15)})};
// burst
const bp=[...Array(30)].map((_,i)=>{const o=box(.24,.24,.24,basic([0xffe14a,0xffffff,0xff8ad0,0x8affea][i%4],{fog:false}),0,0,0,scene);o.castShadow=false;return o}),bg=glow(0xffe090,10);
const burst=(x,y,z,u,k=1)=>{if(u<0||u>1.1)return;bp.forEach((o,i)=>{o.visible=true;const a=i*2.4,b=sin(i*1.7),r=(1-Math.pow(1-u/1.1,3))*4.6*k;o.position.set(x+cos(a)*r*cos(b),y+sin(b)*r+.6*u-2*u*u,z+sin(a)*r*cos(b)*.6);o.rotation.set(u*9+i,u*7,0);o.scale.setScalar(k*(1-u/1.12))});bg.visible=u<.4;bg.position.set(x,y,z);bg.scale.setScalar(12*k*(1-u*1.6));bg.material.opacity=1-u*2.5};
// ---- gold mountain
const gold=G(st,0,0,-7);{const gt=gm(0xffc21a,.28);const c=cyl(.6,8,7.4,gt,0,3.5,0,gold,24);const n=900,o=new T.InstancedMesh(new T.CylinderGeometry(.55,.55,.16,14),gm(0xffcf3a,.34),n),e=new T.Object3D();for(let i=0;i<n;i++){const h=Math.pow(R(),1.5)*7.2,a=R()*2*PI,r=mix(8.3,.8,h/7.2)+R()*.3;e.position.set(cos(a)*r,h+.05,sin(a)*r);e.rotation.set(R()*1.4-.7,R()*6,R()*1.4-.7);e.updateMatrix();o.setMatrixAt(i,e.matrix)}o.castShadow=o.receiveShadow=true;gold.add(o);
 for(let i=0;i<9;i++){const a=.2+i*.33,r=6.2;const q=ball(.45,gm([0xff3a6a,0x35e0c8,0x9a5cff][i%3],.4),cos(a)*r,2.2,sin(a)*r,gold)}cyl(1.5,1.7,.5,gt,0,7.1,0,gold,20)}
const coin=G();{const q=cyl(.62,.62,.16,gm(0xffcf3a,.45),0,0,0,coin,26);q.rotation.x=PI/2;const r=cyl(.44,.44,.19,gm(0xffb01a,.35),0,0,0,coin,26);r.rotation.x=PI/2}
const tooth=box(.34,.42,.26,basic(0xffffff),0,0,0,scene,.1);
// rocket
const rk=G();cyl(1.1,1.2,3.6,0xf4f4ff,0,3,0,rk,24);cyl(0,1.1,1.8,0xff4a6a,0,5.7,0,rk,24);for(let i=0;i<3;i++){const g=G(rk);g.rotation.y=i*2.1+.5;box(.2,1.8,1.3,0xff4a6a,0,1.6,1.4,g,.05)}{const w=cyl(.55,.55,.2,0xffd23a,0,3.7,1.05,rk,24);w.rotation.x=PI/2;const v=cyl(.4,.4,.24,basic(0x7ae0ff),0,3.7,1.06,rk,24);v.rotation.x=PI/2}
// statue
const stat=G(st,0,0,-9);cyl(4.6,5,.8,0x8a90c8,0,.4,0,stat,8);cyl(3,3.4,2.4,0xa8b0e0,0,2,0,stat,8);{const p=plane(3.5,1.5,basic(0xffffff,{map:tex(700,300,g=>{g.fillStyle='#ffd23a';g.fillRect(0,0,700,300);g.strokeStyle='#4a2a10';g.lineWidth=16;g.strokeRect(14,14,672,272);F9(g,'THE',350,120,96,'#4a2a10');F9(g,'SANDWICH',350,236,112,'#4a2a10')})}),0,1.95,3.45,stat);box(3.8,1.8,.3,0x4a2a10,0,1.95,3.25,stat,.05)}
const big=sand();
// ---- bedroom
const bed=set('bed');{box(20,.4,28,wood('#9a6248',3,4),0,-.2,4,bed);box(20,18,.4,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#6a48b8';g.fillRect(0,0,128,128);g.fillStyle='#7a58cc';g.fillRect(0,0,64,128);g.fillStyle='#ffd66a';for(const[x,y]of[[32,40],[96,104]]){g.beginPath();g.arc(x,y,5,0,7);g.fill()}},8,8)}),0,9,-8,bed);for(const s of[-1,1])box(.4,18,28,0x6a48b8,s*10,9,4,bed).castShadow=false;box(20,.6,.4,0xffffff,0,.3,-7.7,bed);
 bed.w=basic(0xffffff,{map:grad('#0a1470','#2030b8','#5a50e0')});win(bed,-4.6,6.2,-7.75,4.4,4.4,false,bed.w);for(const s of[-1,1])for(let i=0;i<3;i++)cyl(.26,.3,5.8,0xff8a4a,-4.6+s*(2.3+i*.42),6,-7.2,bed,10);
 const b=G(bed,4.4,0,-3);box(5.8,4.4,.5,0x35b0a8,0,3.4,-4.4,b,.2);box(5.8,.7,9,0x35b0a8,0,2.5,0,b,.12);for(const x of[-2.6,2.6])box(.5,2.4,.5,0x2a8a84,x,1.2,4.2,b,.08);box(5.2,.9,8.4,0xffffff,0,3.2,0,b,.3);box(3.8,.7,1.9,0xffffff,0,3.9,-3,b,.3);box(5.5,1.1,5.6,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#ffcf4a';g.fillRect(0,0,128,128);g.fillStyle='#ff7a5a';for(let i=0;i<4;i++)g.fillRect(i*32,0,14,128)},2,2)}),0,3.4,1.6,b,.4);
 cyl(3.6,3.6,.1,0x35c8d8,-3,.06,-1,bed,36);cyl(2.6,2.6,.12,0xfff0c8,-3,.07,-1,bed,36);
 // shelf with toys
 box(5,.25,1.2,0xf2a03a,4.6,8.6,-7.2,bed);ball(.6,0xff4f6a,3,9.3,-7.2,bed);box(1,1,1,0x35c8e0,4.6,9.25,-7.2,bed,.1);cyl(0,.6,1.3,0x7ae05a,6.2,9.4,-7.2,bed)}
const list1=G();{const p=plane(2.5,6.2,M(0xffffff,{side:T.DoubleSide,emissive:0xffffff,emissiveIntensity:.18,map:tex(500,1240,g=>{g.fillStyle='#fff8e0';g.fillRect(0,0,500,1240);F9(g,'WISHES',250,120,100,'#e0303a');g.textAlign='left';g.font='900 58px Poppins';g.fillStyle='#2b2466';['1. ROCKET','2. DRAGON','3. ROBOT','4. A MOAT','5. LASERS','6. CASTLE','7. JETPACK','8. PET YETI','9. MOON','10. BIGGER','      MOON'].forEach((s,i)=>g.fillText(s,40,230+i*92))})}),0,-3.1,0,list1);cyl(.16,.16,2.8,0xd8a13a,0,0,0,list1).rotation.z=PI/2;cyl(.2,.2,2.6,0xfff0c8,0,-6.2,.1,list1).rotation.z=PI/2}
// ---- kitchen
const kt=set('kit');{box(20,.4,28,M(0xffffff,{map:tex(128,128,g=>{g.fillStyle='#d8e4ff';g.fillRect(0,0,128,128);g.fillStyle='#4a6ad0';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)},5,7)}),0,-.2,4,kt);box(20,20,.4,0x3f7ac8,0,10,-8,kt);for(const s of[-1,1])box(.4,20,28,0x3f7ac8,s*10,10,4,kt).castShadow=false;
 const f=G(kt,1.6,0,-5.6);const w=0xf4f8ff;box(5.4,9,.3,w,0,4.5,-1.4,f);for(const s of[-1,1])box(.3,9,3,w,s*2.6,4.5,0,f);for(const y of[.2,8.9])box(5.4,.4,3,w,0,y,0,f);plane(5,8.6,basic(0xbfe8ff),0,4.5,-1.2,f);for(const y of[3,5,7])box(5,.12,2.4,0x9ac8f0,0,y,0,f);const d=G(f,2.7,0,1.5);d.rotation.y=.75;box(5.2,9,.4,w,2.6,4.5,0,d,.12);
 box(.7,.5,.5,0xffe04a,-1,3.3,.3,f,.05);ball(.3,0x7ab04a,1,5.35,.3,f);
 box(6,3.4,2.6,0xffa84a,-6.4,1.7,-6.6,kt,.08);box(6.2,.3,2.8,0xf4f4ff,-6.4,3.5,-6.5,kt);win(kt,-6,7.2,-7.75,4,3.6,false,basic(0x9ab4ff));
 const c=plane(2.6,3,basic(0xffffff,{map:tex(260,300,g=>{g.fillStyle='#fff';g.fillRect(0,0,260,300);g.fillStyle='#e0303a';g.fillRect(0,0,260,84);F9(g,'DAY',130,66,64,'#fff');F9(g,'11',130,248,170,'#2b2466')})}),-2.3,6.7,-7.7,kt)}
// bacon
const bac=G();{const n=26;for(let i=0;i<n;i++){const x=(i-n/2)*.17,y=.22*sin(i*.75);for(const[o,h,c]of[[.42,.26,0xd83a2a],[.16,.28,0xffc0a0],[-.12,.3,0xe04a34],[-.4,.26,0xffb090]]){const q=box(.2,h,.26,gm(c,.5),x,y+o,.1*cos(i*.75),bac);q.castShadow=false}}}
const bgl=glow(0xff7a4a,9);
// steam
const steam=[...Array(6)].map(()=>glow(0xffffff,1));const stm=(x,y,z,T)=>steam.forEach((q,i)=>{const u=(T*.5+i/6)%1;q.visible=true;q.position.set(x+(i%3-1)*.6+.25*sin(u*7+i),y+u*2.2,z);q.scale.setScalar(.8+u);q.material.opacity=.32*sin(u*PI)});
// sky
const moon=ball(5,basic(0xfdf6da,{fog:false}),-13,60,-110,scene);moon.castShadow=false;
const starG=new T.BufferGeometry(),sp=[];for(let i=0;i<260;i++)sp.push((R()-.5)*180,25+R()*120,-115);starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));const stars=new T.Points(starG,new T.PointsMaterial({color:0xffffff,size:.8,fog:false}));scene.add(stars);
const flG=new T.BufferGeometry(),NF=900,fl0=[...Array(NF)].map(()=>[R(),R(),R(),R()]);flG.setAttribute('position',new T.BufferAttribute(new Float32Array(NF*3),3));const flk=new T.Points(flG,new T.PointsMaterial({color:0xffffff,size:.24,fog:false,transparent:true,opacity:.9}));flk.frustumCulled=false;scene.add(flk);
// ---- lights
const nightWin=basic(0);
const L={night:{bg:grad('#0a1470','#1420a0','#4a3ad0'),s:[0x9fb0ff,1.7],d:[-10,24,18],h:[0x8a94ff,0x40408a,1.8],f:0x1c2aa8,w:0xffcf70},
 snow:{bg:grad('#0a1470','#1a2cb0','#5a78e8'),s:[0xa8b8ff,1.25],d:[-10,24,18],h:[0x7a90ff,0x4a58b0,1.35],f:0x3048c0,w:0xffcf70,fog:[26,95]},
 room:{bg:grad('#0a1470','#1420a0'),s:[0xb0b8ff,1.3],d:[-5,18,14],h:[0xa8a4ff,0x503a80,1.6],f:0x141c70,w:0x2a48c0,p:[0xffb870,20]},
 kit:{bg:grad('#1c3ab0','#1c3ab0'),s:[0xd8e4ff,1.6],d:[-5,14,16],h:[0xb8d0ff,0x4a5ab0,1.5],f:0x1c3ab0,w:0xffffff}};
const PV=(x,y,z,i,c=0xffc860)=>{pv.color.set(c);pv.position.set(x,y,z);pv.intensity=i};
const reset=()=>{chars.forEach(c=>c.reset());for(const k in sets)sets[k].visible=false;for(const o of[star,...sg,...trail,...bp,bg,...S4,...S4.map(s=>s.gl),big,big.gl,ib,ic,ifc,gold,coin,tooth,rk,stat,list1,bac,bgl,...steam,moon,stars,flk,...lamps])o.visible=false;scarfs.forEach(s=>s.visible=false);st.sn.visible=false;roofs.forEach(([o,k])=>o.material=k);cape.rotation.x=.12;cam.up.set(0,1,0);pv.intensity=0};
const nt=()=>{moon.visible=stars.visible=true;lamps.forEach((l,i)=>{const b=st.lb[[0,1,3,4][i]];l.visible=true;l.position.set(...b);l.material.opacity=.6})};
const flakes=(T,cx=0,cz=0)=>{flk.visible=true;const a=flG.attributes.position;for(let i=0;i<NF;i++){const q=fl0[i];a.setXYZ(i,cx+(q[0]-.5)*44+1.2*sin(T*1.3+i),((q[1]*30-T*(3.5+q[3]*2.5))%30+30)%30,cz+(q[2]-.5)*50)}a.needsUpdate=true};
const SNY=.45;const snow=(T,cz=4)=>{nt();moon.visible=false;st.sn.visible=true;roofs.forEach(([o])=>o.material=white);scarfs.forEach(s=>s.visible=true);flakes(T,0,cz)};
let TM;const wAt=(id,n)=>{const s=TM.segs.find(q=>q[0]==id),w=TM.words.filter(q=>q[1]>=s[1]-.03&&q[1]<s[2]);return w[n]?.[1]??s[2]};
const list0=id=>TM.segs.find(q=>q[0]==id)[1];
const flyP=(x,y,z,ry,T,f='happy',bank=0)=>{sis.at(x,y+.4*sin(T*3),z,ry,f);sis.root.rotation.order='YXZ';sis.root.rotation.x=1.15;sis.root.rotation.z=bank;sis.arms(-2.95,-2.95,.15,.15);sis.head.rotation.x=-1;sis.lL.rotation.x=.12*sin(T*8);sis.lR.rotation.x=-.12*sin(T*8);cape.rotation.x=.35+.14*sin(T*13);return sis};
const laugh=(c,T,i)=>{c.arms(i%2?-1.45:-.5,i%2?-.5:-1.45,.1,.1);c.body.rotation.x=.12+.14*sin(T*13+i);c.root.position.y+=abs(sin(T*9+i))*.2;return c};
const giant=(k,x,z,ry,f)=>{mayor.at(x,0,z,ry,f);mayor.root.scale.setScalar(k);return mayor};
const pop=u=>u<=0?.001:u>=1?1:1+2.2*Math.pow(u-1,3)+1.2*Math.pow(u-1,2);
// ---- shots
const SH={
hook1:[[1.9,'street','night',[1.5,2.6,11.4],[.7,4.4,9.6],[0,5.2,0],[0,3.7,2],56,(t,p,T)=>{nt();const k=ez(cl(T/1.35)),y=mix(6.4,2.55,k);me.at(0,0,3,.05,k>.9?'happy':'shock').look(mix(-.35,0,k));me.arms(mix(-2,-1.2,k),mix(-2,-1.2,k),.0,.0);setStar(.1,y,mix(4.3,4.9,k),.66,T,1.1*(1-k*.6));PV(0,y,6,16)}],
 [1,'street','night',[-.7,3.9,8.4],[-.3,4,7.4],[0,3.75,3],0,50,(t,p,T)=>{nt();me.at(0,0,3,0,'sad');hold(sw,me,.78,{y:2.7,z:1.7});me.head.rotation.z=.1;PV(0,4,8,9)}]],
hook2:[[1.75,'street','night',[-1.9,2.6,12.4],[-1.1,4.6,10.4],[0,4.4,2],[0,3.8,2],54,(t,p,T)=>{nt();const k=ez(cl(t/.8));T1.at(0,0,3,0,'happy').arms(-1.25,-1.25,-.1,-.1).look(-.1);setStar(0,mix(9.5,2.7,k),4.9,.62,T,1);PV(0,4,6,14)}],
 [1,'street','night',[.6,2.1,14.4],[.3,2.6,13],[.4,4.4,2],0,56,(t,p,T)=>{nt();const u=T-wAt('hook2',12);T1.at(-1.7,0,3,.15,'joycry').arms(-2.7+.3*sin(T*15),-2.7-.3*sin(T*15),.3,.3);T1.root.position.y+=abs(sin(T*9))*.4;if(u>0){rk.visible=true;rk.position.set(1.9,.2+.15*sin(T*4),1.6);rk.rotation.y=T*.8;rk.scale.setScalar(1.15*pop(u/.3))}burst(1.9,4,2.4,u,1.1);PV(1,6,7,16)}]],
fly:[[1,'street','night',[-2.6,3.6,17],[-1.6,4.8,13.4],[0,9.4,-2],[0,9,0],56,(t,p,T)=>{nt();flyP(mix(3.4,-1,p),mix(8.2,8.8,p),mix(-8,5.4,p),-.15,T,'happy',.35*sin(T*4));trail.forEach((q,i)=>{q.visible=true;q.position.set(sis.root.position.x+.4*sin(i*2)+i*.16,sis.root.position.y-.3+.3*cos(i*3),sis.root.position.z-1-i*.7);q.scale.setScalar(1.4*(1-i/16));q.material.opacity=.8*(1-i/15)});PV(0,11,9,14)}]],
may:[[1.25,'street','night',[2.8,1.3,20],[3.2,1.2,24],[0,4,-4],[0,13,-6],62,(t,p,T)=>{nt();const k=mix(1,4.3,ez(cl((t-.35)/1.1)));giant(k,0,-6,0,p<.4?'happy':'shock').arms(-.4,-.4,.5+.3*sin(T*9),.5+.3*sin(T*9));T2.at(-3.4,0,9,PI-.3,'shock').arms(-2.6,-2.6,.3,.3);T4.at(4.2,0,8,PI+.3,'shock').arms(-2.4,-1.4,.3,.3);PV(0,14,8,30)}],
 [1,'street','night',[3.4,19,22],[1.6,22,17],[0,24,-8],0,54,(t,p,T)=>{nt();giant(mix(4.3,5.2,p),0,-10,.1,'worry').arms(-2.2,-.4,.2,.2);mayor.head.rotation.x=.18;PV(0,26,8,30)}]],
gold:[[1,'street','night',[2,1.4,14.6],[.8,3,12],[0,7,-7],[0,8,-7],58,(t,p,T)=>{nt();gold.visible=true;pen.at(0,7.3,-7,0,'happy').arms(-2.7+.3*sin(T*12),-2.7-.3*sin(T*12),.35,.35);pen.root.position.y+=abs(sin(T*8))*.4;PV(0,9,2,30);bp.forEach((o,i)=>{o.visible=true;const u=(T*.9+i*.37)%1;o.position.set(sin(i*2.7)*5*(.4+u),8+5*sin(u*PI)-6*u*u,-5+cos(i*1.9)*3);o.rotation.set(T*5+i,T*4,0);o.scale.setScalar(1.3)})}]],
me1:[[1,'bed','room',[-.6,4.6,5.4],[-1.4,4.7,4.2],[-3.4,4.6,-4],0,54,(t,p,T)=>{const k=ez(cl(t/.9));me.at(-3.2,0,-3,mix(-.5,.25,k),'happy').arms(-1.8,-1.8,.4,.4).idle(t);setStar(mix(-5.4,-1.2,k),mix(8,5.2,k)+.15*sin(T*5),mix(-7,-1.6,k),.6,T,.8*(1-k));PV(-1.5,6,0,16)}],
 [1,'bed','room',[-1.6,4.3,6.4],[-1.5,3.7,6],[-2.1,3.5,-3],0,54,(t,p,T)=>{me.at(-3.7,0,-2.4,.2,'yell').arms(-.3,-2.75+.1*sin(T*12),.2,-.95);me.aL.rotation.set(-2.2,0,.55);me.aR.rotation.set(-.2,0,-.3);list1.visible=true;list1.position.set(-1.15,5.7,-1.3);list1.rotation.set(-.05,-.1,.05*sin(T*8));list1.scale.set(1,.86*ez(cl(t/.35)),1);PV(-2,7,3,10)}]],
me2:[[1,'bed','room',[-2.3,3.4,4],[-2.8,3.2,2.8],[-3.2,3.05,-3],0,54,(t,p,T)=>{me.at(-3.2,0,-3,.1,p>.45?'sad':'worry').arms(-.75,-.75,-.75,-.75);me.body.rotation.z=.05*sin(T*30)*(p>.4);me.body.rotation.x=.1+.05*sin(T*5);setStar(-1.4,5.3+.1*sin(T*5),-3.4,.45,T);PV(-2,6,1,12)}]],
me3:[[1.3,'bed','room',[-4.8,4.5,3.4],[-4.3,4.4,2.6],[-2.7,4.1,-2.6],0,50,(t,p,T)=>{me.at(-3.2,0,-3,.75,p>.6?'worry':'smile').look(-.05).arms(-1.1,-1.1,-.1,-.1);setStar(-1.75,3.75+.08*sin(T*5),-1.45,.55*(1+.1*p),T);PV(-1.6,5,1,12)}],
 [1.2,'bed','room',[-3,4.4,2.4],[-3.1,4.35,1.1],[-3.2,4.05,-3],0,46,(t,p,T)=>{const u=T-wAt('me3',13);me.at(-3.2,0,-3,0,u>.55?'shock':u>-.2?'happy':'sleep').arms(-.5,-.5,-.4,-.4);me.head.rotation.z=.12*sin(t*2);const k=cl(u/.5);PV(-3,4.4,2,9+22*k);sg[0].visible=true;sg[0].position.set(-3.2,6.6,-4.4);sg[0].scale.setScalar(5+9*k);sg[0].material.opacity=.5}]],
poof:[[1,'bed','room',[-2.4,3.8,4],[-2.8,3.9,3],[-3.2,3.7,-3],0,52,(t,p,T)=>{me.at(-3.2,0,-3,0,p>.62?'sad':'shock');hold(sw,me,.8*pop((t-.05)/.3),{y:2.75,z:1.7});burst(-3.2,3,-1.2,t,.8);PV(-3,4,2,14)}]],
laugh:[[1.2,'street','night',[1.2,5.2,12.6],[.4,4.9,11],[0,3.4,1.4],0,56,(t,p,T)=>{nt();me.at(0,0,3.6,0,'sad');hold(sw,me,.72,{y:2.7,z:1.7});[[-2.6,.2,.7],[2.7,.1,-.7],[-1.2,-2,.2],[1.5,-2.2,-.2]].forEach(([x,z,r],i)=>laugh(crowd[i].at(x,0,z,r,i%2?'joycry':'happy'),T,i));PV(0,5,8,12)}],
 [1,'street','night',[.4,2.6,13],[.2,2.4,14],[0,10,-8],0,64,(t,p,T)=>{nt();giant(3.4,0,-9,0,'joycry').arms(-.6,-1.35,-.5,.05);mayor.body.rotation.x=.3+.06*sin(T*13);mayor.head.rotation.x=.1;me.at(0,0,7.4,0,'cry');hold(sw,me,.72,{y:2.6,z:1.6});me.head.rotation.x=.15;flyP(4.4,10,-1,-.5,T,'joycry');sis.root.scale.setScalar(.8);PV(0,8,8,18)}]],
snow1:[[1,'street','snow',[2.4,1.5,13.5],[1.2,1.9,11.4],[-.4,4.6,-2],0,60,(t,p,T)=>{snow(T,6);T4.at(-.5,SNY-.7,3,.2,'worry').walk(t,6,.4).arms(-.6,-.6,-.7,-.7);T4.root.position.z+=t*1.2;PV(0,6,8,14)}],
 [1,'street','snow',[-2.4,8,15],[-1,9.4,13.5],[1.6,10.2,-10],0,58,(t,p,T)=>{snow(T,2);giant(3.4,1.4,-12,0,'worry').arms(-.9,-.9,-.7,-.7);mayor.body.rotation.z=.03*sin(T*34);PV(0,10,4,20)}]],
snow2:[[1,'kit','kit',[-1.6,4.6,8.4],[-1.1,4.5,7],[-.4,4.3,-4],0,56,(t,p,T)=>{scarfs.forEach(s=>s.visible=true);me.at(-1.6,0,-1.4,.3,'worry').arms(-.6,-.6,-.7,-.7);me.body.rotation.z=.03*sin(T*36);me.look(.05,.2);sis.at(1.5,1.5+.25*sin(T*3),-1.8,-.25,'sad').arms(-.6,-.6,-.7,-.7);sis.body.rotation.z=.03*sin(T*33);cape.rotation.x=.3;PV(.5,6,3,12,0xd8f0ff)}]],
bite0:[[1.1,'street','snow',[1.6,8.6,1],[.9,9.8,-.4],[0,11,-7],0,52,(t,p,T)=>{snow(T,-4);gold.visible=true;pen.at(0,7.3,-7,.1,'yell').arms(-.4,-2.05,.1,-.42);const v=loc(pen,-.2,3.95,1.3+.08*sin(T*16));coin.visible=true;coin.position.copy(v);coin.rotation.y=.7;coin.scale.setScalar(.72);PV(0,11,-1,14)}],
 [1,'street','snow',[-.9,11.2,-.6],[-.5,11.4,-1.4],[0,11.6,-7],0,48,(t,p,T)=>{snow(T,-4);gold.visible=true;const u=T-wAt('bite0',8)+.15;pen.at(0,7.3,-7,-.05,u>0?'shock':'yell').arms(-.6,-1.1,.2,.1);pen.root.position.y+=u>0?.25*abs(sin(u*12))*cl(1-u):0;coin.scale.setScalar(.8);const v=loc(pen,-1.2,3,1.7);coin.visible=true;coin.position.copy(v);tooth.visible=u>0;tooth.position.set(.1+u*1.6,11.5+3.2*u-3.6*u*u,-5.8+u*1.2);tooth.rotation.set(u*9,u*7,u*5);PV(0,12,-1,12)}]],
rem:[[1,'bed','room',[-2.6,4.2,4],[-2.9,4.2,2.6],[-3.2,3.95,-3],0,50,(t,p,T)=>{scarfs[0].visible=true;me.at(-3.2,0,-3,0,p>.62?'shock':'worry').idle(t);if(p>.62){me.arms(-2.4,-2.4,.4,.4);me.root.position.y+=.35*sin(cl((p-.62)/.3)*PI)}PV(mix(4,1,p),2,2,8+10*p)}],
 [1,'bed','room',[2.6,1.7,7.4],[4,1.5,5.2],[4.3,.35,-2],0,50,(t,p,T)=>{put(sw,4.4,1.05,-1.2,.82,-.4,.1);sw.gl.scale.setScalar(6+.8*sin(T*7));PV(4,1.2,2.4,10,0xffb030)}]],
warm:[[1,'bed','room',[-1.4,3.1,6.2],[-1.6,3.2,5],[-2.6,2.9,-1.4],0,52,(t,p,T)=>{scarfs[0].visible=true;me.at(-2.6,0,-2,0,'happy');hold(sw,me,.95,{y:2.7,z:1.8,a:-1.1});stm(-2.6,3.1,.1,T);PV(-2.4,4,2.4,14)}]],
grow:[[1,'bed','room',[-3.3,3.9,3.4],[-3.1,3.9,2.7],[-2.6,3.75,-2],0,48,(t,p,T)=>{scarfs[0].visible=true;me.at(-2.6,0,-2,-.1,p>.5?'happy':'yell');const k=ez(cl(t/.25));hold(sw,me,.85,{y:mix(2.8,3.55,k),z:1.7,a:mix(-1.15,-1.45,k),bit:p>.6,ry:.2});PV(-3,4.5,2.4,10)}],
 [1.15,'bed','room',[-1.8,4,4.8],[-2,3.9,4],[-2.6,3.4,-1],0,46,(t,p,T)=>{scarfs[0].visible=true;const u=T-wAt('grow',8)+.05;me.at(-2.6,0,-2,0,u>0?'shock':'smile');hold(sw,me,1,{y:2.65,z:1.85,bit:u<0,ry:.15});if(u>0&&u<.3)sw.scale.setScalar(1+.35*sin(u/.3*PI));burst(-2.4,3.3,.3,u,.55);PV(-2.4,4,2.6,12)}]],
split:[[1.649,'bed','room',[-2.4,4.2,5.2],[-2.5,4.1,4.5],[-2.6,3.6,-2],0,54,(t,p,T)=>{scarfs[0].visible=true;const u=T-wAt('split',9)+.05,k=ez(cl(u/.2));me.at(-2.6,0,-2,0,u>0?'happy':'yell').arms(-1.25,-1.25,mix(-.2,.5,k),mix(-.2,.5,k));if(u<0)put(sw,-2.6+.05*sin(T*50),2.6,-.3,.85,.2);else{put(S4[0],-3.95,2.8,-.4,.78,.2);put(S4[1],-1.25,2.8,-.4,.78,-.2)}burst(-2.6,3,.2,u,.7);PV(-2.6,4,2.6,12)}],
 [0.500,'bed','room',[-2.6,4.6,6.4],[-2.6,4.6,6],[-2.6,4.1,-2],0,54,(t,p,T)=>{scarfs[0].visible=true;me.at(-2.6,0,-2,0,'joycry').arms(-1.25,-1.25,.5,.5);[[-4,2.6],[-1.2,2.6],[-4.1,5.6],[-1.1,5.6]].forEach(([x,y],i)=>put(S4[i],x,y+.12*sin(T*6+i),-.4,.8*pop((t-i*.04)/.2),i%2?-.2:.2));PV(-2.6,5,2.6,14)}],
 [1.029,'street','snow',[1.6,2.6,17.5],[.4,4,19],[0,5.2,0],0,60,(t,p,T)=>{snow(T,6);me.at(0,SNY+4.8*ez(cl(t/1)),2.6,0,'yell').arms(-2.8+.2*sin(T*16),-2.8-.2*sin(T*16),.35,.35);minis((i,r)=>{const t0=i/NN*1.1-.35,u=(t-t0)/.8;if(u<0)return 0;const a=i*2.4,rr=1.2+6.6*Math.sqrt(r[0]),hx=cos(a)*rr,hz=1+sin(a)*rr*.75,hh=.8+3*Math.max(0,1-rr/7)*r[1]+r[2]*.4;const v=cl(u);return[hx*v,mix(5,hh,v)+7*sin(v*PI)*(.6+r[3]*.6),mix(2.4,hz,v),r[0]*6+(1-v)*8,r[1]*6,r[2]*6+(1-v)*6,.95]});PV(0,7,8,22,0xffc040)}]],
feed:[[1,'street','snow',[-1.6,2,18.4],[-.8,2.6,16.4],[0,8.4,-3],0,62,(t,p,T)=>{snow(T,6);flyP(mix(-4,3,p),12.6,mix(-1,3,p),.25,T,'happy',-.15);sis.root.scale.setScalar(1.1);minis((i,r)=>{if(i>44)return 0;const u=(T*.55+i*.137)%1;return[(r[0]-.5)*15,11.5*(1-u)+.6,-5+r[1]*13,T*2+i,i,0,.8]});giant(3,0,-13,0,'happy').arms(-2.2,-2.2,-.25,-.25);put(S4[1],0,10.6,-7.2,2.1,.2,0,1);[[-3.2,4,.3],[3.2,4.4,-.3]].forEach(([x,z,r],i)=>crowd[i].at(x,SNY,z,r+PI*0,'happy').arms(-2.6,-2.6,.3,.3));PV(0,9,8,20,0xffc860)}],
 [1.1,'street','snow',[.8,4.9,14.6],[.2,4.7,12.8],[0,3.9,3],0,58,(t,p,T)=>{snow(T,4);me.at(0,SNY,4.4,0,'happy').idle(T);hold(S4[0],me,.75,{y:2.75,z:1.7});T1.at(-2.5,SNY,2.4,.25,'joycry').idle(T+1);hold(S4[1],T1,.72,{y:2.8,z:1.6,bit:1});pen.at(2.7,SNY,2.2,-.25,'happy').idle(T+2);hold(S4[2],pen,.8,{y:2.8,z:1.6,bit:1});T3.at(-.9,SNY,-.4,0,'happy').arms(-2.7,-2.7,.2,.2).idle(T);T4.at(1.2,SNY,-.8,0,'joycry').arms(-2.7,-2.7,.2,.2).idle(T+1);PV(0,6,9,16)}]],
stat:[[1.25,'street','night',[3,1.6,13.6],[1.6,2.1,11.5],[0,5.2,-9],[0,5.0,-9],60,(t,p,T)=>{nt();stat.visible=true;put(big,0,7.4,-9,3.6,.25*sin(T*.9)+.2);big.gl.scale.setScalar(17);T2.at(-3.6,0,-1.5,PI-.4,'happy').arms(-2.6,-2.6,.3,.3);T3.at(3.6,0,-1.8,PI+.4,'happy').arms(-2.6,-2.6,.3,.3);PV(0,8,-2,34)}],
 [1,'street','night',[-1.8,3.4,8.4],[-1.4,3.5,6.8],[.2,4.6,-3],0,58,(t,p,T)=>{nt();stat.visible=true;put(big,0,7.4,-9,3.6,.2);big.gl.scale.setScalar(17);const u=T-wAt('stat',14)+.1;me.at(1.2,0,.6,-.15,u>0?'worry':'smile').arms(-.1,u>0?-2.5:-.2,.1,.35).idle(T*.6);PV(0,6,6,14)}]],
end1:[[1,'street','night',[1.4,3.4,11],[.9,3.6,9.6],[0,3.9,0],0,56,(t,p,T)=>{nt();stat.visible=true;put(big,0,7.4,-9,3.6,.2);big.gl.scale.setScalar(17);me.at(-.9,0,2,.1,'happy').idle(T);hold(sw,me,.74,{y:2.75,z:1.7,bit:1});sis.at(1.7,.9+.2*sin(T*2.4),1.2,-.2,'happy').arms(-.2,-.2,.3,.3);PV(0,6,8,12)}]],
end2:[[1,'street','night',[-.6,4.1,7.6],[-.3,4.1,6.6],[0,3.95,2],0,48,(t,p,T)=>{nt();me.at(0,0,2,0,'worry').idle(T);hold(sw,me,.74,{y:2.55,z:1.7,bit:1});PV(0,5,8,9)}],
 [1.7,'street','night',[.5,3.4,11.4],[.2,3.7,10.4],[0,5,2],0,56,(t,p,T)=>{nt();const u=T-wAt('end2',6);me.at(0,0,2,0,u>0?'yell':'worry').arms(u>0?-2.7+.15*sin(T*15):-.4,u>0?-2.7-.15*sin(T*15):-.4,.45,.45);if(u>0){bac.visible=bgl.visible=true;const k=pop(u/.3);bac.position.set(0,7.4+.12*sin(T*4),1.6);bac.scale.setScalar(1.15*k);bac.rotation.z=.12*sin(T*3);bgl.position.set(0,7.4,1);bgl.scale.setScalar(11*k);bgl.material.opacity=.75}burst(0,7.4,2,u,.9);PV(0,6,8,12)}]]};
TM=await(await fetch('/'+new URLSearchParams(location.search).get('ep')+'/time.json')).json();await document.fonts.load('900 60px Poppins').catch(()=>0);
const list=[];TM.segs.forEach(([id,a],i)=>{const e=i+1<TM.segs.length?TM.segs[i+1][1]:TM.dur;const s=SH[id],w=s.reduce((q,x)=>q+x[0],0);let c=i?a:0;const span=e-c;s.forEach(x=>{const d=span*x[0]/w;list.push([c,c+d,x,id]);c+=d})});
window.shots=list.map(x=>[x[0],x[1],x[3]]);window.dur=TM.dur;
const KEY=/^(one|wish|wasted|star|boom|real|fly|taller|stop|mountain|gold|list|hungry|grilled|cheese|poof|laughed|year|snow|buried|food|eleven|tooth|sandwich|warm|grew|back|two|four|thousand|entire|statue|bacon)[!?]?$/i;
const out=document.getElementById('o'),g=out.getContext('2d');const vg=g.createRadialGradient(360,600,420,360,640,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,0,40,.5)');
window.frame=(T0,q=.92)=>{const s=list.find(x=>T0>=x[0]&&T0<x[1])||list.at(-1),[a,b,x]=s,t=T0-a,p=cl(t/(b-a));reset();
 const l=L[x[2]];sets[x[1]].visible=true;scene.background=l.bg;sun.color.set(l.s[0]);sun.intensity=l.s[1];hemi.color.set(l.h[0]);hemi.groundColor.set(l.h[1]);hemi.intensity=l.h[2];scene.fog.color.set(l.f);[scene.fog.near,scene.fog.far]=l.fog||[45,170];win.mat.color.set(l.w);nightWin.color.set(l.w);
 const ca=x[3],cb=x[4]||ca,la=x[5],lb=x[6]||la,e=1-Math.pow(1-p,1.7);cam.fov=x[7]*1.26;cam.position.set(...ca.map((v,i)=>mix(v,cb[i],e)));const lk=la.map((v,i)=>mix(v,lb[i],e));
 if(l.p){pt.color.set(l.p[0]);pt.intensity=l.p[1];pt.position.set(1,7,-2)}else pt.intensity=0;
 const ov=x[8](t,p,T0);if(ov?.cam){cam.position.set(...ov.cam);lk.splice(0,3,...ov.look)}
 const wide=x[1]=='street'?(x[3][1]>15||0?34:24):15;const k=sun.shadow.camera;k.left=k.bottom=-wide;k.right=k.top=wide;k.near=1;k.far=120;k.updateProjectionMatrix();sun.target.position.set(lk[0],Math.min(lk[1],14),lk[2]);sun.position.set(lk[0]+l.d[0]*1.6,Math.min(lk[1],14)+l.d[1]*1.6,lk[2]+l.d[2]*1.6);
 cam.updateProjectionMatrix();cam.lookAt(...lk);ren.render(scene,cam);
 g.filter='saturate(1.18) contrast(1.07)';g.drawImage(ren.domElement,0,0);g.filter='none';g.save();g.scale(W/720,H/1280);g.fillStyle=vg;g.fillRect(0,0,720,1280);
 const wd=TM.words,i=wd.findLastIndex(w=>T0>=w[1]-.02);if(i>=0&&T0<Math.min(wd[i][2]+.22,(wd[i+1]||[0,1e9])[1])){const z=1+.16*Math.pow(1-cl((T0-wd[i][1]+.02)/.1),2);const key=KEY.test(wd[i][0]);g.save();g.translate(360,880);g.scale(z,z);g.font=`900 ${key?82:70}px Poppins,sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#000';g.strokeText(wd[i][0],0,0);g.fillStyle=/^(cheese|sandwich|bacon)[!?]?$/i.test(wd[i][0])?'#ffb52e':key?'#ffe03a':'#fff';g.fillText(wd[i][0],0,0);g.restore()}g.restore();
 return out.toDataURL('image/jpeg',q)};window.ready=1;
