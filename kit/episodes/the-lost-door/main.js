import {T,scene,R,M,m,basic,box,ball,cyl,plane,G,tex,noise,siding,brick,wood,person,chars,dog,door,doors,win,tree,pine,house,grad,glow} from '/avatar/lib.js';
const W=1080,H=1920,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p,ez=p=>p*p*(3-2*p);
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
const cam=new T.PerspectiveCamera(50,W/H,.1,260);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
const hemi=new T.HemisphereLight(0xffffff,0x88aa88,1.4);scene.add(hemi);const pt=new T.PointLight(0xffc070,0,40,1.2);scene.add(pt);
scene.fog=new T.Fog(0xffffff,50,150);
// cast
const jh=(h,k)=>{ball(.74,k,0,.86,-.07,h,1,.72,1);ball(.52,k,-.78,1.25,-.1,h);ball(.52,k,.78,1.25,-.1,h);for(const x of[-.52,.52])cyl(.17,.17,.16,0xff8a1f,x,1.12,-.1,h);for(let i=0;i<5;i++)ball(.2,k,-.44+i*.22,1.02+.05*sin(i*1.6),.5,h)};
const spike=(h,k)=>{ball(.73,k,0,.88,-.08,h,1,.7,1);for(let i=0;i<6;i++){const c=cyl(0,.26,.6,k,-.45+i*.18,1.35,.1-abs(i-2.5)*.08,h,8);c.rotation.z=(2.5-i)*.22;c.rotation.x=.35}};
const bob=(h,k)=>{ball(.76,k,0,.86,-.08,h,1,.72,1);box(1.45,1.1,.6,k,0,.45,-.42,h,.2);box(.25,.9,.8,k,-.68,.5,-.1,h,.1);box(.25,.9,.8,k,.68,.5,-.1,h,.1)};
const old=(h,k)=>{ball(.3,k,-.62,.5,-.16,h,.5,1.2,1.2);ball(.3,k,.62,.5,-.16,h,.5,1.2,1.2);box(.72,.2,.2,k,0,.36,.66,h,.08);cyl(.78,.78,.2,0x6b5136,0,1.13,0,h);ball(.7,0x7b5f40,0,1.2,-.02,h,1.05,.45,1.05);box(1,.08,.5,0x6b5136,0,1.08,.7,h,.03)};
const cap=c=>(h,k)=>{ball(.72,k,0,.7,-.1,h,1,.8,1);ball(.74,c,0,.94,0,h,1,.62,1);box(1.1,.09,.7,c,0,.96,.8,h,.04)};
const J=person({skin:0x9c6238,shirt:0xffc928,pants:0x1fa7a0,shoe:0xff6a3d,hc:0x2a1710,hair:jh,sc:.82,freck:1,decal:(g)=>{g.fillStyle='#fff';for(let y=20;y<256;y+=64)g.fillRect(0,y,256,24);g.fillStyle='#1fa7a0';g.fillRect(52,110,152,146);g.fillRect(52,0,26,120);g.fillRect(178,0,26,120);g.fillStyle='#ffe37a';g.beginPath();g.arc(65,116,11,0,7);g.arc(191,116,11,0,7);g.fill();g.fillStyle='#17807a';g.fillRect(92,150,72,54)}});
const A=person({skin:0xe9b48c,shirt:0x3c7a4c,pants:0x6a5a48,shoe:0x3b2a1e,hc:0xf4f4f4,hair:old,slv:.8,glass:1,decal:(g)=>{g.fillStyle='#f3ead2';g.beginPath();g.moveTo(76,0);g.lineTo(180,0);g.lineTo(128,170);g.fill();g.fillStyle='#b03a3a';g.fillRect(118,20,20,110);g.fillStyle='#e8c75a';for(const y of[185,220])g.fillRect(122,y,12,12)}});
const K=person({skin:0xf0c090,shirt:0x7a4de0,pants:0x2c3654,hc:0x7a3d18,hair:spike,sc:.85,decal:(g)=>{g.fillStyle='#b8ff4a';g.beginPath();g.moveTo(150,40);g.lineTo(80,140);g.lineTo(122,140);g.lineTo(104,220);g.lineTo(180,112);g.lineTo(136,112);g.fill()}});
const D=person({skin:0xd9a066,shirt:0x20242e,pants:0x8d99a8,hc:0xe8c34a,hair:spike,decal:(g)=>{g.fillStyle='#ff7a1f';g.fillRect(0,100,256,44)}});
const D2=person({skin:0xd9a066,shirt:0xff8a4a,pants:0x3aa0d8,hc:0xe8c34a,hair:spike,shades:1,slv:.35}),D1=person({skin:0xd9a066,shirt:0x38c7b0,pants:0xe05070,hc:0xe8c34a,hair:spike,shades:1,slv:.35});
const P1=person({skin:0x6e4326,shirt:0xe8484f,pants:0x30405c,hc:0x151010,hair:bob}),P2=person({skin:0xf3c9a4,shirt:0x4a90e2,pants:0x494f5a,hc:0x9a4a1f,hair:cap(0xf2b632)}),P3=person({skin:0xc98d5a,shirt:0xf28fc0,pants:0x5b4a9a,hc:0x3a2316,hair:bob});
const B=dog();
// party hat
const hat=G(K.head,0,1.15,0);cyl(0,.5,1.1,0xff4f8b,0,.5,0,hat);ball(.16,0xffe14a,0,1.08,0,hat);const jhat=hat.clone();J.head.add(jhat);
// ---- sets
const sets={};const set=n=>sets[n]=G();
const st=set('street');{const gr=noise('#46b04a',.09,30,30);const g=box(220,1,220,gr,0,-.5,0,st);g.castShadow=false;
 box(220,.1,3.4,noise('#c9c6bd',.08,50,1),0,.05,12,st);box(220,.12,11,noise('#4a4d58',.1,40,3),0,.03,20,st);for(let i=-9;i<10;i++)box(3.4,.03,.35,0xf6d84a,i*8,.11,20,st);box(3.6,.1,11,noise('#c9c6bd',.08,1,3),0,.05,5.4,st);
 st.hero=house(st,0,0,27,14,'#5f9fd0',0xb5473a,0,1);
 const h1=house(st,-34,-1,20,12,'#e8b04a',0x5c4a7a),h2=house(st,34,-1,20,12,'#d8788a',0x4a5a68);for(const h of[h1,h2]){door(h,0,0,0,0xffffff);door(h,-3.4,0,0,0x8a4ae0);door(h,3.4,0,0,0x2fb06a);door(h,0,6.6,0,0xf07a2a)}
 for(const[x,c,r]of[[-28,'#8fc08a',0x7a3a30],[0,'#d9c7a0',0x3f5a80],[28,'#a88fd0',0x5a3a2a]]){const h=house(st,x,40,20,12,c,r,PI);door(h,0,0,0,0xffffff);door(h,3.6,0,0,0xe04a4a);door(h,-3.6,0,0,0x3aa0e0)}
 tree(st,-18.5,5,1.1);tree(st,19,4,1);pine(st,-22,-10,2);pine(st,20,-12,2.2);tree(st,-14,31,1);tree(st,15,30,1.1);
 for(let i=0;i<9;i++)for(const s of[-1,1]){box(.35,1.7,.18,0xffffff,s*(4+i*1.3),.85,9.4,st)}for(const s of[-1,1]){box(11.6,.2,.12,0xffffff,s*9.2,1.2,9.3,st);box(11.6,.2,.12,0xffffff,s*9.2,.6,9.3,st)}
 for(const x of[-9,10]){const p=G(st,x,0,13.2);cyl(.14,.18,8,0x2a2d38,0,4,0,p);ball(.55,basic(0xffe6a0),0,8.2,0,p)}
 // hero facade
 const h=st.hero;win(h,-7,10.4,0,2.6,2.6);win(h,7,10.4,0,2.6,2.6);win(h,3.7,2.9,0,2,2.4);box(6,.35,3.4,0xf7f3ea,0,6.3,1.7,h);for(const x of[-2.7,2.7])cyl(.2,.2,6.2,0xf7f3ea,x,3.1,3,h);box(6,.3,3.6,wood('#a9764a',2,2),0,.15,1.7,h);
 st.real=door(h,0,.3,0,0xffffff);ball(.35,basic(0xffe09a),0,5.7,1.6,h)}
