import os;os.chdir(os.path.dirname(os.path.abspath(__file__)))
import numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
SR=48000;T=json.load(open('time.json'));N=int(T['dur']*SR)+SR;S={s:(a,b) for s,a,b in T['segs']};sh=[x[0] for x in json.load(open('shots.json'))]
rg=np.random.default_rng(3);fx=np.zeros(N);mu=np.zeros(N)
def put(b,t,x,g=1):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
tt=lambda d:np.arange(int(d*SR))/SR
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
nz=lambda d:rg.standard_normal(int(d*SR))
def whoosh(d=.3):t=tt(d);return bp(nz(d),500,3500)*np.sin(np.pi*t/d)**2
def pop():t=tt(.22);return np.sin(2*np.pi*(260*t+900*t*t))*np.exp(-t*16)
def ding(f=1318,d=1.1):t=tt(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*6))*np.exp(-t*4.5)
def knock():t=tt(.16);return np.sin(2*np.pi*150*t)*np.exp(-t*38)+bp(nz(.16),300,1500)*np.exp(-t*70)*.6
def scr():t=tt(.2);return bp(nz(.2),1500,6500)*np.sin(np.pi*t/.2)*(.55+.45*np.sin(2*np.pi*46*t))
def bark():
    t=tt(.19);f=520*np.exp(-t*4)+190;p=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(k*p)/k**.7 for k in range(1,9))+nz(.19)*.5
    return bp(x,350,2600)*np.minimum(1,t/.008)*np.exp(-t*13)
def thunder(d=2.6):t=tt(d);return lp(nz(d),170)*np.exp(-t*1.6)*5*np.minimum(1,t/.02)+bp(nz(d),400,3000)*np.exp(-t*14)*.6
def creak(d=.8):t=tt(d);f=170+90*np.sin(t*7);p=np.cumsum(f)/SR;return bp((p%1-.5)*(.5+.5*np.sin(2*np.pi*19*t)),400,2600)*np.sin(np.pi*t/d)
def boom():t=tt(1.2);return np.sin(2*np.pi*(38*t+18*(1-np.exp(-t*9))/3))*np.exp(-t*3.4)
def shimmer(d=2.2):return sum(np.pad(ding(f,1.4),(int(i*.07*SR),int((12-i)*.07*SR))) for i,f in enumerate([784,988,1175,1568,1976,2349,3136,2349,1976,3136,3951,4699]))*.35
for i in[7,16,21,23,28,38,44,54,64,70,72,75,77,85]:put(fx,sh[i]-.14,whoosh(),.35)
for i in[1,6,75]:put(fx,sh[i],pop(),.5);put(fx,sh[i]+.05,ding(),.18)
put(fx,sh[47]+.25,pop(),.5);put(fx,sh[25]+.55,pop(),.4);put(fx,sh[25]+.6,bark(),.45);put(fx,sh[25]+.85,bark(),.4)
for q in range(4):put(fx,sh[2]+.1+q*.16,knock(),.3)
put(fx,sh[4]+.55,whoosh(.35),.4);put(fx,sh[45]+.4,whoosh(.35),.4)
for q in(.35,.55):put(fx,sh[11]+q,knock(),.5)
for q in(.05,.25,.45,.8,1.0):put(fx,sh[13]+q,knock(),.8)
put(fx,sh[14],boom(),.6);put(fx,sh[18],creak(),.35);put(fx,sh[19],boom(),.6)
put(fx,sh[29]+.4,pop(),.5)
def three(t,g=.55,step=.32):
    for q in range(3):put(fx,t+q*step,scr(),g)
