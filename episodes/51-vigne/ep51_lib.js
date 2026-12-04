
// =====================================================================================================================
// ---------- episode 51: the judgment of the vineyard (Al-Anbiya 78-79) · « Histoires du Coran »
// Dawud and Sulayman are prophets: white silhouettes, faces hidden by the veil of light (prophet: true); Sulayman is still a
// boy (child: true). The owner of the vineyard (rust), the shepherd (slate blue) and the courtiers are faceless. Allah is never
// depicted (light, calligraphy). The Prophet Muhammad ﷺ is only named (hadith), never shown: two / one gold medallions.
// « the field was a vineyard », Dawud's first judgment, Sulayman's judgment (the owner keeps the sheep for their milk, wool and
// lambs; the shepherd tends the vineyard until it is as it was; then each takes back his own), « eleven years old », « Dawud
// adopted his son's judgment » = according to the exegetes / reports (Ibn Mas'ud and Ibn Abbas via al-Tabari, Ibn Kathir, al-Qurtubi).
// Central set: the vineyard at eye level (rows of vines on trellises, the middle path, olive trees, the city on its hill far
// away), revisited ripe -> grazed at night -> devastated -> growing back season after season -> ripe again; recurring motif:
// the bunch of grapes and the sheep; markers: the two judgments (two51), the seasons of the regrowth (grow51).
const SEED51 = 5100;
const NX51 = (...a) => Object.assign({}, ...a);
const DAW51 = Object.assign({}, DAW, { veilGlow: 0.3 });
const SUL51 = Object.assign({}, SUL, { child: true, veilGlow: 0.28 });
const OWN51 = { robe: '#7a3e26', wrap: '#e6dac0', skin: '#a8714f', trim: '#c9a35a', band: '#c9a35a', inner: '#dccfb2' };
const SHEP51 = { robe: '#3e5266', wrap: '#d6ccb4', skin: '#8f5f42', trim: '#a8987a', band: '#a8987a', inner: '#c8bea4' };
const COURT51 = [FOLK[0], FOLK[2], FOLK[4], FOLK[5], FOLK[7], FOLK[8]].map(p => Object.assign({}, p, { covered: false }));
const hY51 = y => Math.max(30, (y - 1290) * 1.05);       // height of a standing man by depth in the vineyard
const VY51 = [1334, 1378, 1436, 1516, 1626], VS51 = [0.38, 0.48, 0.62, 0.82, 1.08]; // vine rows: base y and scale
function seriesTag51(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 51', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText51(c, a) { ctaText29(c, a); }
const quote51 = quote42;
const fade51 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));