const mk=(x,y,c,w,hh,rz=0)=>{const d=door(st.hero,x,y,0,c,w,hh);d.rz=rz;return d};
const nd=mk(8.6,0,0x9a3fe0),red=mk(-8.6,0,0xe0202c),ten=[mk(-11.6,0,0x2fb06a,2,4.6),mk(-5.4,0,0xf07a2a,2.2,5),mk(7,0,0x3f6fe8,2.2,5),mk(11,0,0xf2c62e,2.2,4.8),mk(-11.2,8,0xe04a8a,2.2,4.4,.08),mk(-3.2,8.3,0x7a4de0,2.2,4.6,-.06),mk(0,8.3,0x25b8b0,2,4.2),mk(3.2,8.3,0xa0522d,2.2,4.6,.07),mk(11.2,8,0xd83a3a,2.2,4.4,-.09),mk(-8.6,5.6,0x8fd14a,1.8,2.2,.12)];
const ald=set('alder');{const g=box(140,1,120,noise('#46b04a',.09,20,20),0,-.5,20,ald);box(37,46,10,siding('#c9a27a',1,40),0,23,-5,ald);const q=[0xe04a4a,0x3f6fe8,0x2fb06a,0xf2c62e,0x9a3fe0,0xf07a2a,0x25b8b0,0xe04a8a,0xf5f5f5,0x7a4a2a];
 const n=81,mt=new T.Matrix4(),im=(w,h,d,mat,f)=>{const o=new T.InstancedMesh(new T.BoxGeometry(w,h,d),mat,n);for(let i=0;i<n;i++){f(i,o)}o.receiveShadow=true;ald.add(o);return o};
 const pos=i=>[(i%9-4)*3.9,(i/9|0)*4.9];im(3,4.5,.3,M(0xf4ead6),(i,o)=>{const[x,y]=pos(i);o.setMatrixAt(i,mt.makeTranslation(x,y+2.25,.1))});const im2=im(2.5,4.2,.3,M(0xffffff),(i,o)=>{const[x,y]=pos(i);o.setMatrixAt(i,mt.makeTranslation(x,y+2.1,.2));o.setColorAt(i,new T.Color(q[(i*7+(i/9|0)*3)%10]))});
 for(const yy of[1.15,3.05])im(1.7,1.5,.1,M(0x000000,{transparent:true,opacity:.16}),(i,o)=>{const[x,y]=pos(i);o.setMatrixAt(i,mt.makeTranslation(x,y+yy,.36))});im(.28,.28,.3,M(0xf6c343),(i,o)=>{const[x,y]=pos(i);o.setMatrixAt(i,mt.makeTranslation(x+.95,y+2,.45))});
 const s=new T.Shape();s.moveTo(-20,0);s.lineTo(0,10);s.lineTo(20,0);const r=new T.Mesh(new T.ExtrudeGeometry(s,{depth:12,bevelEnabled:false}),m(0x5c3a5a));r.position.set(0,45.5,-11);ald.add(r);tree(ald,-24,3,1.4);tree(ald,24,4,1.4);pine(ald,-30,-6,3);pine(ald,31,-6,3);box(6,.1,30,noise('#c9c6bd',.08,1,6),0,.05,16,ald);
 ald.d=door(ald,0,0,.45,0xd9b23a,2.6,4.4)}
const room=(n,wall,flo,w=18,d=16,h=10)=>{const s=set(n);box(w,.4,d+12,flo,0,-.2,4,s);box(w,h,.4,wall,0,h/2,-d/2,s);const a=box(.4,h,d+12,wall,-w/2,h/2,4,s),b=box(.4,h,d+12,wall,w/2,h/2,4,s);a.castShadow=b.castShadow=false;const c=box(w,.3,d+12,0xf2ece0,0,h,4,s);c.castShadow=false;box(w,.6,.5,0xffffff,0,.3,-d/2+.05,s);return s};
const stripes=(a,b,n)=>M(0xffffff,{map:tex(64,64,g=>{g.fillStyle=a;g.fillRect(0,0,64,64);g.fillStyle=b;g.fillRect(0,0,30,64)},n,1)});
const nightWin=basic(0x9fc4dd);
const bed=room('bed',stripes('#6fb7c9','#7cc4d4',12),wood('#a56a3c',3,4));{const b=G(bed,5.2,0,-3);box(5,1.2,8.4,0x8a5530,0,.7,0,b,.1);box(4.7,.9,8,0xffffff,0,1.6,0,b,.25);box(4.9,.95,5.4,0xff8a4a,0,2.1,1.4,b,.3);for(let i=0;i<4;i++)box(4.84,.06,.5,0xffd23a,0,2.57,-.6+i*1.3,b);box(3.2,.6,1.6,0xf4f8ff,0,2.3,-3.1,b,.25);box(5.2,4,.5,0x8a5530,0,2,-4.3,b,.12);
 win(bed,5.2,6.9,-7.75,3.4,3,false,nightWin);bed.main=door(bed,-6,0,-7.75,0xffffff,2.8,5.6);bed.small=door(bed,-1.2,0,-7.75,0x8a4f28,2,2.5);
 box(1.8,2,1.8,0x8a5530,1.6,1,-6.6,bed,.08);cyl(.12,.3,.9,0xf6c343,1.6,2.4,-6.6,bed);cyl(.45,.8,.9,basic(0xffe6b0),1.6,3.1,-6.6,bed);cyl(4,4,.1,0xf2d46a,-2,.06,-2,bed,40);cyl(3.2,3.2,.12,0xff9a5a,-2,.07,-2,bed,40)}
const PO=tex(256,340,(g)=>{g.fillStyle='#fffbe8';g.fillRect(0,0,256,340);g.fillStyle='#d8202c';g.font='900 50px Poppins';g.textAlign='center';g.fillText('LOST DOG',128,56);g.fillStyle='#bfe3f2';g.fillRect(34,76,188,170);g.fillStyle='#9a5a2c';g.fillRect(78,118,100,92);g.fillStyle='#5e3216';g.fillRect(72,92,28,42);g.fillRect(170,122,24,64);g.fillStyle='#f3dfc2';g.fillRect(100,166,56,44);g.fillStyle='#111';g.beginPath();g.arc(106,152,8,0,7);g.arc(150,152,8,0,7);g.arc(128,172,10,0,7);g.fill();g.font='900 44px Poppins';g.fillText('BISCUIT',128,292);g.font='700 22px Poppins';g.fillText('please come home',128,324)});
const pm=M(0xffffff,{map:PO});
const kit=room('kit',stripes('#f3d9a0','#efd092',14),wood('#8f5b34',3,4));{win(kit,-4,6,-7.75,3.4,3,true,nightWin);box(9,3,2,0xf4f4f4,-4,1.5,-6.8,kit);box(9.2,.3,2.2,0x6b7480,-4,3.1,-6.8,kit);box(3.4,8,2.6,0xbfe0e6,5.6,4,-6.5,kit,.15);box(.2,2,.2,0x8a99a0,4.4,5.4,-5.1,kit);for(let i=0;i<4;i++)plane(.6,.8,i%2?pm:m(0xffd23a),5.3+i%2*.9,5.8-(i>>1)*1.3,-5.18,kit);
 cyl(3.4,3.4,.3,0xa9683a,0,2.55,0,kit,40);cyl(.4,.8,2.5,0x8a5530,0,1.25,0,kit);cyl(.9,1.1,.8,basic(0xfff0c0),0,8.6,0,kit);for(const x of[-4.4,4.4]){box(1.7,.3,1.7,0x8a5530,x,1.5,0,kit);box(.3,2.6,1.7,0x8a5530,x*1.17,2.8,0,kit)}box(1.7,.3,1.7,0x8a5530,0,1.5,-4,kit)}
