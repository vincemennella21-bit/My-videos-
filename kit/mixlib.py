"""Sound kit. An episode's sfx.py defines score(m) and calls these. m.t0('id') / m.t1('id') give line times."""
import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=24000;rng=np.random.default_rng(5)
def tt(d):return np.arange(int(d*SR))/SR
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def noise(n):return rng.normal(size=n)
class Mix:
    def __init__(s):
        T=json.load(open('timing.json'));s.D=T['dur'];s.L={l['id']:l for l in T['lines']};s.N=int(s.D*SR);s.X=np.arange(s.N)/SR
        v,_=sf.read('voice.wav');s.v=np.pad(v,(0,max(0,s.N-len(v))))[:s.N];s.fx=np.zeros(s.N+SR*6);s.mu=np.zeros(s.N+SR*6);s.bed=np.zeros(s.N)
    def t0(s,i):return s.L[i]['t0']
    def t1(s,i):return s.L[i]['t1']
    def add(s,b,t,a,g=1):
        i=max(0,int(t*SR))
        if i<s.N:a=a[:len(b)-i];b[i:i+len(a)]+=a*g
    def curve(s,pts):return np.interp(s.X,[p[0] for p in pts],[p[1] for p in pts])
    # beds: pts = [(time, level 0..1.5), ...]
    def wind(s,pts,g=.11):
        w=noise(s.N);X=s.X;s.bed+=(bp(w,90,420)*1.5*(1+.35*np.sin(X*1.7)+.2*np.sin(X*4.3))+bp(w,500,1300)*.55*(1+.8*np.sin(X*.9+1))+bp(w,30,90)*1.6)*s.curve(pts)*g
    def rain(s,pts,g=.025):s.bed+=bp(noise(s.N),2500,8000)*s.curve(pts)*g
    def siren(s,pts,g=.045):
        f=300+230*(.5-.5*np.cos(2*np.pi*s.X/5.2));p=2*np.pi*np.cumsum(f)/SR;s.bed+=bp((np.sin(p)+.3*np.sin(2*p))*s.curve(pts),250,1500)*g
    def crowd(s,pts,g=.05):
        for f in(300,520,900,1500):s.bed+=bp(noise(s.N),f*.8,f*1.2)*(1+.6*np.sin(s.X*(2+f/300)))*s.curve(pts)*g
    # one-shots
    def thunder(s,t,g=.5):x=tt(2.6);n=noise(len(x));s.add(s.fx,t,(bp(n,25,160)*2.2*np.exp(-x*1.6)+bp(n,200,3000)*np.exp(-x*9)*.6)*np.minimum(1,x*60),g)
    def knock(s,t,g=1):x=tt(.3);s.add(s.fx,t,np.sin(2*np.pi*(95*x+4*np.exp(-x*40)))*np.exp(-x*22)+bp(noise(len(x)),200,1200)*np.exp(-x*60)*.8,g)
    def bark(s,t,g=.6,p=1):
        x=tt(.2);ph=2*np.pi*np.cumsum((520*np.exp(-x*7)+210)*p)/SR;a=sum(np.sin(k*ph)/k for k in range(1,9))+noise(len(x))*.5;s.add(s.fx,t,bp(a,400,2200)*np.sin(np.pi*np.minimum(1,x/.2))**.5*np.exp(-x*7),g)
    def boom(s,t,g=.4):x=tt(1.8);s.add(s.fx,t,np.sin(2*np.pi*(38*x+5*(1-np.exp(-x*9))))*np.exp(-x*2.2)*np.minimum(1,x*200),g)
    def whoosh(s,t,d=.5,g=.4):x=tt(d);s.add(s.fx,t-d*.6,bp(noise(len(x)),400,5000)*np.sin(np.pi*x/d)**2,g)
    def riser(s,t,d=1.2,g=.5):x=tt(d);s.add(s.fx,t-d,bp(noise(len(x)),300,5000)*(x/d)**2.5,g)
    def pop(s,t,f=500,g=.35):x=tt(.12);s.add(s.fx,t,np.sin(2*np.pi*(f*x+f*3*x*x))*np.exp(-x*28),g)
    def zap(s,t,g=.5):x=tt(.35);s.add(s.fx,t,bp(noise(len(x)),1500,9000)*np.exp(-x*28)+.5*np.sin(2*np.pi*70*x)*np.exp(-x*14),g)
    def tick(s,t,g=.25):x=tt(.05);s.add(s.fx,t,bp(noise(len(x)),2000,6000)*np.exp(-x*120)+np.sin(2*np.pi*1900*x)*np.exp(-x*150),g)
    def bell(s,t,m=76,g=.2):x=tt(3);f=440*2**((m-69)/12);s.add(s.fx,t,sum(np.sin(2*np.pi*f*r*x)*np.exp(-x*d)*a for r,d,a in((1,1.2,1),(2.76,2,.6),(5.4,4,.35),(.5,.9,.5))),g)
    def buzz(s,t,g=.12):
        for r in(0,.62):x=tt(.42);s.add(s.fx,t+r,(np.sign(np.sin(2*np.pi*155*x))*.4+np.sin(2*np.pi*310*x)*.3)*np.minimum(1,x*80)*np.minimum(1,(.42-x)*40),g)
    def glass(s,t,g=.35):
        s.add(s.fx,t,bp(noise(int(.35*SR)),2500,10000)*np.exp(-tt(.35)*14),g)
        for _ in range(14):x=tt(.4);s.add(s.fx,t+rng.exponential(.09),np.sin(2*np.pi*rng.uniform(2200,6500)*x)*np.exp(-x*rng.uniform(12,28)),.09)
    def step(s,t,g=.25):x=tt(.12);s.add(s.fx,t,bp(noise(len(x)),120,900)*np.exp(-x*45),g)
    def growl(s,a,z,g=.075,f=75):x=tt(z-a);ph=2*np.pi*np.cumsum(f+6*np.sin(x*9))/SR;y=sum(np.sin(k*ph)/k**.7 for k in range(1,14))*(1+.7*np.sin(2*np.pi*24*x))*np.minimum(1,x*4)*np.minimum(1,(z-a-x)*6);s.add(s.fx,a,bp(y,90,900),g)
    def heart(s,a,z,g=.5,every=.8):
        while a<z:
            for d,k in((0,1),(.2,.7)):x=tt(.25);s.add(s.fx,a+d,np.sin(2*np.pi*(52*x+2*(1-np.exp(-x*30))))*np.exp(-x*13),g*k)
            a+=every
    # music (MIDI notes)
    def note(s,t,m,g=.1,d=3):x=tt(d);f=440*2**((m-69)/12);s.add(s.mu,t,sum(np.sin(2*np.pi*f*k*x*(1+.0004*k*k))*np.exp(-x*(1.1+.7*k))/k**1.4 for k in range(1,7))*np.minimum(1,x*300),g)
    def tune(s,t,ms,step=.6,g=.1):
        for k,m in enumerate(ms):
            if m:s.note(t+k*step,m,g)
    def pad(s,ms,a,z,g=.05):x=tt(z-a);s.add(s.mu,a,sum(np.sin(2*np.pi*440*2**((m-69+d)/12)*x+m)*.5 for m in ms for d in(-.06,.06))*np.minimum(1,x/.8)*np.minimum(1,(z-a-x)/.6),g)
    def groove(s,a,z,bpm=116,roots=(45,41,38,40),chords=((57,60,64),(57,60,65),(57,62,65),(56,59,64)),g=.2):
        """light comic beat"""
        b=60/bpm;k=0
        while a+k*b/2<z:
            t=a+k*b/2;i=(k//8)%len(roots)
            if k%4==0:x=tt(.3);f=440*2**((roots[i]-69)/12);s.add(s.mu,t,(np.sin(2*np.pi*f*x)+.4*np.sin(4*np.pi*f*x))*np.exp(-x*8),g*.6);x=tt(.16);s.add(s.mu,t,np.sin(2*np.pi*(50*x-6*np.exp(-x*30)))*np.exp(-x*18),g*.6)
            if k%4==2:x=tt(.09);s.add(s.mu,t,bp(noise(len(x)),1500,7000)*np.exp(-x*45),g*.3)
            if k%2:
                for n in chords[i]:s.note(t,n,g*.12,.25)
            k+=1
    def finish(s):
        env=np.clip(np.convolve(abs(s.v),np.ones(2400)/2400,'same')/.05,0,1);N=s.N
        rest=s.bed*(1-.62*env)+s.mu[:N]*.9*(1-.25*env)+s.fx[:N]*.55*(1-.45*env);y=s.v*1.2+rest;fd=int(.3*SR);y[-fd:]*=np.linspace(1,0,fd)
        r=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
        for i,l in s.L.items():
            a,b=int(l['t0']*SR),int(l['t1']*SR);d=r(s.v[a:b])-r(rest[a:b]);print(i,'voice over sound',round(d,1),'dB','<-- TOO LOUD, lower the sound here' if d<4 else '')
        sf.write('mix.wav',np.tanh(y*1.1)*.85,SR)
