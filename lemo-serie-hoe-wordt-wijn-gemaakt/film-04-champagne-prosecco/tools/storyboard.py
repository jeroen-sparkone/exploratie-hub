import sys
from PIL import Image, ImageDraw, ImageFont
P=sys.argv[1]; F=P+'/../../lemo-douro/fonts/BarlowCondensed-SemiBold.ttf'
S=[(2,'1 · hook · 0-4,5 s','Meer dan prosecco, bedoel ik. Drie redenen.'),(11,'2 · fles of tank · 4,5-12,5 s','Champagne bubbelt in de fles, prosecco in de tank.'),(18.5,'3 · tijd · 12,5-20 s','15 maanden rijping, 30 dagen tweede gisting.'),(24,'4 · druif · 20-26,5 s','Zo n 8,80 euro aan druiven per fles.'),(31,'5 · smaak · 26,5-32 s','Gist geeft brood. De tank houdt fruit fris.'),(34.5,'6 · slot · 32-36 s','Kies wat je lekker vindt.'),(39,'7 · eindslide · 36-40 s','(muziek, geen stem)')]
for lang in ('nl','en'):
    w,h,c=420,747,3; rows=3; im=Image.new('RGB',(c*w+80,rows*(h+90)+110),(14,16,20)); d=ImageDraw.Draw(im); d.text((20,26),('CHAMPAGNE OF PROSECCO' if lang=='nl' else 'CHAMPAGNE OR PROSECCO')+' · STORYBOARD · 9:16 · 40 S',font=ImageFont.truetype(F,40),fill=(246,238,224))
    for k,(t,a,b) in enumerate(S):
        x,y=20+(k%c)*(w+20),90+(k//c)*(h+90); im.paste(Image.open(f'{P}/out/sb-{lang}/t_{t:g}.jpg').convert('RGB').resize((w,h)),(x,y)); d.text((x,y+h+6),a.upper() if lang=='nl' else f'{t:g} s',font=ImageFont.truetype(F,28),fill=(255,195,107))
        if lang=='nl': d.text((x,y+h+42),b if len(b)<48 else b[:46]+'…',font=ImageFont.truetype(F,22),fill=(200,192,178))
    im.save(f'{P}/STORYBOARD{"" if lang=="nl" else "-EN"}.jpg',quality=90)
