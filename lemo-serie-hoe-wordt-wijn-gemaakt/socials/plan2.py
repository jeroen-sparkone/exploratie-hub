import subprocess,json,sys,os
from datetime import datetime,timedelta
from zoneinfo import ZoneInfo
from posts import P,ig,fb
from kanalen import K,BSKY
R='/Users/jeroenvonk/dev/Claude code'; W=R+'/_shared-filmserie-kanalen'; U='https://pub-d63befacabc4459f9b20197a8338e6c8.r2.dev/reels/lemo-wijnserie/'
D=open('/private/tmp/claude-501/-Users-jeroenvonk-dev-Claude-code/eed3770f-58f5-4535-bb2e-55d8b1f2e589/scratchpad/dumpdir').read().strip()
env=dict(os.environ,PIPELINE_STATUS_PATH=R+'/_shared/pipeline/status.jsonl')
def iso(d,h,plus=0): return (datetime.fromisoformat(f'{d}T{h:02d}:00:00')+timedelta(days=plus)).replace(tzinfo=ZoneInfo('Europe/Amsterdam')).astimezone(ZoneInfo('UTC')).strftime('%Y-%m-%dT%H:%M:%SZ')
def run(*a):
    r=subprocess.run(a,cwd=W,capture_output=True,text=True,env=env); return r.returncode,r.stdout+r.stderr
S='pipeline/scripts/'; apply='--apply' in sys.argv; n=0; bad=[]; os.makedirs('txt2',exist_ok=True); os.makedirs('payload2',exist_ok=True)
for p in P:
    f=p[0]; t,yt,yo,th,en=K[f]; v='-v2' if f=='08' else ''
    m=lambda x: U+p[2]+v+f'-{x}.mp4'
    nl='https://vinovonk.com'+p[7]; enu='https://vinovonk.com'+en; w='Het hele artikel' if f=='11' else 'De hele gids'
    J=[('tiktok-jeroenvonk',iso(p[3],19),{'accountId':'40924','platform':'tiktok','text':f"{t}\n\n{w}: {nl}\n\n{p[11]}",'mediaUrls':[m('nl')],'privacyLevel':'PUBLIC_TO_EVERYONE','disabledComments':False,'disabledDuet':False,'disabledStitch':False,'isBrandedContent':False,'isYourBrand':False,'isAiGenerated':False},'nl','tiktok'),
       ('youtube-sparks',iso(p[3],12,{'04':3,'02':2}.get(f,1)),{'accountId':'28033','platform':'youtube','title':yt,'text':f"{yo}\n\n{w}:\n{nl}",'mediaUrls':[m('nl')],'privacyStatus':'public','shouldNotifySubscribers':False,'isMadeForKids':False},'nl','youtube'),
       ('threads-jeroenvonk',iso(p[3],20,1),{'accountId':'6473','platform':'threads','text':f"{th}\n\n{enu}",'mediaUrls':[m('en')]},'en','threads')]
    if f in BSKY: J.append(('bluesky-jeroenvonk',iso(p[3],16,1),{'accountId':'62965','platform':'bluesky','text':f"{th}\n\n{enu}",'mediaUrls':[]},'en','bluesky'))
    if f in('18','22'): J+= [('ig-vinovonk',iso(p[3],17),{'accountId':'32003','platform':'instagram','text':ig(p),'mediaUrls':[m('ig')],'mediaType':'reel','shareToFeed':True},'nl','ig'),('facebook-vinovonk',iso(p[5],18),{'accountId':'56480','platform':'facebook','pageId':'100750556060648','text':fb(p),'mediaUrls':[m('nl')],'mediaType':'reel'},'nl','facebook')]
    for lane,at,post,lang,kort in J:
        tf=os.path.abspath(f'txt2/{f}-{kort}.txt'); open(tf,'w').write(post['text'])
        c1,o1=run('node',S+'verify-content.mjs',tf,'--lane',lane,'--lang',lang,'--brand','vinovonk')
        if lane=='ig-vinovonk': c2,o2=run('node',S+'check-ig-slot.mjs','--handle','@vinovonk','--dumps',D,'--scheduled',at,'--kind','reel','--media',post['mediaUrls'][0],'--topic','lemo-'+p[1])
        else: c2,o2=run('node',S+'check-lane-slot.mjs','--lane',lane,'--scheduled',at)
        if c1 or c2: bad.append((f,lane,at,(o1[-260:] if c1 else '')+(o2[:200] if c2 else ''))); continue
        n+=1; pf=os.path.abspath(f'payload2/{f}-{kort}.json'); json.dump(post,open(pf,'w'),ensure_ascii=False,indent=1)
        if apply:
            note='Lemo-filmserie, kanalen'+('' if p[8]=='live' else f', WACHT OP GIDS {p[7]} (pubDate {p[8]})')+(', WACHT OP GIDS /soorten-port/ (04-12)' if f=='16' else '')
            c,o=run('node',S+'backlog-add.mjs','--lane',lane,'--at',at,'--topic','lemo-'+p[1],'--post',pf,'--note',note)
            if c: bad.append((f,lane,at,'ADD '+o[:200]))
print('ok',n,'geweigerd',len(bad)); [print(b) for b in bad]
