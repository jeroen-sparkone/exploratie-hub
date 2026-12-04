// Lux Vitis 2023: "Deze wijn mag geen Brunello heten". Animatie, 9:16, zonder stem.
// Feiten alleen uit het artikel vinovonk.com/artikelen/tenuta-luce-lux-vitis-2023/ (blend, wijngaarden, prijs, IGT).
// Varianten: ?cta=ig (Reageer met LUXVITIS) en ?cta=web (vinovonk.com). Harnas en palet als ../lemo-kerstfles.
const W = 1080, H = 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
const g = cv.getContext('2d');
for (const f of ['900 40px NotoSerif', '500 40px Grotesk', '700 40px Grotesk']) await document.fonts.load(f, 'Brunello 95%');
const QS = new URLSearchParams(location.search), IG = QS.get('cta') !== 'web', KEY = 'LUXVITIS';

const INK = '#1e1b15', CRE = '#f3e8d2', WHT = '#fbf7ee', OX = '#8b0018', GOLD = '#C9A227', MUTED = '#6b645a',
  STONE = '#d8c6a3', STONE2 = '#b9a37c', CAB = '#2b2440', SAN = '#8e2350', SAND = '#e6cf98', GAL = '#8c8478', NIGHT = '#1a1420';

// ---------- kit ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, x) => a + (b - a) * x;
const P = (t, a, b) => clamp((t - a) / (b - a));
const eOut = x => 1 - Math.pow(1 - x, 3);
const eIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const backOut = (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
const K = (t, a, b) => eOut(P(t, a, b));
function rand(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---------- tijdlijn ----------
// hook, regel, afgewezen, die ene, andere deur, wijngaarden, prijs, einde
const B = [0, 4.8, 10.1, 14.7, 19.3, 24.1, 29.1, 33.5, 38.1], FULL = B.at(-1);

// ---------- tekst ----------
let TX = null;
function font(o) { return `${o.w || 700} ${o.size || 40}px ${o.f || 'Grotesk'}`; }
function text(s, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.font = font(o); g.textAlign = o.align || 'center';
  g.letterSpacing = (o.sp || 0) + 'px'; g.fillStyle = o.col || INK; g.fillText(s, x, y + (o.dy || 0));
  if (TX && a > .5 && !o.deco) { const w = g.measureText(s).width, x0 = (o.align || 'center') === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; TX.push({ id: o.id || s, text: s, x0, y0: y - (o.size || 40) * .8, x1: x0 + w, y1: y + (o.size || 40) * .2 }); }
  g.restore();
}
const rise = (l, t0, d = .45) => ({ a: K(l, t0, t0 + d), dy: 28 * (1 - K(l, t0, t0 + d)) });
function field(col) { g.fillStyle = col; g.fillRect(0, 0, W, H); }
function grain() { const R = rand(7); g.save(); g.globalAlpha = .05; g.fillStyle = INK; for (let i = 0; i < 900; i++) g.fillRect(R() * W, R() * H, 2, 2); g.restore(); }

// ---------- figuren ----------
function grape(x, y, r, col, o = {}) {
  g.save(); g.translate(x, y); g.scale(o.sx || 1, o.sy || 1); g.globalAlpha *= o.a ?? 1;
  g.fillStyle = 'rgba(0,0,0,.13)'; g.beginPath(); g.ellipse(0, r * .95, r * .8, r * .18, 0, 0, 7); g.fill();
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.arc(-r * .35, -r * .35, r * .28, 0, 7); g.fill();
  g.strokeStyle = '#5b4a2a'; g.lineWidth = r * .16; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, -r * .9); g.lineTo(r * .15, -r * 1.25); g.stroke();
  if (o.eyes) { g.fillStyle = WHT; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * .3, -r * .05, r * .17, 0, 7); g.fill(); }
    g.fillStyle = INK; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * .3 + r * .04 * (o.look || 0), -r * .03, r * .08, 0, 7); g.fill(); } }
  g.restore();
}
// poort: twee pilaren, boog, bord; open = 0..1 voor de deurvleugels
function gate(cx, y, o = {}) {
  const w = 520, h = 620, pw = 90, top = y - h;
  g.save(); g.globalAlpha *= o.a ?? 1;
  // binnenkant
  g.fillStyle = o.inside || '#2a2118'; g.beginPath(); g.moveTo(cx - w / 2 + pw, y); g.lineTo(cx - w / 2 + pw, top + 170); g.arc(cx, top + 170, w / 2 - pw, Math.PI, 0); g.lineTo(cx + w / 2 - pw, y); g.closePath(); g.fill();
  if (o.light) { const gr = g.createRadialGradient(cx, y - 200, 20, cx, y - 200, 420); gr.addColorStop(0, `rgba(255,214,120,${.9 * o.light})`); gr.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = gr; g.fill(); }
  // vleugels (dicht = 1 - open)
  const op = o.open ?? 0, iw = w / 2 - pw;
  if (op < 1) { g.fillStyle = '#5a3b22'; for (const s of [-1, 1]) { const ww = iw * (1 - op); g.fillRect(s < 0 ? cx - iw : cx + iw - ww, top + 170 - (op < .01 ? iw : 0) * 0, ww, y - top - 170);
      g.strokeStyle = '#3d2816'; g.lineWidth = 4; for (let k = 1; k < 4; k++) { const xx = s < 0 ? cx - iw + ww * k / 4 : cx + iw - ww * k / 4; g.beginPath(); g.moveTo(xx, top + 170); g.lineTo(xx, y); g.stroke(); } }
    if (op < .01) { g.beginPath(); g.moveTo(cx - iw, top + 170); g.arc(cx, top + 170, iw, Math.PI, 0); g.closePath(); g.fillStyle = '#5a3b22'; g.fill(); } }
  // pilaren en boog
  g.fillStyle = STONE; g.strokeStyle = INK; g.lineWidth = 6;
  for (const s of [-1, 1]) { g.beginPath(); g.rect(s < 0 ? cx - w / 2 : cx + w / 2 - pw, top + 120, pw, h - 120); g.fill(); g.stroke(); }
  g.beginPath(); g.moveTo(cx - w / 2, top + 170); g.arc(cx, top + 170, w / 2, Math.PI, 0); g.lineTo(cx + w / 2 - pw, top + 170); g.arc(cx, top + 170, w / 2 - pw, 0, Math.PI, true); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = STONE2; for (let i = 0; i < 9; i++) { const a = Math.PI + Math.PI * (i + .5) / 9; g.save(); g.translate(cx + Math.cos(a) * (w / 2 - pw / 2), top + 170 + Math.sin(a) * (w / 2 - pw / 2)); g.rotate(a); g.fillRect(-3, -pw / 2, 6, pw); g.restore(); }
  g.restore();
  // bord boven de boog
  if (o.sign) { const sw = o.signW || 600; g.save(); g.globalAlpha *= o.a ?? 1; g.fillStyle = o.signCol || INK; g.beginPath(); g.roundRect(cx - sw / 2, top - 150, sw, 104, 14); g.fill();
    g.restore(); text(o.sign, cx, top - 82, { size: 44, sp: 3, col: o.signText || GOLD, a: o.a ?? 1, deco: o.deco }); }
  if (o.plate) { g.save(); g.globalAlpha *= o.a ?? 1; g.fillStyle = WHT; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(cx - 230, top + 60, 460, 86, 10); g.fill(); g.stroke(); g.restore();
    text(o.plate, cx, top + 118, { size: 40, col: OX, a: o.a ?? 1, deco: o.deco }); }
}
function stamp(x, y, s, l, t0) {
  if (l < t0) return; const u = P(l, t0, t0 + .22), sc = lerp(2.6, 1, eOut(u)), a = clamp(u * 3);
  g.save(); g.translate(x, y); g.rotate(-.14); g.scale(sc, sc); g.globalAlpha = a;
  g.strokeStyle = OX; g.lineWidth = 12; g.beginPath(); g.roundRect(-330, -78, 660, 156, 18); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.roundRect(-308, -58, 616, 116, 10); g.stroke();
  g.font = '900 104px NotoSerif'; g.textAlign = 'center'; g.fillStyle = OX; g.letterSpacing = '6px'; g.fillText(s, 0, 36);
  if (TX && a > .5) TX.push({ id: s, text: s, x0: x - 300, y0: y - 60, x1: x + 300, y1: y + 60 });
  g.restore();
}
// 20 druiven: 19 Cabernet, 1 Sangiovese (index 13) = 95/5
const SAN_I = 13;
function bunch(cx, cy, l, o = {}) {
  for (let i = 0; i < 20; i++) {
    const c = i % 5, r = Math.floor(i / 5), x = cx + (c - 2) * 92 + (r % 2) * 18, y = cy + r * 88;
    const hop = Math.abs(Math.sin((l + i * .13) * (o.march ? 9 : 0))) * (o.march ? 16 : 0);
    const isS = i === SAN_I, dim = o.focus && !isS ? .25 : 1;
    let sy = 1, dy = 0;
    if (isS && o.jump != null && l > o.jump) { const u = l - o.jump; dy = -Math.abs(Math.sin(u * 7)) * 70 * Math.exp(-u * 1.2); sy = 1 + .12 * Math.sin(u * 14) * Math.exp(-u * 2); }
    grape(x, y - hop + dy, isS ? 40 : 36, isS ? SAN : CAB, { a: dim, sy, sx: 2 - sy, eyes: true, look: o.look ?? 0 });
  }
}