const cake=G(kit,0,2.7,0);cyl(1.25,1.25,.9,0xff9ec4,0,.45,0,cake,30);cyl(1.3,1.25,.25,0xffffff,0,.95,0,cake,30);const flames=[];for(let i=0;i<8;i++){const a=i/8*2*PI,x=cos(a)*.85,z=sin(a)*.85;cyl(.06,.06,.6,[0x4ab0ff,0xffd23a,0x7ae07a][i%3],x,1.35,z,cake,8);flames.push(ball(.13,basic(0xffb830),x,1.78,z,cake,1,1.7,1))}
const stack=G(kit,0,2.7,0);cyl(1.3,1.1,.12,0xffffff,0,.06,0,stack,30);const pcs=[];for(let i=0;i<5;i++)pcs.push(cyl(.9,.9,.18,i%2?0xe8a94a:0xd9963a,sin(i*2)*.06,.24+i*.2,cos(i*3)*.06,stack,26));box(.4,.14,.4,0xffe98a,0,1.2,0,stack,.04);
// hallway
const hal=set('hall');{box(11,.4,120,wood('#7a4a2c',2,24),0,-.2,-55,hal);const w=siding('#4a3f78',1,8);for(const s of[-1,1]){const q=box(.4,12,120,M(0x584c90),s*5.5,6,-55,hal);q.castShadow=false}box(11,.3,120,M(0x2c2550),0,12,-55,hal).castShadow=false;box(2.8,.05,120,0xc23a4a,0,.03,-55,hal);
 const cs=[0xff5a7a,0xffd23a,0x4ab0ff,0x7ae07a,0xff8a3a,0xb06cff,0xffffff,0x25c8b0];
 for(const s of[-1,1])for(let j=0;j<3;j++){box(1.5,.2,112,0x9a6a3e,s*4.6,1.6+j*2.4,-57,hal)}
 const add=(geo,n,f)=>{const o=new T.InstancedMesh(geo,M(0xffffff),n),e=new T.Object3D();for(let i=0;i<n;i++){f(e,i);e.updateMatrix();o.setMatrixAt(i,e.matrix);o.setColorAt(i,new T.Color(cs[R()*8|0]))}hal.add(o)};
 const pl=(e,h)=>{e.position.set((R()<.5?-1:1)*(4.2+R()*.7),1.7+(R()*3|0)*2.4+h,-2-R()*100);e.rotation.set(0,R()*6,0)};
 add(new T.BoxGeometry(.7,.7,.7),260,e=>pl(e,.35));add(new T.SphereGeometry(.4,12,8),200,e=>pl(e,.4));add(new T.CylinderGeometry(.25,.35,1.2,12),200,e=>pl(e,.6));add(new T.ConeGeometry(.45,.9,12),140,e=>pl(e,.45));add(new T.TorusGeometry(.35,.12,8,16),140,e=>{pl(e,.46)});
 add(new T.BoxGeometry(1.4,1.4,.06),70,e=>{e.position.set((R()-.5)*8,9+R()*2,-5-R()*95);e.rotation.set(R()-.5,R()*2,.78)});
 for(let i=0;i<14;i++){cyl(.03,.03,2.4,0x222222,0,10.8,-4-i*8,hal,6);ball(.38,basic(0xffe2a0),0,9.5,-4-i*8,hal)}
 plane(11,12,basic(0xfff0c0,{fog:false}),0,6,-113,hal);
 box(11,12,.4,M(0x584c90),0,6,3.2,hal);hal.d=door(hal,0,0,2.95,0x8a4f28,2.4,3.4,PI);
 for(let i=0;i<8;i++)for(const s of[-1,1]){}}
// item close ups on pedestals
const it=set('items');{box(60,.4,20,wood('#8a5530',8,3),0,-.2,0,it);box(60,14,.4,M(0x4a3f78),0,7,-6,it);for(let j=0;j<2;j++)box(60,.25,2,0x9a6a3e,0,3.6+j*3.2,-5,it);for(let i=0;i<50;i++)ball(.3+R()*.4,[0xff5a7a,0xffd23a,0x4ab0ff,0x7ae07a,0xff8a3a][i%5],-29+i*1.2,4.2+(i%2)*3.2,-5,it);
 const so=(x,z,c,c2,r)=>{const g=G(it,x,.35,z);g.rotation.set(0,r,0);box(.7,1.9,.6,c,0,.9,0,g,.2);box(.75,.35,.65,c2,0,1.8,0,g,.1);box(.72,.65,1.4,c,0,.1,.4,g,.25);box(.74,.5,.4,c2,0,.1,.95,g,.18)};so(-21.4,0,0xff5a7a,0xffffff,.5);so(-20,.8,0x4ab0ff,0xffd23a,-.4);so(-18.6,0,0x7ae07a,0x7a4de0,.9);so(-20.4,-1.8,0xff8a3a,0x222244,0);so(-18.7,-2,0xffd23a,0xe0202c,-.3);
 it.k=[];for(const[x,y,c,c2]of[[-8,3.4,0xff4f5e,0xffd23a],[-5.6,5,0x3aa0ff,0xffffff],[-6.8,1.8,0x5fd06a,0xff8a3a]]){const g=G(it,x,y,-1);const a=box(1.5,1.5,.08,c,0,0,0,g);a.rotation.z=PI/4;const b=box(.75,.75,.1,c2,0,0,.02,g);b.rotation.z=PI/4;for(let i=1;i<5;i++)box(.3,.12,.05,c2,sin(i)*.2,-1.1-i*.35,0,g);it.k.push(g)}
 const jar=cyl(1.2,1.2,2.4,M(0xcfeaff,{transparent:true,opacity:.3}),7,1.2,0,it,30);jar.castShadow=false;cyl(1.25,1.25,.25,0xd8a13a,7,2.5,0,it,30);for(let i=0;i<46;i++){const g=box(.32,.36,.26,0xfffdf4,7+sin(i*2.4)*.8*Math.sqrt(R()),.2+(i/46)*1.6,cos(i*2.4)*.8*Math.sqrt(R()),it,.08);g.rotation.set(R()*3,R()*3,R()*3)}
 box(2.2,1.4,2.2,0x7a2338,20,.7,0,it,.12);box(1.5,.2,1.5,0xf4e4e8,20,1.42,0,it,.08);const rg=new T.Mesh(new T.TorusGeometry(.5,.1,14,40),M(0xffd042,{emissive:0x8a5a00}));rg.position.set(20,2.1,0);it.add(rg);it.r=rg;const dm=new T.Mesh(new T.OctahedronGeometry(.24),basic(0xd8f6ff));dm.position.y=.68;rg.add(dm)}
