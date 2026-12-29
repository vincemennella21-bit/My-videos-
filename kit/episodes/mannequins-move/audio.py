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
TM=T
def w(id,n):
    a,b=S[id];q=[x for x in TM['words'] if a-.03<=x[1]<b];return q[n][1]
def up(d=.45):t=tt(d);return np.sin(2*np.pi*(300*t+900*t**2))*np.sin(np.pi*t/d)*.5+bp(nz(d),800,5000)*(t/d)**2
def poof(t):put(fx,t-.28,up(),.45);put(fx,t,boom(),.55);put(fx,t,whoosh(.4),.6);put(fx,t+.04,shimmer(),.3)
def boing():t=tt(.4);return np.sin(2*np.pi*(180*t+30*np.sin(2*np.pi*9*t)/9*4+220*t*t))*np.exp(-t*7)
def cheer(d=1.6):t=tt(d);return sum(bp(nz(d),f*.9,f*1.1)*(.6+.4*np.sin(2*np.pi*(3+k)*t+k)) for k,f in enumerate([700,1100,1500,2200]))*np.sin(np.pi*t/d)
def cluck(p=1):
    t=tt(.13);f=(620+500*np.sin(np.pi*t/.13))*p;q=2*np.pi*np.cumsum(f)/SR;return bp(sum(np.sin(k*q)/k for k in range(1,7))+nz(.13)*.25,500,3800)*np.sin(np.pi*t/.13)**.7
def squawk(d=.55):
    t=tt(d);f=700+620*np.sin(np.pi*t/d)+60*np.sin(2*np.pi*31*t);q=2*np.pi*np.cumsum(f)/SR;return bp(sum(np.sin(k*q)/k**.8 for k in range(1,8))+nz(d)*.5,600,4200)*np.sin(np.pi*t/d)**.5
def stomp():t=tt(.3);return np.sin(2*np.pi*(58*t+3*(1-np.exp(-t*30))))*np.exp(-t*14)
def box1(m,d=1.6):f=440*2**((m-69)/12);t=tt(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*9)+.2*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*18))*np.exp(-t*3.6)
def eng(a,z,g):t=tt(z-a);x=lp(np.sign(np.sin(2*np.pi*43*t+.6*np.sin(2*np.pi*3*t)))+nz(z-a)*.4,190)*np.minimum(1,t/.3)*np.minimum(1,(z-a-t)/.3);put(fx,a,x,g)
def crunch():t=tt(.22);return bp(nz(.22),900,7000)*np.exp(-t*16)*(.6+.4*np.sign(np.sin(2*np.pi*70*t)))
def munch():return np.concatenate([crunch(),np.zeros(int(.05*SR)),crunch()*.6])
def rumble(d=.8):t=tt(d);return np.sin(2*np.pi*np.cumsum(70+26*np.sin(t*21))/SR)*np.sin(np.pi*t/d)*(.6+.4*np.sin(t*60))
def haha():
    x=np.zeros(int(1.1*SR))
    for k in range(5):
        for v,f in enumerate((300,390,250)):
            t=tt(.13);p=2*np.pi*np.cumsum((f*(1.25-k*.06))*np.exp(-t*2))/SR;y=bp(sum(np.sin(j*p)/j for j in range(1,8)),400,2600)*np.sin(np.pi*t/.13);i=int((k*.2+v*.03)*SR);x[i:i+len(y)]+=y*.5
    return x
def wind(a,z,g):t=tt(z-a);n=nz(z-a);put(fx,a,(bp(n,200,700)*(1+.6*np.sin(t*2.1))+bp(n,900,1700)*.4*(1+np.sin(t*1.3)))*np.minimum(1,t/.4)*np.minimum(1,(z-a-t)/.4),g)
I={}
for i,x in enumerate(json.load(open('shots.json'))):I.setdefault(x[2],[]).append(i)
def A(k,n=0):return sh[I[k][n]]
def clang():t=tt(1.8);return sum(np.sin(2*np.pi*f*t+k)*np.exp(-t*(3+k*1.3)) for k,f in enumerate([212,397,583,911,1290,1873]))*.45+bp(nz(1.8),600,6000)*np.exp(-t*22)
def clack(p=1):t=tt(.07);return (np.sin(2*np.pi*1250*p*t)+.6*np.sin(2*np.pi*2300*p*t))*np.exp(-t*75)+bp(nz(.07),1200,6000)*np.exp(-t*90)*.6
def blinkS():t=tt(.24);return np.sin(2*np.pi*(150*t-140*t*t))*np.exp(-t*13)+bp(nz(.24),300,1600)*np.exp(-t*24)*.5
def hum(a,z,g):t=tt(z-a);put(fx,a,lp(sum(np.sin(2*np.pi*f*t)/(i+1) for i,f in enumerate([60,120,180,300])),500)*(.8+.2*np.sin(t*11))*np.minimum(1,t/.4)*np.minimum(1,(z-a-t)/.2),g)
def bird(p=1):t=tt(.16);return np.sin(2*np.pi*np.cumsum(2700*p+900*np.sin(t*70))/SR)*np.sin(np.pi*t/.16)**2
def blink(t,n=5):
    put(fx,t-.05,blinkS(),.65)
    for q in range(n):put(fx,t+.05+q*.028,clack(.85+.09*(q*7%5)),.3)
