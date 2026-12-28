import sys,base64,subprocess,time,threading,http.server,functools
from playwright.sync_api import sync_playwright
import os
K=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(K);EP=sys.argv[1].rstrip('/');mode=sys.argv[2];sys.argv=sys.argv[1:]
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k):super().__init__(*a,directory=K,**k)
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport=dict(width=1080,height=1920));pg.on('console',lambda m:print('C',m.text[:300]) if m.type=='error' else 0);pg.on('pageerror',lambda e:print('E',e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/avatar/index.html?ep={EP}');pg.wait_for_function('window.ready',timeout=60000)
    get=lambda t,q:base64.b64decode(pg.evaluate('([t,q])=>frame(t,q)',[t,q])[23:])
    if mode=='sheet':
        os.makedirs(EP+'/st',exist_ok=True)
        s=pg.evaluate('shots');import json;json.dump(s,open(EP+'/shots.json','w'));print(len(s),'shots');t0=time.time();sel=[int(x) for x in sys.argv[2:]] or range(len(s))
        for i in sel:
            a,e,n=s[i];open(f'{EP}/st/{i:03d}.jpg','wb').write(get(a+(e-a)*.62,.85))
        print('per frame',(time.time()-t0)/len(sel))
    else:
        a,e,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(f'ffmpeg -v error -y -f image2pipe -c:v mjpeg -framerate 30 -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p {EP}/tmp_{o}.mp4',shell=True,stdin=subprocess.PIPE)
        for i in range(a,e):f.stdin.write(get(i/30,.92))
        f.stdin.close()
        if f.wait()==0:subprocess.run(['mv',f'{EP}/tmp_{o}.mp4',f'{EP}/{o}.mp4'])
    b.close()