const bea=set('beach');{box(200,1,60,noise('#f2d79a',.08,20,8),0,-.5,10,bea);const s=box(260,.4,120,M(0x23a8d8),0,-.25,-78,bea);s.castShadow=false;for(let i=0;i<3;i++)box(200,.1,.8,0xffffff,0,.02+i*.02,-18.6-i*4,bea);const pa=(x,z)=>{const g=G(bea,x,0,z);for(let i=0;i<7;i++)cyl(.32,.4,1.4,0x9a6a3e,sin(i*.25)*.9,.7+i*1.3,0,g,10);for(let i=0;i<8;i++){const l=G(g,.95,9.6,0);l.rotation.y=i*PI/4;const b=box(.9,.12,4,0x2fa83c,0,-.5,2,l,.05);b.rotation.x=.35}};pa(-6,-6);pa(8,-9);const u=G(bea,4.4,0,-3);cyl(.1,.1,7,0xffffff,0,3.5,0,u);cyl(.2,3.4,1.3,0xff4f5e,0,7,0,u,8);box(2,.3,4.4,0xffd23a,-4.6,.3,1,bea,.1);ball(.9,0xff5a7a,3.2,.9,2.5,bea)}
// props
const fx=G();const parts=[];for(let i=0;i<26;i++)parts.push(box(.22,.22,.22,basic([0xffe14a,0xffffff,0xff8ad0,0x8affea][i%4]),0,0,0,fx));
const burst=(x,y,z,t,s=5)=>{fx.visible=t>0&&t<.9;parts.forEach((q,i)=>{const a=i*2.4,r=s*(1-Math.pow(1-cl(t/.9),3)),e=sin(i*9.1);q.position.set(x+cos(a)*r*(.5+.5*abs(e)),y+sin(a)*r*(.6+.4*e)-t*t*2,z+.6+abs(e)*1.5);q.scale.setScalar(Math.max(.01,1.4*(1-t/.9)));q.rotation.set(t*9,i,0)})};
const rg=new T.BufferGeometry(),rp=[];for(let i=0;i<900;i++){const x=(R()-.5)*50,y=R()*30,z=(R()-.5)*50;rp.push(x,y,z,x+.12,y+1.3,z)}rg.setAttribute('position',new T.Float32BufferAttribute(rp,3));const rain=new T.LineSegments(rg,new T.LineBasicMaterial({color:0xbfd8ff,transparent:true,opacity:.55}));scene.add(rain);const rain2=rain.clone();scene.add(rain2);
const sg=new T.BufferGeometry(),sp=[];for(let i=0;i<900;i++)sp.push((R()-.5)*50,R()*30,(R()-.5)*50);sg.setAttribute('position',new T.Float32BufferAttribute(sp,3));const snow=new T.Points(sg,new T.PointsMaterial({color:0xffffff,size:.28})),snow2=snow.clone();scene.add(snow,snow2);
const snowG=G(st);{const s=m(0xf4f8ff);box(220,.3,120,s,0,.06,-40,snowG);box(100,.3,9,s,-52,.06,5,snowG);box(100,.3,9,s,52,.06,5,snowG);box(6.4,.4,3.8,s,0,6.6,1.7,snowG);box(220,.3,30,s,0,.06,42,snowG)}
const posters=G(st);for(let i=0;i<16;i++){const p=plane(1.9,2.5,pm,-11+(i%8)*3.1,2+(i>>3)*3+sin(i*5)*.3,.34,posters);p.rotation.z=sin(i*7)*.12}const pole=G(st,9,0,14.5);cyl(.45,.5,14,0x7a5232,0,7,0,pole);const pp=plane(1.7,2.25,pm,0,3.7,.52,pole);
const shoe=G(st,-8,0,2.4);box(.95,.55,1.1,0xf2f2f2,0,.3,0,shoe,.12);box(.95,.5,.6,0xf2f2f2,0,.6,-.25,shoe,.1);const mark=plane(2.6,5.4,basic(0x2f5f86),-8.6,2.7,.03,st.hero);
const roll=G(P2.aR,0,-1.3,.4);cyl(.07,.07,1.4,0x888888,0,0,.6,roll).rotation.x=PI/2;cyl(.3,.3,1.3,0xf07ab0,0,0,1.4,roll).rotation.z=PI/2;const paintM=basic(0xf07ab0),paint=G(st.hero);const pb=[];for(let i=0;i<5;i++)pb.push(plane(.95,9,m(0xf07ab0),-13+i*.95,4.6,.02,paint));for(let i=0;i<5;i++)pb.push(plane(.95,9,m(0xf07ab0),-6.8+i*.95,4.6,.02,paint));
const ringH=new T.Mesh(new T.TorusGeometry(.2,.055,10,24),M(0xffd042,{emissive:0x8a5a00}));ringH.position.set(0,-1.35,.1);A.aR.add(ringH);
const gl=glow(0xffd890,8),gl2=glow(0xffe0a0,3);
const moon=ball(4,basic(0xfdf6da,{fog:false}),-22,48,-90,scene);moon.castShadow=false;
// ---- light presets
const L={day:{bg:grad('#3f97ea','#9fd4f7','#ffe9c8'),s:[0xfff0d2,3.1],d:[14,24,20],h:[0xdcecff,0x7fae72,1.7],f:0xcfe6f5,w:0xa8cfe6},
 gold:{bg:grad('#4a7ad0','#f7b98a','#ffe3a8'),s:[0xffc98a,3.3],d:[-22,16,20],h:[0xffe0cc,0x7f8f62,1.45],f:0xf7cfa4,w:0xffe0a0},
 night:{bg:grad('#0b1138','#1f2c6a','#454a92'),s:[0x8fa8ff,1.35],d:[-12,24,16],h:[0x7484d8,0x343c60,1.6],f:0x232c66,w:0xffd070},
 storm:{bg:grad('#10131f','#262c40','#3f465c'),s:[0x9fb4e0,1.4],d:[10,24,14],h:[0x8a9cc8,0x2c3448,1.9],f:0x2a3044,w:0xffc860},
 snow:{bg:grad('#8fa6c4','#c3d0e0','#e9eef4'),s:[0xe9f0ff,1.7],d:[14,24,16],h:[0xdfe9ff,0xaab8d0,1.6],f:0xd3deea,w:0xffd894},
 rday:{bg:grad('#9fd4f7','#fff'),s:[0xfff0d2,2.3],d:[-6,16,16],h:[0xffffff,0xb09a80,1.5],f:0xffffff,w:0xbfe6ff,p:[0xffd8a0,14]},
 rnight:{bg:grad('#0b1138','#1f2c6a'),s:[0x8aa0ff,.75],d:[6,16,16],h:[0x6a78c8,0x2c2440,.95],f:0x1a2040,w:0x26357c,p:[0xffb860,42]},
 hall:{bg:grad('#fff0c0','#fff0c0'),s:[0xffe2b0,1.6],d:[4,20,12],h:[0xffe6c4,0x6a4a80,1.7],f:0xffdf9e,w:0xffffff,p:[0xffc070,24],fog:[14,105]},
 hdim:{bg:grad('#1a1638','#1a1638'),s:[0x9a9aff,.7],d:[3,20,-12],h:[0x8a80d8,0x3a2a50,1.1],f:0x1f1a40,w:0xffffff,p:[0xffb860,34],fog:[12,60]}};
