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
# the truck's own chime tune (original melody)
CH=[76,79,83,81,0,78,81,86,83,0,79,76,74,78,76,0]
def chime(a,z,g,st=.21,dt=0):
    k=0
    while a+k*st<z:
        n=CH[k%16]
        if n:put(fx,a+k*st,box1(n+dt+.12*np.sin(k*1.3)),g)
        k+=1
def eng(a,z,g):t=tt(z-a);x=lp(np.sign(np.sin(2*np.pi*43*t+.6*np.sin(2*np.pi*3*t)))+nz(z-a)*.4,190)*np.minimum(1,t/.3)*np.minimum(1,(z-a-t)/.3);put(fx,a,x,g)
put(fx,.01,shimmer(),.28);chime(.05,sh[2]+3.4,.17);chime(sh[5],sh[8],.13);chime(sh[25],sh[27],.17);chime(sh[28]+.1,T['dur'],.17,.18)
eng(0,sh[1],.16);eng(sh[2],sh[4],.09);eng(sh[25],sh[27],.14);eng(sh[28],T['dur'],.14)
for i in[1,2,3,4,5,6,8,10,11,12,16,18,19,20,21,24,25,27]:put(fx,sh[i]-.14,whoosh(),.28)
for q in range(3):put(fx,sh[1]+.05+q*.32,ding(1760,.25),.2)
put(fx,w('curt',2),scr(),.4);put(fx,w('curt',2)+.12,whoosh(.35),.5);put(fx,w('hook2',10),boom(),.35)
for i in(6,7):
    for q in range(5):put(fx,sh[i]+.1+q*.22,knock(),.12)
put(fx,w('win1',2)-.1,creak(.45),.3);put(fx,w('win1',2)+.35,ding(1568,.7),.25);put(fx,sh[9],creak(1.2),.07)
for n,f in((6,880),(8,1108),(11,1318)):put(fx,w('menu',n)-.12,whoosh(.25),.4);put(fx,w('menu',n),pop(),.4)
for q in range(5):put(fx,w('menu',8)+.1+q*.09,ding(2300,.14),.13)
for q in(.02,.2,.34):put(fx,w('menu',12)+q,cluck(),.3)
put(fx,w('lick',4),pop(),.45);put(fx,sh[13]-.4,whoosh(.55),.6);put(fx,sh[13],boom(),.45);put(fx,sh[13]+.05,squawk(),.26);put(fx,sh[14]+.3,squawk(.45),.3)
q=sh[13]+.1
while q<sh[15]-.1:put(fx,q,stomp(),.34);put(fx,q+.07,cluck(1.1),.1);q+=.286
put(fx,sh[15],pop(),.4);put(fx,w('real1',9),boom(),.65);put(fx,w('real1',9)+.03,creak(.8),.22)
for i in(17,18,19):put(fx,sh[i]+.1,shimmer(),.2)
put(fx,sh[19]+.3,pop(),.4);put(fx,sh[19]+.75,pop(),.4)
put(fx,sh[23]+.45,ding(1318,.8),.25);put(fx,sh[24]+.1,shimmer(),.16)
put(fx,sh[26]+.1,shimmer(),.2);put(fx,sh[27]+.1,knock(),.2)
D=w('end2',7)
put(fx,sh[28]+.1,squawk(),.3);put(fx,D+.35,squawk(.6),.5)
q=sh[28]+.2
while q<T['dur']-.1:put(fx,q,stomp(),.32);put(fx,q+.07,cluck(1.1),.16);q+=.286
# music: original plucked bed following the story's mood
def pl(m,d=.9):f=440*2**((m-69)/12);t=tt(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*7)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*12))*np.exp(-t*4.2)*np.minimum(1,t/.004)
def pad(ch,d):t=tt(d);e=np.minimum(1,np.minimum(t/.5,(d-t)/.6));return lp(sum(np.sin(2*np.pi*440*2**((m-69)/12)*t+j)+np.sin(2*np.pi*440*2**((m-69)/12)*1.004*t) for j,m in enumerate(ch)),1400)*e
M7=[(48,55,60,64),(45,52,57,60),(41,53,57,60),(43,55,59,62)];MN=[(45,52,57,60),(41,53,57,60),(38,50,57,62),(40,52,56,59)]
sec=[(0,sh[4],'d'),(sh[4],sh[8],'s'),(sh[8],sh[11],'d'),(sh[11],sh[13],'q'),(sh[13],sh[15],'h'),(sh[15],sh[17],'d'),(sh[17],sh[21],'s'),(sh[21],sh[23],'s'),(sh[23],sh[27],'h'),(sh[27],T['dur'],'q')]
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

rest=(mix/1.0-np.pad(sat(v*.95)*.8,(0,0))[:E]);db=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9);vv=sat(v*.95)*.8
for i,(a,b) in S.items():
    a,b=int(a*SR),int(b*SR);d=db(vv[a:b])-db(rest[a:b]);print(i,round(d,1),'TOO LOUD' if d<4 else '')