// ---------- a vine row on its trellis (vine41 of episode 41, without the collapse) that can be EATEN by the sheep:
// eat 0..1 (number or fn of x): leaves and bunches are bitten off (green stubs remain, torn leaves and trampled earth on the ground);
// ripe 0..1 = the bunches are dark and heavy; dim = night
function vine51(c, x0, x1, y, s, T, seed, o = {}) {
  T += 100; const nt = o.dim || 0, step = 150 * s, ph = 140 * s, ripe = o.ripe === undefined ? 1 : o.ripe;
  const n = Math.max(1, Math.round((x1 - x0) / step)), st = (x1 - x0) / n, tops = [];
  for (let i = 0; i <= n; i++) { const x = x0 + i * st, rr = rng(seed * 31 + i * 7), lean = (rr() - 0.5) * 0.08; tops.push({ x, tx: x + Math.sin(lean) * ph, ty: y - ph }); }
  const postC = mix('#5a4028', '#16141c', nt * 0.7);
  c.lineCap = 'round';
  tops.forEach(p => { c.fillStyle = 'rgba(10,6,4,0.22)'; c.beginPath(); c.ellipse(p.x, y + 1, 12 * s, 3 * s, 0, 0, 6.283); c.fill();
    c.strokeStyle = postC; c.lineWidth = 8 * s; c.beginPath(); c.moveTo(p.x, y); c.lineTo(p.tx, p.ty); c.stroke(); });
  c.strokeStyle = hexA(mix('#3a2a1a', '#0c0a10', nt), 0.7); c.lineWidth = 1.6 * s; c.beginPath();
  for (let i = 0; i < n; i++) { const a = tops[i], b = tops[i + 1]; c.moveTo(a.tx, a.ty + 4 * s); c.quadraticCurveTo((a.tx + b.tx) / 2, (a.ty + b.ty) / 2 + 6 * s, b.tx, b.ty + 4 * s); } c.stroke();
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const a = tops[i], b = tops[i + 1], ex = clamp(typeof o.eat === 'function' ? o.eat((a.x + b.x) / 2) : (o.eat || 0)), sw = Math.sin(T * 0.8 + a.x * 0.01) * 2 * s;
    const wy = q => (1 - q) * (1 - q) * (a.ty + 4 * s) + 2 * (1 - q) * q * ((a.ty + b.ty) / 2 + 10 * s) + q * q * (b.ty + 4 * s), wx = q => lerp(a.tx, b.tx, q);
    const leafC = mix('#5e8c36', '#182620', nt * 0.75), leafD = mix(leafC, '#000000', 0.3), leafL = mix(leafC, '#e8f0a0', 0.25 * (1 - nt));
    const tq = 0.42 + r() * 0.16, tx = lerp(a.x, b.x, tq);
    limb(c, [tx, y], [tx + 14 * s, lerp(y, wy(tq), 0.5)], [wx(tq) - 4 * s, wy(tq) + 6 * s], 12 * s, 7 * s, mix('#5a3a22', '#18141a', nt * 0.7));
    const L = []; for (let k = 0; k < 16; k++) L.push([r(), (r() - 0.62) * ph * 0.5, (16 + r() * 11) * s, r() * 6, r(), r()]);
    const G = []; for (let j = 0; j < 3; j++) G.push([0.18 + 0.3 * j + (r() - 0.5) * 0.12, r(), r()]);
    // bitten leaves: a short green stalk where a leaf was
    const leafAt = ([q, dy, R, rot, cv, gone], up, col2) => { const lx = wx(q) + sw, ly = Math.min(y - R * 0.3, wy(q) + dy - up);
      if (gone < ex * 0.9) { c.strokeStyle = hexA(leafD, 0.85); c.lineWidth = Math.max(1, 2 * s); c.beginPath(); c.moveTo(wx(q), wy(q)); c.lineTo(lx + R * 0.15, ly + R * 0.3); c.stroke(); return; }
      leaf33(c, lx, ly, R, rot, col2(cv)); };
    L.slice(0, 8).forEach(l => leafAt(l, 0, cv => cv > 0.5 ? leafD : leafC));
    G.forEach(([q, cv, has]) => { if (has < ex * 1.05) { // a bare bunch stem
        if (ex > 0.3) { c.strokeStyle = hexA(mix('#6a5a2a', '#141010', nt), 0.8); c.lineWidth = Math.max(1, 1.8 * s); c.beginPath(); c.moveTo(wx(q), wy(q) + 4 * s); c.lineTo(wx(q) + 2 * s, wy(q) + 18 * s); c.stroke(); } return; }
      grapes33(c, wx(q) + sw * 0.5, wy(q) + 4 * s, s * (0.85 + 0.45 * ripe), ripe > 0.5 && cv > 0.3 ? '#4a1e48' : (ripe > 0.2 ? '#8aa040' : '#9ab860'), nt * 0.5); });
    L.slice(8).forEach(l => leafAt(l, 6 * s, cv => cv > 0.6 ? leafL : leafC));
    if (ex > 0.35) { const rg = rng(seed * 13 + i); for (let k = 0; k < 8; k++) { const gx = lerp(a.x, b.x, rg()), gy = y + (rg() - 0.3) * 8 * s; // torn leaves, crushed grapes and hoof marks
      const kind = rg(); c.fillStyle = hexA(kind > 0.6 ? mix('#5a7a30', '#141a14', nt) : kind > 0.3 ? mix('#3a1a30', '#0c080c', nt) : mix('#4a3420', '#0c0a0a', nt), 0.75 * (ex - 0.35) / 0.65);
      c.beginPath(); c.ellipse(gx, gy, (kind > 0.3 ? 7 : 4) * s, (kind > 0.3 ? 3 : 2.4) * s, rg() - 0.5, 0, 6.283); c.fill(); } }
  }
}