const reset=()=>{chars.forEach(c=>c.reset());B.reset();doors.forEach(d=>d.reset());ten.forEach(d=>d.g.visible=false);nd.g.visible=red.g.visible=false;for(const k in sets)sets[k].visible=false;for(const o of[hat,jhat,fx,rain,rain2,snow,snow2,snowG,posters,pole,shoe,mark,paint,roll,ringH,gl,gl2,moon])o.visible=false;cake.visible=stack.visible=false;pcs.forEach(p=>p.visible=true);flames.forEach(f=>f.visible=true);hal.d.g.visible=true;ald.d.g.visible=false;cam.up.set(0,1,0)};
const tenOn=()=>ten.forEach(d=>d.g.visible=true),weather=(a,b,t,v,cx=0,cz=0)=>{a.visible=b.visible=true;const y=(t*v)%30;a.position.set(cx,-y,cz);b.position.set(cx,30-y,cz)};
const G1=(x,y,z,s,o=1)=>{gl.visible=true;gl.position.set(x,y,z);gl.scale.setScalar(s);gl.material.opacity=o};
const candle=(t,out)=>{cake.visible=true;flames.forEach((f,i)=>{f.visible=t<out;f.scale.set(1,1.6+.3*sin(t*20+i*2),1)});if(t<out)G1(0,4.6,0,6,.5)};
const sl=(t,ts,d=.16)=>ts.reduce((a,x)=>Math.max(a,t>x&&t<x+d?1:0),0);
// ---- shots  [weight,set,light,cam a,cam b,look a,look b,fov,act]
const BZ=-7.75;
const inBed=(c,f,t)=>{c.at(5.2,2.75,-4.6,0,f);c.root.rotation.x=-PI/2;c.root.position.set(5.2,2.15,-1.9);c.arms(0,0);c.head.rotation.x=.25;};
const SH={
hook1:[[1,'street','gold',[-1,4.6,11],[-.6,4.4,8.6],[-.2,3.6,2],0,44,(t)=>{hat.visible=true;nd.g.visible=false;K.at(0,.3,3.6,0,'happy').idle(t*2).arms(-2.6+sin(t*14)*.3,-2.6-sin(t*14)*.3,.3,.3)}],
 [1.3,'street','gold',[3.6,4.4,14],[4.8,4,11.5],[7.6,3.4,0],[8.4,3,0],50,(t)=>{hat.visible=true;nd.g.visible=true;nd.pop(t/.35);burst(8.6,3,.4,t,5);K.at(5.8,0,5.6,PI-.35,'shock').arms(-.3-cl(t*4)*1.2,-.3-cl(t*4)*1.2,.5,.5)}]],
hook2:[[1,'street','gold',[8.6,3,7.5],[9,2.6,3.2],[8.6,2.9,0],[9.3,2.4,0],46,(t)=>{nd.g.visible=true;nd.shake(t,.06);G1(8.6,.4,.7,5,.5)}]],
night:[[1.15,'street','night',[14,9,30],[8,7,25],[0,6,0],0,52,()=>{tenOn();moon.visible=true}],
 [.9,'kit','rnight',[0,5.4,6.2],[0,5,5],[0,3.9,-1.4],0,46,(t,p)=>{hat.visible=true;K.at(0,1.2,-2.6,0,p<.5?'smile':'blow');K.root.position.z+=p*.3;candle(t,.6)}],
 [1,'bed','rnight',[-1,6,3.5],[.5,5.4,1.6],[4.6,3,-4],0,46,(t)=>{inBed(K,'sleep')}]],
morn:[[1,'street','day',[8.6,2.4,13],[8.6,3,9],[8.6,3.2,0],0,50,(t)=>{nd.g.visible=true;nd.pop(t/.3);burst(8.6,3,.4,t,6)}]],
alder1:[[1,'alder','day',[1.4,4.8,9],[.8,4.7,7.6],[0,4.2,3],0,42,(t)=>{A.at(0,0,3,0,'smile').idle(t).arms(-.1,-2.5+sin(t*9)*.35,0,.35)}],
 [1.25,'alder','day',[0,5,14],[0,17,62],[0,5,0],[0,22,0],52,(t)=>{A.at(0,0,4,0,'smile').idle(t).arms(-.2,-.2,1.2,1.2)}]],
alder2:[[1,'alder','day',[-3,5,12],[2,5,11],[-1,3.6,1],[1,3.6,1],50,(t,p)=>{A.at(-2+p*4,0,3.4,PI+sin(t*7)*.8,'worry').walk(t,8,.4);A.aR.rotation.x=-2.7}]],
rules:[[1,'alder','gold',[-9,7,9],[7,7,9],[-9,8,0],[7,8,0],50,()=>{}]],
r1:[[1,'street','gold',[3.6,4.2,7],[4.2,4,6.2],[7.8,3.2,1.4],0,46,(t)=>{nd.g.visible=true;K.at(8.2,0,2.6,PI,'worry').arms(0,-1.5-abs(sin(t*9))*.25)}]],
r2:[[1,'street','night',[9.3,2.2,3.4],[9.56,2.16,1.3],[9.56,2.16,0],0,44,(t)=>{nd.g.visible=true;G1(9.58,2.16,.28,.5,.9)}]],
r3:[[1.1,'street','night',[6.4,1.4,6],[7.2,1.6,4.6],[8.6,3,0],0,56,(t)=>{nd.g.visible=true;const k=sl(t%.75,[.05,.25,.45],.12);nd.shake(t,.04+.16*k);G1(8.6,.2,.8,6,.35+.5*k)}],
 [1,'street','night',[8.2,4.4,3.2],[8.4,4.5,5],[8.4,3.9,8],0,46,(t)=>{K.at(8.4,0,8,PI,'shock').arms(-1.9,-1.9,-.35,-.35);K.root.position.x+=sin(t*50)*.03}],
 [.7,'street','night',[8.4,8,17],[8.4,6,13],[8.6,3,0],0,48,(t)=>{nd.g.visible=true;nd.shake(t,.1);K.at(8.4,0,6,PI,'shock').arms(-1.9,-1.9,-.35,-.35)}]],
red1:[[1,'street','gold',[-3,4,14],[-5,4,11],[-8.4,3.4,1],0,48,(t,p)=>{red.g.visible=true;D.at(-7.6,0,8-p*4,PI,'smile').walk(t,9)}],
 [1,'street','gold',[-3.4,4.4,7.6],[-4,4.2,6.8],[-8.2,3.2,1.4],0,48,(t)=>{red.g.visible=true;D.at(-8,0,2.4,PI+.4,'happy').arms(0,-1.5)}],
 [1.1,'street','night',[-8.6,3.4,12],[-8.6,3.4,8.4],[-8.6,3,0],0,46,(t,p)=>{red.g.visible=true;red.open(ez(cl(p*1.4))*1.9);D.at(-8.4,0,3.2,PI,'shock').arms(-1.7*p,-1.7*p,.4,.4);G1(-8.6,3,1,4+10*p,.8)}]],
red2:[[1.1,'street','day',[-8.6,4.4,13],[-8.6,3.8,9],[-8.6,3.2,0],0,46,()=>{mark.visible=true;shoe.visible=true}],
 [1,'street','day',[-5.6,1.5,6.4],[-6.6,1,4.9],[-8,.5,2.4],0,40,()=>{shoe.visible=mark.visible=true}]],
paint:[[1,'street','day',[-4,4.6,13],[-6,4.4,11],[-8.8,4,0],0,52,(t,p)=>{red.g.visible=true;paint.visible=true;pb.forEach((b,i)=>b.visible=i<=p*10);roll.visible=true;P2.at(-11.4+p*6,0,2.4,PI,'smile').arms(0,-1.8+sin(t*9)*.6)}],
 [1,'street','day',[-4,4.4,20],[0,4.4,19],[-5,3.4,10],[-.5,3.4,10],46,(t,p)=>{tenOn();P1.at(-3+p*5,0,11.6,PI/2,'worry').walk(t,9);P1.head.rotation.y=.5;P3.at(-5.8+p*5,0,11.8,PI/2,'happy').walk(t+.3,9)}]],
junie:[[1,'street','day',[1.5,3.8,9.6],[.6,3.7,8],[0,3.5,4],0,42,(t)=>{J.at(0,.3,3.4,0,'happy').idle(t*1.4).arms(-.2,-2.6+sin(t*13)*.35,.1,.3)}],
 [1.5,'street','day',[0,4,12],[-2,8,29],[0,4,0],[0,7,0],54,(t,p)=>{tenOn();J.at(0,0,8,0,'smile').idle(t).arms(0,0,1.1*p,1.1*p);J.head.rotation.y=sin(t*3)*.3}]],
bis1:[[1,'street','day',[.8,2.6,13.6],[.3,2.6,11.4],[0,2,6],0,46,(t)=>{B.at(0,0,2+cl(t/.6)*4,0).run(t).wag(t,24);if(t>.6){B.root.position.y=abs(sin((t-.6)*8))*.7}burst(0,2,5,t-.55,4)}]],
bis2:[[1,'street','day',[2.6,3,11.4],[1.6,2.9,10.4],[0,2,6],0,38,(t)=>{B.at(0,0,6,.25).sit().wag(t);B.head.rotation.z=sin(t*3)*.16;B.eF.rotation.z=.25+sin(t*5)*.25}],
 [1.1,'street','gold',[-10,3.4,19],[-6,3,18],[-8,1.8,8],[-4,1.8,8],46,(t,p)=>{J.at(-6+p*6,0,8,PI/2-.2,'happy').walk(t,14,1);B.at(-9.4+p*6,0,8.8,PI/2).run(t).wag(t)}]],
bis3:[[1,'street','day',[-1,3.4,20],[3,3.4,19.6],[-1,2.4,12],[3,2.4,12],46,(t,p)=>{J.at(-1.4+p*4,0,12,PI/2-.25,'smile').walk(t,10);box;B.at(1.2+p*4,0,12.3,PI/2).run(t,13).wag(t)}]],
bis4:[[1,'kit','rday',[0,5.8,7.4],[0,5.4,6],[0,3.4,-1.4],0,48,(t,p)=>{stack.visible=true;pcs[4].visible=pcs[3].visible=!((p>.45));J.at(-1.7,1.35,-2.7,.35,(p>.45)?'shock':'happy').arms((p>.45)?-2.6:-.3,(p>.45)?-2.6:-.3,.4,.4);B.at(1.75,1.75,-2.5,-.35).wag(t,24);B.head.rotation.x=(p>.45)?-.1:.3;B.pan.visible=(p>.45)}]],
bis5:[[1,'bed','rnight',[-6,4.8,4],[-6,4.2,1.6],[-6,2,BZ],0,48,(t,p)=>{B.at(-6,0,mix(-1,-5.4,cl(p*1.5)),PI).run(t,13).wag(t)}],
 [1.15,'bed','rnight',[-1.8,2.6,-2.6],[-2.4,2.3,-3.2],[-6,1.8,-6.6],0,46,(t)=>{B.at(-6,0,-6.1,PI).scratch(t).wag(t)}],
 [1,'bed','rnight',[-3,3.6,0],[-3.6,3.4,-1],[-6,2.4,BZ],0,48,(t,p)=>{bed.main.open(ez(cl(p*3))*1.7);J.at(-5.9,0,-7,.2,'happy').arms(-1.1,-1.1,.5,.5);B.at(-5.6,0,-4.2+-p*.6,PI-.3).wag(t,26);B.root.position.y=abs(sin(t*9))*.5}],
 [.85,'bed','rnight',[-2.6,2,-3.6],[-3.1,1.9,-4],[-6,1.9,-6.8],0,44,(t)=>{B.at(-6,0,-6.1,PI).scratch(sl(t,[.05,.35,.65],.2)?t:0).wag(t)}]],
storm1:[[1,'street','storm',[-10,7,30],[-7,6,26],[0,6,0],0,54,(t)=>{tenOn();weather(rain,rain2,t,42,0,14);F(sl(t,[.5,.68],.09))}]],
storm2:[[1,'bed','rnight',[-1.2,2.4,2.6],[-1.5,2.3,1.4],[-2,1.6,-3.4],0,42,(t)=>{B.at(-2,0,-3.4,.1).sad();B.body.position.y=.5;B.root.position.x+=sin(t*55)*.04;B.tail.rotation.x=-2.4;F(sl(t,[.3,.45],.08))}],
 [1,'street','storm',[4,2,14],[4,2,17],[0,1.4,5],[0,1.4,11],52,(t,p)=>{st.real.open(1.7);tenOn();weather(rain,rain2,t,42,0,8);B.at(0,.1,mix(3,13,p),.1).run(t,22).sad();F(sl(t,[.2],.09))}],
 [1,'street','storm',[0,3,24],[2,3.4,25],[6,1.6,14],[22,1.6,13],50,(t,p)=>{weather(rain,rain2,t,42,8,14);B.at(5+p*17,.05,14,PI/2).run(t,22).sad()}]],
look1:[[1,'street','day',[10.8,4,22.5],[10.5,4,21],[8.4,3.3,15],0,42,(t)=>{pole.visible=true;J.at(7.1,0,16.4,PI-1,'sad').arms(0,-1.7-abs(sin(t*12))*.3)}],
 [1.1,'street','gold',[-6,4.6,9],[4,4.6,12],[-6,3.6,0],[2,3.6,0],52,(t)=>{posters.visible=true;st.real.g.visible=true}]],
look2:[[1,'street','night',[3.4,4,12],[2.2,3.6,9.6],[0,2.8,2],0,46,(t)=>{J.at(0,.3+.0,3.3,0,'sad').sit();J.root.position.y=-1.15;J.look(.2);G1(0,5.7,2,3,.5);PT(.5,5,7,22)}]],
look3:[[.8,'street','gold',[-14,5,26],[-10,5,25],[0,5,0],0,50,(t)=>{tenOn();J.at(-5.2,0,11.8,-.3,'sad').idle(t)}],
 [.8,'street','night',[13,5,25],[10,5,24],[0,5,0],0,50,(t)=>{tenOn();G1(0,5.7,2,8,.8);J.at(4.4,0,10,.3,'sad')}],
 [1.4,'street','snow',[1.2,3.4,10.6],[.6,3.2,8.4],[0,2.2,3],0,44,(t)=>{snowG.visible=true;weather(snow,snow2,t,3,0,4);J.at(0,-1.15,3.6,0,'cry').sit().look(.15);G1(0,5.7,2,6,.7)}]],
bday1:[[1,'kit','rnight',[2.6,6,8.4],[1.6,5.4,6.8],[0,3.8,-1],0,46,(t)=>{jhat.visible=true;J.at(0,1.35,-2.7,0,'sad').idle(t);candle(t,99)}],
 [.7,'kit','rnight',[.3,5,3.4],[.1,4.9,2.7],[0,4.7,-2],0,42,(t,p)=>{jhat.visible=true;J.at(0,1.35,-2.6+p*.3,0,'blow');candle(t,.45)}],
 [1.5,'kit','rnight',[-1,5.4,2.6],[-.5,5.4,1.2],[0,5.2,-2.6],0,42,(t)=>{jhat.visible=true;J.at(0,1.35,-2.7,0,'cry').look(-.1);cake.visible=true;flames.forEach(f=>f.visible=false)}]],
door1:[[1,'bed','rday',[-1.2,3,3.5],[-1.2,2.6,1],[-1.2,1.8,BZ],0,46,(t)=>{bed.small.pop((t-.25)/.35);burst(-1.2,1.3,BZ+.6,t-.25,4)}],
 [.8,'bed','rday',[1,2.6,-2.6],[.5,2.2,-3.4],[-1.2,1.3,BZ],0,40,()=>{}]],
door2:[[1,'bed','rday',[1.6,3,2.8],[1,2.8,1.4],[-.6,2,-6],0,46,(t)=>{J.at(.6,0,-6.2,-.5,'worry').idle(t).arms(0,-.9,0,.3)}]],
bed:[[1.2,'bed','rnight',[2,5.6,1.4],[3.2,5.2,.2],[5,3,-4.4],0,44,(t,p)=>{bed.small.g.visible=true;inBed(J,p<.55?'sleep':'shock')}],
 [.62,'bed','rnight',[1.4,1.8,-2],[.5,1.6,-3.2],[-1.2,1.2,BZ],0,42,(t)=>{const k=sl(t,[.08,.4,.72],.2);bed.small.shake(t,.09*k);G1(-1.2,.1,BZ+.5,2.5+2*k,.4+.5*k)}]],
bed2:[[1,'bed','rnight',[3.4,5,-.8],[4,4.9,-1.8],[5.2,4.5,-5.4],0,44,(t)=>{J.at(5.2,.95,-5.6,-.5,'shock').sit().arms(0,0,.5,.5)}],
 [.9,'bed','rnight',[4.4,5,2],[2,3,-1.4],[-1.2,1.6,BZ],[-1.2,1.3,BZ],46,(t)=>{G1(-1.2,.1,BZ+.5,4,.8)}]],
warn1:[[1,'street','day',[.5,4.4,17.6],[.2,4.4,16],[0,3.6,10],0,50,(t)=>{tenOn();P1.at(-2.5,0,7,.25,'yell').arms(-.3,-2.9+sin(t*17)*.3,.2,.4);P2.at(2.5,0,7,-.25,'yell').arms(-2.9+sin(t*15)*.3,-.3,.4,.2);P3.at(0,0,9.4,0,'yell').arms(-.6+sin(t*19)*.2,-.6-sin(t*19)*.2,.8,.8)}],
 [.8,'street','day',[0,3.6,3.4],[0,3.6,4.2],[0,3.4,8],0,46,(t)=>{J.at(0,0,8,PI,'worry').idle(t*2)}]],
warn2:[[1.1,'street','gold',[5,4.4,15.6],[4,4.2,14],[0,3.2,9],0,46,(t)=>{tenOn();A.at(-1.7,0,9,PI/2,'worry').arms(-1.35,-1.35,-.2,-.2);J.at(1.5,0,9,-PI/2,'sad').arms(-1.45,-1.2).look(-.25)}],
 [1,'street','gold',[1.3,4.6,12],[.8,4.7,11.2],[-1.4,4.5,8.6],0,40,(t)=>{A.at(-1.7,0,8.6,.7,'sad').look(.12+sin(t*3)*.04)}],
 [.9,'alder','night',[0,9,24],[0,7,17],[0,8,0],[0,6,0],52,(t)=>{A.at(0,0,4,PI,'sad').look(-.3);moon.visible=false}]],
kneel:[[1,'bed','rnight',[1.9,3.6,.4],[1.5,3.2,-.8],[-1,1.6,-6.4],0,42,(t)=>{J.at(-.9,0,-5.4,PI+.35,'sad').kneel().arms(-.5,-1.5);G1(-1.2,.1,BZ+.5,3.4,.7)}],
 [1,'bed','rnight',[-2.7,2.3,-7.2],[-2.5,2.3,-6.9],[-1,2.2,-4.2],0,42,(t)=>{J.at(-1,0,-4.1,PI+.2,'worry').kneel().arms(0,0);PT(-1.8,2.6,-7,16)}]],
bark:[[1.2,'bed','rnight',[-1.2,1.6,-2.6],[-1.2,1.4,-4],[-1.2,1.3,BZ],0,42,(t)=>{G1(-1.2,.1,BZ+.5,4,.7)}],
 [.95,'bed','rnight',[-1.9,2.7,-7],[-1.7,2.7,-6.6],[-1,2.4,-4],0,48,(t,p)=>{J.at(-.9,0,-3.9,PI+.0,'shock').kneel();J.root.rotation.y=PI;J.arms(0,0,.6,.6);PT(-1.2,2,-6.6,16)}]],
open:[[1,'bed','rnight',[1.4,3.8,3],[-.2,2.8,-1.4],[-1.2,1.6,BZ],[-1.2,1.3,BZ],46,(t,p)=>{const o=ez(cl(p*1.6));bed.small.open(o*2);G1(-1.2,1.3,BZ+.6,2+4.5*o,.6);PT(-1.2,1.6,-5.6,8+12*o)}]],
hall1:[[1.3,'hall','hall',[0,4.4,2],[0,7,-16],[0,3.6,-40],[0,5,-60],62,(t,p)=>{J.at(0,0,-8-p*17,PI,'shock').walk(t,7,.4);G1(0,6,-100,40,.6)}],
 [1,'hall','hall',[.8,3.8,-12],[.5,3.8,-11.4],[0,3.7,-6],0,46,(t)=>{hal.d.g.visible=true;J.at(0,0,-6,PI,'happy').look(-.15,sin(t*2.5)*.6);J.arms(0,0,.8,.8)}]],
hall2:[[.8,'items','hall',[-20,3,7],[-19.6,2.6,5.6],[-20,1.2,-.5],0,44,()=>{}],[.75,'items','hall',[-6.8,2.8,9],[-6.6,3.4,7.8],[-6.8,3.2,-1],0,46,(t)=>it.k.forEach((k,i)=>{k.rotation.z=sin(t*4+i)*.15})],[.8,'items','hall',[7.6,2.6,6.4],[7.2,2,5],[7,1.4,0],0,42,()=>{}],[1.6,'items','hall',[21,3.2,5.4],[20.3,2.6,3.6],[20,1.9,0],0,40,(t)=>{it.r.rotation.y=t*1.6;G1(20,2.3,-.6,4.4,.55)}]],
hall3:[[1.1,'hall','hall',[3,4.4,-20],[2,4,-24],[0,3,-30],[0,3,-33],52,(t,p)=>{J.at(0,0,-29-p*4,0,'smile');J.root.rotation.y=.35;J.walk(t,8,.5).look(0,sin(t*3)*.5)}],
 [1,'hall','hall',[-1.6,4,-40],[-1.6,4.4,-46],[4.6,4,-44],[4.6,4,-50],50,()=>{}]],
hall4:[[1.2,'street','night',[-9,5,18],[9,5,18],[-9,6,0],[9,6,0],54,(t)=>{tenOn();ten.forEach((d,i)=>d.open(.35+.25*sin(t*2+i)));G1(0,8,3,14,.4)}],
 [1,'street','gold',[-5.6,4.6,4.6],[-6,4.6,5.2],[-9,3.8,8],0,48,()=>{P2.at(-8.6,0,8.2,PI-.6,'shock').arms(-.4,-.4,.7,.7);P3.at(-10.8,0,9.4,PI-.8,'worry')}],
 [1.2,'street','gold',[-3,5,20],[-4,5,17],[-8,3.6,3],0,48,(t)=>{red.g.visible=true;red.open(.5);P2.at(-7.6,0,8.2,PI,'shock').arms(-1.8,-1.8,-.4,-.4);P3.at(-10.2,0,9.4,PI,'worry').arms(-1.8,-1.8,-.4,-.4);G1(-8.6,2.6,1,7,.7)}]],
guy:[[.8,'street','day',[-4,4,14],[-6,4,11],[-8.6,3.2,0],0,48,(t,p)=>{red.g.visible=true;red.pop(p*3);burst(-8.6,3,.4,t,5)}],
 [1.1,'hall','hall',[2.4,4.6,-10.5],[1.6,4.4,-11.5],[0,3.2,-20],0,48,(t,p)=>{const x=2.6-1.2*ez(cl(p*2));D.at(-x,0,-20,PI/2-.3,'joycry').arms(-1.4,-1.4,.2,.2);D2.at(x,0,-20,-PI/2+.3,'happy').arms(-1.4,-1.4,.2,.2)}],
 [1.4,'beach','day',[0,4,15],[0,3.8,11],[0,3.6,0],0,50,(t)=>{D1.at(-1.9,0,0,.15,'happy').arms(-.2,-2.8+sin(t*12)*.3,-.1,.3);D2.at(1.9,0,0,-.15,'happy').arms(-2.8+sin(t*12+1)*.3,-.2,.3,0);D1.root.position.y=abs(sin(t*7))*.6;D2.root.position.y=abs(sin(t*7+1))*.6}]],
ring:[[1.2,'alder','gold',[5.4,4.4,11.5],[4.4,4,10],[0,2.8,1.4],0,48,(t,p)=>{ald.d.g.visible=true;const o=ez(cl((p-.35)*2));ald.d.open(o*1.8);A.at(.4,0,3.4,PI,'worry').arms(0,-1.45*(1-o));G1(0,2.4,1.4,1+9*o,.8)}],
 [1.3,'alder','gold',[.6,4.7,8.2],[.3,4.8,7.2],[0,4.4,3],0,42,(t)=>{ald.d.g.visible=true;ald.d.open(1.8);ringH.visible=true;A.at(0,0,3.2,0,'joycry').arms(0,-2.15,0,-.25);A.look(.08);gl2.visible=true;gl2.position.set(-.8,5,5);gl2.scale.setScalar(1.8+.4*sin(t*9))}]],
run1:[[1,'hall','hdim',[0,3.4,-10],[0,2.4,-5.4],[0,1.6,2],0,46,(t)=>{B.at(0,0,.2,PI*.0+.0).sit().sad();B.root.rotation.y=0;PT(0,5,-1,30)}],
 [.9,'hall','hdim',[2.8,2.6,-5.4],[2.3,2.5,-4.8],[0,1.9,0],0,42,(t)=>{B.at(0,0,0,PI*.86).sit().sad();B.head.rotation.x=.62;PT(0,5,-1,30)}]],
run2:[[1,'hall','hdim',[4,2.4,-2.8],[3.4,2.2,-2],[0,1.6,1.6],0,44,(t)=>{B.at(0,0,1.3,0).scratch(t).sad();PT(0,5,-1,30)}]],
run3:[[1,'hall','hdim',[1,2.6,-5.2],[.6,2.5,-4.2],[0,2.1,0],0,38,(t)=>{B.at(0,0,0,PI-.1).sit().sad().wag(t,6);B.head.rotation.x=.4;B.head.rotation.z=.12;PT(.6,4,-4,30)}],
 [.62,'hall','hdim',[2.6,2,-4],[2,2,-3.4],[0,1.6,2],0,46,(t,p)=>{hal.d.open(ez(cl(p*1.6))*1.8);B.at(0,0,.6,0).wag(t,24);G1(0,1.8,2,3+8*p,.9);PT(0,2.6,1,20+50*p)}]],
hug:[[1,'hall','hall',[-3.8,3,-5.6],[-3,2.7,-4.6],[0,1.8,0],0,44,(t)=>{hal.d.open(1.8);J.at(0,0,1,PI,'joycry').kneel();J.root.rotation.y=PI;J.arms(-1.5,-1.5,-.35,-.35);J.head.rotation.z=.25;B.at(0,.35+abs(sin(t*9))*.12,-1.25,.35).wag(t,28);B.body.rotation.x=-.35;burst(0,2.6,0,t,5)}]],
end1:[[1,'kit','rday',[.6,4.8,5.8],[.3,4.6,4.2],[0,3.3,-1.6],0,38,(t)=>{B.at(0,1.9,-2.6,0).wag(t);B.head.rotation.x=.05;B.head.rotation.z=sin(t*3)*.12;B.eF.rotation.z=.2+abs(sin(t*8))*.9}]],
end2:[[1,'kit','rday',[0,5.8,7.6],[0,5.4,5.8],[0,3.4,-1.4],0,48,(t,p)=>{stack.visible=true;pcs[4].visible=pcs[3].visible=!((t>.8));J.at(-1.7,1.35,-2.7,.35,(t>.8)?'shock':'smile').arms((t>.8)?-2.6:-.3,(t>.8)?-2.6:-.3,.4,.4);B.at(1.75,1.75,-2.5,-.35).wag(t,24);B.head.rotation.x=(t>.8)?-.1:.3;B.pan.visible=(t>.8)}],
 [.75,'kit','rday',[1.2,4.9,3.6],[1.2,4.7,2.4],[1.2,3.4,-2],0,46,(t)=>{stack.visible=true;pcs[4].visible=pcs[3].visible=!(true);J.at(-1.7,1.35,-2.7,.35,true?'happy':'happy').arms(true?-2.6:-.3,true?-2.6:-.3,.4,.4);B.at(1.75,1.75,-2.5,-.35).wag(t,24);B.head.rotation.x=true?-.1:.3;B.pan.visible=true;J.arms(0,0);J.idle(t*3);B.head.rotation.z=sin(t*9)*.14;B.eF.rotation.z=abs(sin(t*9))*.8}]]};
