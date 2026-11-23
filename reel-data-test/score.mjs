// Scoort de vastgelegde top 5 tegen de testcijfers, volgens PROTOCOL.md.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const data = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
const read = (f) => JSON.parse(fs.readFileSync(path.join(data, f), 'utf8'));
const truth = read('truth.json');
const { picks } = read('picks.json');

const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
function* combos(list, k, start = 0, cur = []) {
  if (cur.length === k) { yield cur; return; }
  for (let i = start; i < list.length; i++) yield* combos(list, k, i + 1, [...cur, list[i]]);
}
const lift = (top, field) => {
  const set = new Set(top.map((r) => r.id));
  return median(top.map((r) => r[field])) / median(truth.filter((r) => !set.has(r.id)).map((r) => r[field]));
};

const top = truth.filter((r) => picks.includes(r.id));
if (truth.length !== 20 || top.length !== 5) throw new Error('testset of picks klopt niet');

const claudeLift = lift(top, 'index');
let total = 0, asGood = 0;
for (const c of combos(truth, 5)) { total++; if (lift(c, 'index') >= claudeLift) asGood++; }

const reels = truth.filter((r) => r.format === 'reel');
let n = 0, sum = 0;
for (const c of combos(reels, 5)) { n++; sum += median(c.map((r) => r.views)); }

const result = {
  geslaagd: claudeLift >= 1.3,
  liftIndex: +claudeLift.toFixed(2),
  medianIndexTop5: +median(top.map((r) => r.index)).toFixed(2),
  medianIndexRest: +median(truth.filter((r) => !picks.includes(r.id)).map((r) => r.index)).toFixed(2),
  kansWillekeurigEvenGoed: +(asGood / total).toFixed(3),
  medianViewsTop5: median(top.map((r) => r.views)),
  medianViewsRest: median(truth.filter((r) => !picks.includes(r.id)).map((r) => r.views)),
  gemiddeldeMedianViewsWillekeurigeTop5UitReels: Math.round(sum / n),
  top5: top.map((r) => ({ id: r.id, format: r.format, views: r.views, index: +r.index.toFixed(2), hook: r.caption.slice(0, 55).replace(/\s+/g, ' ') })),
  besteVijfWerkelijk: [...truth].sort((a, b) => b.index - a.index).slice(0, 5).map((r) => ({ id: r.id, format: r.format, views: r.views, index: +r.index.toFixed(2), gekozen: picks.includes(r.id), hook: r.caption.slice(0, 55).replace(/\s+/g, ' ') })),
};
fs.writeFileSync(path.join(data, 'result.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 1));