// ---------- scènes ----------
function sHook(l) {
  field(CRE); grain();
  const L = [['Deze wijn', INK, 120], ['mag geen', INK, 120], ['Brunello', OX, 150], ['heten.', INK, 120]], Y = [640, 790, 970, 1120];
  L.forEach(([s, c, sz], i) => text(s, W / 2, Y[i], { f: 'NotoSerif', w: 900, size: sz, col: c }));
  // streep door Brunello vanaf 1,6 s
  const p = K(l, 1.2, 1.6); if (p > 0) { g.save(); g.strokeStyle = INK; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(W / 2 - 330, 930); g.lineTo(W / 2 - 330 + 660 * p, 930); g.stroke(); g.restore(); }
  const r = rise(l, 1.6); text('Lux Vitis 2023 · Tenuta Luce', W / 2, 1360, { size: 46, col: MUTED, a: r.a, dy: r.dy });
}
function sRegel(l) {
  field(CRE); grain();
  const r = rise(l, .1); text('In Montalcino geldt:', W / 2, 260, { f: 'NotoSerif', w: 900, size: 76, a: r.a, dy: r.dy });
  gate(W / 2, 1300, { sign: 'BRUNELLO DI MONTALCINO', signW: 720, plate: '100% SANGIOVESE', a: K(l, .3, .8), open: 1, inside: '#2a2118' });
  // drie Sangiovese-druiven lopen door de poort
  for (let k = 0; k < 3; k++) { const t0 = 1.2 + k * .55, u = P(l, t0, t0 + 1.6); if (u <= 0) continue;
    const y = lerp(1750, 1150, eIO(u)), s = lerp(1, .55, eIO(u)), a = 1 - P(u, .8, 1);
    grape(W / 2 + (k - 1) * 60 * (1 - u), y - Math.abs(Math.sin(l * 9 + k)) * 14 * (1 - u), 40 * s, SAN, { a, eyes: true }); }
  const r2 = rise(l, 1.9); text('Anders is het geen Brunello.', W / 2, 1560, { size: 52, col: MUTED, a: r2.a, dy: r2.dy });
}
function sAfgewezen(l) {
  field(CRE); grain();
  const r = rise(l, .1); text('Lux Vitis 2023', W / 2, 250, { f: 'NotoSerif', w: 900, size: 80, a: r.a, dy: r.dy });
  const r1 = rise(l, 1.2); text('95% Cabernet Sauvignon', W / 2, 1720, { size: 52, col: CAB, a: r1.a, dy: r1.dy });
  text('5% Sangiovese', W / 2, 1790, { size: 52, col: SAN, a: r1.a, dy: r1.dy });
  gate(W / 2, 1100, { sign: 'BRUNELLO DI MONTALCINO', signW: 720, plate: '100% SANGIOVESE', open: 1 - K(l, 1.9, 2.25) });
  const arrive = K(l, .2, 1.8); bunch(W / 2, lerp(1950, 1280, arrive), l, { march: arrive < 1, look: l > 2.3 ? -1 : 0 });
  stamp(W / 2, 830, 'AFGEWEZEN', l, 2.35);
}
function sDieEne(l) {
  field(CRE); grain();
  gate(W / 2, 1100, { sign: 'BRUNELLO DI MONTALCINO', signW: 720, plate: '100% SANGIOVESE', open: 0, a: .9 });
  stamp(W / 2, 830, 'AFGEWEZEN', 9, 0);
  bunch(W / 2, 1280, l, { focus: true, jump: .5, look: 1 });
  const r = rise(l, .2); text('En die ene Sangiovese?', W / 2, 250, { f: 'NotoSerif', w: 900, size: 72, a: r.a, dy: r.dy });
  const r2 = rise(l, 1.1); text('Telt niet. Het moet alles zijn.', W / 2, 1720, { size: 52, col: OX, a: r2.a, dy: r2.dy });
}
function sDeur(l) {
  field(CRE); grain();
  const pan = eIO(P(l, .1, 1.3)), off = -pan * 760;
  g.save(); g.translate(off, 0);
  gate(W / 2, 1100, { sign: 'BRUNELLO DI MONTALCINO', signW: 720, plate: '100% SANGIOVESE', open: 0, a: .9, deco: true });
  gate(W / 2 + 760, 1100, { sign: 'TOSCANA IGT', signW: 460, signCol: OX, signText: WHT, deco: true, open: K(l, 1.3, 2.1), light: K(l, 1.5, 2.4), inside: '#3a2a16' });
  g.restore();
  // druiven lopen de open deur in
  const u = P(l, 2.1, 3.9), cx = W / 2 + 20, cy = lerp(1350, 1020, eIO(u));
  g.save(); if (u > 0) { g.translate(cx, cy); g.scale(lerp(1, .45, eIO(u)), lerp(1, .45, eIO(u))); g.translate(-cx, -cy); }
  g.globalAlpha = 1 - P(u, .75, 1); bunch(cx, cy, l, { march: true }); g.restore();
  const r = rise(l, .3); text('Maar er is een andere deur.', W / 2, 250, { f: 'NotoSerif', w: 900, size: 68, a: r.a, dy: r.dy });
  const r2 = rise(l, 1.8); text('Op het etiket: Toscana.', W / 2, 1720, { size: 52, col: MUTED, a: r2.a, dy: r2.dy });
}
function hill(x0, x1, base, top, col, R) {
  g.fillStyle = col; g.beginPath(); g.moveTo(x0 - 200, base); g.bezierCurveTo(x0, base - 40, (x0 + x1) / 2 - 120, top, (x0 + x1) / 2, top); g.bezierCurveTo((x0 + x1) / 2 + 120, top, x1, base - 40, x1 + 200, base); g.closePath(); g.fill();
  for (let i = 0; i < 70; i++) { const x = lerp(x0 - 100, x1 + 100, R()), y = lerp(top + 30, base, R()); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, y, 5, 3); }
}
function sWijngaarden(l) {
  field('#efe3c6'); grain();
  const r = rise(l, .1); text('Twee wijngaarden', W / 2, 250, { f: 'NotoSerif', w: 900, size: 80, a: r.a, dy: r.dy });
  const g1 = K(l, .4, 1.1), g2 = K(l, 1.0, 1.7);
  g.save(); g.globalAlpha = g2; hill(560, 1080, 1500, lerp(1500, 860, g2), GAL, rand(3)); g.restore();
  g.save(); g.globalAlpha = g1; hill(0, 520, 1500, lerp(1500, 1180, g1), SAND, rand(5)); g.restore();
  g.fillStyle = '#d9c9a0'; g.fillRect(0, 1500, W, H - 1500);
  // druiven op de hellingen
  const R = rand(9); for (let i = 0; i < 6; i++) grape(150 + i * 45 + R() * 10, 1300 + (i % 2) * 40, 22, CAB, { a: g1 });
  grape(820, 960, 26, SAN, { a: g2, eyes: true });
  // +160 m
  const p = K(l, 2.0, 2.6); if (p > 0) { g.save(); g.globalAlpha = p; g.strokeStyle = OX; g.lineWidth = 5; g.setLineDash([16, 12]); g.beginPath(); g.moveTo(270, 1170); g.lineTo(980, 1170); g.stroke(); g.moveTo(960, 1170); g.lineTo(960, 880); g.stroke(); g.restore();
    text('+160 m', 860, 1080, { size: 54, col: OX, a: p }); }
  const ra = rise(l, .9); text('Campolungo · 270 m', 270, 1620, { size: 44, a: ra.a, dy: ra.dy }); text('zand · Cabernet', 270, 1680, { size: 40, col: MUTED, a: ra.a, dy: ra.dy });
  const rb = rise(l, 1.6); text('Caselli · 430 m', 800, 1780, { size: 44, a: rb.a, dy: rb.dy }); text('galestro · Sangiovese', 800, 1840, { size: 40, col: MUTED, a: rb.a, dy: rb.dy });
}
function sPrijs(l) {
  field(NIGHT);
  const n = Math.round(180 * eOut(P(l, .2, 1.2))), r = rise(l, .1);
  text(`€${n}`, W / 2, 860, { f: 'NotoSerif', w: 900, size: 230, col: WHT, a: r.a, id: 'prijs', deco: n < 180 });
  const r1 = rise(l, 1.2); text('tot €200', W / 2, 1010, { size: 72, col: GOLD, a: r1.a, dy: r1.dy });
  const r2 = rise(l, 1.6); text('Is hij dat waard?', W / 2, 1300, { f: 'NotoSerif', w: 900, size: 92, col: WHT, a: r2.a, dy: r2.dy });
}
function sEinde(l) {
  field(CRE); grain();
  const r = rise(l, .1); text('Lux Vitis 2023', W / 2, 640, { f: 'NotoSerif', w: 900, size: 116, a: r.a, dy: r.dy });
  text('Tenuta Luce · Toscana IGT', W / 2, 730, { size: 46, col: MUTED, a: r.a, dy: r.dy });
  const r1 = rise(l, .5); text(IG ? 'Wil je mijn recensie lezen?' : 'Mijn recensie lees je op', W / 2, 960, { size: 50, a: r1.a, dy: r1.dy, id: IG ? 'cta1' : 'cta1w' });
  const sc = backOut(P(l, .8, 1.3)); if (sc > 0) { g.save(); g.translate(W / 2, 1110); g.scale(sc, sc); g.fillStyle = OX; g.beginPath(); g.roundRect(-380, -70, 760, 140, 70); g.fill(); g.restore();
    text(IG ? `Reageer met ${KEY}` : 'vinovonk.com', W / 2, 1132, { size: IG ? 60 : 68, col: WHT, a: clamp(sc), id: 'chip' }); }
  if (IG) { const r2 = rise(l, 1.0); text('en ik stuur je het artikel in je DM', W / 2, 1260, { size: 42, col: MUTED, a: r2.a, dy: r2.dy }); }
  const r3 = rise(l, 1.0); text('Fles ontvangen als persmonster', W / 2, 1700, { size: 36, col: MUTED, a: r3.a, dy: r3.dy });
  text('VINOVONK', W / 2, 1820, { size: 40, sp: 8, col: OX, a: r3.a });
}
const SC = [sHook, sRegel, sAfgewezen, sDieEne, sDeur, sWijngaarden, sPrijs, sEinde];
const idx = t => { for (let i = B.length - 2; i >= 0; i--) if (t >= B[i]) return i; return 0; };

