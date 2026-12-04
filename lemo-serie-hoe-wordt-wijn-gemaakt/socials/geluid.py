import subprocess,glob,re,json,concurrent.futures as cf
def m(f):
    e=subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",f,"-vn","-af","ebur128=peak=true,silencedetect=n=-50dB:d=0.7,astats=measure_perchannel=none","-f","null","-"],capture_output=True,text=True).stderr
    s=e[e.rfind("Summary:"):]
    g=lambda p,t=e:(re.findall(p,t) or ["?"])[-1]
    dur=g(r"Duration: (\S+),")
    return dict(f=f.split("/")[-1],I=g(r"I:\s+(-?[\d.]+) LUFS",s),LRA=g(r"LRA:\s+([\d.]+)",s),TP=g(r"Peak:\s+(-?[\d.]+) dBFS",s),flat=g(r"Flat factor: ([\d.]+)"),sil=re.findall(r"silence_start: ([\d.]+)",e),dur=dur)
F=sorted(x for x in glob.glob("*/*-nl.mp4")+glob.glob("*/*-en.mp4")+glob.glob("*/*-ig.mp4") if "/out/" not in x)
with cf.ThreadPoolExecutor(3) as p: R=list(p.map(m,F))
json.dump(R,open("socials/geluid.json","w"),indent=1)
fl=lambda r,k:float(r[k]) if r[k] not in("?",) else 99
print(len(R),"bestanden","I",min(fl(r,"I") for r in R),max(fl(r,"I") for r in R),"TP max",max(fl(r,"TP") for r in R),"LRA",min(fl(r,"LRA") for r in R),max(fl(r,"LRA") for r in R),"dur",min(r["dur"] for r in R),max(r["dur"] for r in R))
for r in R:
    if r["sil"] or abs(fl(r,"I")+14)>.6 or fl(r,"TP")>-1 or fl(r,"flat")>0: print(r)