put(fx,.01,shimmer(),.35);hum(0,A('rule'),.12)
blink(w('hook1',8)+.12);blink(w('hook2',1)+.1);blink(w('hook2',6)+.08,8);put(fx,w('hook2',6)+.14,boom(),.45)
for i in (3,4,5,6,7,8):put(fx,sh[i]-.14,whoosh(),.24)
for q in range(7):put(fx,A('rule')+.2+q*.93,bird(.9+.1*(q%3)),.05)
put(fx,w('shift',5)-.05,boing(),.28);put(fx,w('shift',6),pop(),.35);put(fx,w('shift',8)-.05,boing(),.28);put(fx,w('shift',9),pop(),.35)
put(fx,A('lids')+.15,scr(),.3);put(fx,A('lids')+.5,scr(),.3);put(fx,w('lids',4),boing(),.2)
for q in range(6):put(fx,A('me1')+.1+q*.42,stomp(),.18)
wind(A('me1',1)-.2,A('b1'),.13);put(fx,w('me1',12),pop(),.2)
for k in ('b1','b2','b3'):blink(S[k][0],7);put(fx,S[k][0]+.05,boom(),.5)
put(fx,A('circ'),whoosh(.6),.35);put(fx,w('circ',11),boom(),.3)
blink(S['point'][0],7);put(fx,S['point'][0]+.5,ding(988,1.2),.18)
a1,b1=w('count',2),w('count',4)
for q in range(6):put(fx,a1+(b1-a1)*q/5,ding(1046*2**(q/12*1.6),.35),.16)
put(fx,w('count',10),boom(),.6);put(fx,w('count',10),ding(311,1.2),.3)
hum(A('count',1),A('shut',1),.2)
for q in range(3):put(fx,w('open',3)-.45+q*.13,clack(1.6),.3)
put(fx,w('open',3),creak(.9),.33);put(fx,w('open',3),boom(),.38)
blink(w('rule2',6)+.1);put(fx,A('rule2',1),creak(1),.28)
for q in range(5):put(fx,A('rule2',2)+.1+q*.39,stomp(),.42);put(fx,A('rule2',2)+.1+q*.39,clang()[:9000]*np.linspace(1,0,9000),.07)
put(fx,A('shut'),creak(.9),.35);put(fx,w('shut',6)-.15,blinkS(),.7)
q=A('shut',1);n=0
while q<A('clang')-.06:put(fx,q,clack(.7+.1*(n*5%4)),.42);q+=.062+.02*rg.random();n+=1
put(fx,S['clang'][0]-.02,clang(),.42);put(fx,S['clang'][0]-.02,boom(),.38)
put(fx,S['after'][0]-.1,blinkS(),.5);a1,b1=w('after',3),w('after',6)
for q in range(6):put(fx,a1+(b1-a1)*q/5,ding(1046*2**(q/12*1.6),.35),.16)
put(fx,A('after',1),whoosh(),.3);put(fx,w('after',14),ding(1568,1.2),.3);put(fx,w('after',14),pop(),.3)
put(fx,A('end1'),whoosh(),.24);blink(w('end1',9)+.12,8)
hum(A('end2')+.4,T['dur'],.24);put(fx,A('end2')+.9,creak(1),.3);put(fx,A('end2',1),creak(.9),.35);put(fx,w('end2',8)+.1,boom(),.6);put(fx,w('end2',8)+.5,creak(1.1),.35)
# music: original plucked bed following the story's mood
def pl(m,d=.9):f=440*2**((m-69)/12);t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*12))*np.exp(-t*4.2)*np.minimum(1,t/.004)
def pad(ch,d):t=tt(d);e=np.minimum(1,np.minimum(t/.5,(d-t)/.6));return lp(sum(np.sin(2*np.pi*440*2**((m-69)/12)*t+j)+np.sin(2*np.pi*440*2**((m-69)/12)*1.004*t) for j,m in enumerate(ch)),1400)*e
M7=[(48,55,60,64),(45,52,57,60),(41,53,57,60),(43,55,59,62)];MN=[(45,52,57,60),(41,53,57,60),(38,50,57,62),(40,52,56,59)]
sec=[(0,A('rule'),'d'),(A('rule'),A('me1'),'q'),(A('me1'),A('b1'),'s'),(A('b1'),A('circ'),'d'),(A('circ'),A('count',1),'s'),(A('count',1),A('shut',1),'d'),(A('shut',1),A('clang'),'h'),(A('after'),A('end2'),'q'),(A('end2'),T['dur'],'d')]
for a,b,k in sec:
    bt={'q':.27,'d':.36,'h':.25,'s':.42}[k];ch=M7 if k in 'hq' else MN;c=a;n=0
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

rest=(mix/1.0-np.pad(sat(v*.95)*.8,(0,0))[:E]);db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);vv=sat(v*.95)*.8
for i,(a,b) in S.items():
    a,b=int(a*SR),int(b*SR);d=db(vv[a:b])-db(rest[a:b]);print(i,round(d,1),'TOO LOUD' if d<4 else '')