// ---------- a sheep that can walk (legs driven by a phase), graze low, or reach up with its head into the vine (browse)
// o: col, walk (phase in steps, null = standing), graze, browse 0..1 (head up toward the leaves), lamb (smaller, lighter), night
function sheepStep51(dist, s) { return dist / (60 * s); }
function sheep51(c, x, y, s, T, dir = 1, o = {}) {
  T += 100; const wool = o.col || '#ebe3d2', nt = o.night || 0, wl = mix(wool, '#3a3a4a', nt * 0.7), dk = mix(wl, '#000000', 0.32), lt = mix(wl, '#ffffff', 0.4 * (1 - nt));
  c.save(); c.translate(x, y); c.scale(s * dir, s); if (o.lamb) c.scale(0.62, 0.62);
  c.fillStyle = 'rgba(10,6,4,0.25)'; c.beginPath(); c.ellipse(4, 2, 62, 8, 0, 0, 6.283); c.fill();
  const wk = o.walk === undefined || o.walk === null ? null : o.walk * Math.PI, bob = wk === null ? 0 : Math.abs(Math.sin(wk)) * 2.5;
  c.strokeStyle = mix('#2a2018', '#0a0a0e', nt * 0.5); c.lineWidth = 7; c.lineCap = 'round';
  [[-36, 0], [-22, 1], [26, 1], [40, 0]].forEach(([lx, p], i) => { const sw = wk === null ? 0 : Math.sin(wk + p * Math.PI + (i > 1 ? Math.PI / 2 : 0)) * 9, lift = wk === null ? 0 : Math.max(0, Math.cos(wk + p * Math.PI + (i > 1 ? Math.PI / 2 : 0))) * 5;
    c.beginPath(); c.moveTo(lx, -40 - bob); c.quadraticCurveTo(lx + sw * 0.3, -20, lx + 2 + sw, -lift); c.stroke(); });
  c.translate(0, -bob);
  for (let k = 0; k < 10; k++) { const bx = -44 + k * 10, by = -62 + Math.sin(k * 1.7) * 9; const g = c.createRadialGradient(bx - 6, by - 8, 2, bx, by, 24);
    g.addColorStop(0, lt); g.addColorStop(1, dk); c.fillStyle = g; c.beginPath(); c.arc(bx, by, 22, 0, 6.283); c.fill(); }
  const gz = o.graze ? 0.5 + 0.5 * Math.sin(T * 0.7 + x * 0.05) : 0, br = o.browse || 0;
  c.save(); c.translate(52, -66); c.rotate(0.15 + gz * 0.9 - br * (0.9 + 0.12 * Math.sin(T * 2.2 + x)));
  const hc = mix('#2a2220', '#0c0a0e', nt * 0.5);
  c.fillStyle = hc; c.beginPath(); c.ellipse(14, 4, 17, 11, 0.3, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(2, -8, 10, 4, -0.6, 0, 6.283); c.fill();
  c.restore(); c.restore();
}

// ---------- the vineyard at eye level (central set)
// o: z cx cy shake; sky / to / k (skyStops of episode 26); night (0..1); moon {x, y}; eat (number | fn of x); ripe; dim;
//    sheep: [[x, y, dir, {walk, graze, browse, lamb}], …]; items(push) (sorted by y and interleaved with the vine rows); light {x, a};
//    sunA/sunX/sunY; fg (false = no blurred foreground vines); vision; dark; tint; post
function vineyard51(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1250, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, dim = clamp(nt * 0.85 + (o.dim || 0)), eat = o.eat || 0, ripe = o.ripe === undefined ? 1 : o.ripe;
  sky0(c, skyStops(o.sky || 'gold', o.to || null, o.k || 0));
  if (nt > 0.3) { stars(c, T, 260, SEED51 + 1, [-900, -500, W + 1800, 1200], nt - 0.2); }
  if (o.moon) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, o.moon.x, o.moon.y, 300, '#c8d8ff', 0.25); c.restore(); moon(c, o.moon.x, o.moon.y, o.moon.r || 40, 0.95, o.moon.ph || 0.7); }
  if (o.sunA) bigSun30(c, o.sunX === undefined ? 860 : o.sunX, o.sunY === undefined ? 1000 : o.sunY, 50, o.sunCol || '#ffd890', o.sunA);
  cloudBank(c, T, 300, 6, mix('#fff0dc', '#2a3050', nt), 0.07, SEED51 + 8, 8);
  const fogC = mix(o.haze || '#f4d8b8', '#26304a', dim);
  // the far hills and the city on its hill (lamps at night)
  ridgeW(c, 1110, 220, 0.0026, SEED51 + 5, mix('#8a8aa6', '#1a1e36', dim)); hazeW(c, 1160, 260, fogC, 0.5);
  city(c, 640, 1140, 1212, 120, 0.42, mix('#d8c4a0', '#3a3a50', dim * 0.9), SEED51 + 9, { walls: true, palace: true });
  if (nt > 0.3) { const r = rng(SEED51 + 10); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const lx = 700 + r() * 420, ly = 1120 + r() * 80;
    c.fillStyle = `rgba(255,200,120,${0.7 * nt * (0.6 + 0.4 * Math.sin(T * 2 + i))})`; c.fillRect(lx, ly, 3, 4); } c.restore(); }
  hazeW(c, 1225, 90, fogC, 0.35);
  ridgeW(c, 1250, 70, 0.004, SEED51 + 11, mix('#8a8a5a', '#1e2430', dim)); hazeW(c, 1290, 120, fogC, 0.3);
  { const top = mix('#7a8a48', '#22262e', dim * 0.85), bot = mix('#5a4630', '#121218', dim * 0.85);
    const g = c.createLinearGradient(0, 1290, 0, H + 300); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(-2600, 1290, 6300, H + 1200); }
  // a row of old olive trees behind the vineyard
  for (let i = 0, r = rng(SEED51 + 12); i < 20; i++) { const x = -800 + i * 140 + r() * 50, ss = 0.95 + r() * 0.3;
    oliveTree(c, x, 1300, ss, mix('#6a7a4a', '#1a2420', dim * 0.85), mix('#4a5a34', '#10161a', dim * 0.85), Math.sin(T * 0.6 + i) * 2); }
  // the middle path
  { const pc = mix('#c8b080', '#3a3a44', dim * 0.8), pg = c.createLinearGradient(0, 1300, 0, 2000); pg.addColorStop(0, hexA(pc, 0)); pg.addColorStop(0.5, hexA(pc, 0.24)); pg.addColorStop(1, hexA(pc, 0.32));
    c.fillStyle = pg; c.save(); c.filter = 'blur(6px)'; c.beginPath(); c.moveTo(510, 1300); c.lineTo(570, 1300); c.lineTo(900, H + 300); c.lineTo(180, H + 300); c.closePath(); c.fill(); c.restore(); }
  // depth-sorted actors, interleaved with the rows of vines
  const it = [], push = (y, fn) => it.push({ y, fn });
  (o.sheep || []).forEach(([x, y, d, so = {}], i) => push(y, cc => sheep51(cc, x, y, hY51(y) / 300 * 0.62, T + i * 0.9, d, NX51({ night: nt, col: i % 5 === 3 ? '#3a302a' : (i % 2 ? '#ebe3d2' : '#dcd0b8') }, so))));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y); let k = 0; const flush = yy => { while (k < it.length && it[k].y <= yy) it[k++].fn(c); };
  VY51.forEach((y, j) => { flush(y); c.strokeStyle = hexA('#2a1a0c', 0.22); c.lineWidth = 2 + j; c.beginPath(); c.moveTo(-2600, y + 4 + j * 2); c.lineTo(3600, y + 4 + j * 2); c.stroke();
    const vo = { eat, ripe, dim };
    if (j < 4) vine51(c, -1000 + (j % 2) * 60 * VS51[j], 2100, y, VS51[j], T, SEED51 + 200 + j, vo);
    else { vine51(c, -1400, 250, y, VS51[j], T, SEED51 + 204, vo); vine51(c, 830, 2400, y, VS51[j], T, SEED51 + 205, vo); } });
  { const r = rng(SEED51 + 210); for (let i = 0; i < 60; i++) { const q = r(), yy = 1640 + q * 520, x = -500 + r() * 2100, sz = 2 + q * 10, cv = r();
    c.fillStyle = hexA(mix(mix('#7a6a44', '#8a7a5a', 0.3), cv > 0.5 ? '#1a1410' : '#fff4e0', 0.4), 0.5 * (1 - dim * 0.6)); c.beginPath(); c.ellipse(x, yy, sz, sz * 0.45, 0, 0, 6.283); c.fill(); } }
  flush(1e9);
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 360);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 10, bc => { vine51(bc, -700, 160, 2140, 2.3, T, SEED51 + 220, { eat, ripe, dim }); vine51(bc, 1000, 1900, 2160, 2.3, T, SEED51 + 221, { eat, ripe, dim }); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(14,24,64,${0.26 * nt})`; c.fillRect(0, 0, W, H); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 860, 200, 900, '#6a88d0', 0.12 * nt); c.restore(); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.35 + 0.25 * dim})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// a person in the vineyard (depth-sorted item)
function person51(push, who, T, o) { push(o.y, cc => fig(cc, who, NX51({ h: hY51(o.y), dir: 1, t: T, light: 1, wind: 0.3, ink: 0.65 }, o))); }
// the night flock: sheep coming in by the path and spreading among the rows (positions driven by time, they enter from the left edge)
function nightFlock51(T, q, n = 9) { const L = [], r = rng(SEED51 + 30);
  for (let i = 0; i < n; i++) { const y = [1350, 1400, 1450, 1470, 1540, 1560, 1600, 1660, 1700][i % 9], tx = 160 + r() * 800, dist = Math.min(Math.max(0, q * 230 - i * 45), tx + 120), x = -120 + dist;
    const arrived = dist >= tx + 119; L.push([x, y, 1, { walk: arrived ? null : sheepStep51(dist, hY51(y) / 300 * 0.62), browse: arrived ? 0.6 + 0.4 * Math.sin(T * 0.8 + i) : 0, graze: false }]); }
  return L; }
const GRAZE51 = (() => { const r = rng(SEED51 + 31), L = []; [[1352, 5], [1395, 4], [1450, 4], [1540, 3], [1600, 2], [1690, 2]].forEach(([y, n], j) => { for (let i = 0; i < n; i++) L.push([-120 + r() * 1320, y + (r() - 0.5) * 10, r() > 0.5 ? 1 : -1, { browse: r() > 0.4 ? 1 : 0, graze: r() > 0.6, lamb: r() > 0.85 }]); }); return L; })();
const browse51 = T => GRAZE51.map(([x, y, d, so], i) => [x, y, d, NX51(so, { browse: so.browse ? 0.55 + 0.45 * Math.sin(T * 0.9 + i * 1.7) : 0 })]);

// ---------- the court: Dawud on the throne, Sulayman (a boy) standing at his side, the owner and the shepherd before them, courtiers along the walls
// o: z cx cy; dk = Dawud {reach, armUp}; sk = Sulayman {reach, armUp, x, a}; own {x, reach, armUp, dir}; shep {x, reach, dir}; courtiers (bool); thGlow; light (rings on Sulayman); dim
const THX51 = 470, THY51 = 1330, THS51 = 0.62;
function court51(c, T, o = {}) {
  court35(c, T, { z: o.z || 1, cx: o.cx || 540, cy: o.cy || 1300, throne: true, thX: THX51, thY: THY51, thS: THS51, thGlow: o.thGlow || 0, dim: o.dim || 0, fg: o.fg,
    walkers: cc => {
      if (o.courtiers !== false) [[110, 1300, 1], [210, 1318, 1], [870, 1300, -1], [960, 1318, -1]].forEach(([x, y, d], i) => fig(cc, COURT51[i], { x, y, h: 300 + (y - 1300) * 1.2, dir: d, t: T + i * 1.7, light: 0.8, wind: 0.05, ink: 0.6 }));
      const dk = o.dk || {}; fig(cc, DAW51, { x: THX51, y: THY51 - 236 * THS51, h: 300 * THS51 * 1.35, pose: 'sit', dir: 1, t: T, light: 1.05, wind: 0.05, ink: 0.65, reach: dk.reach || 0, armUp: dk.armUp || 0 });
      const sk = o.sk || {}; if (sk.a !== 0) { const sx = sk.x || 700, sy = 1352; if (o.light) { cc.save(); cc.globalCompositeOperation = 'lighter'; glow(cc, sx, sy - 160, 260, '#fff0c8', 0.25 * o.light); cc.restore(); }
        fig(cc, SUL51, { x: sx, y: sy, h: 330, dir: sk.dir || -1, t: T + 2, light: 1.05, wind: 0.05, ink: 0.65, reach: sk.reach || 0, armUp: sk.armUp || 0, walk: sk.walk });
        if (o.light) lightRings(cc, sx, sy - 220, T, 0.1 * o.light, 3, 300); }
      const ow = o.own === false ? null : NX51({ x: 230, dir: 1 }, o.own || {}), sh = o.shep === false ? null : NX51({ x: 880, dir: -1 }, o.shep || {});
      if (ow) fig(cc, OWN51, { x: ow.x, y: 1600, h: 470, dir: ow.dir, t: T + 4, light: 0.95, wind: 0.05, ink: 0.7, reach: ow.reach || 0, armUp: ow.armUp || 0 });
      if (sh) fig(cc, SHEP51, { x: sh.x, y: 1615, h: 480, dir: sh.dir, t: T + 6, light: 0.95, wind: 0.05, ink: 0.7, reach: sh.reach || 0, staff: true });
      if (o.post) o.post(cc); } });
}

// ---------- close-up: the bowl of milk (the promise). A clay jug held by a sleeve (off-frame) pours milk into a wooden bowl on a flat stone;
// behind, out of focus: the ewe and her lamb, a bundle of wool, the vineyard. fill 0..1, pour 0..1, wool 0..1 (fleece appears), lamb 0..1
function milk51(c, T, o = {}) { T += 100; const z = o.z || 1; c.setTransform(1, 0, 0, 1, 0, 0);
  const fill = clamp(o.fill || 0), pour = clamp(o.pour || 0);
  // background: the vineyard at golden hour, out of focus, + the ewe and her lamb
  blurLayer(c, 16, bc => { bc.save(); vineyard51(bc, T, { sky: 'gold', sunA: 0.6, sunX: 300, sunY: 980, fg: false, ripe: 0.2, eat: 0.6 }); bc.restore(); }, 0);
  c.setTransform(1, 0, 0, 1, 0, 0); cam(c, z, o.cx || 540, o.cy || 1100);
  blurLayer(c, 6, bc => { sheep51(bc, 820, 1350, 2.1, T, -1, { graze: true }); if ((o.lamb || 0) > 0) { bc.globalAlpha = clamp(o.lamb); sheep51(bc, 640, 1390, 2.1, T + 3, -1, { lamb: true, col: '#f2ece0' }); bc.globalAlpha = 1; } }, 1);
  // the flat stone (table)
  const st = '#a89478', g = c.createLinearGradient(0, 1380, 0, 1700); g.addColorStop(0, mix(st, '#fff0d8', 0.3)); g.addColorStop(1, mix(st, '#1a1008', 0.5));
  c.fillStyle = g; c.beginPath(); c.moveTo(-200, 1440); c.quadraticCurveTo(540, 1360, 1280, 1430); c.lineTo(1280, 2400); c.lineTo(-200, 2400); c.closePath(); c.fill();
  c.fillStyle = hexA('#fff0d8', 0.25); c.beginPath(); c.moveTo(-200, 1440); c.quadraticCurveTo(540, 1360, 1280, 1430); c.lineTo(1280, 1450); c.quadraticCurveTo(540, 1382, -200, 1462); c.closePath(); c.fill();
  // the bundle of wool on the stone (left)
  if ((o.wool || 0) > 0) { c.save(); c.globalAlpha = clamp(o.wool); basket33(c, 190, 1580, 2.0, { col: '#b8925a' }); const r = rng(SEED51 + 40); for (let i = 0; i < 40; i++) { const a = r() * 3.14, d = Math.sqrt(r()), wx = 190 + Math.cos(a) * 92 * d, wy = 1470 - Math.sin(a) * 60 * d;
    const gw = c.createRadialGradient(wx - 5, wy - 6, 1, wx, wy, 20); gw.addColorStop(0, '#fffaf0'); gw.addColorStop(0.7, '#e8dcc4'); gw.addColorStop(1, '#b8a888'); c.fillStyle = gw; c.beginPath(); c.ellipse(wx, wy, 20 + r() * 8, 14 + r() * 5, r() - 0.5, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(150,130,100,0.5)'; c.lineWidth = 1.5; c.beginPath(); c.arc(wx + 3, wy + 2, 8, 0.5, 2.6); c.stroke(); } c.restore(); }
  // the wooden bowl
  const bx = 600, by = 1560, R = 210;
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse(bx + 20, by + 10, R * 1.05, 34, 0, 0, 6.283); c.fill();
  const wg = c.createLinearGradient(bx - R, 0, bx + R, 0); wg.addColorStop(0, '#c8884a'); wg.addColorStop(0.4, '#8a5228'); wg.addColorStop(1, '#3a200e');
  c.fillStyle = wg; c.beginPath(); c.moveTo(bx - R, by - 150); c.bezierCurveTo(bx - R, by - 10, bx - R * 0.5, by + 6, bx, by + 6); c.bezierCurveTo(bx + R * 0.5, by + 6, bx + R, by - 10, bx + R, by - 150); c.closePath(); c.fill();
  c.strokeStyle = hexA('#2a140a', 0.35); c.lineWidth = 3; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(bx, by - 150 + k * 22, R * (1 - k * 0.05), 30, 0, 0.15, Math.PI - 0.15); c.stroke(); }
  c.fillStyle = '#5a341a'; c.beginPath(); c.ellipse(bx, by - 150, R, 44, 0, 0, 6.283); c.fill();
  c.fillStyle = '#2a160a'; c.beginPath(); c.ellipse(bx, by - 148, R * 0.9, 36, 0, 0, 6.283); c.fill();
  if (fill > 0) { const mr = R * (0.62 + 0.28 * fill), my = by - 148 + 34 * (1 - fill) * 0.9; // the milk surface rising, ripples where the stream falls
    const mg = c.createRadialGradient(bx - 40, my - 10, 10, bx, my, mr); mg.addColorStop(0, '#fffdf6'); mg.addColorStop(1, '#e8e0cc'); c.fillStyle = mg; c.beginPath(); c.ellipse(bx, my, mr, 36 * (0.62 + 0.38 * fill), 0, 0, 6.283); c.fill();
    if (pour > 0) { c.strokeStyle = 'rgba(200,190,170,0.5)'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { const p = (T * 0.8 + k / 3) % 1; c.beginPath(); c.ellipse(bx + 30, my, 20 + p * 120, (6 + p * 22) * 0.9, 0, 0, 6.283); c.globalAlpha = (1 - p) * pour; c.stroke(); } c.globalAlpha = 1; } }
  c.strokeStyle = '#c8884a'; c.lineWidth = 6; c.beginPath(); c.ellipse(bx, by - 150, R - 3, 42, 0, Math.PI + 0.1, -0.1); c.stroke();
  // the jug and the stream of milk
  if (pour > 0) { const jx = 770, jy = 1080 - 80 * (1 - pour), ang = -2.05 * ease(clamp(pour * 1.3)), sn = Math.sin(ang), cs = Math.cos(ang);
    const lip = [jx + 142 * sn, jy - 142 * cs], sy1 = by - 148 + 34 * (1 - fill) * 0.9;
    if (pour > 0.6) { const k = clamp((pour - 0.6) / 0.4); c.strokeStyle = `rgba(250,246,236,${0.95 * k})`; c.lineWidth = 15; c.lineCap = 'round'; c.beginPath(); c.moveTo(lip[0], lip[1]); c.quadraticCurveTo(lip[0] - 40, lip[1] + 60, bx + 40, sy1); c.stroke();
      c.strokeStyle = `rgba(255,255,255,${0.6 * k})`; c.lineWidth = 4; c.beginPath(); c.moveTo(lip[0] - 3, lip[1]); c.quadraticCurveTo(lip[0] - 44, lip[1] + 60, bx + 36, sy1); c.stroke(); }
    c.save(); c.translate(jx, jy); c.rotate(ang);
    const jg = c.createLinearGradient(-90, 0, 90, 0); jg.addColorStop(0, '#d89060'); jg.addColorStop(0.45, '#a8603a'); jg.addColorStop(1, '#4a2414');
    c.fillStyle = jg; c.beginPath(); c.moveTo(-40, -132); c.quadraticCurveTo(-110, -40, -80, 60); c.quadraticCurveTo(0, 110, 80, 60); c.quadraticCurveTo(110, -40, 40, -132); c.closePath(); c.fill();
    c.fillStyle = '#9a5430'; c.beginPath(); c.moveTo(-40, -132); c.lineTo(-52, -146); c.lineTo(52, -146); c.lineTo(40, -132); c.closePath(); c.fill();
    c.fillStyle = '#8a4a28'; c.beginPath(); c.ellipse(0, -146, 54, 13, 0, 0, 6.283); c.fill(); c.fillStyle = '#f4efe2'; c.beginPath(); c.ellipse(0, -146, 42, 8, 0, 0, 6.283); c.fill();
    c.strokeStyle = hexA('#2a1208', 0.4); c.lineWidth = 3; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-96 + k * 4, -30 + k * 26); c.quadraticCurveTo(0, -14 + k * 26, 96 - k * 4, -30 + k * 26); c.stroke(); }
    c.restore();
    const hb = [jx - 70 * sn, jy + 70 * cs]; sleeve48(c, 1180, 800, hb[0] + 30, hb[1] - 30, OWN51.robe, OWN51.skin, 80, { cuff: '#c9a35a' }); }
  // a warm light on the bowl (the promise)
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, bx, by - 160, 380, '#ffe8b8', 0.3 * o.glow); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.3, W / 2, H * 0.6, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, 'rgba(8,6,4,0.45)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}

// ---------- markers
// the two judgments: two medallions; k1, k2 = lit; each with a pictogram (1: the sheep go to the owner; 2: sheep <-> vine, then each takes back his own)
function sheepIcon51(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; [[-10, -4], [0, -8], [10, -4], [-4, 2], [6, 2]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 8, 0, 6.283); c.fill(); });
  c.beginPath(); c.ellipse(18, -6, 6, 4, 0.3, 0, 6.283); c.fill(); c.lineWidth = 2.5; c.strokeStyle = col; [-9, -2, 5, 11].forEach(lx => { c.beginPath(); c.moveTo(lx, 6); c.lineTo(lx, 14); c.stroke(); }); c.restore(); }
function grapeIcon51(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; [[-8, -8], [0, -8], [8, -8], [-4, -1], [4, -1], [0, 6]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 5, 0, 6.283); c.fill(); });
  c.strokeStyle = col; c.lineWidth = 2.5; c.beginPath(); c.moveTo(0, -13); c.lineTo(3, -20); c.stroke(); c.beginPath(); c.ellipse(9, -17, 6, 3, -0.4, 0, 6.283); c.fill(); c.restore(); }
function two51(c, k1, k2, a, y = 620, lbl = ['JUGEMENT DE DAWUD', 'JUGEMENT DE SOULAYMAN']) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(70, y - 110, 940, 230, 28); c.fill();
  [[300, k1, 0], [780, k2, 1]].forEach(([x, k, i]) => { const on = clamp(k), col = on > 0.5 ? '#2a1a08' : '#fbe7c6', sc = 1 + 0.1 * Math.sin(Math.PI * clamp(on * 1.5));
    c.save(); c.translate(x, y - 20); c.scale(sc, sc);
    c.strokeStyle = on > 0 ? '#f6c453' : 'rgba(251,231,198,0.45)'; c.lineWidth = 4; c.beginPath(); c.roundRect(-120, -55, 240, 110, 26); c.stroke();
    if (on > 0) { c.fillStyle = hexA('#f6c453', 0.9 * on); c.beginPath(); c.roundRect(-116, -51, 232, 102, 22); c.fill(); }
    if (i === 0) { sheepIcon51(c, -55, 4, 1.6, col); c.strokeStyle = col; c.lineWidth = 4; c.beginPath(); c.moveTo(-14, 0); c.lineTo(22, 0); c.moveTo(12, -9); c.lineTo(22, 0); c.lineTo(12, 9); c.stroke(); grapeIcon51(c, 62, 8, 1.8, col); }
    else { sheepIcon51(c, -62, 4, 1.5, col); grapeIcon51(c, 66, 8, 1.7, col); c.strokeStyle = col; c.lineWidth = 3.5; c.beginPath(); c.moveTo(-22, -10); c.lineTo(22, -10); c.moveTo(14, -17); c.lineTo(22, -10); c.lineTo(14, -3); c.moveTo(22, 12); c.lineTo(-22, 12); c.moveTo(-14, 5); c.lineTo(-22, 12); c.lineTo(-14, 19); c.stroke(); }
    c.restore();
    textGlow(c, lbl[i], x, y + 80, on > 0 ? '700 25px Lora' : '600 24px Lora', on > 0 ? '#f6c453' : '#fbe7c6', on > 0 ? 1 : 0.8, '#000', 8); });
  c.restore(); }
// the regrowth: four seasons (dots) and a vine leaf that fills; n 0..4
function grow51(c, n, a, y = 1660, lbl = 'SAISON APRÈS SAISON') { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(150, y - 70, 780, 150, 28); c.fill();
  for (let i = 0; i < 4; i++) { const x = 260 + i * 140, k = clamp(n - i); c.strokeStyle = 'rgba(251,231,198,0.6)'; c.lineWidth = 3; c.beginPath(); c.arc(x, y - 10, 22, 0, 6.283); c.stroke();
    if (k > 0) { c.fillStyle = hexA(i === 3 ? '#a05aa0' : '#8ab84a', k); c.beginPath(); c.arc(x, y - 10, 18 * k, 0, 6.283); c.fill(); }
    if (i < 3) { c.strokeStyle = 'rgba(251,231,198,0.35)'; c.beginPath(); c.moveTo(x + 30, y - 10); c.lineTo(x + 110, y - 10); c.stroke(); } }
  grapeIcon51(c, 830, y - 6, 3 * (0.6 + 0.4 * clamp(n - 3)), mix('#7a7a6a', '#6a2a6a', clamp(n - 3)));
  textGlow(c, n >= 3.95 ? 'COMME AVANT' : lbl, 540, y + 52, '600 26px Lora', n >= 3.95 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 10);
  c.restore(); }
// two rewards / one reward (the hadith): gold medallions
function rewards51(c, k1, k2, a, y = 700) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(80, y - 120, 920, 260, 28); c.fill();
  const med = (x, yy, k) => { if (k <= 0) return; c.save(); c.globalAlpha = a * k; c.globalCompositeOperation = 'lighter'; glow(c, x, yy, 80, '#ffd890', 0.4); c.restore();
    c.save(); c.globalAlpha = a * k; const g = c.createRadialGradient(x - 10, yy - 10, 4, x, yy, 34); g.addColorStop(0, '#fff2b8'); g.addColorStop(1, '#c08a20'); c.fillStyle = g; c.beginPath(); c.arc(x, yy, 34 * (0.7 + 0.3 * k), 0, 6.283); c.fill();
    star4(c, x, yy, 18, '#fffbe8', 0.9); c.restore(); };
  med(220, y - 30, clamp(k1 * 2)); med(320, y - 30, clamp(k1 * 2 - 1)); med(760, y - 30, clamp(k2));
  textGlow(c, 'TOMBE JUSTE', 270, y + 50, '700 28px Lora', '#f6c453', clamp(k1 * 2), '#000', 8); textGlow(c, '2 RÉCOMPENSES', 270, y + 92, '600 26px Lora', '#fbe7c6', clamp(k1 * 2), '#000', 8);
  textGlow(c, 'SE TROMPE', 760, y + 50, '700 28px Lora', '#f6c453', clamp(k2), '#000', 8); textGlow(c, '1 RÉCOMPENSE', 760, y + 92, '600 26px Lora', '#fbe7c6', clamp(k2), '#000', 8);
  c.restore(); }

// ---------- the hero frame (first and last image): the vineyard by moonlight, the sheep browsing among the vines, the city asleep on its hill
const HERO51 = { sky: 'night', night: 1, z: 1.5, cx: 540, cy: 1560, eat: 0.35, ripe: 1 };
const HEROSH51 = [[300, 1700, 1, { browse: 1 }], [760, 1720, -1, { browse: 1 }], [520, 1790, 1, { graze: true }], [640, 1660, -1, { lamb: true, graze: true }], [150, 1760, 1, { browse: 1 }], [930, 1780, -1, { browse: 1, col: '#3a302a' }]];
function hero51(c, T, o = {}) { vineyard51(c, T, NX51(HERO51, { sheep: browse51(T).filter(s => s[1] < 1600).concat(HEROSH51.map(([x, y, d, so], i) => [x, y, d, NX51(so, { browse: so.browse ? 0.55 + 0.45 * Math.sin(T * 0.9 + i * 2.1) : 0 })])) }, o)); }
function hookTexts51(c, a) { if (a <= 0) return; quote2(c, 'EN UNE SEULE NUIT…', 'TOUT A ÉTÉ DÉVORÉ', a, 260, 72, 76); seriesTag51(c, a); }
