# Socials voor de twee bulkwijn-films (B1, B2), naast de artikelen op vinovonk.com.
# Droogloop: python3 bulk.py   Echt in de backlog: python3 bulk.py --apply
import subprocess,json,sys,os
from datetime import datetime,timedelta
from zoneinfo import ZoneInfo
R='/Users/jeroenvonk/dev/Claude code'; U='https://pub-d63befacabc4459f9b20197a8338e6c8.r2.dev/reels/lemo-wijnserie/'
D=open('/private/tmp/claude-501/s/861969867865/scratchpad/dumpdir').read().strip()
S='_shared/pipeline/scripts/'; apply='--apply' in sys.argv
def iso(d,h): return datetime.fromisoformat(f'{d}T{h:02d}:00:00').replace(tzinfo=ZoneInfo('Europe/Amsterdam')).astimezone(ZoneInfo('UTC')).strftime('%Y-%m-%dT%H:%M:%SZ')
def plus(d,n): return (datetime.fromisoformat(d)+timedelta(days=n)).strftime('%Y-%m-%d')
def run(*a):
    r=subprocess.run(a,cwd=R,capture_output=True,text=True); return r.returncode,r.stdout+r.stderr

V=v='https://vinovonk.com'
F={
'b1':dict(map='film-b1-bulkwijn',kw='BULKWIJN',slug='wat-is-bulkwijn',live='2026-12-12',ig=('2026-12-24',9),start='2026-12-13',
 ig_txt="""Een derde van alle geëxporteerde wijn reist zonder fles.

Reageer met BULKWIJN en ik DM je het artikel.

Bulkwijn gaat in een flexitank van zo'n 24.000 liter de zee over, genoeg voor 32.000 flessen. Pas in het land van bestemming komt het glas eromheen. Nederland koopt maar 2 procent van zijn wijn zo in, Duitsland 54 procent.

Of jouw fles zo reisde? Kijk achterop naar het land van de bottelaar.

#bulkwijn #wijnetiket #wijnkennis #wijn""",
 fb_txt="""Een derde van alle geëxporteerde wijn reist zonder fles.

Bulkwijn gaat in een flexitank van zo'n 24.000 liter de zee over, genoeg voor 32.000 flessen, en gaat pas in het land van bestemming in het glas. Wijn uit Spanje met een bottelaar in Duitsland? Dan reisde hij waarschijnlijk zo. Slechter is dat niet per se, maar je raakt het spoor naar de maker kwijt.

Het hele artikel:
https://vinovonk.com/artikelen/wat-is-bulkwijn/""",
 tiktok="""Een derde van alle exportwijn reist zonder fles. Zo zie je op het etiket of jouw wijn dat ook deed.

Het hele artikel: https://vinovonk.com/artikelen/wat-is-bulkwijn/

#bulkwijn #wijnetiket #wijnkennis""",
 yt_title="Wat is bulkwijn? Zo zie je het op het etiket",
 yt_txt="""Wat is bulkwijn? Wijn die zonder fles de grens over gaat, in een flexitank van zo'n 24.000 liter. Een derde van alle geëxporteerde wijn reist zo, maar het is maar 7,3 procent van de waarde. Op het etiket zie je het aan het land van de bottelaar.

Het hele artikel:
https://vinovonk.com/artikelen/wat-is-bulkwijn/""",
 threads="""A third of all exported wine crosses a border without a bottle, in a 24,000-litre bag inside a shipping container.

Check the back label. Wine of Spain, bottler in Germany? It most likely travelled in bulk.

https://vinovonk.com/en/articles/wat-is-bulkwijn/""",
 bsky="""A third of all exported wine travels without a bottle, in a 24,000-litre bag in a shipping container. The back label tells you if yours did.

https://vinovonk.com/en/articles/wat-is-bulkwijn/""",
 li="""Een derde van alle geëxporteerde wijn reist zonder fles.

Bulkwijn gaat in een flexitank van zo'n 24.000 liter de zee over en krijgt pas in het land van bestemming zijn glas. In volume is dat 34 procent van de wereldexport, in waarde maar 7,3 procent.

Nederland koopt maar 2 procent van zijn wijn zo in, Duitsland 54 procent. Wie wil weten hoe zijn fles reisde, kijkt achterop naar het land van de bottelaar.""",
),
'b2':dict(map='film-b2-prijs-bulkwijn',kw='BULKPRIJS',slug='prijs-van-bulkwijn-2026',live='2026-12-20',ig=('2026-12-27',9),start='2026-12-21',
 ig_txt="""De wereld drinkt minder wijn dan ooit sinds 1957. Toch zakt de prijs van bulkwijn gemiddeld niet.

Reageer met BULKPRIJS en ik DM je het artikel.

Sinds 2017 ligt de gemiddelde exportprijs elk jaar tussen €0,69 en €0,79 per liter. Daaronder lopen de landen uiteen: Nieuw-Zeeland zakte 24,6 procent, Spanje hield stand. De cijfers komen van de organisator van de bulkbeurs in Amsterdam. Ik was er niet bij.

#bulkwijn #wijnmarkt #wijnprijzen #wijn""",
 fb_txt="""De wereld drinkt minder wijn dan ooit sinds 1957. Toch zakt de prijs van bulkwijn gemiddeld niet.

Sinds 2017 ligt de gemiddelde exportprijs elk jaar tussen €0,69 en €0,79 per liter. Per land ligt het anders: Nieuw-Zeeland zakte 24,6 procent in prijs, Australië 11,3 procent, Spanje hield stand. Mijn lezing: een mengeffect. In de Nederlandse supermarkt merk je er weinig van, want accijns en btw wegen in een goedkope fles vaak zwaarder dan de wijn.

Het hele artikel:
https://vinovonk.com/artikelen/prijs-van-bulkwijn-2026/""",
 tiktok="""De wereld drinkt minder wijn, toch zakt de prijs van bulkwijn gemiddeld niet. Per land ligt dat heel anders.

Het hele artikel: https://vinovonk.com/artikelen/prijs-van-bulkwijn-2026/

#bulkwijn #wijnmarkt #wijnprijzen""",
 yt_title="Waarom zakt de prijs van bulkwijn niet?",
 yt_txt="""De wereld dronk in 2025 het minst sinds 1957, maar de gemiddelde prijs van bulkwijn bleef tussen €0,69 en €0,79 per liter. Per land ligt dat anders: Nieuw-Zeeland zakte 24,6 procent, Spanje hield stand. De cijfers komen uit het rapport voor de bulkbeurs, van de organisator.

Het hele artikel:
https://vinovonk.com/artikelen/prijs-van-bulkwijn-2026/""",
 threads="""The world drinks less wine than at any point since 1957, yet average bulk wine prices barely move.

Underneath, countries split: New Zealand down 24.6% on price, Spain holding steady. My read is a mix effect.

https://vinovonk.com/en/articles/prijs-van-bulkwijn-2026/""",
 bsky="""Wine consumption is at its lowest since 1957, yet average bulk wine prices hold at €0.69 to €0.79 a litre. Country by country, they fall hard.

https://vinovonk.com/en/articles/prijs-van-bulkwijn-2026/""",
 li="""De wereld drinkt minder wijn dan ooit sinds 1957. Toch zakt de gemiddelde prijs van bulkwijn niet.

Sinds 2017 ligt de exportprijs elk jaar tussen €0,69 en €0,79 per liter. Daaronder lopen de landen uiteen: Nieuw-Zeeland zakte 24,6 procent in prijs, Australië 11,3 procent, Spanje hield stand.

Mijn lezing is een mengeffect. De cijfers komen van de organisator van de bulkbeurs in Amsterdam, en dat hoort erbij als je ze leest.""",
),
}
ok=0; bad=[]
os.makedirs('txt-bulk',exist_ok=True); os.makedirs('payload-bulk',exist_ok=True)
for f,p in F.items():
    m=lambda x: U+p['map']+f'-{x}.mp4'; nl=V+'/artikelen/'+p['slug']+'/'
    J=[('ig-vinovonk',[iso(*p['ig'])],{'accountId':'32003','platform':'instagram','text':p['ig_txt'],'mediaUrls':[m('ig')],'mediaType':'reel','shareToFeed':True},'nl','ig',None),
       ('facebook-vinovonk',[iso(plus(p['start'],i),18) for i in range(6)],{'accountId':'56480','platform':'facebook','pageId':'100750556060648','text':p['fb_txt'],'mediaUrls':[m('nl')],'mediaType':'reel'},'nl','fb',None),
       ('tiktok-jeroenvonk',[iso(plus(p['start'],i),19) for i in range(6)],{'accountId':'40924','platform':'tiktok','text':p['tiktok'],'mediaUrls':[m('nl')],'privacyLevel':'PUBLIC_TO_EVERYONE','disabledComments':False,'disabledDuet':False,'disabledStitch':False,'isBrandedContent':False,'isYourBrand':False,'isAiGenerated':False},'nl','tiktok',None),
       ('youtube-sparks',[iso(plus(p['start'],i),12) for i in range(1,7)],{'accountId':'28033','platform':'youtube','title':p['yt_title'],'text':p['yt_txt'],'mediaUrls':[m('nl')],'privacyStatus':'public','shouldNotifySubscribers':False,'isMadeForKids':False},'nl','youtube',None),
       ('threads-jeroenvonk',[iso(plus(p['start'],i),20) for i in range(1,7)],{'accountId':'6473','platform':'threads','text':p['threads'],'mediaUrls':[m('en')]},'en','threads',None),
       ('bluesky-jeroenvonk',[iso(plus(p['start'],i),16) for i in range(2,8)],{'accountId':'62965','platform':'bluesky','text':p['bsky'],'mediaUrls':[]},'en','bluesky',None),
       ('linkedin-vinovonk',[iso(plus(p['start'],i),9) for i in range(1,7)],{'accountId':'13464','platform':'linkedin','pageId':'103779014','text':p['li'],'mediaUrls':[m('nl')]},'nl','linkedin','Het hele artikel: '+nl)]
    for lane,ats,post,lang,kort,fc in J:
        tf=os.path.abspath(f'txt-bulk/{f}-{kort}.txt'); open(tf,'w').write(post['text'])
        c1,o1=run('node',S+'verify-content.mjs',tf,'--lane',lane,'--lang',lang,'--brand','vinovonk')
        if c1: bad.append((f,lane,'VERIFY '+o1[-300:])); continue
        at=None; last=''
        for a in ats:
            if lane=='ig-vinovonk': c2,o2=run('node',S+'check-ig-slot.mjs','--handle','@vinovonk','--dumps',D,'--scheduled',a,'--kind','reel','--media',post['mediaUrls'][0],'--topic','lemo-'+p['map'])
            else: c2,o2=run('node',S+'check-lane-slot.mjs','--lane',lane,'--scheduled',a)
            if c2==0: at=a; break
            last=o2[:200]
        if not at: bad.append((f,lane,'SLOT '+last)); continue
        ok+=1; pf=os.path.abspath(f'payload-bulk/{f}-{kort}.json'); json.dump(post,open(pf,'w'),ensure_ascii=False,indent=1)
        print(f,lane,at)
        if apply:
            note=f"Lemo-film bulkwijn, artikel {nl} live vanaf {p['live']}"
            args=['node',S+'backlog-add.mjs','--lane',lane,'--at',at,'--topic','lemo-'+p['map'],'--post',pf,'--note',note]
            if fc: args+=['--first-comment',fc]
            c,o=run(*args); print('   ', o.strip()[:140])
            if c: bad.append((f,lane,'ADD '+o[:200]))
print('ok',ok,'geweigerd',len(bad)); [print(b) for b in bad]