three(sh[33]+.05,.55,.3);three(S['bed'][1]+.12,.7,.33);three(sh[82]+.2,.45,.4);three(S['run3'][1]-.0,.35,.18)
put(fx,sh[34]+.45,thunder(),.6);put(fx,sh[35]+.3,thunder(),.45);put(fx,sh[36]+.2,thunder(),.5)
d=sh[38]-sh[34]+.4;t=tt(d);put(fx,sh[34],bp(nz(d),900,7000)*np.minimum(1,np.minimum(t/.3,(d-t)/.5)),.1)
put(fx,sh[43],bp(nz(2.2),300,900)*np.sin(np.pi*tt(2.2)/2.2)**2,.18)
for q in range(3):put(fx,sh[38]+.1+q*.26,knock(),.4)
put(fx,sh[50]+.9,boom(),.4);put(fx,S['bark'][1]+.1,bark(),.7);put(fx,S['bark'][1]+.38,bark(),.7)
put(fx,sh[63],creak(1),.4);put(fx,sh[63]+.35,shimmer(),.35);put(fx,sh[69],ding(1568,1.4),.25)
put(fx,sh[78]+.65,creak(.7),.35);put(fx,sh[79],shimmer(),.25);put(fx,sh[84]+.02,creak(.5),.35);put(fx,sh[85],shimmer(),.3);put(fx,sh[85]+.2,bark(),.35)
put(fx,sh[87]+.8,pop(),.55);put(fx,S['end2'][1]+.25,bark(),.7);put(fx,S['end2'][1]+.55,bark(),.7)
# music: original plucked bed following the story's mood
def pl(m,d=.9):f=440*2**((m-69)/12);t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*12))*np.exp(-t*4.2)*np.minimum(1,t/.004)
def pad(ch,d):t=tt(d);e=np.minimum(1,np.minimum(t/.5,(d-t)/.6));return lp(sum(np.sin(2*np.pi*440*2**((m-69)/12)*t+j)+np.sin(2*np.pi*440*2**((m-69)/12)*1.004*t) for j,m in enumerate(ch)),1400)*e
M7=[(48,55,60,64),(45,52,57,60),(41,53,57,60),(43,55,59,62)];MN=[(45,52,57,60),(41,53,57,60),(38,50,57,62),(40,52,56,59)]
sec=[(0,sh[13],'q'),(sh[13],sh[23],'d'),(sh[23],sh[34],'h'),(sh[34],sh[38],'d'),(sh[38],sh[63],'s'),(sh[63]+.3,sh[80],'h'),(sh[80],sh[84],'s'),(sh[84],T['dur'],'h')]
for a,b,k in sec:
    bt={'q':.27,'d':.36,'h':.25,'s':.42}[k];ch=M7 if k=='h' else MN;c=a;n=0
    while c<b-.05:
        C=ch[(n//8)%4]
        if n%8==0:put(mu,c,pad(C,min(bt*8+.5,b-c+.4)),{'q':.05,'d':.075,'h':.05,'s':.065}[k])
        if k!='d' or n%2==0:put(mu,c,pl(C[[0,2,3,1,2,3,1,2][n%8]]+(12 if k!='d' else 0)),{'q':.16,'d':.1,'h':.19,'s':.13}[k])
        if k in'qh' and n%4==0:put(mu,c,pl(C[0]-12 if C[0]>45 else C[0],.5),.22)
        if k in'qh' and n%2==1:put(mu,c,bp(nz(.05),5000,11000)*np.exp(-tt(.05)*70),.12)
        c+=bt;n+=1
v,_=sf.read('voice.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v/=np.abs(v).max()
e=lp(np.abs(v),6);duck=1-.5*np.clip(e/.12,0,1)
def sat(x):return np.tanh(x*1.6)/np.tanh(1.6)
mix=sat(v*.95)*.8+fx*.55*(1-.25*np.clip(e/.12,0,1))+mu*.27*duck
f=int(.35*SR);E=int(T['dur']*SR);mix=mix[:E];mix[-f:]*=np.linspace(1,0,f)
sf.write('mix.wav',np.tanh(mix),SR);print(np.sqrt((v**2).mean()),np.sqrt((fx**2).mean()),np.sqrt((mu**2).mean()))
