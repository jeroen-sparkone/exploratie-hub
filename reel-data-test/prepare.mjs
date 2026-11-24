// Bouwt de blinde invoer. Schrijft de testcijfers alleen naar data/truth.json.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pipeline = path.join(here, '..', '..', '_shared', 'pipeline');
const dump = path.join(pipeline, 'blotato-dumps/runs/20261122T202505163Z--funnel-selfheal--47244/posts-2026-11-22.json');
// PREP_OUT: herberekening in een eigen map, zodat de vastgelegde invoer in data/ blijft staan.
const out = path.join(here, process.env.PREP_OUT ?? 'data');
fs.mkdirSync(out, { recursive: true });

const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const hash = (id) => crypto.createHash('sha256').update(`reel-test:${id}`).digest('hex');

const posts = new Map(JSON.parse(fs.readFileSync(dump, 'utf8')).items.map((p) => [String(p.id), p]));
const rows = fs.readFileSync(path.join(pipeline, 'performance.jsonl'), 'utf8').trim().split('\n')
  .map((l) => { try { return JSON.parse(l); } catch { return null; } })
  .filter((r) => r?.platform === 'instagram' && /reel/i.test(r.format ?? '') && r.postId && Number.isFinite(r.views)
    && r.days_since_post >= 5 && r.days_since_post <= 21);

const closest = new Map();
for (const r of rows) {
  const id = String(r.postId);
  const cur = closest.get(id);
  if (!cur || Math.abs(r.days_since_post - 7) < Math.abs(cur.days_since_post - 7)) closest.set(id, r);
}

const reels = [...closest.entries()].flatMap(([id, r]) => {
  const p = posts.get(id);
  // De dump is leidend voor het account: 6638250 staat in performance.jsonl onder de verkeerde handle.
  if (!p?.text || !p.postTime || String(p.account?.id) !== '32003') return [];
  return [{ id, account: r.handle, format: /trial/i.test(r.format) ? 'trial' : 'reel', date: p.postTime, caption: p.text, views: r.views, day: r.days_since_post }];
}).sort((a, b) => a.date.localeCompare(b.date));

if (reels.length < 40) throw new Error(`te weinig reels: ${reels.length}`);
const test = reels.slice(-20);
const train = reels.slice(0, -20);

const baselines = {};
const baseFor = (r) => {
  const key = `${r.account}|${r.format}`;
  const same = train.filter((t) => `${t.account}|${t.format}` === key);
  const pool = same.length >= 3 ? same : train.filter((t) => t.account === r.account);
  if (!pool.length) throw new Error(`geen baseline voor ${key}`);
  return (baselines[key] = median(pool.map((t) => t.views)));
};
const withIndex = (r) => ({ ...r, baseline: baseFor(r), index: r.views / baseFor(r) });

const blind = (r) => ({ id: r.id, account: r.account, format: r.format, hook: r.caption.slice(0, 220).replace(/\s+/g, ' ') });
const all = [...reels].sort((a, b) => hash(a.id).localeCompare(hash(b.id)));
fs.writeFileSync(path.join(out, 'blind-all.json'), JSON.stringify(all.map(blind), null, 1));
fs.writeFileSync(path.join(out, 'blind-test.json'), JSON.stringify([...test].sort((a, b) => hash(a.id).localeCompare(hash(b.id))).map(blind), null, 1));
fs.writeFileSync(path.join(out, 'train.json'), JSON.stringify(train.map(withIndex), null, 1));
fs.writeFileSync(path.join(out, 'truth.json'), JSON.stringify(test.map(withIndex), null, 1));

const count = (list) => list.reduce((acc, r) => ({ ...acc, [`${r.account}|${r.format}`]: (acc[`${r.account}|${r.format}`] ?? 0) + 1 }), {});
console.log(JSON.stringify({ totaal: reels.length, leerset: train.length, testset: test.length, leerVerdeling: count(train), testVerdeling: count(test), splitsdatum: test[0].date.slice(0, 10) }));
