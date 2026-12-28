def score(m):
    a,b=m.t0,m.t1
    G=a('e1')-.3;stop=a('h1')+.35
    m.wind([(0,.25),(a('b1')-.2,.25),(a('b1')-.1,.04),(a('d1')-.45,.04),(a('d1')-.3,.35),(a('d2')+1.6,.3),(a('e1'),.05),(stop,.05),(stop+.3,.3),(a('i2')-.2,.1),(a('j1'),.2),(a('k1'),.12),(a('l1')-.3,.04),(a('z1')-.4,.04),(a('z1')-.2,.3),(m.D,.2)])
    # midnight bells, shadow peels off the floor
    m.bell(0,57,.16);m.bell(1.9,57,.08)
    m.riser(1.35,.7,.35);m.pop(1.45,320,.5);m.whoosh(1.3,.5,.3)
    for i in range(3):m.pop(a('a2')+.05+i*.14,300+i*90,.4)
    t=a('a2')+.6
    while t<b('a2')+.35:m.step(t,.25);t+=.13
    m.pad([45,52,57,60],0,a('b1')-.1,.045)
    # tiptoe home
    m.tune(a('b1')-.1,[64,0,67,0,71,0],.2,.07)
    m.whoosh(a('b1')+1.1,.4,.3);m.pop(a('b1')+1.25,260,.3)
    m.groove(a('b2')-.1,a('c1')-.3,120,g=.11)
    for i in range(5):m.step(a('c1')-.1+i*.26,.14)
    c=a('c1')+1.45;m.pop(c,700,.35)
    for i in range(6):m.note(c+.05+i*.06,79+i*2,.05,.8)
    for i in range(3):m.pop(b('c1')+.05+i*.09,900,.16)
    # follow
    m.pad([45,52,57,62],a('d1')-.4,G,.05)
    t=a('d1')-.3
    while t<b('d2')+.1:m.step(t,.18);t+=.36
    m.tune(a('d1')-.2,[69,72,76,0,69,72,77,0,69],.42,.055)
    # dance party
    m.groove(G,stop,120,g=.24)
    t=G;k=0
    S=[81,0,84,81,88,0,86,84,81,0,79,81,76,0,79,0]
    while t<stop-.1:
        n=S[k%16]
        if n:m.note(t,n,.045,.4)
        if k%2==0:m.tick(t,.07)
        t+=.25;k+=1
    m.crowd([(G,.0),(G+.4,.5),(stop,.5),(stop+.05,0),(m.D,0)],.035)
    for i in range(3):m.whoosh(a('f1')+.3+i*.45,.35,.18)
    m.whoosh(a('g1')+1.0,.5,.25)
    # music stops
    m.zap(stop,.45);m.boom(stop+.05,.35)
    m.heart(stop+.8,a('i1')+.2,.4,.75)
    m.bell(a('i1')+.6,84,.1);m.pad([48,55,60,64],a('i1')-.1,a('i2'),.045)
    m.groove(a('i2')-.1,a('j1')-.5,120,g=.24)
    m.tune(a('i2')-.1,[81,84,88,86,84,88,91,88,84],.25,.05)
    # sunrise
    m.pad([53,57,60,64],a('j1')-.4,a('k1')-.1,.06);m.riser(a('j1')+.9,1.2,.2)
    t=a('j1')+.15
    while t<b('j1')+.4:m.step(t,.22);t+=.09
    m.heart(a("j2")+.2,a("k1")-.7,.35,.7)
    k=a('k1')+.12;m.whoosh(k+.05,.35,.25);m.boom(b("k1")+.05,.45);m.knock(b("k1")+.05,.4)
    m.pad([44,50,53],b("k1")+.05,a('l1')-.1,.06)
    # cheerful day with a wrong note
    m.tune(a('l1')-.1,[72,76,79,76,72,75,78,75,72,0,71],.33,.055);m.pad([45,51,57],a('l1')+1.8,a('z1')-.2,.05)
    # midnight again
    m.bell(a('z1')-.25,57,.16);m.bell(a('z1')+1.5,57,.08);m.pad([45,52,57,60],a('z1')-.2,a('z2'),.05)
    m.riser(a('z2')+.15,.8,.2);m.pop(a('z2')+.55,340,.4)
    e=b('z2')+.1;m.pop(e,800,.4);m.groove(e,m.D-.2,120,g=.22);m.tune(e,[81,84,88,93],.16,.07)
