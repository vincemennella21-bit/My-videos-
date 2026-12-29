import sys,os,json,re,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
EP=sys.argv[1].rstrip('/');HERE=os.path.dirname(os.path.abspath(__file__))
k=Kokoro(HERE+'/models/kt.onnx',HERE+'/models/voices-v1.0.bin')
k.has_timings=True
S=[l.split('|') for l in open(EP+'/script.txt').read().strip().split('\n')]
SR=24000;t=.12;out=[];segs=[];words=[]
for id,txt,p in S:
    slow=id.endswith('~')
    a,_,tm=k.create_timed(txt,voice='am_puck',speed=1.17 if not slow else 1.02,lang='en-us',sentence_pause=.09,clause_pause=.03)
    e=np.convolve(np.abs(a),np.ones(480)/480,'same');i=np.where(e>.006)[0];off=max(0,i[0]-240);a=a[off:i[-1]+900]
    sf.write('/tmp/x.wav',a,SR);subprocess.run('ffmpeg -v error -y -i /tmp/x.wav -af asetrate=24000*1.05,aresample=24000 /tmp/y.wav',shell=True,check=True)
    a,_=sf.read('/tmp/y.wav');d=len(a)/SR
    ws=txt.split();gr=[];cur=None
    for q in tm:
        if q.phoneme.isspace() or q.phoneme in '.,!?:;': cur=None if q.phoneme.isspace() else cur;continue
        if cur is None:cur=[q.start,q.end,''];gr.append(cur)
        cur[1]=q.end;cur[2]+=q.phoneme
    g2=[]
    for b,e_,ph in gr:
        if re.sub('[ˈˌ]','',ph) in('ɪnðə','ɔnðə','ʌvðə','ðɛɹɑːɹ','fɹʌmðɪ','duːnɑːt','wʌzɐ','ðɛɹwʌz','fɚɹə','hɐdbɪn','ˌaʊɾəv','aʊɾəv','təbi','ðɛɹwɜː','ðɛɹwɜːɹ'):h=(b+e_)/2;g2+=[(b,h),(h,e_)]
        else:g2.append((b,e_))
    gr=g2
    if len(gr)!=len(ws):print('MISMATCH',id,len(ws),len(gr),''.join(q.phoneme for q in tm))
    for x,(b,e_) in zip(ws,gr):
        f=lambda z:round(t+max(0,z-off/SR)/1.05,3)
        words.append([re.sub(r'[.,!:]','',x),f(b),f(e_)])
    segs.append([id.rstrip('~'),round(t,3),round(t+d,3)]);out.append((t,a));t+=d+float(p)
buf=np.zeros(int(t*SR)+10)
for s,a in out:i=int(s*SR);buf[i:i+len(a)]+=a
sf.write(EP+'/voice.wav',buf,SR);json.dump(dict(dur=round(t,3),segs=segs,words=words),open(EP+'/time.json','w'))
print(t);print(' '.join(f'{a}:{b}' for a,b,_ in segs))
