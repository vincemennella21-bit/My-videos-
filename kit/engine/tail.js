
// ---- engine tail: camera feel, bloom, vignette, rain, white flashes, captions, fade out
window.cuts=shots.map(s=>s[0]);window.DUR=TM.dur;
const opt=(f,d)=>{try{return f()}catch(e){return d}};
const _before=opt(()=>before,()=>{}),_rain=opt(()=>rainOn,()=>0),_wh=opt(()=>whites,[]);
const bc=document.createElement('canvas');bc.width=270;bc.height=480;const bx=bc.getContext('2d');const vg=o.createRadialGradient(W/2,H*.47,H*.24,W/2,H*.47,H*.64);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.72)');
function rain(t,k=1){o.save();o.strokeStyle='rgba(190,205,255,.26)';o.lineWidth=2.5;o.beginPath();for(let i=0;i<110*k;i++){const v=2300+(i%7)*170,x=((i*197.3+t*520)%(W+300))-150,y=((i*431.7+t*v)%(H+300))-150;o.moveTo(x,y);o.lineTo(x+18,y+62+(i%5)*12)}o.stroke();o.restore()}
window.draw=t=>{q=[];shake=0;_before(t);const i=shots.findLastIndex(x=>t>=x[0]);const s=shots[i][1](t);
 const hh=.012+shake;cam.position.x+=Math.sin(t*2.1)*.02+Math.sin(t*61)*hh*(shake?1:0);cam.position.y+=Math.sin(t*1.7+1)*.02+Math.sin(t*53+2)*hh*(shake?1:0);cam.rotation.z+=Math.sin(t*1.3)*.006+Math.sin(t*47)*shake*.12;cam.updateMatrixWorld();
 R.render(s,cam);o.globalCompositeOperation='source-over';o.drawImage(R.domElement,0,0);
 bx.filter='brightness(.95) contrast(2.3) blur(7px)';bx.drawImage(R.domElement,0,0,270,480);bx.filter='none';o.globalCompositeOperation='screen';o.globalAlpha=.5;o.drawImage(bc,0,0,W,H);o.globalAlpha=1;o.globalCompositeOperation='source-over';
 const rk=_rain(s,i);if(rk)rain(t,rk);o.fillStyle=vg;o.fillRect(0,0,W,H);
 for(const w of _wh){const f=1-Math.min(1,Math.abs(t-w)/.35);if(f>0){o.fillStyle=`rgba(235,240,255,${f*f*(3-2*f)})`;o.fillRect(0,0,W,H)}}
 q.forEach(f=>f());caption(t);if(t>TM.dur-.45){o.fillStyle=`rgba(0,0,0,${cl((t-TM.dur+.45)/.35)})`;o.fillRect(0,0,W,H)}return 1};
window.ready=1;
</script>
