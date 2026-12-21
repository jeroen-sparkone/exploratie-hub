// Vooruit-test hooks, zie PROTOCOL-VOORUIT.md. Schrijft alleen naar data/vooruit.jsonl.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const pipeline = path.join(here, '..', '..', '_shared', 'pipeline');
const runsDir = path.join(pipeline, 'blotato-dumps', 'runs');
const registerPath = path.join(here, 'data', 'vooruit.jsonl');

export const TARGET = 14; // was 20, zie de tweede wijziging van 21-12-2026
// Gelabeld maar niet gefilmd: blijven in het register staan, tellen niet mee.
export const GESCHRAPT = new Set(['7585216', '7585217', '7585218', '7593160', '7887145', '7241195']);
export const actief = (register) => register.filter((r) => !GESCHRAPT.has(String(r.scheduleId)));
export const GROUPS = { vraag: 'hoog', verhaal: 'hoog', getal: 'laag', product: 'laag', verrassing: 'neutraal', cta: 'neutraal' };

export const median = (values) => {
  const s = [...values].sort((a, b) => a - b);
  if (!s.length) return null;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
export const isPodcast = (text) => /aflevering|sparks/i.test(text ?? '');
export const captionKeyword = (text) => ((text ?? '').match(/\b(?:Reageer(?: met)?|Typ|Zet)\s+([A-ZÀ-Ý0-9]{4,})\b/) ?? [])[1] ?? null;

// Artikelteasers en kaarten komen uit de video-pijplijn, niet van de camera. Wijziging 24-11-2026.
const RENDERED = new Set(['articleTeaser', 'card']);
export function isRendered(text, scheduleId, queue) {
  const keyword = captionKeyword(text);
  return queue.some((q) => RENDERED.has(q.type)
    && ((keyword && q.keyword?.toUpperCase() === keyword) || (scheduleId && String(q.scheduleId) === String(scheduleId))));
}
// Lemo-animaties zijn gerenderd, niet gefilmd. Wijziging 21-12-2026. Herkenning via het topic in
// status.jsonl op hetzelfde tijdstip; LEMO_IDS is voor regels die daar als backfill staan.
export const LEMO_IDS = new Set(['8102447']);
export function isLemo(scheduleId, scheduledAt, status) {
  return LEMO_IDS.has(String(scheduleId)) || status.some((s) => s.lane === 'ig-vinovonk'
    && /^lemo-/.test(s.topic ?? '') && Date.parse(s.scheduled) === Date.parse(scheduledAt));
}
export const hookKey = (text) => (text ?? '').replace(/\s+/g, ' ').trim().toLowerCase().slice(0, 120);

export function isEligible(item, now) {
  const target = item.draft?.target ?? {};
  return String(item.account?.id) === '32003' && target.targetType === 'instagram' && target.mediaType === 'reel'
    && !target.trial && Date.parse(item.scheduledAt) > now;
}

export function closestToDay7(rows) {
  return rows.filter((r) => Number.isFinite(r.views) && r.days_since_post >= 5 && r.days_since_post <= 21)
    .reduce((best, r) => (!best || Math.abs(r.days_since_post - 7) < Math.abs(best.days_since_post - 7) ? r : best), null);
}

function* combinations(list, k, start = 0, cur = []) {
  if (cur.length === k) { yield cur; return; }
  for (let i = start; i < list.length; i++) yield* combinations(list, k, i + 1, [...cur, i]);
}

export function verdict(measured) {
  const hoog = measured.filter((r) => GROUPS[r.label] === 'hoog').map((r) => r.index);
  const laag = measured.filter((r) => GROUPS[r.label] === 'laag').map((r) => r.index);
  const base = { gemeten: measured.length, doel: TARGET, hoog: hoog.length, laag: laag.length };
  if (measured.length < TARGET) return { ...base, uitslag: 'loopt nog' };
  if (hoog.length < 5 || laag.length < 5) return { ...base, uitslag: 'onbeslist' };
  const ratio = (a, b) => median(a) / median(b);
  const observed = ratio(hoog, laag);
  const all = [...hoog, ...laag];
  let total = 0, asGood = 0;
  for (const c of combinations(all, hoog.length)) {
    const set = new Set(c);
    total++;
    if (ratio(c.map((i) => all[i]), all.filter((_, i) => !set.has(i))) >= observed) asGood++;
  }
  const kans = asGood / total;
  return { ...base, verhouding: +observed.toFixed(2), kans: +kans.toFixed(3), uitslag: observed >= 1.3 && kans <= 0.1 ? 'geslaagd' : 'niet geslaagd' };
}

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const readJsonl = (file) => fs.readFileSync(file, 'utf8').trim().split('\n')
  .map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
const readQueue = () => readJsonl(path.join(pipeline, 'video-queue.jsonl'));
const readStatus = () => readJsonl(process.env.PIPELINE_STATUS_PATH || path.join(pipeline, 'status.jsonl'));
const readRegister = () => (fs.existsSync(registerPath)
  ? fs.readFileSync(registerPath, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []);

function latestDump(prefix) {
  for (const dir of fs.readdirSync(runsDir).filter((d) => /^\d{8}T/.test(d)).sort().reverse()) {
    const file = fs.readdirSync(path.join(runsDir, dir)).find((f) => f.startsWith(prefix));
    if (file) return { run: dir, items: readJson(path.join(runsDir, dir, file)).items };
  }
  throw new Error(`geen dump met ${prefix}`);
}

function scan() {
  const { run, items } = latestDump('schedules-');
  const known = new Set(readRegister().map((r) => r.scheduleId));
  const queue = readQueue();
  const candidates = items.filter((i) => isEligible(i, Date.now()) && !known.has(String(i.id)))
    .sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt));
  const rendered = candidates.filter((i) => isRendered(i.draft.content.text, i.id, queue));
  const status = readStatus();
  const lemo = candidates.filter((i) => !rendered.includes(i) && isLemo(i.id, i.scheduledAt, status));
  const open = candidates.filter((i) => !rendered.includes(i) && !lemo.includes(i));
  console.log(`dump ${run}: ${open.length} nog te labelen, ${rendered.length} uitgesloten als artikelteaser of kaart, ${lemo.length} als Lemo-animatie`);
  for (const i of open) console.log(`${i.id} | ${i.scheduledAt} | ${i.draft.content.text.slice(0, 100).replace(/\s+/g, ' ')}`);
}

