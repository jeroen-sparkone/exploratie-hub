import { run, d, NL } from './engine.js';
const { K, text, tag, line, shade, grape, glass, bottle, tank, pear, loaf, vat, bars, bunch, arrow, cask, jar, barrel, vine, cells, cards, INK, OCH, SIE, WHT, OX, GOLD, MUTED, C } = d, L = (n, e) => NL ? n : e;
const cs = ['#f0e2a0', '#dcae5a', '#b06a2a'], row = (y, n, c, a) => { for (let i = 0; i < n; i++) cask(540 + (i - (n - 1) / 2) * 230, y, 104, c, { level: -.55 }, a); };
const stack = a => { row(610, 2, cs[0], a); row(825, 3, cs[1], a); row(1040, 4, cs[2], a); };
run({ key: 'GEENJAARTAL', hook: L(['Waarom heeft sherry', 'geen jaartal?'], ['Why is there no', 'year on sherry?']), hookSize: 82,
  hookDraw: a => { d.g.save(); d.g.translate(0, 60); stack(a); d.g.restore(); },
  scenes: [
    { t: 4.5, kop: L('Jong boven, oud onder', 'Young up, old down'), size: 74, draw: (t, a) => { stack(a); tag(L('jongste wijn', 'youngest wine'), 540, 625, K(t + .6, t + 1) * a, 46); tag(L('oudste wijn: solera', 'oldest wine: solera'), 540, 1055, K(t + 1.6, t + 2) * a, 46); } },
    { t: 12, kop: L('Aftappen', 'Drawing off'), draw: (t, a) => { stack(a); const k = K(t + .6, t + 1.4) * a; arrow(540, 1150, 540, 1245, k, 10); tag(L('max. een derde per jaar', 'a third a year, at most'), 540, 1320, k, 46); } },
    { t: 19.5, kop: L('Bijvullen van boven', 'Topping up'), size: 80, draw: (t, a) => { stack(a); for (const [y, s] of [[685, .4], [900, 1.4]]) for (const x of [300, 540, 780]) arrow(x, y, x, y + 75, K(t + s, t + s + .5) * a, 10); tag(L('elke rij vult de rij eronder', 'each row fills the one below'), 540, 1300, K(t + 2, t + 2.4) * a, 44); } },
    { t: 27, kop: L('Alles in één fles', 'All in one bottle'), size: 84, draw: (t, a) => { bottle(300, 1270, 1.7, '#3a2a1c', a, false, OX); glass(780, 1270, 1.9, cs[2], K(t + .6, t + 1.1) * a); tag(L('veel jaren door elkaar', 'many years, blended'), 730, 600, K(t + 1.4, t + 1.8) * a, 42); } }],
  cues: L([[0, 4.3, 'Omdat er meer dan één oogst in de fles zit.'], [4.7, 11.7, 'De vaten liggen in rijen. Alleen uit de onderste wordt gebotteld.'], [12.2, 19.2, 'De onderste rij gaat dus nooit leeg. Er blijft oude wijn achter.'], [19.7, 26.7, 'De ruimte wordt gevuld met iets jongere wijn van erboven.'], [27.2, 35.7, 'Daarom blijft de huisstijl herkenbaar. Sherry met jaartal bestaat ook.']],
    [[0, 4.3, 'Because there is more than one harvest inside.'], [4.7, 11.7, 'The casks lie in rows. Only the bottom row gets bottled.'], [12.2, 19.2, 'So the bottom row never empties. Old wine stays behind.'], [19.7, 26.7, 'The gap is filled with slightly younger wine from above.'], [27.2, 35.7, 'That keeps the house style steady. Vintage sherry exists too.']]),
  end: L(['Oud en jong in één glas', 'De gids op vinovonk.com', 'Solera en criadera, rij voor rij'], ['Old and young together', 'The guide at vinovonk.com', 'Solera and criadera, row by row']),
  ev: [{ t: 5.4, type: 'pin', i: 0 }, { t: 13, type: 'ignite', i: 0 }, { t: 20.3, type: 'ignite', i: 1 }, { t: 28.3, type: 'stat' }] });
