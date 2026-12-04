#!/bin/sh
# contactvel per film: sh _engine/vel.sh <lang-query> <uit.jpg> film-XX ...
cd "$(dirname "$0")/.."; P=$PWD; Q=$1; O=$2; shift 2; export PLAYWRIGHT_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; LIB=${LIB:-$HOME/lemo-opuscar}
for f in "$@"; do T=$(node -e 'const s=require("fs").readFileSync(process.argv[1],"utf8");const t=[...s.matchAll(/\{ t: ([\d.]+), kop/g)].map(m=>+m[1]);console.log([1.5,...t.map(x=>x+6),38.5].join(" "))' $f/film.js); (cd $LIB; node core/render/still.mjs "$P/$f" $T --q "$Q" --size 1080x1920 --out "$P/$f/out/st") > /dev/null 2>$f/out/still.err || cat $f/out/still.err; done
"$LIB/.venv/bin/python" - "$O" "$@" <<'PY'
import sys,glob,re
from PIL import Image
o,*F=sys.argv[1:];w,h=240,427
S=Image.new('RGB',(6*w,len(F)*h))
for j,f in enumerate(F):
    L=sorted(glob.glob(f+'/out/st/*.jpg')+glob.glob(f+'/out/st/*.png'),key=lambda p:float(re.search(r'_([\d.]+)\.(?:jpg|png)',p).group(1)))
    for i,p in enumerate(L[:6]): S.paste(Image.open(p).convert('RGB').resize((w,h)),(i*w,j*h))
S.save(o,quality=88)
PY
