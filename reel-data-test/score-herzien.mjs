// Herberekening van de terugblik na de koppelfout in performance.jsonl (24-11-2026).
// Zelfde vastgelegde testset en keuzes als score.mjs; alleen de cijfers en formats komen uit de
// herstelde data in data-herzien/ (PREP_OUT=data-herzien node prepare.mjs). Posts die geen reel
// blijken te zijn vallen uit de testset. data/ blijft onaangeroerd.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const read = (dir, f) => JSON.parse(fs.readFileSync(path.join(here, dir, f), 'utf8'));
const { picks } = read('data', 'picks.json');
const origTruth = read('data', 'truth.json');
const herzien = new Map([...read('data-herzien', 'train.json'), ...read('data-herzien', 'truth.json')].map((r) => [r.id, r]));

const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
function* combos(list, k, start = 0, cur = []) {
  if (cur.length === k) { yield cur; return; }
  for (let i = start; i < list.length; i++) yield* combos(list, k, i + 1, [...cur, list[i]]);
}

// Leerset: alles vóór de oorspronkelijke splitsdatum. Baseline zoals prepare.mjs: zelfde account
// en format, minstens drie, anders het hele account.
const split = origTruth.map((r) => r.date).sort()[0];
const train = [...herzien.values()].filter((r) => r.date < split);
const base = (r) => {
  const same = train.filter((t) => t.account === r.account && t.format === r.format);
  return median((same.length >= 3 ? same : train.filter((t) => t.account === r.account)).map((t) => t.views));
};
const uit = origTruth.filter((r) => !herzien.has(r.id)).map((r) => r.id);
const truth = origTruth.filter((r) => herzien.has(r.id)).map((r) => {
  const h = herzien.get(r.id);
  return { ...h, index: h.views / base(h) };
});

const lift = (set, pool, field) => {
  const ids = new Set(set.map((r) => r.id));
  return median(set.map((r) => r[field])) / median(pool.filter((r) => !ids.has(r.id)).map((r) => r[field]));
};
const exact = (pool, k, observed, field) => {
  let total = 0, asGood = 0;
  for (const c of combos(pool, k)) { total++; if (lift(c, pool, field) >= observed - 1e-12) asGood++; }
  return asGood / total;
};

const top = truth.filter((r) => picks.includes(r.id));
const reels = truth.filter((r) => r.format === 'reel');
const topReels = reels.filter((r) => picks.includes(r.id));
const L = lift(top, truth, 'index');
const LR = lift(topReels, reels, 'views');
const result = {
  uitDeTestset: uit,
  testset: truth.length,
  gekozenInTestset: top.length,
  liftIndex: +L.toFixed(2),
  kansIndex: +exact(truth, top.length, L, 'index').toFixed(3),
  medianIndexTop: +median(top.map((r) => r.index)).toFixed(2),
  medianIndexRest: +median(truth.filter((r) => !picks.includes(r.id)).map((r) => r.index)).toFixed(2),
  gewoneReels: reels.length,
  liftViewsBinnenGewoneReels: +LR.toFixed(2),
  kansBinnenGewoneReels: +exact(reels, topReels.length, LR, 'views').toFixed(3),
  medianIndexPerFormat: {
    reel: +median(truth.filter((r) => r.format === 'reel').map((r) => r.index)).toFixed(2),
    trial: +median(truth.filter((r) => r.format === 'trial').map((r) => r.index)).toFixed(2),
  },
  medianViewsLeerset: {
    reel: median(train.filter((r) => r.format === 'reel').map((r) => r.views)),
    trial: median(train.filter((r) => r.format === 'trial').map((r) => r.views)),
  },
};
fs.writeFileSync(path.join(here, 'data-herzien', 'result.json'), JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 1));
