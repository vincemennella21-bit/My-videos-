def score(m):
    a,b=m.t0,m.t1
    m.wind([(0,.22),(a('c1')-.2,.22),(a('c1')-.1,.05),(a('d1')-.5,.05),(a('d1')-.3,.3),(a('g2'),.25),(a('h1'),.08),(a('i1'),.3),(a('j1'),.05),(m.D,.05)])
    for i in range(6):                       # doors slam, bolts click down the street
        for k in(0,.1):m.knock(.6+i*.24+k,.7 if k==0 else .4);m.tick(.72+i*.24+k,.3)
    m.bell(0,64,.12);m.riser(a('b1')+1.0,1.0,.2)
    for i in range(10):m.note(a('b1')-.1+i*.13,[72,76,79,84,88][i%5],.045,1)
    for i in range(3):m.tick(a('c1')+.45+i*.28,.6);m.pop(a('c1')+.45+i*.28,300,.25)
    for i in range(10):m.tick(a('c2')+.1+i*.095,.5);m.pop(a('c2')+.1+i*.095,300+i*45,.2)
    c=a('c3')+.62;m.knock(c+.12,1);m.tick(c+.27,.6);m.pop(c+.27,320,.3);m.bark(c+.55,.4,1.3)
    m.groove(a('c1')-.1,a('d1')-.55,124,g=.13)
    t=a('d1')-.4
    while t<b('d1')+.2:m.step(t,.22);t+=.44
    for i in range(3):m.knock(b('f1')+.06+i*.24,.9)
    for i in range(6):m.pop(a('f2')+.15+i*.17,220-i*15,.3)
    t=a('g1')-.1
    while t<b('g1')+.2:m.step(t,.22);t+=.34
    m.boom(b('g2')-.35,.3);s=b('h1')+.12;m.step(s,.5);m.bell(s,84,.28);m.boom(s+.05,.35)
    m.pad([45,52,57],a('d1')-.4,a('h1'),.05);m.pad([41,48,57,60],a('h2')-.2,a('j1')+.2,.05)
    m.tune(a('h3'),[69,67,64,60,0,64],.7,.08)
    c=a('j1')+1.0;m.tick(c-.05,.6);m.knock(c-.02,.3)
    m.pad([48,55,64,67],c+.2,m.D,.05);m.tune(c+.3,[72,76,79,84,83,79,76,79,81,84,79,76,77,81,84,88,84],.56,.075)
    t=a('z1')-.2
    while t<b('z1'):m.step(t,.15);t+=.4
    for i in range(6):m.pop(a('z1')+.5+i*.24,420+i*50,.16)
    m.bell(a('z2')+.1,84,.12)
