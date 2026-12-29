import {T,scene,R,M,m,basic,box,ball,cyl,plane,G,tex,noise,siding,brick,wood,person as person0,chars,door,win,tree,pine,house,grad,glow,glowTex} from '/avatar/lib.js';
const W=1080,H=1920,PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p,ez=p=>p*p*(3-2*p);
const ren=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});ren.setSize(W,H);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFShadowMap;
const cam=new T.PerspectiveCamera(50,W/H,.1,260);
const sun=new T.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;scene.add(sun,sun.target);
const hemi=new T.HemisphereLight(0xffffff,0x88aa88,1.4);scene.add(hemi);
const pt=new T.PointLight(0xffc070,0,40,1.2),pv=new T.PointLight(0xc060ff,0,34,1.1);scene.add(pt,pv);
scene.fog=new T.Fog(0xffffff,50,150);
const V=0xc45cff,VC='#c45cff';
// ---- our own body shape: big head with ears and nose, slim body, chunky boots
const person=o=>{const c=person0(o),sk=m(o.skin),sh=m(o.shoe??0xf2f2f2);
 c.head.scale.setScalar(1.3);for(const s of[-1,1])ball(.17,sk,s*.7,.56,0,c.head,.6,1.1,.9);ball(.1,m(new T.Color(o.skin).multiplyScalar(.86).getHex()),0,.5,.69,c.head,1.1,.9,.7);
 c.body.scale.x=.84;for(const a of[c.aL,c.aR]){a.scale.set(.74,.96,.8);ball(.5,sk,0,-1.62,0,a,1,.8,1)}
 for(const l of[c.lL,c.lR]){l.scale.set(.88,1,.92);box(1.06,.5,1.5,sh,0,-1.74,.24,l,.16)}
 return c};