// ---------- het frame ----------
function frame(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  const i = idx(Math.min(t, FULL - .001)); SC[i](t - B[i]);
  // korte overgang: oxblood-balk veegt van onder naar boven over de snede
  const d = t - B[i];
  if (i > 0 && d < .28) { const h = H * (1 - eOut(d / .28)); g.fillStyle = OX; g.fillRect(0, 0, W, h); }
}

window.DUR = FULL;
window.render = t => frame(t);
window.TEXTS = t => { TX = []; frame(t); const r = TX; TX = null; return r; };
window.EV = [
  { t: 0, type: 'word' }, { t: 1.2, type: 'strike' }, { t: 1.6, type: 'pop' },
  { t: B[1], type: 'cut' }, ...[0, 1, 2].map(k => ({ t: B[1] + 1.2 + k * .55, type: 'step', i: k })), { t: B[1] + 1.9, type: 'pop' },
  { t: B[2], type: 'cut' }, { t: B[2] + .2, type: 'march' }, { t: B[2] + 1.9, type: 'door' }, { t: B[2] + 2.35, type: 'stamp' },
  { t: B[3], type: 'cut' }, { t: B[3] + .5, type: 'boing' }, { t: B[3] + 1.1, type: 'pop' },
  { t: B[4], type: 'cut' }, { t: B[4] + .1, type: 'pan' }, { t: B[4] + 1.3, type: 'open' }, { t: B[4] + 2.1, type: 'march' },
  { t: B[5], type: 'cut' }, { t: B[5] + .4, type: 'rise' }, { t: B[5] + 1.0, type: 'rise' }, { t: B[5] + 2.0, type: 'pop' },
  { t: B[6], type: 'cut' }, { t: B[6] + .2, type: 'count' }, { t: B[6] + 1.6, type: 'pop' },
  { t: B[7], type: 'card' }, { t: B[7] + .8, type: 'chip' }];
window.render(0);
window.READY = true;
