cd "/Users/jeroenvonk/dev/Claude code/exploratie/lemo-serie-hoe-wordt-wijn-gemaakt"
python3 -c "
import sys;sys.path.insert(0,'socials')
from posts import P
for p in P:
  for v in('ig','nl'): print(f'{p[1]}/{p[2]}-{v}.mp4')" | while read f; do
 k="reels/lemo-wijnserie/$(basename $f)"; u="https://pub-d63befacabc4459f9b20197a8338e6c8.r2.dev/$k"
 (cd "/Users/jeroenvonk/dev/Claude code/vinovonk-astro" && npx wrangler r2 object put "vinovonk-media/$k" --file="/Users/jeroenvonk/dev/Claude code/exploratie/lemo-serie-hoe-wordt-wijn-gemaakt/$f" --content-type=video/mp4 --remote </dev/null >/dev/null 2>&1) || echo "FOUT $f"
 a=$(stat -f %z "$f"); b=$(curl -sI "$u" | tr -d '\r' | awk 'tolower($1)=="content-length:"{print $2}'); [ "$a" = "$b" ] && echo "ok $k $a" || echo "AFWIJKING $k $a $b"
done