// hair
const hcap=(h,k)=>ball(.77,k,0,1.15,-.01,h,1,.5,1);
const curls=(h,k)=>{hcap(h,k);ball(.72,k,0,.86,-.1,h,1,.72,1);for(let i=0;i<16;i++){const a=i*2.4,r=.25+.4*((i%4)/3);ball(.25,k,cos(a)*r,1.22+.12*sin(i*3)-r*.25,sin(a)*r-.06,h)}for(let i=0;i<5;i++)ball(.2,k,-.44+i*.22,1.05+.05*sin(i*2),.52,h)};
const braids=(h,k)=>{hcap(h,k);ball(.75,k,0,.86,-.08,h,1,.72,1);box(1.1,.2,.3,k,0,1.06,.5,h,.1);for(const s of[-1,1]){for(let i=0;i<5;i++)ball(.23-.015*i,k,s*(.78+.05*i),.72-i*.3,-.12,h);ball(.15,0xffd23a,s*1,-.8,-.12,h);cyl(.2,.2,.12,0xffd23a,s*.76,.86,-.12,h)}};
const swoop=(h,k)=>{hcap(h,k);ball(.74,k,0,.88,-.1,h,1,.72,1);const b=box(1.25,.42,.7,k,.08,1.2,.32,h,.18);b.rotation.z=.2;ball(.3,k,.56,1.36,.3,h)};
const post=(h,k)=>{ball(.72,k,0,.7,-.1,h,1,.8,1);ball(.74,0x2456c8,0,.98,0,h,1,.55,1);cyl(.74,.74,.18,0xffd23a,0,1,0,h);box(1.05,.09,.7,0x16337c,0,.96,.8,h,.04)};
const bun=(h,k)=>{hcap(h,k);ball(.76,k,0,.86,-.1,h,1,.72,1);ball(.42,k,0,1.52,-.18,h);for(const s of[-1,1])box(.24,.6,.7,k,s*.64,.7,-.1,h,.1)};
const bob=(h,k)=>{hcap(h,k);ball(.76,k,0,.86,-.08,h,1,.72,1);box(1.45,1,.6,k,0,.48,-.42,h,.2);box(1.1,.24,.3,k,0,1.03,.5,h,.1)};
const mo=(h,k)=>{box(.34,1,1.3,k,0,1.15,-.08,h,.14)};
const N=person({skin:0xe0a06c,shirt:0xff7f2a,pants:0x2f4a8a,shoe:0xffffff,hc:0x5a2412,hair:curls,sc:.84,freck:1,slv:.85,decal:g=>{g.fillStyle='#fff3d8';g.fillRect(0,96,256,64);g.fillStyle='#1fa89a';for(let i=0;i<8;i++)if(i%2)g.fillRect(i*32,96,32,32);else g.fillRect(i*32,128,32,32);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(70,186,116,60)}});
const Wr=person({skin:0x84502e,shirt:0x19c2c8,pants:0xf2c230,shoe:0xff4f8b,hc:0x1c1013,hair:braids,sc:.84,decal:g=>{g.fillStyle='#fff';g.beginPath();g.ellipse(128,130,62,40,-.2,0,7);g.fill();g.beginPath();g.arc(182,100,28,0,7);g.fill();g.beginPath();g.moveTo(76,130);g.lineTo(26,92);g.lineTo(40,158);g.fill();g.fillStyle='#ff8a1f';g.beginPath();g.moveTo(206,94);g.lineTo(236,104);g.lineTo(206,112);g.fill();g.fillStyle='#111';g.beginPath();g.arc(188,94,6,0,7);g.fill();g.fillStyle='#ff4f8b';g.beginPath();g.ellipse(120,130,34,18,.3,0,7);g.fill()}});
const Ma=person({skin:0xf0bd94,shirt:0x4d8df0,pants:0x24386c,shoe:0x2a2024,hc:0x8a4a20,hair:post,slv:.4,decal:g=>{g.save();g.translate(40,0);g.rotate(.55);g.fillStyle='#7a4a2a';g.fillRect(0,-40,34,360);g.restore();g.fillStyle='#fff';g.fillRect(160,56,64,42);g.strokeStyle='#d8303a';g.lineWidth=6;g.beginPath();g.moveTo(160,56);g.lineTo(192,82);g.lineTo(224,56);g.stroke()}});
const Wg=person({skin:0xd99a68,shirt:0x6a3ab8,pants:0x4a2888,shoe:0x18141c,hc:0xf2c84a,hair:swoop,slv:.85,decal:g=>{g.fillStyle='#fff';g.beginPath();g.moveTo(70,0);g.lineTo(186,0);g.lineTo(128,190);g.fill();g.fillStyle='#ffd23a';g.beginPath();g.moveTo(112,10);g.lineTo(144,10);g.lineTo(150,150);g.lineTo(128,180);g.lineTo(106,150);g.fill()}});
const Gd=person({skin:0xf3cdb0,shirt:0x7ad8b0,pants:0xe86a9a,shoe:0xffffff,hc:0xf4f0f8,hair:bun,sc:.86,glass:1,slv:.8,decal:g=>{g.fillStyle='#fff';for(let i=0;i<20;i++){g.beginPath();g.arc(28+(i%5)*50,30+(i/5|0)*62,13,0,7);g.fill()}}});
const Te=person({skin:0xb87848,shirt:0xc8283c,pants:0x2a2433,shoe:0x18141c,hc:0x201418,hair:(h,k)=>{bob(h,k);ball(.4,k,0,1.5,-.1,h);const p=cyl(.05,.05,1.2,0xffc62a,.1,1.6,.1,h,8);p.rotation.z=1.1},sc:1.06,glass:1,slv:.9,decal:g=>{g.fillStyle='#ffe27a';g.fillRect(30,176,196,40);g.fillStyle='#111';for(let i=0;i<12;i++)g.fillRect(36+i*16,176,4,i%2?14:24);g.fillStyle='#fff';g.beginPath();g.moveTo(80,0);g.lineTo(176,0);g.lineTo(128,70);g.fill()}});
const K1=person({skin:0xf1c49a,shirt:0x54b848,pants:0x5a4636,hc:0xd8662a,hair:swoop,sc:.8,freck:1,decal:g=>{g.fillStyle='#ffe14a';for(let y=0;y<256;y+=64)g.fillRect(0,y,256,22)}});
const K2=person({skin:0x6a4028,shirt:0xffd23a,pants:0x3a62c8,hc:0x3ac8f0,hair:mo,sc:.82,decal:g=>{g.fillStyle='#e8384f';g.beginPath();g.arc(128,120,62,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(128,120,28,0,7);g.fill()}});
const phat=(c,a)=>{const h=G(c.head,0,1.2,0);cyl(0,.42,.95,a,0,.42,0,h);ball(.14,0xffffff,0,.92,0,h);return h};
const hats=[phat(Wr,0xff8a1f),phat(K1,0x3aa0ff),phat(N,0xff4f8b)],gh=phat(Gd,0xff4f8b);gh.position.y=1.75;
// ---- signs
const F9=(g,s,x,y,px,c)=>{g.font=`900 ${px}px Poppins`;g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
const page=(s,top,bg='#fffaf0',ink='#2a2140')=>tex(256,256,g=>{g.fillStyle=bg;g.fillRect(0,0,256,256);g.fillStyle=top;g.fillRect(0,0,256,66);g.fillStyle='rgba(0,0,0,.35)';for(const x of[64,192]){g.beginPath();g.arc(x,33,12,0,7);g.fill()}F9(g,s,128,194,92,ink)});
const tueT=page('TUE','#ffffff',VC,'#ffffff');
// glowing calendar page = the curse
const pg=G();const pgM=basic(0xffffff,{map:tueT,fog:false});plane(2.3,2.3,pgM,0,0,.09,pg);const pb=box(2.46,2.46,.14,basic(0xf0c8ff,{fog:false}),0,0,0,pg);pb.castShadow=false;
const pgG=glow(V,8),pgG2=glow(0xffb0ff,4);
const setPage=(x,y,z,s,ry=0,gs=1)=>{pg.visible=s>.01;pg.position.set(x,y,z);pg.scale.setScalar(Math.max(.01,s));pg.rotation.set(0,ry,0);for(const[q,k]of[[pgG,7],[pgG2,4]]){q.visible=true;q.position.set(x,y,z-.3);q.scale.setScalar(k*s*gs);q.material.opacity=.7}PV(x,y-.5,z+2,7*s)};
const fx=G(),parts=[];for(let i=0;i<34;i++)parts.push(box(.24,.24,.24,basic([V,0xffffff,0xff8af0,0x7ae8ff][i%4],{fog:false}),0,0,0,fx));parts.forEach(p=>p.castShadow=false);
const burst=(x,y,z,t,s=5)=>{fx.visible=t>0&&t<.9;parts.forEach((q,i)=>{const a=i*2.4,r=s*(1-Math.pow(1-cl(t/.9),3)),e=sin(i*9.1);q.position.set(x+cos(a)*r*(.5+.5*abs(e)),y+sin(a)*r*(.6+.4*e)-t*t*2,z+.6+abs(e)*1.5);q.scale.setScalar(Math.max(.01,1.5*(1-t/.9)));q.rotation.set(t*9,i,0)})};
const ringM=basic(V,{transparent:true,fog:false}),ring=new T.Mesh(new T.TorusGeometry(1,.09,10,48),ringM);scene.add(ring);
// t = time since the word was said; go = when the pull starts. Character c placed before the call.
const curse=(c,t,go=.5,top=7.3)=>{const r=c.root,x=r.position.x,y0=r.position.y,z=r.position.z,k=ez(cl(t/.16)),q=cl((t-go)/.24),u=t-go-.24;
 if(t<0)return;const py=y0+top*c.sc;setPage(x,py,z+.2,u<0?k*(1.05+.08*sin(t*22)):1.1*(1-cl(u/.18)),sin(t*9)*.18,1+q);
 if(q>0){r.scale.set(c.sc*(1-q*.95),c.sc*(1+.5*sin(q*PI))*(1-q*.8),c.sc*(1-q*.95));r.position.y=mix(y0,py-.4,q*q);r.rotation.y+=q*7}if(q>=1)r.visible=false;
 burst(x,py,z,u,6);if(u>0&&u<.6){ring.visible=true;ring.position.set(x,py,z);ring.scale.setScalar(.5+u*9);ringM.opacity=1-u/.6}};
// ---- sets
const sets={},set=n=>sets[n]=G();
const pave=M(0xffffff,{map:tex(256,256,g=>{g.fillStyle='#8f93b0';g.fillRect(0,0,256,256);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${R()<.5?'0,0,20':'255,255,255'},${R()*.14})`;g.fillRect(i*64,j*64,64,64)}g.fillStyle='rgba(20,20,50,.6)';for(let i=0;i<4;i++){g.fillRect(i*64,0,4,256);g.fillRect(0,i*64,256,4)}},9,40)});
const st=set('street');{const gr=box(200,1,260,noise('#3f9c4c',.09,30,30),0,-.5,-40,st);gr.castShadow=false;
 box(18,.1,200,pave,0,.05,-40,st);
 const cs=[['#ef8f5a',0x6a3548],['#5fb0c8',0x7a3a2c],['#e8c860',0x3f5a80],['#c886c8',0x4a4a6a],['#7cc08a',0x8a4430],['#e87a80',0x3a5568],['#8a9ae0',0x6a4028],['#efb088',0x406a58]];
 let k=0;for(const s of[-1,1])for(const z of[24,3,-18,-39]){const[c,r]=cs[k++%8],h=house(st,s*13.5,z,16,11+((k*3)%4),c,r,-s*PI/2);door(h,0,0,0,[0xe04a4a,0x3f6fe8,0xf2c62e,0x2fb06a][k%4])}
 // town hall at the end of the street
 const th=house(st,0,-62,26,17,'#efe2c4',0x4a3a88,0,1);for(const x of[-9,-5,5,9])cyl(.7,.8,13,0xffffff,x,6.5,2,th);box(24,1.4,4,0xffffff,0,13.6,1.4,th);door(th,0,0,0,0x7a3a2c,5,8);box(7,12,7,0xefe2c4,0,26,-6,th);cyl(0,6.4,7,0x4a3a88,0,35.5,-6,th,4).rotation.y=PI/4;const ck=cyl(2.6,2.6,.3,basic(0xfff2c0),0,27.5,-2.4,th,30);ck.rotation.x=PI/2;box(.3,2,.2,0x222244,0,28.3,-2.1,th);box(1.5,.3,.2,0x222244,.6,27.5,-2.1,th);
 for(const[x,z]of[[-10.4,13.5],[10.6,-7.5],[-10.6,-28],[10.4,14]])tree(st,x,z,.8);
 st.lb=[];for(const s of[-1,1])for(const z of[9,-10,-30]){const p=G(st,s*7.6,0,z);cyl(.14,.2,8,0x23264a,0,4,0,p);box(1.6,.16,.16,0x23264a,-s*.7,8,0,p);const b=ball(.5,basic(0xffdc90,{fog:false}),-s*1.4,7.7,0,p);b.castShadow=false;st.lb.push([s*6.2,7.7,z])}
 const mb=G(st,-6.6,0,4.5);box(.3,2.6,.3,0x7a5232,0,1.3,0,mb);box(1,.9,1.7,0xe8484f,0,2.9,0,mb,.2);box(.1,.7,.3,0xffd23a,.56,3.4,.3,mb);
 const car=G(st,6.4,0,-1);st.car=car;box(3.2,1.2,7,0xf2b430,0,1.3,0,car,.3);box(2.8,1.2,3.6,0xf8d070,0,2.4,-.3,car,.3);box(2.86,.8,3,0x223050,0,2.45,-.3,car,.1);for(const x of[-1.5,1.5])for(const z of[-2.2,2.2]){const w=cyl(.75,.75,.5,0x18181f,x,.75,z,car);w.rotation.z=PI/2}for(const x of[-1,1])ball(.3,basic(0xfff0b0),x,1.4,3.5,car);
 for(const s of[-1,1])for(let i=0;i<14;i++)box(.18,1.5,.6,0xffffff,s*9.6,.75,12+i*.95,st)}
const lamps=[0,1,2,3].map(()=>glow(0xffc060,7));
// party things (only in the secret Tuesday)
const party=G(st);{const cs=[0xff4f8b,0xffd23a,0x3ac8f0,0x7ae05a,0xff8a1f,0xb06cff];
 for(let j=0;j<4;j++)for(let i=0;i<17;i++){const x=-8+i,y=10.6-1.7*(1-Math.pow(x/8,2))+j*.3;const f=cyl(0,.5,.9,cs[(i+j)%6],x,y,-2-j*11,party,3);f.rotation.x=PI;f.castShadow=false}
 party.b=[];for(let i=0;i<22;i++){const g=G(party,(i%2?1:-1)*(3.4+(i*1.7)%5),7+(i*2.3)%7,-6-(i*3.1)%34);ball(.8,cs[i%6],0,0,0,g,1,1.2,1);cyl(.02,.02,2.4,0xffffff,0,-2,0,g,4);party.b.push(g)}
 const tr=G(party,-3.4,0,-2);party.tr=tr;const rr=new T.Mesh(new T.TorusGeometry(2.7,.28,10,36),m(0x3ac8f0));rr.rotation.x=PI/2;rr.position.y=1.5;tr.add(rr);cyl(2.6,2.6,.1,0x26264a,0,1.5,0,tr,30);for(let i=0;i<6;i++)cyl(.12,.12,1.5,0xffffff,cos(i*PI/3)*2.7,.75,sin(i*PI/3)*2.7,tr);
 const ta=G(party,3.8,0,-3);party.ta=ta;box(5,2.6,1.8,0xff7a3a,0,1.3,0,ta,.08);for(let i=0;i<5;i++)box(.5,2.62,1.84,0xfff3d8,-2+i,1.3,0,ta);box(5.4,.25,2.2,wood('#b87a48',2,1),0,2.7,0,ta);for(const x of[-2.5,2.5])cyl(.1,.1,8,0xffffff,x,4,-.6,ta);for(let i=0;i<8;i++){const a=box(.7,.14,3.2,i%2?0xfff3d8:0xe8384f,-2.45+i*.7,8,0,ta);a.rotation.x=.22}
 const taco=(x,y,z,p,s=1)=>{const g=G(p,x,y,z);g.scale.setScalar(s);const sh=new T.Shape();sh.absarc(0,0,.62,0,PI);for(const q of[-.16,.16]){const e=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false}),m(0xf2b83a));e.position.z=q;e.rotation.x=q*1.4;g.add(e)}for(let i=0;i<7;i++)ball(.15,[0x58c04a,0xe8384f,0x7a4426][i%3],cos(.3+i*.42)*.55,sin(.3+i*.42)*.55,.03,g);return g};
 for(let i=0;i<4;i++)taco(-1.8+i*1.2,2.85,.35,ta,.85);party.fly=[0,1,2].map(()=>taco(0,0,0,ta,1))}
const bubbles=[];for(let i=0;i<26;i++){const b=glow([V,0xffd0ff,0x9ae8ff][i%3],.8);bubbles.push(b)}
// rooms
const room=(n,wall,flo,w=18,d=16,h=10)=>{const s=set(n);box(w,.4,d+12,flo,0,-.2,4,s);box(w,h,.4,wall,0,h/2,-d/2,s);const a=box(.4,h,d+12,wall,-w/2,h/2,4,s),b=box(.4,h,d+12,wall,w/2,h/2,4,s);a.castShadow=b.castShadow=false;box(w,.3,d+12,0xf2ece0,0,h,4,s).castShadow=false;box(w,.6,.5,0xffffff,0,.3,-d/2+.05,s);return s};
const stripes=(a,b,n)=>M(0xffffff,{map:tex(64,64,g=>{g.fillStyle=a;g.fillRect(0,0,64,64);g.fillStyle=b;g.fillRect(0,0,30,64)},n,1)});
const nightWin=basic(0x2a48c0);
// bedroom with the calendar
const bed=room('bed',stripes('#5a78c8','#6484d4',12),wood('#a56a3c',3,4));const cal=G(bed,-2.2,5.4,-7.7);{
 box(7.4,5.6,.2,0xffffff,0,0,0,cal,.08);box(7.4,1.2,.24,0xe8484f,0,2.3,.02,cal,.06);plane(6.4,1,basic(0xffffff,{transparent:true,map:tex(512,80,g=>F9(g,'OUR WEEK',256,66,70,'#fff'))}),0,2.28,.18,cal);
 cal.t=[];['SUN','MON','WED','THU','FRI','SAT'].forEach((s,i)=>{const g=G(cal,(i%3-1)*2.2,.55-(i/3|0)*2.1,.14);const mt=M(0xffffff,{map:page(s,['#3a7af0','#2fb06a','#f07a2a','#e04a8a','#25a8b0','#8a5ae0'][i])});plane(1.85,1.85,mt,0,0,.03,g);cal.t.push(g)});
 win(bed,5.2,6,-7.75,3.2,3.4,false,nightWin);const b=G(bed,5.6,0,-2.6);box(5,1.2,8.4,0x3a4a9a,0,.7,0,b,.1);box(4.8,.9,8,0xffffff,0,1.6,0,b,.25);box(4.9,.95,5.4,0xffd23a,0,2,1.4,b,.3);box(3.2,.6,1.6,0xffffff,0,2.3,-3.1,b,.25);cyl(4,4,.1,0x2fb8a8,-2.6,.06,-1.4,bed,40);cyl(3,3,.12,0xfff3d8,-2.6,.07,-1.4,bed,40);
 box(2.2,3.4,2,0x3a4a9a,-7.6,1.7,-6.4,bed,.08);cyl(.5,.9,1,basic(0xffe2a0),-7.6,4.5,-6.4,bed)}
// class room
const cls=room('class',siding('#8fcfc0',1,3),wood('#c08a54',3,4),20,16,11);const CB=(l)=>tex(1024,512,g=>{g.fillStyle='#1f5a48';g.fillRect(0,0,1024,512);l(g)});const deskO=[];{
 box(13,6.4,.3,0x9a6a3e,0,6.2,-7.7,cls,.05);cls.b1=plane(12.4,5.8,M(0xffffff,{map:CB(g=>{F9(g,'WELCOME WREN!',512,200,108,'#fff');F9(g,'MON  WED  THU  FRI',512,370,84,'#ffe27a')})}),0,6.2,-7.5,cls);
 cls.b2=plane(12.4,5.8,M(0xffffff,{map:CB(g=>{F9(g,'MATH TEST',512,220,160,'#fff');F9(g,'TUESDAY!!!',512,410,140,'#ff9ac0')})}),0,6.2,-7.5,cls)}
const desk=(p,x,z,ry=0)=>{const g=G(p,x,0,z);g.rotation.y=ry;box(3,.22,1.9,0xe0a868,0,2.95,1.7,g,.06);for(const a of[-1.3,1.3])cyl(.08,.08,2.9,0x7a86a0,a,1.45,2.3,g,8);box(1.7,.25,1.6,0x3a7af0,0,1.22,0,g,.08);box(1.7,1.9,.22,0x3a7af0,0,2.5,-.85,g,.08);cyl(.1,.1,1.2,0x7a86a0,0,.6,0,g,8);return g};
for(const[x,z]of[[-4.4,-1],[0,-1],[4.4,-1],[-4.4,4],[4.4,4]])deskO.push(desk(cls,x,z));
const pd=desk(st,0,3);
const shB=tex(256,330,g=>{g.fillStyle='#fffdf4';g.fillRect(0,0,256,330);F9(g,'MATH TEST',128,52,38,'#2a2140');g.fillStyle='#9ab';for(let i=0;i<8;i++)g.fillRect(24,80+i*28,208,5)}),shD=tex(256,330,g=>{g.fillStyle='#fffdf4';g.fillRect(0,0,256,330);F9(g,'MATH TEST',128,50,38,'#2a2140');g.fillStyle='#9ab';for(let i=0;i<8;i++)g.fillRect(24,80+i*30,208,5);F9(g,'D',128,268,240,'#e01830')});
const sheetN=plane(1.5,1.95,basic(0xffffff,{map:shB}),0,-1.8,.3,Te.aR);const sheetT=plane(1.1,1.45,M(0xffffff,{map:shB}),0,3.08,1.75,pd);sheetT.rotation.x=-PI/2;
const paperD=plane(3,3.87,basic(0xf4f0e8,{map:shD}),0,0,0,scene);paperD.material.side=T.DoubleSide;
const pencil=G(N.aR,0,-1.9,.4);cyl(.09,.09,1.2,0xffc62a,0,0,0,pencil,8);cyl(0,.09,.25,0x4a3020,0,-.7,0,pencil,8);
// tv studio
const tv=set('tv');{box(40,.4,30,M(0x2c3070),0,-.2,0,tv);box(40,20,.4,M(0x18206a),0,8,-6,tv);
 plane(11,8,basic(0xffffff,{map:tex(1100,800,g=>{const q=g.createLinearGradient(0,0,0,800);q.addColorStop(0,'#2a9cf0');q.addColorStop(1,'#7ad4ff');g.fillStyle=q;g.fillRect(0,0,1100,800);g.fillStyle='#4ab85a';g.beginPath();g.moveTo(80,500);g.bezierCurveTo(200,260,420,420,560,300);g.bezierCurveTo(800,180,1000,340,1020,560);g.bezierCurveTo(900,760,300,760,80,500);g.fill();for(const[x,y]of[[260,470],[840,440]]){g.fillStyle='#ffd23a';g.beginPath();g.arc(x,y,60,0,7);g.fill()}g.fillStyle='#fff';for(const[x,y]of[[520,480],[590,460],[650,490]]){g.beginPath();g.arc(x,y,48,0,7);g.fill()}F9(g,'WEATHER',550,140,120,'#fff')})}),0,6.6,-5.6,tv);box(11.6,8.6,.3,0xffffff,0,6.6,-5.8,tv);
 for(const x of[-7.4,7.4])box(.5,12,.5,basic(0xff4fa0),x,6,-5,tv);box(7,2.4,1.6,0xff4f8b,0,1.2,3.6,tv,.2);box(7.2,.3,2,0xffffff,0,2.5,3.6,tv,.1);
 plane(3.4,1.1,basic(0xffffff,{map:tex(340,110,g=>{g.fillStyle='#e01830';g.fillRect(0,0,340,110);F9(g,'LIVE',170,86,86,'#fff')})}),0,1.3,4.45,tv)}
// between days
const vo=set('void'),vp=[];{for(let i=0;i<26;i++){const g=G(vo);const s=['MON','WED','THU','FRI','SAT','SUN'][i%6];const o=plane(2.4,2.4,basic(0xffffff,{map:page(s,['#2fb06a','#f07a2a','#e04a8a','#25a8b0','#8a5ae0','#3a7af0'][i%6]),side:T.DoubleSide}),0,0,0,g);vp.push(g)}vo.r=[];for(let i=0;i<9;i++){const r=new T.Mesh(new T.TorusGeometry(9,.22,8,50),basic([V,0x6a5cff,0xff6ae0][i%3],{fog:false}));vo.add(r);vo.r.push(r)}}
// trike + balloon
const trk=G(st);{box(.4,.4,3,0xe8384f,0,1.2,.2,trk,.1);box(1.3,.3,1.1,0x26264a,0,1.75,-.6,trk,.1);const wh=(x,z,r)=>{const w=cyl(r,r,.3,0x26264a,x,r,z,trk);w.rotation.z=PI/2;const q=cyl(r*.6,r*.6,.34,0xffd23a,x,r,z,trk);q.rotation.z=PI/2};wh(0,1.7,1);wh(-1,-1,.6);wh(1,-1,.6);cyl(.09,.09,2.2,0xffffff,0,2.4,1.5,trk);box(2.2,.2,.2,0xffd23a,0,3.4,1.4,trk,.08);
 const b=G(trk,-1.5,7.7,-1);trk.b=b;ball(1.25,0xff4f8b,0,0,0,b,1,1.15,1);cyl(.03,.03,5.4,0xffffff,.1,-3.9,0,b,5);plane(1.7,1.7,basic(0xffffff,{map:tex(128,128,g=>F9(g,'7',64,108,120,'#fff')),transparent:true}),0,0,1.28,b)}
const letters=G();const lt=[];for(let i=0;i<9;i++){const g=G(letters);box(1,.65,.06,0xffffff,0,0,0,g);box(.3,.3,.08,0xe8384f,0,.02,0,g);lt.push(g)}
const mcap=G();ball(.96,0x2456c8,0,.1,0,mcap,1,.55,1);cyl(.96,.96,.23,0xffd23a,0,.1,0,mcap);box(1.36,.12,.9,0x16337c,0,.05,1,mcap,.04);
const moon=ball(5,basic(0xfdf6da,{fog:false}),-14,62,-110,scene);moon.castShadow=false;
const starG=new T.BufferGeometry(),sp=[];for(let i=0;i<260;i++)sp.push((R()-.5)*180,35+R()*110,-115);starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));const stars=new T.Points(starG,new T.PointsMaterial({color:0xffffff,size:.7,fog:false}));scene.add(stars);
// ---- light presets
const L={day:{bg:grad('#2f8cf0','#8fd0fa','#ffe9c8'),s:[0xfff0d2,3],d:[10,24,20],h:[0xdcecff,0x7f8f92,1.7],f:0xbfe0f8,w:0xa8cfe6},
 night:{bg:grad('#0a1470','#1420a0','#3a48c8'),s:[0x8fa4ff,1.7],d:[-10,24,18],h:[0x7a88ff,0x3a3c80,1.75],f:0x1a28a0,w:0xffd070},
 tue:{bg:grad('#7a3cf0','#ff6ac0','#ffc870'),s:[0xffe0b8,2.9],d:[10,22,20],h:[0xffdcf4,0x9a6ab8,1.75],f:0xff9acb,w:0xfff0a0},
 rday:{bg:grad('#9fd4f7','#fff'),s:[0xfff0d2,2.3],d:[-6,16,16],h:[0xffffff,0xb09a80,1.5],f:0xffffff,w:0xbfe6ff,p:[0xffd8a0,14]},
 rnight:{bg:grad('#0a1470','#1420a0'),s:[0x8aa0ff,1],d:[6,16,16],h:[0x7a8aff,0x3a2c60,1.25],f:0x141c70,w:0x2a48c0,p:[0xffb860,26]},
 tv:{bg:grad('#0c1048','#1a2270'),s:[0xfff4e4,2.4],d:[-6,16,20],h:[0xffffff,0x5a5a9a,1.5],f:0x101650,w:0xffffff},
 void:{bg:grad('#2a0a70','#6a20c8','#e060ff'),s:[0xffffff,2],d:[4,16,20],h:[0xffd8ff,0x7a50d0,1.9],f:0x6a20c8,w:0xffffff,fog:[20,75]}};
const PV=(x,y,z,i)=>{pv.position.set(x,y,z);pv.intensity=i};
const reset=()=>{chars.forEach(c=>{c.reset()});for(const k in sets)sets[k].visible=false;for(const o of[...hats,gh,fx,ring,pg,pgG,pgG2,party,pd,paperD,pencil,sheetN,trk,letters,mcap,moon,stars,...lamps,...bubbles])o.visible=false;st.car.visible=true;cls.b1.visible=true;cls.b2.visible=false;deskO.forEach(d=>d.visible=true);cal.position.set(-2.2,5.4,-7.7);cal.t.forEach((g,i)=>g.position.set((i%3-1)*2.2,.55-(i/3|0)*2.1,.14));cam.up.set(0,1,0);pv.intensity=0;sheetN.material.map=shB};
const nightOn=()=>{moon.visible=stars.visible=true;lamps.forEach((l,i)=>{const b=st.lb[[0,1,3,4][i]];l.visible=true;l.position.set(...b);l.material.opacity=.65})};
const tueOn=t=>{party.visible=true;party.b.forEach((g,i)=>{g.position.y=7+(i*2.3)%7+sin(t*2+i)*.4});bubbles.forEach((b,i)=>{b.visible=true;b.position.set(sin(i*7.3)*8,((i*1.9+t*1.4)%13),-4-(i*2.7)%26);b.scale.setScalar(.7+.4*sin(i))});party.fly.forEach(f=>f.visible=false)};
const crack=(o,t)=>{// split MON | WED and show the glowing day between them
 const a=.75*o;cal.t[0].position.x-=a*1.2;cal.t[1].position.x=0-a*1.45;cal.t[2].position.x=2.2+a*.55;const x=cal.position.x+1.1-.34*o,y=cal.position.y+.55,z=cal.position.z+.4;setPage(x,y,z,.16+.6*o+.02*sin(t*14),0,.8+.5*o)};
const jump=(c,t,sp=8,h=.7,o=0)=>{c.root.position.y+=abs(sin(t*sp+o))*h;return c};
const kids=(t,f='happy')=>{};
const sitAt=(c,x,z,f)=>c.at(x,.0-(2*c.sc-1.75),z,0,f).sit();
let TM;const wAt=(id,n)=>{const s=TM.segs.find(q=>q[0]==id),w=TM.words.filter(q=>q[1]>=s[1]-.03&&q[1]<s[2]);return w[n]?.[1]??s[2]};
// ---- shots  [weight,set,light,cam a,cam b,look a,look b,fov,act(t in shot,p,T)]
const SH={
hook1:[[1.5,'street','night',[1.6,2,11.5],[.9,2.3,9],[0,4.6,0],0,50,(t,p,T)=>{nightOn();K1.at(0,0,0,.05,'shock').arms(-.5-2*cl(t*5),-.5-2*cl(t*5),.35,.35);setPage(0,6.6,.2,ez(cl((t+.12)/.2))*(1.1+.07*sin(t*16)),sin(t*6)*.2,1.2);}],
 [1,'street','night',[-.6,3,9.8],[-.1,3.1,8.8],[0,3.9,0],0,48,(t,p,T)=>{nightOn();st.car.visible=false;K2.at(-1.45,0,-.6,.15,'shock').arms(-2.5,-2.5,-.4,-.4);Wg;Ma.at(1.5,0,-1.4,-.2,'shock').arms(-2.4,-2.4,-.3,-.3);PV(0,3,4,9);for(const c of[K2,Ma])c.root.position.x+=sin(T*50)*.03;}]],
hook2:[[1,'street','night',[2,1.8,12.5],[1.4,2,11],[0,4.4,0],0,52,(t,p,T)=>{nightOn();K1.at(0,0,0,0,'yell').arms(-2.7,-2.7,.3,.3);curse(K1,T-wAt('hook2',3)+.4,.4,6.8/.8)}]],
mail:[[1,'street','day',[-3,2.2,12],[-2.2,2.6,8.4],[-2,3.4,.8],0,50,(t,p,T)=>{const w=wAt('mail',5),u=T-w;Ma.at(-1.9,0,1,-.25+.5*(1-cl(t*3)),u>-.35?'shock':'happy').arms(u>-.35?-2.4:-.2,u>-.35?-2.4:-2.5+sin(t*10)*.3,.3,.3);curse(Ma,u+.42,.42,7.2);
  if(u>.2){letters.visible=true;lt.forEach((g,i)=>{const k=u-.2;g.position.set(-1.9+sin(i*2.3)*(1+k*3.4),Math.max(.1,4.5+k*(4+i*.5)-k*k*8),1+cos(i*1.7)*2);g.rotation.set(k*(4+i),k*5,i)});mcap.visible=true;mcap.position.set(-1.9,Math.max(.25,5.6-(u-.2)*(u-.2)*26),1)}}]],
wea:[[1,'tv','tv',[.4,4.2,15.5],[0,4.4,11.5],[0,4.8,0],0,52,(t,p,T)=>{const u=T-wAt('wea',8);Wg.at(0,0,.6,0,u>-.4?'shock':'happy').idle(t);if(u>-.4)Wg.arms(-2.5,-2.5,.3,.3);else Wg.arms(-.3,-1.9+sin(t*7)*.3,.1,.9);curse(Wg,u+.42,.42,7.2)}]],
cal:[[1,'bed','rday',[-1.6,5.4,4],[-1.1,5.7,.6],[-1.1,5,-7.7],0,46,(t,p,T)=>{const a=T-wAt('cal',5),b=T-wAt('cal',7);if(a>0)cal.t[1].scale.setScalar(1+.22*sin(cl(a/.35)*PI));if(b>0)cal.t[2].scale.setScalar(1+.22*sin(cl(b/.35)*PI))}]],
gran:[[1,'street','day',[2.6,2,16],[1.8,2.2,13],[0,4,6],0,50,(t,p,T)=>{trk.visible=gh.visible=true;const z=mix(-2,4.6,p);trk.position.set(sin(t*2)*.4,0,z);trk.b.position.x=-1.5+sin(t*3)*.15;Gd.at(trk.position.x,.12,z-.6,0,'happy').sit().arms(-1.35,-1.35);Gd.lL.rotation.x=-1.35+sin(t*8)*.25;Gd.lR.rotation.x=-1.35-sin(t*8)*.25}],
 [1,'street','day',[1.2,4.4,8.6],[.5,4.6,7.2],[-.3,4.9,0],0,50,(t,p,T)=>{trk.visible=gh.visible=true;trk.position.set(0,0,0);trk.b.position.x=-1.25+sin(t*3)*.12;trk.b.position.y=7.3;Gd.at(0,.12,-.6,0,p>.45?'joycry':'happy').sit().arms(-.3-1.6*p,-2.7+sin(t*13)*.3,.2,.3);burst(0,5,0,T-wAt('gran',12),4)}]],
wren1:[[1,'street','day',[1.4,1.7,13.4],[.8,2.1,10.6],[0,3.2,2],0,50,(t,p)=>{Wr.at(0,0,mix(-3,3.4,p),0,'happy').walk(t,9)}],
 [.7,'street','day',[.7,3.9,8],[.4,4,7],[0,3.9,2],0,42,(t)=>{Wr.at(0,0,2,0,'smile').idle(t*1.5).arms(-.1,-2.7+sin(t*13)*.35,.1,.35)}]],
wren2:[[1,'class','rday',[1,4.6,13],[.4,4.6,11.4],[0,4,-2],0,52,(t,p,T)=>{sitAt(Wr,0,-1,'smile').idle(t).arms(-.9,-3+sin(t*9)*.12);sitAt(K1,-4.4,-1,'smile');sitAt(K2,4.4,-1,'smile');deskO[3].visible=deskO[4].visible=false}],
 [.95,'class','rday',[.6,4.6,5.6],[.2,4.7,4.9],[0,4.6,-1],0,48,(t,p,T)=>{const u=T-wAt('wren2',12);sitAt(Wr,0,-1,u>.3?'worry':'smile').idle(t).arms(-.9,-.9);if(u>.05)setPage(0,6.7,-.8,ez(cl((u-.05)/.18))*.8,sin(t*8)*.15,1)}]],
poof:[[1,'class','rday',[-1.4,4,10.5],[-1,4.2,9.4],[0,4,-1],0,56,(t,p,T)=>{deskO[3].visible=deskO[4].visible=false;sitAt(Wr,0,-1,'shock').arms(-2.6,-2.6,.3,.3);curse(Wr,t+.16,.2,6.7);sitAt(K1,-3.6,-1,'shock').arms(-2.5,-2.5,-.3,-.3);sitAt(K2,3.6,-1,'shock').arms(-2.5,-2.5,-.3,-.3)}]],
glow1:[[1,'bed','rnight',[2,4.6,3.6],[1,4.4,1.8],[-1.6,4.4,-7],0,50,(t,p,T)=>{crack(.12+.2*p,T);N.at(.9,0,-3.4,PI+.6,'shock').look(-.1);N.arms(0,-.6,.1,.5)}],
 [1.05,'bed','rnight',[-1.6,5.6,1.6],[-1.9,5.8,-1.6],[-1.9,5.7,-7.7],0,46,(t,p,T)=>{crack(.3+.7*ez(cl((T-wAt('glow1',8))/.9)),T)}]],
glow2:[[1,'bed','rnight',[-5.6,4.6,.4],[-5.1,4.7,-.6],[-.3,4.5,-5.9],0,52,(t,p,T)=>{crack(1,T);N.at(.35,0,-4.9,PI+.35,'shock').arms(mix(-.5,-1.85,ez(cl(p*1.6))),0,.05,.1);PV(-1.4,5.4,-5.6,8)}],
 [1.35,'void','void',[0,0,12],[0,.6,10],[0,.4,0],0,58,(t,p,T)=>{N.at(sin(t*3)*.7,-1.6,0,t*1.6-.7,'yell').arms(-2.6+sin(t*13)*.4,-2.6-sin(t*13)*.4,.7,.7);N.root.rotation.z=sin(t*3.2)*.5;N.lL.rotation.x=sin(t*11)*.6;N.lR.rotation.x=-sin(t*11)*.6;vp.forEach((g,i)=>{const a=i*2.4,r=4+(i%4)*1.1;g.position.set(cos(a)*r,((i*3.1+t*24)%44)-22,-4-(i%6)*3);g.rotation.set(t*2+i,t*1.4+i,i)});vo.r.forEach((r,i)=>{r.position.set(0,0,6-((i*7+63-t*26%7)%63));r.rotation.z=0});PV(0,2,5,5)}]],
tue1:[[1.5,'street','tue',[0,3.6,17],[0,5.4,13],[0,4.4,0],[0,5,-8],56,(t,p,T)=>{tueOn(T);N.at(0,0,7,PI,'shock').arms(-.2-2*cl(p*2),-.2-2*cl(p*2),.7,.7);N.root.position.y=Math.max(0,3-t*t*20);jump(Ma.at(-3.4,1.6,-2,.2,'happy').arms(-2.8,-2.8,.4,.4),T,4,3.4);jump(K1.at(-.6,0,-8,0,'happy').arms(-2.7,-2.7,.4,.4),T,8,.9);jump(Gd.at(1.6,0,-11,0,'happy').arms(-2.7,-2.7,.4,.4),T,8,.9,1);Wg.at(3.8,0,-4.6,0,'happy').arms(-1.6,-2.4+sin(T*9)*.4);hats[1].visible=gh.visible=true}],
 [.8,'street','tue',[.5,3.9,12.6],[.2,4,11.6],[0,3.9,6],0,44,(t,p,T)=>{tueOn(T);N.at(0,0,6,0,'happy').idle(t*2).look(-.05,sin(t*5)*.5);N.arms(-.4,-.4,.8,.8)}]],
tue2:[[1,'street','tue',[-2.2,2.4,9.4],[-2.6,2.8,8],[-3.4,6,-2],0,56,(t,p,T)=>{tueOn(T);const a=T*4.2;Ma.at(-3.4,1.6,-2,0,'happy').arms(-2.8+sin(T*9)*.3,-2.8-sin(T*9)*.3,.5,.5);Ma.root.position.y+=abs(sin(a))*3.4;Ma.lL.rotation.z=.4*abs(sin(a));Ma.lR.rotation.z=-.4*abs(sin(a))}],
 [1.1,'street','tue',[2.7,4.2,7.6],[3.3,4.2,5.6],[3.8,4.7,-3],0,52,(t,p,T)=>{tueOn(T);Wg.at(3.8,.5,-4.7,0,'happy').idle(t*2).arms(-1.7+sin(T*9)*.5,-1.7-sin(T*9)*.5,.35,.35);party.fly.forEach((f,i)=>{f.visible=true;const a=T*3.2+i*2.09;f.position.set(cos(a)*2,5.2+sin(a)*2.1-1.6+1.4,.9);f.rotation.z=a*2})}]],
tue3:[[1,'street','tue',[-1.4,2,14.4],[1.4,2,13.4],[0,4,2],0,56,(t,p,T)=>{tueOn(T);party.tr.visible;hats[0].visible=hats[1].visible=gh.visible=true;[[Wr,0,4,0],[K1,-2.3,2,1],[Gd,2.3,2,2]].forEach(([c,x,z,o])=>{jump(c.at(x,0,z,sin(T*4+o)*.4,'happy').arms(-2.8+sin(T*12+o)*.4,-2.8-sin(T*12+o)*.4,.4,.4),T,7,.8,o)});burst(0,7.4,1,(t%1),6)}],
 [1,'street','tue',[4,7,17],[-1,9,20],[0,4,0],[0,5,-4],56,(t,p,T)=>{tueOn(T);hats[0].visible=hats[1].visible=gh.visible=true;[[Wr,0,5,0],[K1,-1.8,7,1],[Gd,1.8,7,2]].forEach(([c,x,z,o])=>jump(c.at(x,0,z,o+T*2,'happy').arms(-2.8,-2.8,.4,.4),T,7,.8,o));jump(Ma.at(-3.4,1.6,-2,.2,'happy').arms(-2.8,-2.8,.4,.4),T,4,3.4);Wg.at(3.8,.5,-4.7,0,'happy').arms(-1.6,-2.4+sin(T*9)*.4)}]],
ask:[[1,'street','tue',[1.2,4,9.6],[.6,4,8.2],[0,3.9,2],0,44,(t,p,T)=>{tueOn(T);hats[0].visible=true;Wr.at(0,0,2,.1,'happy').idle(t*1.4).arms(-.7+sin(t*8)*.2,-.7-sin(t*8)*.2,.7,.7)}]],
quiet:[[1,'street','tue',[.9,4,7.6],[.4,4.05,5.8],[0,4.05,1],0,42,(t,p,T)=>{tueOn(T);hats[2].visible=true;N.at(0,0,1,0,'worry').look(.05,p<.5?.5:-.5);N.arms(0,0)}]],
conf:[[1.1,'class','rday',[-.4,5.8,10],[-.7,5.7,7.4],[-.8,5.2,-7.5],0,54,(t,p,T)=>{cls.b1.visible=false;cls.b2.visible=true;deskO.forEach(d=>d.visible=false);Te.at(-4.7,0,-5.9,.4,'smile').arms(-1.9+sin(t*6)*.15,-.1,.5,0)}],
 [1.25,'class','rday',[.8,4,5.6],[.3,4.1,4.4],[0,3.9,-1],0,46,(t,p,T)=>{cls.b1.visible=false;cls.b2.visible=true;const a=T-wAt('conf',11);sitAt(N,0,-1,a>0?'sad':'worry').look(a>0?-.22:.1);N.arms(-1.3,-1.3,-.3,-.3);const u=T-wAt('conf',14);if(u>0)setPage(0,6.6,-1.2,ez(cl(u/.2))*.85,sin(t*7)*.15,1)}],
 [.75,'class','rday',[-1.4,4.6,4.6],[-2,4.8,4],[-2.4,5.4,-5],0,54,(t,p,T)=>{cls.b1.visible=false;cls.b2.visible=true;deskO.forEach(d=>d.visible=false);Te.at(-2.4,0,-5,.15,'shock').arms(-2.6,-2.6,.3,.3);curse(Te,t+.1,.4,7)}]],
door:[[1,'street','tue',[.5,4.2,8.8],[.1,4.2,7.8],[-.35,4.1,1],0,44,(t,p,T)=>{tueOn(T);hats[2].visible=true;const k=sl(t,[.35,.65,.95],.13);Te.at(-1.5,0,-.7,.35,'smile');Te.root.visible=p>.12;Te.root.position.x=-1.45;Te.arms(0,-0);Te.aL.rotation.set(-1.25+.18*k,0,.28);N.at(.5,-.03*k,1.2,0,p>.35?'shock':'worry').look(0,p>.5?-.5:0)}],
 [1,'street','tue',[1,1.8,8.6],[.6,1.9,6.6],[0,5,0],0,54,(t,p,T)=>{tueOn(T);sheetN.visible=true;Te.at(0,0,0,0,'smile').arms(0,-1.5,.1,-.1);G1(0,4.6,-1.6,12,.5)}]],
pen:[[1,'street','tue',[.4,4.9,7.2],[.2,5.2,5.4],[0,5.4,0],0,44,(t,p,T)=>{tueOn(T);sheetN.visible=true;Te.at(0,0,0,0,p>.5?'yell':'happy').arms(-.2,-2.7+sin(t*10)*.12,.1,.35);sheetN.visible=false}],
 [.95,'street','tue',[2.6,3.6,14],[1.8,3.9,11],[0,3.6,3.4],0,52,(t,p,T)=>{tueOn(T);pd.visible=true;hats[2].visible=hats[0].visible=true;N.at(0,.07-mix(-3,0,ez(cl(t*5)))*-1*0,3,0,'shock').sit().arms(-1.2,-1.2,-.1,-.1);Te.at(-2.4,0,1.2,.4,'smile').arms(0,0);Wr.at(2.3,0,1.4,-.4,'shock').arms(-2.4,-2.4,-.3,-.3)}]],
end1:[[1,'street','tue',[-1.5,4.6,9.4],[-.6,4.5,8.2],[0,3.8,3.6],0,46,(t,p,T)=>{tueOn(T);pd.visible=true;pencil.visible=true;N.at(.3,.07,3,0,'worry').sit().arms(-1.1,-1.15+sin(t*20)*.06,-.1,-.1+sin(t*13)*.12);N.look(.18);Te.at(-1.25,0,.6,.15,'smile').arms(-.2,-.2,.1,.1);bubbles[0].visible=false}]],
end2:[[1,'street','tue',[.6,3.6,11],[.2,3.7,8.8],[0,3.6,2],0,46,(t,p,T)=>{tueOn(T);hats[2].visible=true;const k=ez(cl((T-wAt('end2',3)+.15)/.3));N.at(0,0,1,0,k>.5?'cry':'worry').arms(-1.5,-1.5,-.1,-.1);paperD.visible=true;paperD.position.set(0,mix(-1.4,1.05,k),2.6);paperD.scale.setScalar(.62)}],
 [.95,'street','tue',[0,3.4,15.5],[0,3.8,13.4],[0,4,3],0,54,(t,p,T)=>{tueOn(T);hats.forEach(h=>h.visible=true);gh.visible=true;N.at(0,0,4,0,'joycry').arms(-1.5,-1.5,-.1,-.1);paperD.visible=true;paperD.position.set(0,1.9,5.75);paperD.scale.setScalar(.72);jump(Wr.at(2.2,0,2,-.2,'happy').arms(-2.8,-2.8+sin(T*12)*.3,.4,.4),T,8,.6);jump(K1.at(-2.2,0,2,.2,'happy').arms(-2.8+sin(T*12)*.3,-2.8,.4,.4),T,8,.6,1);burst(0,8,1,t-.1,7)}]]};
const sl=(t,ts,d=.16)=>ts.reduce((a,x)=>Math.max(a,t>x&&t<x+d?1:0),0);
const G1=(x,y,z,s,o=1)=>{pgG.visible=true;pgG.position.set(x,y,z);pgG.scale.setScalar(s);pgG.material.opacity=o};
TM=await(await fetch('/'+new URLSearchParams(location.search).get('ep')+'/time.json')).json();await document.fonts.load('900 60px Poppins').catch(()=>0);
const list=[];TM.segs.forEach(([id,a],i)=>{const e=i+1<TM.segs.length?TM.segs[i+1][1]:TM.dur;const s=SH[id],w=s.reduce((q,x)=>q+x[0],0);let c=i?a:0;const span=e-c;s.forEach(x=>{const d=span*x[0]/w;list.push([c,c+d,x,id]);c+=d})});
window.shots=list.map(x=>[x[0],x[1],x[3]]);window.dur=TM.dur;
const KEY=/^(tuesday\??|poof|gone|missing|seven|wren|glowing|secret|best|quiet|test|never|teacher|pencils|d)$/i;
const out=document.getElementById('o'),g=out.getContext('2d');const vg=g.createRadialGradient(360,600,420,360,640,900);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,0,40,.5)');
window.frame=(T0,q=.92)=>{const s=list.find(x=>T0>=x[0]&&T0<x[1])||list.at(-1),[a,b,x]=s,t=T0-a,p=cl(t/(b-a));reset();
 const l=L[x[2]];sets[x[1]].visible=true;scene.background=l.bg;sun.color.set(l.s[0]);sun.intensity=l.s[1];hemi.color.set(l.h[0]);hemi.groundColor.set(l.h[1]);hemi.intensity=l.h[2];scene.fog.color.set(l.f);[scene.fog.near,scene.fog.far]=l.fog||[45,170];win.mat.color.set(l.w);nightWin.color.set(l.w);
 const ca=x[3],cb=x[4]||ca,la=x[5],lb=x[6]||la,e=1-Math.pow(1-p,1.7);cam.fov=x[7]*1.26;cam.position.set(...ca.map((v,i)=>mix(v,cb[i],e)));const lk=la.map((v,i)=>mix(v,lb[i],e));
 if(l.p){pt.color.set(l.p[0]);pt.intensity=l.p[1];pt.position.set(1,7,-2)}else pt.intensity=0;
 x[8](t,p,T0);
 const wide=x[1]=='street'?26:15;const k=sun.shadow.camera;k.left=k.bottom=-wide;k.right=k.top=wide;k.near=1;k.far=120;k.updateProjectionMatrix();sun.target.position.set(lk[0],Math.min(lk[1],14),lk[2]);sun.position.set(lk[0]+l.d[0]*1.6,Math.min(lk[1],14)+l.d[1]*1.6,lk[2]+l.d[2]*1.6);
 cam.updateProjectionMatrix();cam.lookAt(...lk);ren.render(scene,cam);
 g.filter='saturate(1.18) contrast(1.07)';g.drawImage(ren.domElement,0,0);g.filter='none';g.save();g.scale(W/720,H/1280);g.fillStyle=vg;g.fillRect(0,0,720,1280);
 const wd=TM.words,i=wd.findLastIndex(w=>T0>=w[1]-.02);if(i>=0&&T0<Math.min(wd[i][2]+.22,(wd[i+1]||[0,1e9])[1])){const z=1+.16*Math.pow(1-cl((T0-wd[i][1]+.02)/.1),2);const key=KEY.test(wd[i][0]);g.save();g.translate(360,880);g.scale(z,z);g.font=`900 ${key?82:70}px Poppins,sans-serif`;g.textAlign='center';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#000';g.strokeText(wd[i][0],0,0);g.fillStyle=/tuesday|poof/i.test(wd[i][0])?'#e79aff':key?'#ffe03a':'#fff';g.fillText(wd[i][0],0,0);g.restore()}g.restore();
 return out.toDataURL('image/jpeg',q)};window.ready=1;
