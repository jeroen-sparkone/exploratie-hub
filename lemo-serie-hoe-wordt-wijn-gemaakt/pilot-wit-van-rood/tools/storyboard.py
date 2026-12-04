import sys
from PIL import Image, ImageDraw, ImageFont
P=sys.argv[1]; F=P+'/../../lemo-douro/fonts/BarlowCondensed-SemiBold.ttf'
S=[(2,'1 · hook · 0-4,5 s','Kan dat? Ja.'),(11,'2 · doorgesneden · 4,5-12 s','Het sap van bijna elke rode druif is bleek. De kleur zit in de schil.'),(17.5,'3 · persen · 12-19 s','Pers ze, schil eraf: wit. Dat heet blanc de noirs.'),(24.5,'4 · gistvat · 19-26 s','Laat de schillen meegisten, dagen tot weken: rood.'),(29.5,'5 · rosé · 26-30,5 s','Een paar uur schil is genoeg voor rosé.'),(35,'6 · kader · 30,5-36 s','Witte druiven met schil? Dan krijg je oranje.'),(39,'7 · eindslide · 36-40 s','(muziek, geen stem)')]
for lang in ('nl','en'):
    w,h,c=420,747,3; rows=3; im=Image.new('RGB',(c*w+80,rows*(h+90)+110),(14,16,20)); d=ImageDraw.Draw(im); d.text((20,26),('WITTE WIJN VAN RODE DRUIVEN' if lang=='nl' else 'WHITE WINE FROM RED GRAPES')+' · STORYBOARD · 9:16 · 40 S',font=ImageFont.truetype(F,40),fill=(246,238,224))
    for k,(t,a,b) in enumerate(S):
        x,y=20+(k%c)*(w+20),90+(k//c)*(h+90); im.paste(Image.open(f'{P}/out/sb-{lang}/t_{t:g}.jpg').convert('RGB').resize((w,h)),(x,y)); d.text((x,y+h+6),a.upper() if lang=='nl' else f'{t:g} s',font=ImageFont.truetype(F,28),fill=(255,195,107))
        if lang=='nl': d.text((x,y+h+42),b if len(b)<48 else b[:46]+'…',font=ImageFont.truetype(F,22),fill=(200,192,178))
    im.save(f'{P}/STORYBOARD{"" if lang=="nl" else "-EN"}.jpg',quality=90)
