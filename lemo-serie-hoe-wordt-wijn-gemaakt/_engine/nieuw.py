# zet een filmmap klaar: python3 _engine/nieuw.py <map> "<titel>"
import sys,os,shutil
for m,t in [a.split('=',1) for a in sys.argv[1:]]:
    os.makedirs(m+'/out',exist_ok=True); os.makedirs(m+'/tools',exist_ok=True)
    if not os.path.isdir(m+'/fonts'): shutil.copytree('pilot-wit-van-rood/fonts',m+'/fonts')
    h=open('film-07-sherry/index.html').read().replace('Welke sherry is zoet',t); open(m+'/index.html','w').write(h)
    shutil.copy('_engine/engine.js',m+'/engine.js')
