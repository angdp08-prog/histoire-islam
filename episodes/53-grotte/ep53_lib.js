
// =====================================================================================================================
// ---------- episode 53: the cave of Thawr (At-Tawba 40, Al-Anfal 30) · « Histoires du Coran »
// Sahih al-Bukhari 3653 (« I raised my head and saw the feet of the people… — What do you think of two, of whom Allah is the
// third? »), Sahih Muslim 2381, Sahih al-Bukhari 3905-3906 (three nights in the cave of Thawr, the shepherd 'Amir ibn Fuhayra and
// his sheep, the guide and the two mounts, the reward of Quraysh, Medina waiting every morning); Ibn Ishaq / Ibn Kathir ('Ali in
// the bed under the green cloak, the sheep erasing the tracks).
// The Prophet Muhammad ﷺ is NEVER shown, not even as a silhouette or a light; Abu Bakr is not shown either: the camera IS inside
// the cave with them (point of view), their words = calligraphy. 'Ali (asleep under the green cloak), the trackers, the men of
// Quraysh, the shepherd, the guide and the people of Medina are faceless. Allah is never depicted (soft light, calligraphy).
// The spider web and the doves (weak narrations) are not used. No violence (the trackers only search).
// Central set revisited: the cave seen from inside, a low wide mouth open on the mountains of Mecca at night; the trackers'
// legs and their moonlit shadows stretching into the cave (the hadith: « I saw their feet »). Recurring motif: the moonlight patch
// on the cave floor; markers: the route Mecca -> Thawr -> Medina, the three nights, the five words.
const SEED53 = 5300;
const NX53 = (...a) => Object.assign({}, ...a);
function seriesTagS53(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 53', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText53(c, a) { ctaText29(c, a); }
const fade53 = (t, t0, t1, d) => ramp(t, t0, 0.25) * (t1 === null ? 1 - seg(t, d - 0.4, d) : 1 - ramp(t, t1 - 0.55, 0.25));
const frac53 = x => x - Math.floor(x);
// the trackers (men of Quraysh): dark, dusty robes; the shepherd; the guide; 'Ali under the green cloak
const TRK53 = [{ robe: '#3a3448', wrap: '#cdbb98', skin: '#8f5f42', inner: '#6a5e50' }, { robe: '#2e3a3a', wrap: '#d6c8a8', skin: '#a8714f', inner: '#5c5a52' },
  { robe: '#5a2e2a', wrap: '#bfae8c', skin: '#94664a', inner: '#6e5e4a' }, { robe: '#3e4430', wrap: '#d0c4a6', skin: '#9a6a4c', inner: '#5a584a' }];
const SHEP53 = { robe: '#6a5a3a', wrap: '#e2d6bc', skin: '#7a4e34', inner: '#cfc2a4' };
const GUIDE53 = { robe: '#7a4a2a', wrap: '#2e2a26', skin: '#8f5f42', inner: '#c8b894', trim: '#c09048' };
const ALI53 = { robe: '#2f6a3e', wrap: '#24402c', skin: '#9a6a4c', trim: '#c8b070' };

// ---------- the mouth of the cave, seen from inside: low and wide, the sill (floor edge) almost flat
const SILL53 = 1085, LEDGE53 = 1074;
const MOUTH53 = (() => { const P = [];
  for (let i = 0; i <= 48; i++) { const an = Math.PI + i / 48 * Math.PI, rr = 1 + 0.07 * noise1(i * 0.5, SEED53) + 0.03 * Math.sin(i * 2.3);
    P.push([540 + Math.cos(an) * 380 * rr, SILL53 + Math.sin(an) * 440 * rr * (0.9 + 0.1 * Math.abs(Math.cos(an)))]); }
  for (let i = 1; i < 24; i++) { const x = 920 - i * (760 / 24); P.push([x, SILL53 + 4 * Math.sin(i * 1.9) + 3 * noise1(i * 0.7, SEED53 + 1)]); }
  return P; })();
function mouthPath53(c) { c.moveTo(MOUTH53[0][0], MOUTH53[0][1]); MOUTH53.forEach(p => c.lineTo(p[0], p[1])); c.closePath(); }
const topLip53 = x => { let best = 0, by = 640; for (let i = 0; i <= 48; i++) { const d = Math.abs(MOUTH53[i][0] - x); if (i === 0 || d < best) { best = d; by = MOUTH53[i][1]; } } return by; };

// the view through the mouth: sky, moon, stars, far ranges of Mecca, a few lamps of the town far below, the ledge outside
// o: night, sky/to/k (sky40), moon {x, y, r, ph}, sunA/sunX/sunY, lamps
function thawrView53(c, T, o) {
  const nt = o.night === undefined ? 1 : o.night;
  sky40(c, o.sky || (nt > 0.5 ? 'night' : 'day'), o.to || null, o.k || 0);
  if (nt > 0.3) stars(c, T, 140, SEED53 + 1, [-400, 300, W + 800, 800], nt);
  if (o.moon) { const m = o.moon; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, m.x, m.y, 260, '#c8d8ff', 0.28); c.restore(); moon(c, m.x, m.y, m.r || 30, 0.95, m.ph === undefined ? 0.7 : m.ph); }
  if (o.sunA) bigSun30(c, o.sunX === undefined ? 300 : o.sunX, o.sunY === undefined ? 900 : o.sunY, 40, '#ffe0a0', o.sunA);
  const hz = mix(o.haze || '#f0c8a0', '#1e2848', nt);
  crags(c, 930, 70, SEED53 + 2, mix('#7a6a7a', '#141a30', nt), { light: 1 - nt * 0.7, litCol: nt > 0.5 ? '#9ab0e0' : '#ffd8a8', depth: 300, gullies: 20, blocks: 30 });
  hazeW(c, 960, 120, hz, 0.5);
  // the town of Mecca, far below in its valley (a few lamps at night)
  if (o.lamps) { const r = rng(SEED53 + 3); c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 26; i++) { const x = 300 + r() * 320, y = 972 + r() * 14, f = 0.6 + 0.4 * Math.sin(T * 2 + i * 1.7); c.fillStyle = `rgba(255,200,120,${0.7 * o.lamps * f})`; c.fillRect(x, y, 3, 2); glow(c, x, y, 10, '#ffb060', 0.25 * o.lamps * f); }
    c.restore(); }
  crags(c, 1000, 46, SEED53 + 4, mix('#6a5a58', '#10141e', nt), { light: 1 - nt * 0.7, litCol: nt > 0.5 ? '#8aa0d0' : '#ffd8a8', depth: 200, gullies: 16, blocks: 24 });
  hazeW(c, 1030, 70, hz, 0.35);
  // the ledge outside the mouth (granite slabs, gravel), in front of which the trackers stand
  const lc = mix('#8a7462', '#1c1e2c', nt * 0.85), g = c.createLinearGradient(0, 1030, 0, SILL53 + 20); g.addColorStop(0, mix(lc, nt > 0.5 ? '#7a8ab8' : '#ffe0b8', 0.25)); g.addColorStop(1, mix(lc, '#000000', 0.3));
  c.fillStyle = g; c.beginPath(); c.moveTo(-200, SILL53 + 40); c.lineTo(-200, 1052); for (let x = -200; x <= 1300; x += 20) c.lineTo(x, 1046 + 8 * noise1(x * 0.01, SEED53 + 5)); c.lineTo(1300, SILL53 + 40); c.closePath(); c.fill();
  const r = rng(SEED53 + 6); for (let i = 0; i < 26; i++) { const x = 120 + r() * 840, y = 1052 + r() * 30; c.fillStyle = hexA(r() > 0.5 ? '#000000' : (nt > 0.5 ? '#a8b8e0' : '#fff0d8'), 0.18); c.beginPath(); c.ellipse(x, y, 6 + r() * 16, 2 + r() * 4, 0, 0, 6.283); c.fill(); }
  boulder(c, 170, 1062, 220, 120, mix('#6a5a50', '#141624', nt * 0.85), SEED53 + 7); boulder(c, 930, 1066, 260, 150, mix('#6a5a50', '#141624', nt * 0.85), SEED53 + 8);
}
// o: z cx cy shake; night (default 1); sky/to/k; moon; sunA…; lamps; legs: [fig options with x, who] (feet on the ledge, upper bodies hidden by the rock);
//    patch (moonlight / sunlight patch on the floor, default 1); shadows (the legs' shadows stretching into the cave, default 1); bowl 0..1 (the milk bowl on the sill);
//    sak 0..1 (the « sakina »: a soft warm light filling the cave, no form); items(push) on the floor; dark; tint; vision; fg (blurred rock edges, default true)
function thawr53(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 960 : o.cy; cam(c, z + 0.003 * Math.sin(T * 0.23), cx, cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night === undefined ? 1 : o.night, sak = clamp(o.sak || 0), mx = o.moon ? o.moon.x : 780;
  // 1) outside, clipped to the mouth
  c.save(); c.beginPath(); mouthPath53(c); c.clip();
  c.save(); c.translate((cx - 540) * 0.25, (cy - 960) * 0.12); thawrView53(c, T, o); c.restore();
  (o.legs || []).forEach(l => { const h = l.h || 660; fig(c, l.who, NX53({ y: LEDGE53 + (l.dy || 0), h, t: T + (l.ph || 0), light: nt > 0.5 ? 0.3 : 0.75, wind: 0.45, ink: 0.7 }, l)); });
  c.restore();
  // 2) the rock all around (even-odd hole): dark granite, lit only near the mouth
  c.save(); c.beginPath(); c.rect(-1400, -1400, W + 2800, H + 2800); mouthPath53(c);
  const inLit = nt > 0.5 ? 0.35 : 0.8;
  const rg = c.createRadialGradient(540, 900, 300, 540, 1050, 1250);
  rg.addColorStop(0, mix(nt > 0.5 ? '#3c3c4c' : '#7a6656', '#000000', 0.15)); rg.addColorStop(0.45, mix(nt > 0.5 ? '#1e1c26' : '#3e3028', '#000000', 0.1)); rg.addColorStop(1, '#0a0809');
  c.fillStyle = rg; c.fill('evenodd'); c.clip('evenodd');
  const r = rng(SEED53 + 10);
  for (let k = 0; k < 12; k++) { const sc = 1.1 + k * 0.12; c.strokeStyle = `rgba(${k % 2 ? (nt > 0.5 ? '170,185,230' : '255,225,185') : '6,4,3'},${(k % 2 ? 0.08 : 0.25) * (1 - k / 14)})`; c.lineWidth = 3 + (k % 3) * 2;
    c.beginPath(); MOUTH53.slice(0, 49).forEach((p, i) => { const x = 540 + (p[0] - 540) * sc + Math.sin(k * 1.7) * 18, y = SILL53 + (p[1] - SILL53) * sc - k * 6; i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); }
  for (let i = 0; i < 60; i++) { const an = Math.PI + r() * Math.PI, d = 470 + r() * 650, px = 540 + Math.cos(an) * d, py = SILL53 + Math.sin(an) * d * 0.95, rr = 24 + r() * 70;
    const lg = c.createRadialGradient(px - rr * 0.3, py - rr * 0.3, 2, px, py, rr); lg.addColorStop(0, `rgba(${nt > 0.5 ? '160,175,220' : '255,225,180'},${0.07 * inLit})`); lg.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = lg; c.beginPath(); c.ellipse(px, py, rr, rr * 0.7, an, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(6,4,3,0.3)'; c.lineWidth = 2; c.beginPath(); c.moveTo(px - rr, py); c.quadraticCurveTo(px, py + rr * 0.4, px + rr, py - rr * 0.2); c.stroke(); }
  c.restore();
  // 3) the cave floor, from the sill toward us: sand and gravel between granite slabs
  { c.save(); c.beginPath(); c.moveTo(MOUTH53[48][0] + 4, SILL53); MOUTH53.slice(49).forEach(p => c.lineTo(p[0], p[1])); c.lineTo(MOUTH53[0][0] - 4, SILL53);
    c.lineTo(-260, H + 500); c.lineTo(W + 260, H + 500); c.closePath();
    const fg = c.createLinearGradient(0, SILL53, 0, H + 200); fg.addColorStop(0, mix(nt > 0.5 ? '#3a3a4a' : '#8a7058', '#000000', 0.1)); fg.addColorStop(0.5, nt > 0.5 ? '#1c1a22' : '#4a3a2c'); fg.addColorStop(1, '#0a0808');
    c.fillStyle = fg; c.fill(); c.clip();
    const r2 = rng(SEED53 + 11); for (let i = 0; i < 110; i++) { const q = r2(), y = SILL53 + 8 + q * q * 900, x = 540 + (r2() - 0.5) * (760 + q * 1400), sz = 2 + q * 9;
      c.fillStyle = hexA(r2() > 0.5 ? '#000000' : (nt > 0.5 ? '#9aa8d0' : '#e8d0b0'), 0.14); c.beginPath(); c.ellipse(x, y, sz * 1.8, sz * 0.6, 0, 0, 6.283); c.fill(); }
    [[300, 1300, 260, 60], [820, 1380, 300, 70], [520, 1640, 420, 90]].forEach(([x, y, w, h], i) => { c.fillStyle = hexA(nt > 0.5 ? '#2a2a36' : '#5a4636', 0.6); c.beginPath(); c.ellipse(x, y, w, h, 0.05 * (i - 1), 0, 6.283); c.fill();
      c.strokeStyle = hexA(nt > 0.5 ? '#8a98c0' : '#d8b890', 0.12); c.lineWidth = 3; c.beginPath(); c.ellipse(x, y - 3, w * 0.98, h * 0.9, 0.05 * (i - 1), Math.PI * 1.05, Math.PI * 1.95); c.stroke(); });
    // the patch of light coming in through the mouth (moon at night, sun by day), and the trackers' shadows in it
    const pa = o.patch === undefined ? 1 : o.patch, lcol = nt > 0.5 ? '190,205,255' : '255,232,190';
    if (pa > 0) { const sk = (540 - mx) * 0.55; c.save(); c.filter = 'blur(16px)'; c.globalCompositeOperation = 'lighter';
      c.fillStyle = `rgba(${lcol},${(nt > 0.5 ? 0.16 : 0.2) * pa})`; c.beginPath(); c.moveTo(250, SILL53 + 4); c.lineTo(830, SILL53 + 4); c.lineTo(860 + sk, 1560); c.lineTo(160 + sk, 1560); c.closePath(); c.fill(); c.restore();
      if (o.shadows !== false) (o.legs || []).forEach(l => { const x = l.x, dx = (x - mx) * 0.7, a = 0.5 * pa * (l.shadowA === undefined ? 1 : l.shadowA);
        if (x < 120 || x > 960) return; c.save(); c.filter = 'blur(10px)'; c.fillStyle = `rgba(4,4,8,${a})`;
        c.beginPath(); c.moveTo(x - 46, SILL53 + 2); c.lineTo(x + 46, SILL53 + 2); c.lineTo(x + dx + 120, 1640); c.lineTo(x + dx - 120, 1640); c.closePath(); c.fill(); c.restore(); }); }
    c.restore(); }
  // the sill itself: a lit lip of stone
  c.strokeStyle = hexA(nt > 0.5 ? '#9aaad8' : '#ffe0b0', 0.35); c.lineWidth = 5; c.beginPath(); MOUTH53.slice(48).forEach((p, i) => i ? c.lineTo(p[0], p[1] + 3) : c.moveTo(p[0], p[1] + 3)); c.stroke();
  c.save(); c.strokeStyle = hexA(nt > 0.5 ? '#b8c8f0' : '#ffd8a8', 0.45); c.lineWidth = 8; c.filter = 'blur(4px)'; c.beginPath(); MOUTH53.slice(0, 49).forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.restore();
  // things on the floor: the water skin, a bundle of provisions; the milk bowl left on the sill by the shepherd
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.props !== false) { push(1430, cc => waterskin(cc, 250, 1430, 1.3, 0.8)); push(1470, cc => dateBag(cc, 400, 1470, 1.15)); }
  if (o.bowl) push(SILL53 + 30, cc => milkBowl53(cc, 690, SILL53 + 34, 1.3, clamp(o.bowl), T));
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  // the shade inside: everything near us sinks into the dark
  { const g = c.createLinearGradient(0, SILL53 + 200, 0, H + 300); g.addColorStop(0, 'rgba(4,3,4,0)'); g.addColorStop(1, `rgba(4,3,4,${0.75 - 0.4 * sak})`); c.fillStyle = g; c.fillRect(-1400, SILL53 + 200, W + 2800, H + 600); }
  // the « sakina » (At-Tawba 40): a soft warm light that fills the cave from within; no form, no source
  if (sak > 0) { c.save(); c.globalCompositeOperation = 'lighter'; const br = 0.85 + 0.15 * Math.sin((T + 100) * 0.9);
    glow(c, 540, 1450, 1100, '#ffdcae', 0.34 * sak * br); glow(c, 540, 1200, 620, '#fff4dc', 0.16 * sak * br); glow(c, 540, 860, 520, '#ffe8c8', 0.1 * sak * br);
    const r3 = rng(SEED53 + 12); for (let i = 0; i < 26; i++) { const ph = frac53((T + 100) * 0.05 + r3()), x = 160 + r3() * 760, y = 1750 - ph * 700;
      c.fillStyle = `rgba(255,236,200,${0.35 * sak * Math.sin(Math.PI * ph)})`; c.beginPath(); c.arc(x + Math.sin(T * 0.6 + i) * 14, y, 2 + r3() * 3, 0, 6.283); c.fill(); }
    c.restore(); }
  if (o.post) o.post(c);
  // blurred foreground: the rough edge of the ceiling and two rocks at the bottom corners (depth)
  if (o.fg !== false) blurLayer(c, 10, bc => { bc.fillStyle = '#060506';
    bc.beginPath(); bc.moveTo(-600, -600); bc.lineTo(W + 600, -600); bc.lineTo(W + 600, 260); for (let x = W + 600; x >= -600; x -= 40) bc.lineTo(x, 300 + 70 * Math.sin(x * 0.006) + 40 * noise1(x * 0.01, SEED53 + 13)); bc.closePath(); bc.fill();
    boulder(bc, -60, 2060, 520, 300, nt > 0.5 ? '#16141c' : '#2a2018', SEED53 + 14); boulder(bc, 1150, 2080, 500, 260, nt > 0.5 ? '#16141c' : '#2a2018', SEED53 + 15); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.5) { c.fillStyle = `rgba(10,16,44,${0.16 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(4,4,8,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.28, W / 2, H * 0.5, H * 0.8); v.addColorStop(0, 'rgba(4,3,4,0)'); v.addColorStop(1, 'rgba(4,3,4,0.5)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// a wooden bowl of fresh milk (the shepherd brought milk every night, Bukhari 3905): k = how full / how much it glows
function milkBowl53(c, x, y, s, k, T) { c.save(); c.translate(x, y); c.scale(s, s);
  c.fillStyle = 'rgba(4,4,8,0.4)'; c.beginPath(); c.ellipse(4, 4, 46, 9, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#8a5a34'); g.addColorStop(0.5, '#6a4024'); g.addColorStop(1, '#3a2010'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-40, -22); c.quadraticCurveTo(-38, 6, 0, 6); c.quadraticCurveTo(38, 6, 40, -22); c.closePath(); c.fill();
  c.fillStyle = '#5a3418'; c.beginPath(); c.ellipse(0, -22, 40, 10, 0, 0, 6.283); c.fill();
  c.fillStyle = mix('#cfc8bc', '#f6f2ea', k); c.beginPath(); c.ellipse(0, -21, 35, 7.5, 0, 0, 6.283); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.5)'; c.beginPath(); c.ellipse(-10, -23, 12, 2.5, -0.1, 0, 6.283); c.fill();
  c.restore(); }

// ---------- Mount Thawr seen from the valley: a great dark granite massif crowned with rounded boulders, the small black mouth of the cave near
// the top, a trail climbing to it; the valley floor in front (sand, acacias, stones) where people and flocks walk
const CAVE53 = [700, 708];
const mtY53 = x => 1430 - 830 * Math.exp(-Math.pow((x - 610) / 420, 2)) - 150 * Math.exp(-Math.pow((x + 60) / 220, 2)) - 120 * Math.exp(-Math.pow((x - 1260) / 240, 2)) - 26 * noise1(x * 0.012, SEED53 + 20) - 10 * noise1(x * 0.05, SEED53 + 21);
const gY53 = x => 1600 + (x - 540) * 0.03 + 6 * Math.sin(x * 0.006);         // the valley floor line where people walk
const hY53 = y => Math.max(30, 380 + (y - 1640) * 1.4);                         // standing man by depth on the valley floor
const TRAIL53 = [[-150, 1720], [170, 1610], [370, 1488], [300, 1350], [470, 1216], [400, 1080], [560, 958], [520, 850], [650, 772], [CAVE53[0] - 40, CAVE53[1] + 28]];
function trailPt53(q) { const segs = TRAIL53.length - 1, f = clamp(q) * segs, i = Math.min(segs - 1, Math.floor(f)), u = f - i; return [lerp(TRAIL53[i][0], TRAIL53[i + 1][0], u), lerp(TRAIL53[i][1], TRAIL53[i + 1][1], u)]; }
// o: z cx cy; night; sky/to/k; moon {x,y,r,ph}; sunA/sunX/sunY; trail 0..1 (gold dotted trail drawn up to the cave); caveGlow; tracks {a, erase: x} (footprints toward the mountain:
//    prints with x < erase are trampled away); items(push) on the valley floor (sorted); lamps (Mecca far away on the left); light {x, a}; dark; tint; vision; fg
function thawrOut53(c, T, o = {}) {
  const z = o.z || 1, cx = o.cx === undefined ? 540 : o.cx, cy = o.cy === undefined ? 1150 : o.cy; cam(c, z, cx, cy);
  const nt = o.night || 0, hz = mix(o.haze || '#f2c8a0', '#1e2440', nt);
  sky40(c, o.sky || (nt > 0.5 ? 'night' : 'day'), o.to || null, o.k || 0);
  depth40(c, 0.08, cx, cy, () => {
    if (nt > 0.3) stars(c, T, 220, SEED53 + 22, [-700, -500, W + 1400, 1300], nt);
    if (o.moon) { const m = o.moon; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, m.x, m.y, 320, '#c8d8ff', 0.26); c.restore(); moon(c, m.x, m.y, m.r || 36, 0.95, m.ph === undefined ? 0.7 : m.ph); }
    if (o.sunA) bigSun30(c, o.sunX === undefined ? 180 : o.sunX, o.sunY === undefined ? 900 : o.sunY, 50, o.sunCol || '#ffe0a0', o.sunA);
    cloudBank(c, T, 380, 5, mix('#ffe6c8', '#22243c', nt), 0.08, SEED53 + 23, 5); });
  depth40(c, 0.18, cx, cy, () => { crags(c, 1260, 120, SEED53 + 24, mix('#8a7a86', '#141a2e', nt), { light: 1 - nt * 0.7, litCol: nt > 0.5 ? '#8aa0d8' : '#ffd8a8', depth: 400, gullies: 30, blocks: 40 });
    hazeW(c, 1300, 200, hz, 0.5);
    if (o.lamps) { const r = rng(SEED53 + 25); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 30; i++) { const x = -420 + r() * 380, y = 1300 + r() * 18, f = 0.6 + 0.4 * Math.sin(T * 2 + i); c.fillStyle = `rgba(255,200,120,${0.7 * o.lamps * f})`; c.fillRect(x, y, 3, 2); glow(c, x, y, 10, '#ffb060', 0.25 * o.lamps * f); } c.restore(); }
    crags(c, 1330, 70, SEED53 + 26, mix('#7a6a66', '#121624', nt), { light: 1 - nt * 0.7, litCol: nt > 0.5 ? '#8aa0d8' : '#ffd8a8', depth: 300, gullies: 24, blocks: 30 }); hazeW(c, 1360, 110, hz, 0.38); });
  depth40(c, 0.4, cx, cy, () => { thawrMass53(c, T, nt, o); if (o.onMass) o.onMass(c); });
  // the valley floor
  { const fc = mix('#c4a074', '#1c1c28', nt * 0.85), g = c.createLinearGradient(0, 1430, 0, H + 400); g.addColorStop(0, mix(fc, hz, 0.3)); g.addColorStop(0.3, fc); g.addColorStop(1, mix(fc, '#140c06', 0.55));
    c.fillStyle = g; c.beginPath(); c.moveTo(-2000, H + 900); c.lineTo(-2000, 1450); for (let x = -2000; x <= 3000; x += 30) c.lineTo(x, 1446 + 10 * noise1(x * 0.004, SEED53 + 27)); c.lineTo(3000, H + 900); c.closePath(); c.fill();
    hazeW(c, 1470, 50, hz, 0.3);
    const r = rng(SEED53 + 28); for (let i = 0; i < 150; i++) { const q = r(), y = 1460 + q * q * 700, x = -900 + r() * 2900, k = 0.5 + q * 1.6;
      if (r() > 0.75) shrub(c, x, y, 0.32 * k, mix('#6a6a3a', '#101410', nt), T, SEED53 + 30 + i); else { c.fillStyle = hexA(r() > 0.5 ? mix('#7a6450', '#14121a', nt * 0.8) : mix('#f0dcc0', '#3a3a50', nt), 0.5); c.beginPath(); c.ellipse(x, y, 7 * k, 3 * k, 0, 0, 6.283); c.fill(); } }
    [[-240, 1500, 0.6], [1180, 1490, 0.55], [880, 1470, 0.36], [80, 1468, 0.34]].forEach(([x, y, s], i) => acacia50(c, x, y, s, T, { nt, seed: SEED53 + 40 + i }));
    if (o.tracks) tracks53(c, T, o.tracks, nt); }
  const it = [], push = (y, fn) => it.push({ y, fn });
  if (o.items) o.items(push);
  it.sort((a, b) => a.y - b.y).forEach(e => e.fn(c));
  if (o.light) lightFromAbove(c, T, o.light.x, o.light.a, o.light.w || 420);
  if (o.post) o.post(c);
  if (o.fg !== false) blurLayer(c, 9, bc => fgBrush(bc, T, { col: mix('#6a5a30', '#0c0c10', nt * 0.8), stone: mix('#6a5a4a', '#121218', nt * 0.8) }), 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
  if (nt > 0.3) { c.fillStyle = `rgba(8,14,40,${0.22 * nt})`; c.fillRect(0, 0, W, H); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.dark) { c.fillStyle = `rgba(6,6,10,${o.dark})`; c.fillRect(0, 0, W, H); }
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.3, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(8,6,4,0)'); v.addColorStop(1, `rgba(8,6,4,${0.34 + 0.2 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the massif itself (world coords of the 0.4 depth layer)
function thawrMass53(c, T, nt, o) {
  const rockC = mix('#6a5a52', '#24242f', nt * 0.85), lit = mix('#d8b494', '#7484b4', nt * 0.85), shd = mix('#2a2026', '#08080e', nt * 0.7);
  const path = () => { c.beginPath(); c.moveTo(-900, 1500); for (let x = -900; x <= 2000; x += 10) c.lineTo(x, mtY53(x)); c.lineTo(2000, 1500); c.closePath(); };
  path(); const g = c.createLinearGradient(-200, 600, 1300, 1400); g.addColorStop(0, mix(rockC, lit, 0.45)); g.addColorStop(0.5, rockC); g.addColorStop(1, mix(rockC, shd, 0.5)); c.fillStyle = g; c.fill();
  c.save(); path(); c.clip();
  const r = rng(SEED53 + 50);
  // shaded spurs falling from the crest (light from the upper left)
  for (let i = 0; i < 30; i++) { const x = -400 + i * 80 + r() * 40, y = mtY53(x), len = 260 + r() * 520, w = 40 + r() * 80;
    const sg = c.createLinearGradient(x, y, x + w, y); sg.addColorStop(0, hexA(shd, 0.55)); sg.addColorStop(1, hexA(shd, 0));
    c.fillStyle = sg; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10 + r() * 30, y + len * 0.5, x - 10 + r() * 30, y + len); c.lineTo(x + w + 10, y + len); c.quadraticCurveTo(x + w * 0.6, y + len * 0.4, x + w * 0.3, y + 10); c.closePath(); c.fill();
    c.strokeStyle = hexA(lit, 0.2 * (1 - nt * 0.5)); c.lineWidth = 3; c.beginPath(); c.moveTo(x - 2, y + 4); c.quadraticCurveTo(x + 6 + r() * 20, y + len * 0.5, x - 12 + r() * 20, y + len); c.stroke(); }
  // great rounded granite boulders, heaped on the slopes and along the crest (Thawr is a mountain of boulders)
  // gullies and scree (as on the granite ranges of Mecca)
  for (let i = 0; i < 70; i++) { const gx = -300 + r() * 1700, top = mtY53(gx) + 8, len = 120 + r() * 420, dx = (r() - 0.5) * 140;
    c.strokeStyle = hexA(r() > 0.35 ? shd : lit, 0.14 + r() * 0.14); c.lineWidth = 2 + r() * 6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(gx, top); c.bezierCurveTo(gx + dx * 0.3, top + len * 0.3, gx + dx * 0.8, top + len * 0.6, gx + dx, top + len); c.stroke(); }
  for (let i = 0; i < 120; i++) { const bx = -300 + r() * 1700, by = mtY53(bx) + 20 + r() * (1440 - mtY53(bx)), bw = 6 + r() * 20;
    c.fillStyle = hexA(r() > 0.5 ? lit : shd, 0.16); c.beginPath(); c.moveTo(bx - bw, by); c.lineTo(bx - bw * 0.3, by - bw * 0.7); c.lineTo(bx + bw, by - bw * 0.2); c.lineTo(bx + bw * 0.6, by + bw * 0.3); c.closePath(); c.fill(); }
  const B = []; for (let i = 0; i < 40 && B.length < 8; i++) { const x = 200 + r() * 900, top = mtY53(x); const y = top + 20 + Math.pow(r(), 2) * 260, s = 0.6 + (y - 600) / 1400;
    if (Math.hypot(x - CAVE53[0], y - CAVE53[1]) < 110) continue; B.push([x, y, (34 + r() * 40) * s, (20 + r() * 18) * s]); }
  B.sort((a, b) => a[1] - b[1]).forEach(([x, y, w, h], i) => granite53(c, x, y, w, h, rockC, lit, shd, SEED53 + 60 + i));
  // scrub
  for (let i = 0; i < 50; i++) { const x = -300 + r() * 1700, y = mtY53(x) + 40 + r() * (1440 - mtY53(x) - 40); c.fillStyle = mix(mix('#5a6a3a', '#3a4a2a', r()), '#0e120e', nt * 0.8); c.beginPath(); c.ellipse(x, y, 5 + r() * 9, 3 + r() * 4, 0, 0, 6.283); c.fill(); }
  // the trail climbing to the cave (always faint; o.trail draws it in gold)
  c.strokeStyle = hexA(mix('#e8d0a8', '#5a5a70', nt), 0.3); c.lineWidth = 5; c.setLineDash([10, 12]); c.beginPath(); TRAIL53.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); c.setLineDash([]);
  c.restore();
  // the crest boulders and the rim light
  c.strokeStyle = hexA(lit, 0.5 * (1 - nt * 0.4)); c.lineWidth = 3; c.beginPath(); for (let x = -900; x <= 2000; x += 10) x === -900 ? c.moveTo(x, mtY53(x) + 1) : c.lineTo(x, mtY53(x) + 1); c.stroke();
  [[470, 0.8], [575, 1.0], [640, 0.85], [790, 0.9]].forEach(([x, s], i) => granite53(c, x, mtY53(x) + 14 * s, 56 * s, 30 * s, rockC, lit, shd, SEED53 + 120 + i));
  // the cave mouth: a small black slit under an overhanging boulder
  { const [mx, my] = CAVE53; granite53(c, mx + 4, my - 22, 110, 34, rockC, lit, shd, SEED53 + 131);
    c.fillStyle = 'rgba(6,5,8,0.97)'; c.beginPath(); for (let i = 0; i <= 30; i++) { const an = i / 30 * 6.283, rr = 1 + 0.12 * noise1(i * 0.6, SEED53 + 130); let qx = mx + Math.cos(an) * 66 * rr, qy = my + Math.sin(an) * 30 * rr; if (qy > my + 16) qy = my + 16; i ? c.lineTo(qx, qy) : c.moveTo(qx, qy); } c.closePath(); c.fill();
    c.strokeStyle = hexA(lit, 0.55); c.lineWidth = 3; c.stroke();
    const gl = o.caveGlow || 0; if (gl > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, mx, my, 160, '#fff0d0', 0.45 * gl); c.restore(); } }
  if (o.trail) { const q = clamp(o.trail), segs = TRAIL53.length - 1; c.save(); c.strokeStyle = '#f6c453'; c.lineWidth = 6; c.lineCap = 'round'; c.setLineDash([2, 14]); c.beginPath();
    for (let k = 0; k <= 60; k++) { const p = trailPt53(q * k / 60); k ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); } c.stroke(); c.setLineDash([]);
    const p = trailPt53(q); c.globalCompositeOperation = 'lighter'; glow(c, p[0], p[1], 40, '#ffd890', 0.8); c.restore(); }
  hazeW(c, 1450, 120, mix(o.haze || '#f2c8a0', '#1e2440', nt), 0.28);
}
// a rounded granite boulder (lit top-left, dark bottom-right, a crack)
function granite53(c, x, y, w, h, col, lit, shd, seed) { const r = rng(seed);
  const g = c.createLinearGradient(x - w * 0.6, y - h, x + w * 0.5, y + h * 0.4); g.addColorStop(0, mix(col, lit, 0.5)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, shd, 0.6)); c.fillStyle = g;
  c.beginPath(); for (let i = 0; i <= 9; i++) { const an = Math.PI + i / 9 * Math.PI, rr = 1 + (r() - 0.5) * 0.3; const px = x + Math.cos(an) * w * rr, py = y + Math.sin(an) * h * rr; i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.lineTo(x + w * 0.9, y + h * 0.25); c.lineTo(x - w * 0.9, y + h * 0.25); c.closePath(); c.fill();
  c.strokeStyle = hexA(lit, 0.35); c.lineWidth = Math.max(1.5, w * 0.03); c.beginPath(); c.moveTo(x - w * 0.95, y); c.quadraticCurveTo(x - w * 0.6, y - h * 0.95, x + w * 0.1, y - h); c.stroke();
  c.strokeStyle = hexA(shd, 0.5); c.lineWidth = Math.max(1.5, w * 0.03); c.beginPath(); c.moveTo(x - w * 0.2, y - h * 0.8); c.quadraticCurveTo(x + w * 0.05 * (r() - 0.5), y - h * 0.2, x + w * 0.15, y + h * 0.5); c.stroke(); }
// footprints of sandals on the valley floor, two lines going toward the mountain foot (left -> right); erase: prints with x < erase are trampled
function tracks53(c, T, o, nt) { const a = o.a === undefined ? 1 : o.a; if (a <= 0) return;
  const pts = []; for (let i = 0; i < 34; i++) { const x = -260 + i * 46, y = 1760 - i * 6.4; pts.push([x, y + (i % 2 ? 14 : -10)]); pts.push([x + 22, y + 52 + (i % 2 ? -10 : 14)]); }
  pts.forEach(([x, y], i) => { const e = o.erase === undefined ? -1e9 : o.erase; const k = x < e ? 0 : clamp((x - e) / 80); const s = 0.6 + (y - 1500) / 500;
    if (k <= 0.02) { c.fillStyle = hexA(mix('#5a4630', '#0e0e14', nt * 0.8), 0.18 * a); for (let j = 0; j < 3; j++) { c.beginPath(); c.ellipse(x + (j - 1) * 9 * s, y + (j % 2) * 5, 3 * s, 2 * s, 0, 0, 6.283); c.fill(); } return; }
    c.save(); c.translate(x, y); c.scale(s * 1.25, s * 1.25); c.rotate(-0.12); c.fillStyle = hexA(mix('#4a3420', '#06060a', nt * 0.8), 0.62 * a * k);
    c.beginPath(); c.ellipse(-4, 0, 13, 5.5, 0, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(11, -0.5, 6, 4.5, 0, 0, 6.283); c.fill();
    c.fillStyle = hexA(mix('#fff0d8', '#9aa8d8', nt), 0.4 * a * k); c.beginPath(); c.ellipse(0, 4.5, 15, 1.8, 0, 0, 6.283); c.fill(); c.restore(); });
}

// ---------- the council of Quraysh at night (a closed room: dkRoom of episode 23), men seated around a lamp on the floor
function council53(c, T, o = {}) { dkRoom(c, T, NX53({ night: 1, lamp: 1, z: o.z || 1.15, cx: o.cx || 640, cy: o.cy || 1300, bar: false, shaft: 0 }, o));
  const M = [[430, 1610, 0, 1, 'kneel'], [560, 1680, 2, 1, 'sit'], [880, 1600, 1, -1, 'kneel'], [760, 1690, 3, -1, 'sit'], [650, 1580, 4, 1, 'sit'], [980, 1700, 5, -1, 'sit'], [300, 1720, 6, 1, 'sit']];
  oilLamp(c, 660, 1660, 1.3, 1, T);
  M.sort((a, b) => a[1] - b[1]).forEach(([x, y, f, d, pose], i) => fig(c, NX53(FOLK[f], { covered: false }), { x, y, h: 330 + (y - 1600) * 1.2, dir: d, pose, t: T + i * 1.3, light: 0.6, wind: 0, ink: 0.65,
    reach: pose === 'kneel' ? (o.talk || 0) * (0.4 + 0.4 * Math.sin(T * 2 + i)) : 0 }));
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 660, 1620, 420, '#ffb060', 0.22); c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.2, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(6,4,4,0)'); v.addColorStop(1, 'rgba(6,4,4,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
// 'Ali asleep in the bed under the green cloak (the room at night)
function aliBed53(c, T, o = {}) { dkRoom(c, T, NX53({ night: 1, lamp: 0.5, z: o.z || 1.3, cx: o.cx || 680, cy: o.cy || 1420, bar: false, shaft: 0 }, o));
  sleeper29(c, 700, 1612, 1.45, T, ALI53, { dir: 1, light: 0.75 });
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 700, 1540, 380, '#a8b8ff', 0.1); c.restore();
  if (o.post) o.post(c);
  c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.6, H * 0.2, W / 2, H * 0.6, H * 0.75); v.addColorStop(0, 'rgba(6,4,4,0)'); v.addColorStop(1, 'rgba(6,4,4,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H); }
// the house surrounded at night: the lane (episode 52) at night, men seated and dozing by a door; dust drifting (« they did not see him »)
const SIEGE53 = [[TRK53[0], { x: 470, y: 1640, pose: 'sit', dir: 1 }], [TRK53[1], { x: 690, y: 1660, pose: 'sit', dir: -1 }], [TRK53[2], { x: 300, y: 1700, dir: 1, staff: true }], [TRK53[3], { x: 860, y: 1720, dir: -1, staff: true }], [FOLK[8], { x: 580, y: 1760, pose: 'sit', dir: 1 }]];
function siege53(c, T, o = {}) { lane52(c, T, NX53({ sky: 'night', night: 1, lamps: 0.7, z: o.z || 1.35, cx: o.cx || 560, cy: o.cy || 1420, fg: false, people: SIEGE53.map(([w, f]) => [w, NX53(f, { light: 0.55 })]),
  post: cc => { if (o.dust) dust(cc, T, 50, SEED53 + 140, [260, 1300, 700, 500], '#e8e0ff', 0.6 * o.dust, 10); } }, o)); }

// ---------- markers
// the map: Mecca in the middle, Mount Thawr to the south (below), Medina to the north (top); p1 = Mecca -> Thawr, p2 = Thawr -> Medina
function map53(c, p1, p2, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.6)'; c.beginPath(); c.roundRect(150, y - 280, 780, 470, 28); c.fill();
  const M = [470, y + 10], T3 = [560, y + 120], MD = [620, y - 210];
  c.strokeStyle = 'rgba(251,231,198,0.3)'; c.lineWidth = 4; c.setLineDash([12, 12]); c.beginPath(); c.moveTo(...M); c.lineTo(...MD); c.stroke(); c.setLineDash([]);
  textGlow(c, '↑ NORD', 820, y - 230, '600 26px Lora', '#fbe7c6', 0.7, '#000', 8);
  const q1 = clamp(p1), q2 = clamp(p2);
  c.strokeStyle = '#f6c453'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(...M); c.lineTo(lerp(M[0], T3[0], q1), lerp(M[1], T3[1], q1)); c.stroke();
  if (q2 > 0) { c.beginPath(); c.moveTo(...T3); c.quadraticCurveTo(820, y - 20, lerp(T3[0], MD[0], q2) + Math.sin(Math.PI * q2) * 200, lerp(T3[1], MD[1], q2)); c.stroke(); }
  [[M, 'LA MECQUE', 1, -1], [T3, 'MONT THAWR', q1, 1], [MD, 'MÉDINE', q2, 1]].forEach(([P, t, k, side]) => { c.fillStyle = k > 0.95 ? '#f6c453' : '#fbe7c6'; c.beginPath(); c.arc(P[0], P[1], 14, 0, 6.283); c.fill();
    textGlow(c, t, P[0] + side * 30, P[1] + 12, '700 32px Lora', k > 0.95 ? '#f6c453' : '#fff3dc', 0.95, '#000', 10); });
  c.textAlign = 'center';
  const hp = q2 > 0 ? null : [lerp(M[0], T3[0], q1), lerp(M[1], T3[1], q1)]; if (hp) { c.globalCompositeOperation = 'lighter'; glow(c, hp[0], hp[1], 50, '#ffd890', 0.7); }
  c.restore(); }
// three nights: three crescent medallions, lit one after the other (n fractional)
function nights53(c, n, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(170, y - 90, 740, 200, 28); c.fill();
  for (let i = 0; i < 3; i++) { const x = 330 + i * 210, k = clamp(n - i);
    c.strokeStyle = k > 0 ? '#f6c453' : 'rgba(251,231,198,0.45)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y - 10, 46, 0, 6.283); c.stroke();
    c.fillStyle = k > 0 ? hexA('#f6c453', 0.3 + 0.7 * k) : 'rgba(251,231,198,0.3)'; c.beginPath(); c.arc(x - 4, y - 10, 28, 0, 6.283); c.fill();
    c.fillStyle = 'rgba(8,10,20,1)'; c.beginPath(); c.arc(x + 8, y - 18, 24, 0, 6.283); c.fill();
    textGlow(c, 'NUIT ' + (i + 1), x, y + 76, '700 28px Lora', k > 0 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 8); }
  c.restore(); }
// « 100 she-camels for each of them »: the number and a field of small camel glyphs lighting up
function camels53(c, k, a, y = 640) { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(110, y - 120, 860, 260, 28); c.fill();
  for (let i = 0; i < 100; i++) { const row = Math.floor(i / 20), col = i % 20, x = 168 + col * 39, yy = y - 80 + row * 44, on = clamp(k * 100 - i);
    c.fillStyle = on > 0 ? hexA('#f6c453', 0.4 + 0.6 * on) : 'rgba(251,231,198,0.2)'; c.save(); c.translate(x, yy); c.beginPath();
    c.ellipse(0, 0, 11, 6, 0, 0, 6.283); c.ellipse(-1, -6, 6, 5, 0, 0, 6.283); c.fill(); c.fillRect(8, -12, 4, 12); c.fillRect(8, -14, 9, 4);
    c.fillRect(-9, 4, 2.5, 12); c.fillRect(-4, 4, 2.5, 12); c.fillRect(4, 4, 2.5, 12); c.fillRect(8, 4, 2.5, 12); c.restore(); }
  c.restore(); }
// the five words (At-Tawba 40), right to left: لا تحزن إن الله معنا ; n = how many are lit; blur = the promise
const WORDS53 = ['لا', 'تحزن', 'إن', 'الله', 'معنا'];
function five53(c, n, a, y = 320, o = {}) { if (a <= 0) return; const size = o.size || 118, gap = 40;
  c.save(); c.globalAlpha = a; topShade(c, 1.5); if (o.blur) c.filter = `blur(${o.blur}px)`;
  c.font = `700 ${size}px Amiri`; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  const wd = WORDS53.map(w => c.measureText(w).width), tot = wd.reduce((p, q) => p + q, 0) + gap * 4; let x = W / 2 + tot / 2;
  WORDS53.forEach((w, i) => { const k = clamp(n - i); x -= wd[i]; c.save(); c.shadowColor = k > 0 ? 'rgba(255,180,0,0.85)' : 'rgba(0,0,0,0.8)'; c.shadowBlur = 10 + 26 * k; c.fillStyle = mix('#8a7a66', '#f6c453', k); c.fillText(w, x, y); c.restore(); x -= gap; });
  c.filter = 'none';
  if (o.dots !== false) { const dy = y + 80; for (let i = 0; i < 5; i++) { const k = clamp(n - i), dx = W / 2 + (2 - i) * 60;
    c.strokeStyle = 'rgba(251,231,198,0.6)'; c.lineWidth = 3; c.beginPath(); c.arc(dx, dy, 14, 0, 6.283); c.stroke(); if (k > 0) { c.fillStyle = hexA('#f6c453', k); c.beginPath(); c.arc(dx, dy, 11 * k, 0, 6.283); c.fill(); } }
    if (o.label !== '') textGlow(c, o.label || '5 MOTS', W / 2, dy + 56, '600 28px Lora', '#fbe7c6', 0.9, '#000', 10); }
  c.restore(); }

// ---------- the hero frame (first and last image): inside the cave at night, the trackers' legs at the mouth, their shadows on the moonlit floor
const MOON53 = { x: 790, y: 760, r: 30, ph: 0.72 };
function heroLegs53(T) { const d0 = clamp((T - 0.0) / 6) * 260; // the first tracker walks in from the left and stops in the middle
  return [{ who: TRK53[1], x: 830, dir: -1, ph: 2 }, { who: TRK53[0], x: 10 + d0, dir: 1, walk: d0 > 0 && d0 < 260 ? stepOf(d0, 660) : null, ph: 0 }, { who: TRK53[2], x: 560, dir: 1, dy: -6, ph: 5, h: 650 }]; }
function hero53(c, T, o = {}) { thawr53(c, T, NX53({ night: 1, moon: MOON53, lamps: 1, legs: heroLegs53(T), z: 1.0, cy: 1000 }, o)); }
function hookTexts53(c, a) { if (a <= 0) return; quote2(c, 'JUSTE DEVANT LA GROTTE…', 'ILS NE LES ONT PAS VUS', a, 260, 70, 70); seriesTagS53(c, a); }