let fl=0;const F=v=>{fl=v};let ptS=null;const PT=(...a)=>{ptS=a};
const TM=await(await fetch('/'+new URLSearchParams(location.search).get('ep')+'/time.json')).json();await document.fonts.load('900 60px Poppins').catch(()=>0);
const list=[];TM.segs.forEach(([id,a],i)=>{const e=i+1<TM.segs.length?TM.segs[i+1][1]:TM.dur;const s=SH[id],w=s.reduce((q,x)=>q+x[0],0);let c=i?a:0;const span=e-c;s.forEach(x=>{const d=span*x[0]/w;list.push([c,c+d,x,id]);c+=d})});
window.shots=list.map(x=>[x[0],x[1],x[3]]);window.dur=TM.dur;
const out=document.getElementById('o'),g=out.getContext('2d');const vg=g.createRadialGradient(360,600,380,360,640,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,0,25,.62)');
window.frame=(T0,q=.92)=>{const s=list.find(x=>T0>=x[0]&&T0<x[1])||list.at(-1),[a,b,x]=s,t=T0-a,p=cl(t/(b-a));reset();fl=0;ptS=null;
 const l=L[x[2]];sets[x[1]].visible=true;scene.background=l.bg;sun.color.set(l.s[0]);sun.intensity=l.s[1];hemi.color.set(l.h[0]);hemi.groundColor.set(l.h[1]);hemi.intensity=l.h[2];scene.fog.color.set(l.f);[scene.fog.near,scene.fog.far]=l.fog||[45,170];win.mat.color.set(l.w);nightWin.color.set(l.w);
 const ca=x[3],cb=x[4]||ca,la=x[5],lb=x[6]||la,e=1-Math.pow(1-p,1.7);cam.fov=x[7]*1.26;cam.position.set(...ca.map((v,i)=>mix(v,cb[i],e)));const lk=la.map((v,i)=>mix(v,lb[i],e));
 x[8](t,p);if(l.p){pt.color.set(l.p[0]);pt.intensity=l.p[1];pt.position.set(1,7,-2)}else pt.intensity=0;if(ptS){pt.color.set(0xffc070);pt.position.set(...ptS.slice(0,3));pt.intensity=ptS[3]}
 if(fl){hemi.intensity+=2.6;sun.intensity+=2}
 const wide=x[1]=='alder'?34:x[1]=='street'?24:15;const k=sun.shadow.camera;k.left=k.bottom=-wide;k.right=k.top=wide;k.near=1;k.far=120;k.updateProjectionMatrix();sun.target.position.set(lk[0],Math.min(lk[1],14),lk[2]);sun.position.set(lk[0]+l.d[0]*1.6,Math.min(lk[1],14)+l.d[1]*1.6,lk[2]+l.d[2]*1.6);
 cam.updateProjectionMatrix();cam.lookAt(...lk);ren.render(scene,cam);
 g.filter='saturate(1.18) contrast(1.07)';g.drawImage(ren.domElement,0,0);g.filter='none';g.save();g.scale(W/720,H/1280);g.fillStyle=vg;g.fillRect(0,0,720,1280);
 const wd=TM.words,i=wd.findLastIndex(w=>T0>=w[1]-.02);if(i>=0&&T0<Math.min(wd[i][2]+.22,(wd[i+1]||[0,1e9])[1])){const z=1+.16*Math.pow(1-cl((T0-wd[i][1]+.02)/.1),2);g.save();g.translate(360,745);g.scale(z,z);g.font='900 66px Poppins,sans-serif';g.textAlign='center';g.lineJoin='round';g.lineWidth=15;g.strokeStyle='#000';g.strokeText(wd[i][0],0,0);g.fillStyle='#fff';g.fillText(wd[i][0],0,0);g.restore()}g.restore();
 return out.toDataURL('image/jpeg',q)};window.ready=1;
