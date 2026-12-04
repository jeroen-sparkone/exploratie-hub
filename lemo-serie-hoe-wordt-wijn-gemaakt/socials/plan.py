import subprocess,json,sys,os
from datetime import datetime
from zoneinfo import ZoneInfo
from posts import P,ig,fb
R='/Users/jeroenvonk/dev/Claude code'; U='https://pub-d63befacabc4459f9b20197a8338e6c8.r2.dev/reels/lemo-wijnserie/'
D=open('/private/tmp/claude-501/-Users-jeroenvonk-dev-Claude-code/eed3770f-58f5-4535-bb2e-55d8b1f2e589/scratchpad/dumpdir').read().strip()
def iso(d,h): return datetime.fromisoformat(f'{d}T{h:02d}:00:00').replace(tzinfo=ZoneInfo('Europe/Amsterdam')).astimezone(ZoneInfo('UTC')).strftime('%Y-%m-%dT%H:%M:%SZ')
def run(*a): 
  r=subprocess.run(a,cwd=R,capture_output=True,text=True); return r.returncode,(r.stdout+r.stderr)
apply='--apply' in sys.argv; os.makedirs('payload',exist_ok=True)
for p in P:
  for k in('ig','fb'):
    at=iso(p[3],p[4]) if k=='ig' else iso(p[5],18)
    lane='ig-vinovonk' if k=='ig' else 'facebook-vinovonk'
    media=U+p[2]+('-ig' if k=='ig' else '-nl')+'.mp4'
    if k=='ig': c,o=run('node','_shared/pipeline/scripts/check-ig-slot.mjs','--handle','@vinovonk','--dumps',D,'--scheduled',at,'--kind','reel','--media',media,'--topic','lemo-'+p[1])
    else: c,o=run('node','_shared/pipeline/scripts/check-lane-slot.mjs','--lane',lane,'--scheduled',at)
    print(p[0],k,at,'ok' if c==0 else 'GATE '+o[:260])
    if c: continue
    post={'accountId':'32003','platform':'instagram','text':ig(p),'mediaUrls':[media],'mediaType':'reel','shareToFeed':True} if k=='ig' else {'accountId':'56480','platform':'facebook','pageId':'100750556060648','text':fb(p),'mediaUrls':[media],'mediaType':'reel'}
    f=os.path.abspath(f'payload/{p[0]}-{k}.json'); json.dump(post,open(f,'w'),ensure_ascii=False,indent=1)
    if apply:
      note='Lemo-filmserie'+('' if p[8]=='live' else f', WACHT OP GIDS {p[7]} (pubDate {p[8]}): url moet 200 geven, anders uit de backlog halen')
      print('   ',run('node','_shared/pipeline/scripts/backlog-add.mjs','--lane',lane,'--at',at,'--topic','lemo-'+p[1],'--post',f,'--note',note)[1][:120])
