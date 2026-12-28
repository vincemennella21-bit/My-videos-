"""python3 voice.py episodes/<slug>  -> timing.json + voice.wav
script line = [id, who, kokoro voice, speed, pitch, gap before (s), text]"""
import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
ep=sys.argv[1];S=json.load(open(ep+'/script.json'));k=Kokoro('k.onnx','v.bin');SR=24000;t=0;out=[];parts=[]
for id,who,v,sp,p,gap,tx in S['lines']:
    a,_=k.create(tx,voice=v,speed=sp/p,lang='en-gb' if v[0]=='b' else 'en-us')
    nz=np.where(abs(a)>.012)[0];a=a[max(0,nz[0]-400):nz[-1]+1200]
    if p!=1:a=np.interp(np.arange(0,len(a)-1,p),np.arange(len(a)),a)
    a=np.clip(a/np.sqrt(np.mean(a[abs(a)>.02]**2))*.13,-.95,.95);t+=gap;parts.append((t,a));h=SR//30
    out.append(dict(id=id,who=who,text=tx,t0=round(t,3),t1=round(t+len(a)/SR,3),env=[round(min(1,float(np.sqrt(np.mean(a[j:j+h]**2)))/.2),2) for j in range(0,len(a),h)]))
    print(id,round(t,2),round(t+len(a)/SR,2),tx);t+=len(a)/SR
D=round(t+S.get('end',1.2),2);b=np.zeros(int(D*SR)+SR)
for t0,a in parts:i=int(t0*SR);b[i:i+len(a)]+=a
sf.write('voice.wav',b[:int(D*SR)],SR);json.dump(dict(dur=D,key=S.get('key',[]),colors=S.get('colors',{}),lines=out),open('timing.json','w'));print('duration',D)
