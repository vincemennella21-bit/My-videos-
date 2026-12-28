"""python3 film.py episodes/<slug> still 1.0 5.5 ...   -> sheet.jpg (look at it)
python3 film.py episodes/<slug> full out.mp4         -> finished video"""
import sys,os,glob,json,base64,subprocess,threading,time,http.server,functools
from playwright.sync_api import sync_playwright
ep,mode=sys.argv[1:3];root=os.path.dirname(os.path.abspath(__file__));os.chdir(root)
open('index.html','w').write(open('engine/head.html').read()+open(ep+'/scenes.js').read()+open('engine/tail.js').read())
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
def page(p,port):
    exe=next((e for e in('/usr/bin/google-chrome','/usr/bin/chromium') if os.path.exists(e)),None)
    b=p.chromium.launch(executable_path=exe,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']);g=b.new_page(viewport=dict(width=1080,height=1920))
    g.on('pageerror',lambda e:print('PAGE ERROR',e));g.goto(f'http://127.0.0.1:{port}/index.html');g.wait_for_function('window.ready',timeout=60000)
    return b,lambda t:base64.b64decode(g.evaluate("t=>{draw(t);return document.getElementById('o').toDataURL('image/jpeg',.93).slice(23)}",t))
if mode=='part':
    port,a,z,out=int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5]),sys.argv[6]
    with sync_playwright() as p:
        b,g=page(p,port);f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','22','-preset','veryfast',out+'.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(a,z):f.stdin.write(g(i/30))
        f.stdin.close();ok=f.wait()==0;b.close()
    ok and os.rename(out+'.tmp.mp4',out);sys.exit(0 if ok else 1)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start();port=srv.server_address[1]
if mode=='still':
    for f in glob.glob('still_*.jpg'):os.remove(f)
    with sync_playwright() as p:
        b,g=page(p,port)
        for a in sys.argv[3:]:open(f'still_{float(a):06.2f}.jpg','wb').write(g(float(a)))
        b.close()
    subprocess.run('montage still_*.jpg -tile 6x -geometry 330x+3+3 sheet.jpg',shell=True,check=True);print('sheet.jpg')
else:
    n=round(json.load(open('timing.json'))['dur']*30);h=n//2;s=time.time()
    for f in('a.mp4','b.mp4'):os.path.exists(f) and os.remove(f)
    ps=[subprocess.Popen([sys.executable,'film.py',ep,'part',str(port),str(x),str(y),o]) for x,y,o in((0,h,'a.mp4'),(h,n,'b.mp4'))]
    if any([q.wait() for q in ps]):sys.exit('render failed')
    open('l.txt','w').write('file a.mp4\nfile b.mp4\n')
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','l.txt','-i','final.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',sys.argv[3]],check=True)
    print('done',sys.argv[3],os.path.getsize(sys.argv[3])//10**6,'MB',round(time.time()-s),'s')