function add(id, label) {
  if (!id || !GROUPS[label]) throw new Error(`gebruik: add <schedule-id> <${Object.keys(GROUPS).join('|')}>`);
  const register = readRegister();
  if (register.some((r) => r.scheduleId === String(id))) throw new Error(`${id} is al gelabeld`);
  if (actief(register).length >= TARGET) throw new Error(`register is vol (${TARGET})`);
  const item = latestDump('schedules-').items.find((i) => String(i.id) === String(id));
  if (!item) throw new Error(`${id} staat niet in de nieuwste dump`);
  if (!isEligible(item, Date.now())) throw new Error(`${id} telt niet mee: geen gewone @vinovonk-reel of al voorbij de geplande tijd`);
  const text = item.draft.content.text;
  if (isRendered(text, id, readQueue())) throw new Error(`${id} is een artikelteaser of kaart uit de video-pijplijn en telt niet mee`);
  if (isLemo(id, item.scheduledAt, readStatus())) throw new Error(`${id} is een Lemo-animatie en telt niet mee`);
  const row = {
    scheduleId: String(id), scheduledAt: item.scheduledAt, gelabeldOp: new Date().toISOString(), label,
    podcast: isPodcast(text), collab: (item.draft.target.collaborators ?? []).length > 0,
    hook: text.slice(0, 160).replace(/\s+/g, ' '), hookKey: hookKey(text),
  };
  fs.appendFileSync(registerPath, `${JSON.stringify(row)}\n`);
  console.log(`vastgelegd: ${id} ${label} podcast=${row.podcast} collab=${row.collab}`);
}

function score() {
  const alles = readRegister();
  const register = actief(alles);
  const queue = readQueue();
  // data-herzien: dezelfde reels na het herstel van de koppelfout in performance.jsonl (24-11-2026).
  const history = [...readJson(path.join(here, 'data-herzien/train.json')), ...readJson(path.join(here, 'data-herzien/truth.json'))]
    .filter((r) => r.format === 'reel' && !isRendered(r.caption, null, queue));
  const baseline = (podcast) => median(history.filter((r) => isPodcast(r.caption) === podcast).map((r) => r.views));
  const posts = latestDump('posts-').items.filter((p) => String(p.account?.id) === '32003' && p.state?.type === 'published');
  const perf = readJsonl(path.join(pipeline, 'performance.jsonl')).filter((r) => r.platform === 'instagram');
  const measured = [];
  let published = 0;
  for (const r of register) {
    const post = posts.find((p) => hookKey(p.text) === r.hookKey && Math.abs(Date.parse(p.postTime) - Date.parse(r.scheduledAt)) < 2 * 864e5);
    if (!post) continue;
    published++;
    const m = closestToDay7(perf.filter((x) => String(x.postId) === String(post.id)));
    if (m) measured.push({ ...r, postId: String(post.id), views: m.views, index: m.views / baseline(r.podcast) });
  }
  const baselines = { reels: history.length, podcast: baseline(true), overig: baseline(false) };
  console.log(JSON.stringify({ gelabeld: register.length, geschrapt: alles.length - register.length, gepubliceerd: published, ...verdict(measured), baseline: baselines }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [cmd, ...args] = process.argv.slice(2);
  try {
    if (cmd === 'scan') scan();
    else if (cmd === 'add') add(...args);
    else if (cmd === 'score') score();
    else throw new Error('gebruik: scan | add <schedule-id> <label> | score');
  } catch (e) { console.error(e.message); process.exit(1); }
}
