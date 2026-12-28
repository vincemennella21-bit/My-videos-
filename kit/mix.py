"""python3 mix.py episodes/<slug>  -> final.wav"""
import sys,subprocess,importlib.util
from mixlib import Mix
sp=importlib.util.spec_from_file_location('sfx',sys.argv[1]+'/sfx.py');mod=importlib.util.module_from_spec(sp);sp.loader.exec_module(mod)
m=Mix();mod.score(m);m.finish()
subprocess.run('ffmpeg -y -loglevel error -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000 -ac 2 final.wav',shell=True,check=True)
