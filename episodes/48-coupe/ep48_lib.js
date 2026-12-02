
// =====================================================================================================================
// ---------- episode 48: the king's cup (Yusuf 58-82) · « Histoires du Coran »
// Yusuf and Ya'qub = white silhouettes, faces hidden by a veil of white light (YUS48, YAQ48). The brothers, Benjamin (BENJ48, teal), the crier and the guards are faceless.
// Allah is never depicted (light, calligraphy). The name Benjamin, « the last sack » order detail beyond the verse = according to the exegetes.
const NX48 = (...a) => Object.assign({}, ...a);
const SEED48 = 4800, GY48 = 1250;                    // horizon of the courtyard ground
const hY48 = y => Math.max(30, (y - GY48) * 0.95);   // figure height by depth
const YUS48 = Object.assign({}, YUSA, { veilGlow: 0.3 });
const YAQ48 = Object.assign({}, YAQ, { veilGlow: 0.32 });
const BENJ48 = { robe: '#2e6a72', wrap: '#e8e0cc', skin: '#b07a58', trim: '#d8b45a', band: '#c9a35a', inner: '#dcd4c0', agal: false };
const BROS48 = BROS.slice(0, 10);
const CRIER48 = { robe: '#7a2a22', wrap: '#2a3a5a', skin: '#94664a', trim: '#d8b45a', band: '#d8b45a', inner: '#e0d6c0' };
const SACKC48 = ['#c8a878', '#b89868', '#d0b488', '#a88a60', '#c0a070', '#b8a07a', '#c8ac80', '#a89068', '#bca478', '#c4a274', '#d4b88a']; // 10 brothers' sacks + Benjamin's (last)
const SKY48 = { gold: { sky: 'gold', sunA: 0.85, sunX: 840, sunY: 1020 }, day: { sky: 'day', to: 'gold', k: 0.2, sunA: 0.8, sunX: 860, sunY: 760 },
  dusk: { sky: 'dusk', to: 'gold', k: 0.3, sunA: 0.7, sunX: 220, sunY: 1110, lamp: 0.6 }, night: { sky: 'night', sunA: 0, stars: 0.8, moon: 0.7, night: 1, lamp: 1 },
  dawn: { sky: 'dawn', to: 'gold', k: 0.3, sunA: 0.75, sunX: 300, sunY: 1100 } };
function seriesTag48(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 48', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText48(c, a) { ctaText29(c, a); }
const quote48 = quote42;

// ---------- the king's cup (as-siqâya / suwâ' al-malik): a golden goblet, engraved band (geometric only), turquoise and lapis studs, stem with a knot
// base (foot) at (x, y), ~150*s tall. o.glow = halo, o.glint = moving glint, o.rot = tilt
function cup48(c, x, y, s, T, o = {}) {
  T += 100; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (o.glow) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -90, 260, '#ffd890', 0.55 * o.glow); c.restore(); }
  const gold = (x0, x1) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#7a5216'); g.addColorStop(0.28, '#f8de8a'); g.addColorStop(0.45, '#fff4c8'); g.addColorStop(0.7, '#c8922e'); g.addColorStop(1, '#5a3a10'); return g; };
  if (o.shadow !== false) { c.fillStyle = 'rgba(20,10,2,0.35)'; c.beginPath(); c.ellipse(4, 2, 46, 8, 0, 0, 6.283); c.fill(); }
  // foot
  c.fillStyle = gold(-44, 44); c.beginPath(); c.moveTo(-44, 0); c.quadraticCurveTo(-40, -12, -14, -18); c.lineTo(14, -18); c.quadraticCurveTo(40, -12, 44, 0); c.quadraticCurveTo(0, 7, -44, 0); c.fill();
  c.strokeStyle = 'rgba(70,40,8,0.6)'; c.lineWidth = 1.6; c.beginPath(); c.ellipse(0, -2, 42, 5, 0, 0, Math.PI); c.stroke();
  // stem + knot
  c.fillStyle = gold(-12, 12); c.fillRect(-9, -64, 18, 48);
  c.fillStyle = gold(-20, 20); c.beginPath(); c.ellipse(0, -44, 19, 10, 0, 0, 6.283); c.fill();
  c.fillStyle = '#2a9aa0'; c.beginPath(); c.arc(0, -44, 4, 0, 6.283); c.fill();
  // bowl
  c.fillStyle = gold(-64, 64); c.beginPath(); c.moveTo(-12, -64); c.bezierCurveTo(-52, -70, -66, -110, -64, -150); c.lineTo(64, -150); c.bezierCurveTo(66, -110, 52, -70, 12, -64); c.closePath(); c.fill();
  // engraved band: zigzag + dots + studs
  c.save(); c.beginPath(); c.moveTo(-12, -64); c.bezierCurveTo(-52, -70, -66, -110, -64, -150); c.lineTo(64, -150); c.bezierCurveTo(66, -110, 52, -70, 12, -64); c.closePath(); c.clip();
  c.strokeStyle = 'rgba(90,52,10,0.75)'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-70, -128); c.lineTo(70, -128); c.moveTo(-70, -108); c.lineTo(70, -108); c.stroke();
  c.beginPath(); for (let k = 0; k <= 14; k++) { const xx = -70 + k * 10, yy = k % 2 ? -110 : -126; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } c.stroke();
  [-42, -14, 14, 42].forEach((xx, i) => { c.fillStyle = i % 2 ? '#2a5aa8' : '#2aa0a0'; c.beginPath(); c.arc(xx, -138, 4.2, 0, 6.283); c.fill(); c.fillStyle = 'rgba(255,255,255,0.7)'; c.beginPath(); c.arc(xx - 1.2, -139.5, 1.4, 0, 6.283); c.fill(); });
  c.fillStyle = 'rgba(90,52,10,0.6)'; for (let k = 0; k < 9; k++) { c.beginPath(); c.arc(-48 + k * 12, -94, 1.8, 0, 6.283); c.fill(); }
  c.strokeStyle = 'rgba(255,248,220,0.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-40, -144); c.bezierCurveTo(-48, -118, -40, -90, -20, -74); c.stroke(); // highlight
  c.restore();
  // rim (open mouth)
  c.fillStyle = '#4a2c08'; c.beginPath(); c.ellipse(0, -150, 64, 13, 0, 0, 6.283); c.fill();
  c.strokeStyle = '#ffe9a8'; c.lineWidth = 3.4; c.beginPath(); c.ellipse(0, -150, 64, 13, 0, 0, 6.283); c.stroke();
  c.fillStyle = 'rgba(255,220,140,0.25)'; c.beginPath(); c.ellipse(0, -147, 54, 8, 0, 0, Math.PI); c.fill();
  // moving glint
  if (o.glint !== false) { const q = (T * 0.35) % 1, gx = lerp(-50, 50, q); star4(c, gx, -132 + Math.abs(gx) * 0.12, 14 + 6 * Math.sin(T * 3), '#fffbe8', 0.75 * Math.sin(Math.PI * q)); star4(c, -38, -146, 9, '#ffffff', 0.5 + 0.4 * Math.sin(T * 2.3)); }
  c.restore();
}

// ---------- a grain sack (burlap): base at (x, y), ~165*s tall. o.open 0→1 = the tie is undone and the cuff rolls down on the grain; o.slump = searched (sags);
// o.cup = the cup lies in the grain at the mouth (with o.glow); o.mark = a painted stripe to tell the brothers' sacks apart; o.dim
function sack48(c, x, y, s, T, o = {}) {
  const col = mix(o.col || '#c8a878', '#1a1a28', (o.night || 0) * 0.7), open = ease(clamp(o.open || 0)), sl = clamp(o.slump || 0);
  const lt = mix(col, '#fff4e0', 0.3), dk = mix(col, '#2a1a0a', 0.5);
  c.save(); c.translate(x, y); c.scale(s * (1 + 0.12 * sl), s * (1 - 0.16 * sl));
  c.fillStyle = 'rgba(20,10,4,0.32)'; c.beginPath(); c.ellipse(6, 2, 70, 11, 0, 0, 6.283); c.fill();
  const top = lerp(-132, -128, open), nw = lerp(30, 50, open);   // closed: tied neck; open: wide rolled mouth
  const body = () => { c.beginPath(); c.moveTo(-58, -2); c.bezierCurveTo(-70, -30, -66, -84, -64, -104); c.bezierCurveTo(-62, -118, -nw - 18, top + 12, -nw, top + 6);
    c.lineTo(nw, top + 6); c.bezierCurveTo(nw + 18, top + 12, 64, -118, 66, -102); c.bezierCurveTo(70, -80, 72, -28, 60, -2); c.quadraticCurveTo(30, 6, 0, 5); c.quadraticCurveTo(-30, 6, -58, -2); c.closePath(); };
  body(); { const g = c.createLinearGradient(-72, 0, 72, 0); g.addColorStop(0, lt); g.addColorStop(0.42, col); g.addColorStop(1, dk); c.fillStyle = g; c.fill(); }
  c.save(); body(); c.clip();
  c.strokeStyle = hexA(dk, 0.1); c.lineWidth = 1; for (let k = -20; k < 20; k++) { c.beginPath(); c.moveTo(k * 8 - 80, 10); c.lineTo(k * 8 + 80, -170); c.stroke(); c.beginPath(); c.moveTo(k * 8 + 80, 10); c.lineTo(k * 8 - 80, -170); c.stroke(); } // weave
  c.strokeStyle = hexA(dk, 0.45); c.lineWidth = 2.4; c.beginPath(); c.moveTo(-36, top + 26); c.quadraticCurveTo(-50, -70, -30, -8); c.moveTo(-6, top + 30); c.quadraticCurveTo(-12, -60, 4, -2); c.moveTo(30, top + 24); c.quadraticCurveTo(44, -70, 28, -6); c.stroke(); // creases
  c.strokeStyle = hexA(lt, 0.35); c.lineWidth = 2; c.beginPath(); c.moveTo(-28, top + 30); c.quadraticCurveTo(-40, -70, -22, -10); c.stroke();
  c.strokeStyle = hexA('#2a1a0a', 0.5); c.lineWidth = 1.6; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(56, -6); c.bezierCurveTo(70, -40, 68, -80, 58, -104); c.stroke(); c.setLineDash([]); // seam
  if (o.mark) { c.fillStyle = hexA(o.mark, 0.85); c.beginPath(); c.moveTo(-76, -66); c.quadraticCurveTo(0, -58, 76, -66); c.lineTo(76, -50); c.quadraticCurveTo(0, -42, -76, -50); c.closePath(); c.fill(); }
  if (o.stamp !== false) { c.strokeStyle = hexA('#3a2414', 0.5); c.fillStyle = hexA('#3a2414', 0.45); c.lineWidth = 2.6; c.beginPath(); c.moveTo(-8, -38); c.lineTo(-8, -84); c.stroke(); for (let k = 0; k < 4; k++) { const yy = -50 - k * 9; c.beginPath(); c.ellipse(-14, yy, 6, 3, -0.6, 0, 6.283); c.fill(); c.beginPath(); c.ellipse(-2, yy, 6, 3, 0.6, 0, 6.283); c.fill(); } } // the granary stamp: an ear of wheat
  c.fillStyle = hexA('#000000', 0.2); c.beginPath(); c.ellipse(34, -50, 42, 70, 0, 0, 6.283); c.fill();
  c.restore();
  c.strokeStyle = hexA('#2a1a0a', 0.55); c.lineWidth = 2; body(); c.stroke();
  if (open < 0.5) { // gathered neck + tie: the cloth bunched above the rope, two « ears » at the corners
    const k = 1 - open * 2, ty = top + 4; c.fillStyle = mix(col, '#fff0d8', 0.08);
    c.beginPath(); c.moveTo(-14, ty); c.bezierCurveTo(-30, ty - 10 * k, -54 * k - 10, ty - 30 * k, -40 * k - 12, ty - 44 * k); c.quadraticCurveTo(-20, ty - 36 * k, -10, ty - 46 * k);
    c.quadraticCurveTo(0, ty - 30 * k, 10, ty - 48 * k); c.quadraticCurveTo(22, ty - 36 * k, 42 * k + 12, ty - 42 * k); c.bezierCurveTo(54 * k + 10, ty - 28 * k, 30, ty - 10 * k, 14, ty); c.closePath(); c.fill();
    c.strokeStyle = hexA(dk, 0.65); c.lineWidth = 1.6; c.stroke();
    c.beginPath(); for (let i = -2; i <= 2; i++) { c.moveTo(i * 4, ty - 2); c.quadraticCurveTo(i * 12, ty - 20 * k, i * 14, ty - 38 * k); } c.stroke();
    c.fillStyle = mix(col, '#2a1a0a', 0.25); c.beginPath(); c.moveTo(-nw, top + 8); c.quadraticCurveTo(0, top + 18, nw, top + 8); c.lineTo(14, ty); c.lineTo(-14, ty); c.closePath(); c.fill(); // gathered folds under the rope
    c.strokeStyle = '#5a3a1c'; c.lineWidth = 7; c.beginPath(); c.moveTo(-17, ty - 1); c.quadraticCurveTo(0, ty + 4, 17, ty - 1); c.stroke();
    c.lineWidth = 4; c.beginPath(); c.moveTo(14, ty); c.quadraticCurveTo(30, ty + 14, 24, ty + 34); c.moveTo(14, ty); c.quadraticCurveTo(22, ty + 22, 12, ty + 40); c.stroke(); }
  else { // open: grain mound in the mouth, then the rolled cuff in front
    const rx = nw, ry = 13 + 3 * open, my = top + 4 + 10 * sl;
    c.fillStyle = mix(col, '#1a0c04', 0.6); c.beginPath(); c.ellipse(0, top, rx, ry, 0, 0, 6.283); c.fill();
    const gg = c.createRadialGradient(-12, my - 10, 2, 0, my, rx); gg.addColorStop(0, '#f6d888'); gg.addColorStop(1, '#a8802e'); c.fillStyle = gg;
    c.beginPath(); c.ellipse(0, my + 2, rx - 5, ry - 3, 0, 0, Math.PI); c.quadraticCurveTo(0, my - 18 + 14 * sl, rx - 5, my + 2); c.fill();
    const r = rng(SEED48 + 7); c.fillStyle = 'rgba(120,80,20,0.55)'; for (let i = 0; i < 26; i++) { c.beginPath(); c.ellipse((r() - 0.5) * (rx - 12) * 1.8, my + (r() - 0.6) * 14, 1.8, 1.1, r() * 3, 0, 6.283); c.fill(); }
    if (o.cup) { c.save(); c.beginPath(); c.rect(-200, -400, 400, my + 400 - 2); c.clip(); cup48(c, 4, my + 26, 0.42, T, { glow: o.glow || 0, rot: -0.18, shadow: false }); c.restore(); }
    // rolled cuff (front half), lumpy edge
    c.fillStyle = mix(col, '#fff0d8', 0.12); c.beginPath(); c.ellipse(0, top + 2, rx + 6, ry + 6, 0, 0, Math.PI); c.lineTo(-rx + 4, top + 16); c.ellipse(0, top + 16, rx - 2, ry + 2, 0, Math.PI, 0, true); c.closePath(); c.fill();
    c.strokeStyle = hexA(dk, 0.6); c.lineWidth = 1.6; for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * rx / 4, top + ry + 4 - Math.abs(i) * 2); c.lineTo(i * rx / 4 + 2, top + ry + 16 - Math.abs(i) * 2); c.stroke(); }
    c.strokeStyle = '#5a3a1c'; c.lineWidth = 4; c.beginPath(); c.moveTo(rx - 2, top + 12); c.quadraticCurveTo(rx + 22, top + 40, rx + 10, top + 80); c.stroke(); // loose rope
  }
  if (sl > 0) { const r = rng(SEED48 + 9); c.fillStyle = 'rgba(214,170,80,0.9)'; for (let i = 0; i < 26 * sl; i++) { c.beginPath(); c.ellipse(-60 + r() * 150, 2 + r() * 6, 2.4, 1.4, r() * 3, 0, 6.283); c.fill(); } }
  if (o.dim) { body(); c.fillStyle = `rgba(10,8,14,${0.45 * o.dim})`; c.fill(); }
  c.restore();
}

// ---------- a camel loaded with two sacks hanging on its sides (over a striped blanket). Feet on y. o.dist = walk (steps driven by the distance), o.dir
function loadedCamel48(c, x, y, s, T, o = {}) {
  const dir = o.dir || 1, walking = o.dist !== undefined, t = walking ? camelT(o.dist, s) : T * 0.05;
  camel(c, x, y, s, o.col || '#b08a5e', t + (o.ph || 0), dir, null, { walk: walking, blanket: o.blanket || '#7a2a2a', halter: '#3a2414', head: o.head || 0 });
  if (o.load === false) return;
  c.save(); c.translate(x, y); c.scale(s * dir, s);
  const bob = walking ? Math.sin(t * 6) * 3 : 0; c.translate(0, bob);
  // far sack (peeks over the hump), rope over the hump, near sack hanging on the flank
  sack48(c, 30, -196, 0.62, T, { col: o.sackCol || '#c8a878', mark: o.mark, dim: 0.35, night: o.night });
  c.strokeStyle = '#4a3018'; c.lineWidth = 4; c.beginPath(); c.moveTo(-28, -238); c.quadraticCurveTo(8, -268, 44, -236); c.stroke();
  sack48(c, -6, -130, 0.78, T, { col: o.sackCol || '#c8a878', mark: o.mark, night: o.night });
  c.restore();
}

// ---------- the granaries of Egypt (central decor): beehive silos, the enclosure wall with a gate open on the desert road, Yusuf's portico on the right,
// beaten-earth courtyard in perspective. o: sky preset fields (sky/to/k/sunA/sunX/sunY/night/lamp/stars/moon), items(push) depth-sorted, props, light, tint, vision, fg, px
const SILO48 = [[-150, 1352, 1.08], [70, 1340, 1.0], [270, 1336, 0.86]];
const WALLY48 = 1330, GATEX48 = 600, PORX48 = 800, PORY48 = 1380, PORH48 = 46; // portico terrace: front edge y, height
function silo48(c, x, y, s, nt, lamp) {
  c.save(); c.translate(x, y); c.scale(s, s);
  const col = mix('#e6d2b0', '#2a2838', nt * 0.8), dk = mix('#9a7650', '#14121c', nt * 0.85);
  const path = () => { c.beginPath(); c.moveTo(-130, 0); c.bezierCurveTo(-136, -170, -96, -340, 0, -372); c.bezierCurveTo(96, -340, 136, -170, 130, 0); c.closePath(); };
  path(); const g = c.createLinearGradient(-130, 0, 130, 0); g.addColorStop(0, mix(col, '#fff8ea', 0.3)); g.addColorStop(0.5, col); g.addColorStop(1, dk); c.fillStyle = g; c.fill();
  c.save(); path(); c.clip();
  c.strokeStyle = hexA(dk, 0.22); c.lineWidth = 2; for (let k = 1; k < 9; k++) { const yy = -k * 40; c.beginPath(); c.moveTo(-140, yy); c.quadraticCurveTo(0, yy + 8, 140, yy); c.stroke(); }
  const r = rng(SEED48 + 20); for (let i = 0; i < 40; i++) { c.fillStyle = hexA(r() > 0.5 ? '#7a5a3a' : '#fff4e0', 0.08 + r() * 0.08); c.beginPath(); c.ellipse(-120 + r() * 240, -r() * 360, 10 + r() * 24, 6 + r() * 10, 0, 0, 6.283); c.fill(); }
  c.fillStyle = hexA('#000000', 0.16); c.beginPath(); c.ellipse(70, -150, 70, 200, 0, 0, 6.283); c.fill();
  c.restore();
  c.strokeStyle = hexA(mix('#fff6e0', '#4a4a60', nt), 0.5); c.lineWidth = 4; c.beginPath(); c.moveTo(-128, -60); c.bezierCurveTo(-130, -190, -92, -330, -10, -368); c.stroke();
  // top hatch + low door (dark arch)
  c.fillStyle = mix('#3a2410', '#05050a', nt); c.beginPath(); c.ellipse(0, -358, 22, 8, 0, 0, 6.283); c.fill();
  c.fillStyle = mix('#2a1808', '#05050a', nt); c.beginPath(); c.moveTo(-34, 0); c.lineTo(-34, -70); c.quadraticCurveTo(0, -100, 34, -70); c.lineTo(34, 0); c.closePath(); c.fill();
  if (lamp > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -40, 70, '#ffb860', 0.35 * lamp); c.restore(); }
  // the ladder leaning on the dome
  c.strokeStyle = mix('#5a3a1e', '#0e0c10', nt); c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(60, 0); c.lineTo(10, -330); c.moveTo(96, -4); c.lineTo(42, -330); c.stroke();
  c.lineWidth = 5; for (let k = 1; k < 11; k++) { const q = k / 11; c.beginPath(); c.moveTo(lerp(60, 10, q), lerp(0, -330, q)); c.lineTo(lerp(96, 42, q), lerp(-4, -330, q)); c.stroke(); }
  // grain heap at the foot
  c.fillStyle = mix('#d8aa50', '#2a2430', nt * 0.8); c.beginPath(); c.moveTo(-150, 8); c.quadraticCurveTo(-110, -46, -60, 8); c.closePath(); c.fill();
  c.restore();
}
function encWall48(c, T, nt, lamp) { // the enclosure wall, plastered mud brick with a painted frieze, rounded merlons; the gate
  const y = WALLY48, top = y - 300, gw = 150, gh = 250, col = mix('#d0ac7a', '#262434', nt * 0.82), dk = mix('#8a6440', '#121018', nt * 0.85);
  c.save(); c.beginPath(); c.rect(-2600, top - 40, 6300, 340); c.moveTo(GATEX48 - gw, y); c.lineTo(GATEX48 - gw, y - gh); c.lineTo(GATEX48 + gw, y - gh); c.lineTo(GATEX48 + gw, y); c.closePath();
  const g = c.createLinearGradient(0, top, 0, y); g.addColorStop(0, mix(col, '#fff4dc', 0.15)); g.addColorStop(1, dk); c.fillStyle = g; c.fill('evenodd');
  c.clip('evenodd');
  c.strokeStyle = hexA(dk, 0.25); c.lineWidth = 1.5; for (let yy = top; yy < y; yy += 22) { c.beginPath(); c.moveTo(-2600, yy); c.lineTo(3700, yy); c.stroke(); }
  const r = rng(SEED48 + 30); for (let i = 0; i < 160; i++) { const xx = -1400 + r() * 3600, yy = top + r() * 300; c.fillStyle = hexA(r() > 0.5 ? '#6a4a2a' : '#fff0d8', 0.08); c.fillRect(xx, yy, 30 + r() * 50, 10); }
  // painted frieze: blue band + red/ochre triangles
  c.fillStyle = mix('#2e6a78', '#14182a', nt * 0.8); c.fillRect(-2600, top + 22, 6300, 18); c.fillStyle = mix('#d8a850', '#2a2430', nt * 0.8); c.fillRect(-2600, top + 40, 6300, 6);
  for (let xx = -2600; xx < 3700; xx += 44) { c.fillStyle = mix((xx / 44) % 2 ? '#b84a32' : '#2e6a78', '#14182a', nt * 0.8); c.beginPath(); c.moveTo(xx, top + 46); c.lineTo(xx + 22, top + 74); c.lineTo(xx + 44, top + 46); c.closePath(); c.fill(); }
  c.restore();
  c.fillStyle = mix(col, '#fff4dc', 0.1); for (let xx = -2600; xx < 3700; xx += 64) { c.beginPath(); c.moveTo(xx + 6, top - 38); c.lineTo(xx + 6, top - 56); c.quadraticCurveTo(xx + 30, top - 82, xx + 54, top - 56); c.lineTo(xx + 54, top - 38); c.closePath(); c.fill(); }
  // gate jambs and cornice
  const jc = mix('#b8946a', '#1e1c28', nt * 0.82);
  c.fillStyle = jc; c.fillRect(GATEX48 - gw - 34, y - gh - 30, 34, gh + 30); c.fillRect(GATEX48 + gw, y - gh - 30, 34, gh + 30);
  c.fillStyle = mix(jc, '#fff0d8', 0.2); c.fillRect(GATEX48 - gw - 50, y - gh - 64, 2 * gw + 100, 40);
  c.fillStyle = mix('#2e6a78', '#14182a', nt * 0.8); c.fillRect(GATEX48 - gw - 50, y - gh - 30, 2 * gw + 100, 8);
  if (lamp > 0) [GATEX48 - gw - 60, GATEX48 + gw + 60].forEach((tx, i) => torch(c, tx, y - 150, T, i, 1.1));
}
function portico48(c, T, nt, lamp) { // Yusuf's terrace on the right: three steps, a raised floor, papyrus columns, a striped awning
  const x0 = PORX48, y = PORY48, hgt = PORH48, col = mix('#c8a070', '#24222e', nt * 0.82);
  c.fillStyle = mix(col, '#fff2d8', 0.15); c.beginPath(); c.moveTo(x0 + 30, y - hgt); c.lineTo(x0 + 60, y - hgt - 40); c.lineTo(2600, y - hgt - 40); c.lineTo(2600, y - hgt); c.closePath(); c.fill(); // top
  const g = c.createLinearGradient(0, y - hgt, 0, y); g.addColorStop(0, col); g.addColorStop(1, mix(col, '#1a0c06', 0.35)); c.fillStyle = g; c.fillRect(x0, y - hgt, 2600, hgt);
  for (let k = 0; k < 3; k++) { c.fillStyle = mix(col, '#1a0c06', 0.12 + k * 0.06); c.fillRect(x0 - 60 + k * 20, y - hgt + k * (hgt / 3), 90, hgt / 3); }    // steps on the left end
  c.strokeStyle = hexA('#3a2410', 0.35); c.lineWidth = 2; for (let xx = x0; xx < 2600; xx += 70) { c.beginPath(); c.moveTo(xx, y - hgt); c.lineTo(xx, y); c.stroke(); }
  // columns + architrave + awning
  const cb = y - hgt - 20;
  [x0 + 90, x0 + 300, x0 + 510].forEach(cx => egColumn39(c, cx, cb, 30, 520, mix('#d8b47a', '#2a2834', nt * 0.8)));
  c.fillStyle = mix('#b8905e', '#1e1c26', nt * 0.82); c.fillRect(x0 + 40, cb - 560, 2600, 46); c.fillStyle = mix('#2e6a78', '#14182a', nt * 0.8); c.fillRect(x0 + 40, cb - 520, 2600, 8);
  for (let k = 0; k < 14; k++) { c.fillStyle = mix(k % 2 ? '#e8dcc0' : '#a8402e', '#1a1826', nt * 0.8); c.beginPath(); c.moveTo(x0 + 40 + k * 44, cb - 514); c.lineTo(x0 + 84 + k * 44, cb - 514); c.lineTo(x0 + 84 + k * 44, cb - 486 + (k % 2) * 2); c.quadraticCurveTo(x0 + 62 + k * 44, cb - 474, x0 + 40 + k * 44, cb - 486); c.closePath(); c.fill(); }
  if (lamp > 0) lanternBox(c, x0 + 195, cb - 400, 1.1, T, 2);
}
function granary48(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const nt = o.night || 0, px = o.px || 0, lamp = o.lamp || 0;
  sky0(c, skyBlend({ sky: o.sky || 'gold', to: o.to, k: o.k }));
  if (o.stars) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); stars(c, T, 160, SEED48 + 3, [0, 0, W, 1000], o.stars); c.restore(); }
  if (o.moon) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); moon(c, o.moonX || 300, o.moonY || 360, 40, o.moon); c.restore(); }
  if (o.sunA) { bigSun30(c, o.sunX === undefined ? 840 : o.sunX, o.sunY === undefined ? 1020 : o.sunY, 50, '#ffd08a', o.sunA); }
  wisps(c, T, 520, 5, '#fff4e0', 0.14 * (1 - nt), SEED48 + 5, 6);
  const hz = mix(o.haze || '#f6dcb4', '#2a2a48', nt);
  par(c, 0.08, px, 0, () => { pyramid(c, 330, 1120, 460, mix('#dcb488', '#2a2838', nt * 0.8), mix('#b08860', '#16141e', nt * 0.85)); pyramid(c, 700, 1130, 300, mix('#d8b080', '#2a2838', nt * 0.8), mix('#a87c54', '#16141e', nt * 0.85)); hazeW(c, 1140, 260, hz, 0.7); });
  par(c, 0.2, px, 0, () => { for (let i = -10; i < 18; i++) datePalm(c, i * 150 + (i % 2) * 50, 1080 + (i % 3) * 10, 0.75 + (i % 3) * 0.1, mix('#5a6a3a', '#10140e', nt * 0.85), T, i + 40); hazeW(c, 1080, 120, hz, 0.4); });
  par(c, 0.4, px, 0, () => { // the road beyond the gate
    const sand = mix('#dcb47e', '#2a2634', nt * 0.82); c.fillStyle = sand; c.fillRect(-2600, 1060, 6300, 300);
    c.fillStyle = hexA(mix('#fff0d0', '#4a4a60', nt), 0.3); c.beginPath(); c.moveTo(GATEX48 - 40, 1330); c.lineTo(GATEX48 + 40, 1330); c.lineTo(GATEX48 + 10, 1090); c.lineTo(GATEX48 - 10, 1090); c.closePath(); c.fill();
    if (o.beyond) o.beyond(c); });
  par(c, 0, px, 0, () => {
    encWall48(c, T, nt, lamp);
    // courtyard ground
    const gc = mix('#c8a072', '#24222e', nt * 0.82), g = c.createLinearGradient(0, WALLY48, 0, H + 300);
    g.addColorStop(0, mix(gc, '#fff0d8', 0.15)); g.addColorStop(0.35, gc); g.addColorStop(1, mix(gc, '#140a04', 0.45)); c.fillStyle = g; c.fillRect(-2600, WALLY48, 6300, H + 1400);
    c.strokeStyle = hexA(mix(gc, '#3a2412', 0.6), 0.25); c.lineWidth = 3; [[-0.9], [-0.55], [0.4], [0.75]].forEach(([k]) => { c.beginPath(); c.moveTo(GATEX48 + k * 80, WALLY48); c.lineTo(GATEX48 + k * 1500, H + 300); c.stroke(); }); // cart tracks from the gate
    const r = rng(SEED48 + 40); for (let i = 0; i < 260; i++) { const q = Math.pow(r(), 1.5), yy = WALLY48 + 10 + q * (H + 200 - WALLY48), xx = -1500 + r() * 4100, sz = 1.5 + q * 6;
      c.fillStyle = r() > 0.55 ? hexA(mix('#e8c068', '#3a3440', nt), 0.7) : hexA(mix(gc, '#2a1a0c', 0.4), 0.45); c.beginPath(); c.ellipse(xx, yy, sz, sz * 0.5, r() * 3, 0, 6.283); c.fill(); }
    for (let i = 0; i < 30; i++) { const q = r(), yy = WALLY48 + 20 + q * 600, xx = -800 + r() * 2700; c.strokeStyle = hexA(mix('#e0c070', '#3a3440', nt), 0.5); c.lineWidth = 1.5 + q * 2; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 20 + q * 30, yy - 4 + r() * 8); c.stroke(); } // straw
    SILO48.forEach(([x, y, s]) => silo48(c, x, y, s, nt, lamp));
    portico48(c, T, nt, lamp);
    if (o.props) o.props(c);
    const items = []; const push = (y, fn) => items.push([y, fn]);
    if (o.items) o.items(push);
    items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  });
  if (o.light) lightFromAbove(c, T, o.lightX || 540, o.light, o.lightW || 380);
  if (nt && o.vignette !== false) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); const v = c.createRadialGradient(W / 2, H * 0.58, H * 0.2, W / 2, H * 0.55, H * 0.75); v.addColorStop(0, 'rgba(4,4,12,0)'); v.addColorStop(1, `rgba(4,4,12,${0.5 * nt})`); c.fillStyle = v; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  if (o.vision) visionFx34(c, o.vision);
  if (o.fg) blurLayer(c, 10, bc => { sack48(bc, -60, 2140, 3.2, T, { col: '#b89868', night: nt }); jar(bc, 1160, 2150, 3.4, mix('#a8603a', '#1a1620', nt * 0.8)); }, 3);
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// people helpers on the courtyard ground (perspective)
function bro48(push, T, i, x, y, ex = {}) { push(y, c => fig(c, BROS48[i % 10], NX48({ x, y, h: hY48(y), dir: 1, t: T + i * 1.7, light: 0.9, wind: 0.3, ink: 0.6 }, ex))); }
function benj48(push, T, x, y, ex = {}) { push(y, c => fig(c, BENJ48, NX48({ x, y, h: hY48(y) * 0.95, dir: 1, t: T + 3.3, light: 1.0, wind: 0.3, ink: 0.6 }, ex))); }
function yusufTerrace48(push, T, x, ex = {}) { // Yusuf standing on the portico terrace (feet on the terrace top, size of its front edge depth)
  push(PORY48, c => fig(c, YUS48, NX48({ x, y: PORY48 - PORH48 - 4, h: hY48(PORY48) * 1.02, dir: -1, t: T + 5, light: 1.05, wind: 0.3 }, ex))); }
function guard48(push, T, i, x, y, ex = {}) { push(y, c => sold35(c, i, NX48({ x, y, h: hY48(y), dir: 1, t: T + i * 2.1, light: 0.9, wind: 0.25, ink: 0.6 }, ex))); }
// the brothers standing in a loose group (default: centre-left of the courtyard), facing dir
const BROGRP48 = [[150, 1600], [280, 1640], [410, 1590], [210, 1730], [360, 1760], [500, 1700], [90, 1830], [260, 1870], [440, 1850], [600, 1800]];
function bros48(push, T, o = {}) { const dx = o.dx || 0, dy = o.dy || 0; BROGRP48.forEach(([x, y], i) => { if (o.skip && o.skip(i)) return; bro48(push, T, i, x + dx, y + dy, NX48({ dir: o.dir || 1, light: o.light === undefined ? 0.9 : o.light }, o.fn ? o.fn(i) : {})); }); }

// ---------- the search row: the eleven sacks set on the ground in a diagonal row, opened one by one (k = how many are open, fractional), the last one = Benjamin's (with the cup)
const ROW48 = Array.from({ length: 11 }, (_, i) => { const q = i / 10; return [lerp(40, 1000, q), lerp(1840, 1440, Math.pow(q, 0.8))]; });
function searchRow48(push, T, k, o = {}) {
  ROW48.forEach(([x, y], i) => { const op = clamp(k - i), s = hY48(y) / 300 * 1.05;
    push(y + 1, c => sack48(c, x, y, s * 0.82, T, { col: SACKC48[i], mark: i === 10 ? '#2e6a72' : null, open: op, slump: i < 10 ? clamp(op * 1.2 - 0.2) : 0, cup: i === 10 && op > 0.4, glow: i === 10 ? (o.glow || 0) : 0, night: o.night })); }); }

// ---------- close-up on an open sack's mouth full of grain. o.put 0→1 = a white sleeve (Yusuf) lowers the cup into the grain; o.bury = grain over the cup;
// o.lift 0→1 = a guard's dark sleeve pulls the cup out of the grain (grain falls); o.glow; o.bg 'gold' | 'night'
function grainBed48(c, cx, cy, rx, ry, T, seed) {
  const g = c.createRadialGradient(cx - rx * 0.2, cy - ry * 0.4, 10, cx, cy, rx * 1.1); g.addColorStop(0, '#f6da8a'); g.addColorStop(0.6, '#d4a84a'); g.addColorStop(1, '#8a6420'); c.fillStyle = g;
  c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.283); c.fill();
  const r = rng(seed); for (let i = 0; i < 900; i++) { const a = r() * 6.283, d = Math.sqrt(r()), x = cx + Math.cos(a) * d * rx, y = cy + Math.sin(a) * d * ry, sz = 4 + r() * 3;
    c.fillStyle = r() > 0.5 ? 'rgba(255,236,170,0.75)' : 'rgba(140,96,30,0.55)'; c.beginPath(); c.ellipse(x, y, sz, sz * 0.55, r() * 3, 0, 6.283); c.fill(); }
}
function sleeve48(c, x0, y0, x1, y1, col, skin, w = 70, o = {}) { // a forearm coming from off-frame (no face, no body): sleeve tube, flared opening, wrist, hand gripping a stem at (x1, y1)
  const ang = Math.atan2(y1 - y0, x1 - x0), ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, hs = w / 40;
  const wx = x1 - ux * 30 * hs, wy = y1 - uy * 30 * hs;          // wrist
  const bx = wx - ux * 46 * hs, by = wy - uy * 46 * hs;          // centre of the sleeve opening
  const tx = bx - ux * 60 * hs, ty = by - uy * 60 * hs;          // where the tube starts to flare
  const dk = mix(col, '#000000', 0.32), lt = mix(col, '#ffffff', 0.4), W1 = 52 * hs, W2 = 74 * hs;
  c.save(); c.lineJoin = 'round';
  // wrist (inside the opening) + the tube + the flare
  limb(c, [bx - ux * 10 * hs, by - uy * 10 * hs], [(bx + wx) / 2, (by + wy) / 2], [wx, wy], 30 * hs, 26 * hs, mix(skin, '#000000', 0.12), 6);
  const g = c.createLinearGradient(tx + nx * W1, ty + ny * W1, tx - nx * W1, ty - ny * W1); g.addColorStop(0, lt); g.addColorStop(0.45, col); g.addColorStop(1, dk); c.fillStyle = g;
  c.beginPath(); c.moveTo(x0 + nx * W1 * 1.05, y0 + ny * W1 * 1.05); c.lineTo(tx + nx * W1, ty + ny * W1); c.quadraticCurveTo(bx - ux * 20 * hs + nx * W2, by - uy * 20 * hs + ny * W2, bx + nx * W2, by + ny * W2);
  c.lineTo(bx - nx * W2, by - ny * W2); c.quadraticCurveTo(bx - ux * 20 * hs - nx * W2, by - uy * 20 * hs - ny * W2, tx - nx * W1, ty - ny * W1); c.lineTo(x0 - nx * W1 * 1.05, y0 - ny * W1 * 1.05); c.closePath(); c.fill();
  c.strokeStyle = hexA(dk, 0.5); c.lineWidth = 2.5; c.stroke();
  c.strokeStyle = hexA(dk, 0.45); c.lineWidth = 3; for (let k = 1; k < 6; k++) { const q = k / 6, px = lerp(x0, tx, q), py = lerp(y0, ty, q); c.beginPath(); c.moveTo(px + nx * W1 * 0.9, py + ny * W1 * 0.9); c.quadraticCurveTo(px + ux * 18 * hs, py + uy * 18 * hs, px - nx * W1 * 0.5, py - ny * W1 * 0.5); c.stroke(); }
  // the opening: dark inside, embroidered cuff
  c.fillStyle = mix(col, '#000000', 0.55); c.beginPath(); c.ellipse(bx, by, 14 * hs, W2 * 0.98, ang, 0, 6.283); c.fill();
  limb(c, [bx - ux * 4 * hs, by - uy * 4 * hs], [(bx + wx) / 2, (by + wy) / 2], [wx, wy], 28 * hs, 26 * hs, skin, 6);
  c.strokeStyle = o.cuff || mix(col, '#c9a050', 0.6); c.lineWidth = 7 * hs; c.beginPath(); c.ellipse(bx, by, 15 * hs, W2, ang, 0, 6.283); c.stroke();
  // hand: palm + four curled fingers round the stem + thumb on top
  const sk2 = mix(skin, '#000000', 0.25);
  c.fillStyle = skin; c.beginPath(); c.ellipse(wx + ux * 16 * hs, wy + uy * 16 * hs, 24 * hs, 19 * hs, ang, 0, 6.283); c.fill();
  for (let k = 0; k < 4; k++) { const off = (k - 1.5) * 9.5 * hs; c.fillStyle = k % 2 ? skin : mix(skin, '#000000', 0.07); c.beginPath(); c.ellipse(x1 + nx * off + ux * 4 * hs, y1 + ny * off + uy * 4 * hs, 11 * hs, 5.6 * hs, ang + Math.PI / 2, 0, 6.283); c.fill();
    c.strokeStyle = hexA(sk2, 0.75); c.lineWidth = 1.4; c.stroke(); }
  c.fillStyle = mix(skin, '#ffffff', 0.08); c.beginPath(); c.ellipse(x1 - ux * 8 * hs - nx * 20 * hs, y1 - uy * 8 * hs - ny * 20 * hs, 14 * hs, 6.5 * hs, ang + 0.6, 0, 6.283); c.fill(); c.strokeStyle = hexA(sk2, 0.6); c.stroke();
  c.restore();
}
function sackClose48(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx || 540, o.cy || 1100); T += 100; const nt = o.night || 0;
  // blurred background: the courtyard
  blurLayer(c, 14, bc => { bc.save(); bc.setTransform(1, 0, 0, 1, 0, 0); granary48(bc, T - 100, NX48(SKY48[o.bg || 'gold'], { z: 1.6, cx: 540, cy: 1050 })); bc.restore(); }, 1);
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 800, 600, 700, nt ? '#8090c0' : '#ffd8a0', 0.2); c.restore();
  // the sack: body falling out of frame at the bottom, rolled rim, grain
  const cx = 540, cy = 1240, rx = 360, ry = 120, col = mix('#c8a878', '#2a2838', nt * 0.7);
  const bg = c.createLinearGradient(cx - 520, 0, cx + 520, 0); bg.addColorStop(0, mix(col, '#fff4e0', 0.25)); bg.addColorStop(0.5, col); bg.addColorStop(1, mix(col, '#1a0c04', 0.5));
  c.fillStyle = bg; c.beginPath(); c.moveTo(cx - rx - 10, cy); c.bezierCurveTo(cx - rx - 120, cy + 300, cx - 520, cy + 600, cx - 560, H + 200); c.lineTo(cx + 560, H + 200); c.bezierCurveTo(cx + 520, cy + 600, cx + rx + 120, cy + 300, cx + rx + 10, cy); c.closePath(); c.fill();
  c.save(); c.clip(); c.strokeStyle = hexA('#3a2410', 0.1); c.lineWidth = 2; for (let y = cy; y < H + 200; y += 12) { c.beginPath(); c.moveTo(cx - 700, y); c.quadraticCurveTo(cx, y + 30, cx + 700, y); c.stroke(); }
  for (let x = cx - 640; x < cx + 640; x += 18) { c.beginPath(); c.moveTo(x, cy); c.lineTo(x * 1.0 + (x - cx) * 0.5, H + 200); c.stroke(); } c.restore();
  c.fillStyle = mix(col, '#1a0c04', 0.55); c.beginPath(); c.ellipse(cx, cy, rx + 26, ry + 22, 0, 0, 6.283); c.fill();
  const cupY = cy + 10, put = ease(clamp(o.put || 0)), lift = ease(clamp(o.lift || 0)), bury = clamp(o.bury || 0), gl = o.glow || 0;
  grainBed48(c, cx, cy + 8, rx, ry, T, SEED48 + 60);
  // the cup: lowered (put), resting buried, or lifted
  let cupX = cx + 10, cupBase = cupY + 40, show = true;
  if (o.put !== undefined) { cupBase = lerp(cy - 520, cupY + 40, put); cupX = lerp(cx + 120, cx + 10, put); }
  if (o.lift !== undefined) { cupBase = lerp(cupY + 40, cy - 330, lift); cupX = lerp(cx + 10, cx - 30, lift); }
  if (o.put === undefined && o.lift === undefined && !o.cupShow) show = false;
  const cs = 1.75, sink = (o.lift !== undefined ? (1 - lift) : put) * (0.25 + 0.55 * bury);    // how deep the cup sits in the grain
  if (show) { cup48(c, cupX, cupBase, cs, T, { glow: gl, rot: o.lift !== undefined ? lerp(-0.15, 0.05, lift) : lerp(0.2, -0.15, put), shadow: false });
    // grain in front of the buried part (redraw the bed below the cut line)
    if (sink > 0) { const cut = cupBase - 150 * cs * sink; c.save(); c.beginPath(); c.rect(cx - rx - 40, cut, 2 * rx + 80, 600); c.clip(); grainBed48(c, cx, cy + 8, rx, ry, T, SEED48 + 60);
      c.restore(); c.fillStyle = 'rgba(255,236,170,0.5)'; c.beginPath(); c.ellipse(cupX, cut + 4, 130 * cs * 0.5, 14, 0, 0, 6.283); c.fill(); } }
  { const cuf = mix(col, '#fff0d8', 0.14); c.fillStyle = cuf; c.beginPath(); c.ellipse(cx, cy + 4, rx + 30, ry + 26, 0, 0, Math.PI);   // rolled cuff (front half), lumpy
    for (let i = 0; i <= 24; i++) { const a = Math.PI - i / 24 * Math.PI, bump = 6 * Math.sin(i * 2.3); c.lineTo(cx + Math.cos(a) * (rx + 4), cy + 70 + Math.sin(a) * (ry + 30) + bump); } c.closePath(); c.fill();
    c.strokeStyle = hexA('#3a2410', 0.4); c.lineWidth = 3; for (let i = 1; i < 12; i++) { const a = i / 12 * Math.PI, x = cx + Math.cos(a) * (rx + 18); c.beginPath(); c.moveTo(x, cy + 8 + Math.sin(a) * (ry + 22)); c.quadraticCurveTo(x + 6, cy + 40 + Math.sin(a) * (ry + 26), x - 2, cy + 64 + Math.sin(a) * (ry + 30)); c.stroke(); }
    c.strokeStyle = hexA('#fff4e0', 0.45); c.lineWidth = 5; c.beginPath(); c.ellipse(cx, cy + 4, rx + 30, ry + 26, 0, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
    c.strokeStyle = '#5a3a1c'; c.lineWidth = 10; c.beginPath(); c.moveTo(cx + rx + 10, cy + 60); c.bezierCurveTo(cx + rx + 80, cy + 120, cx + rx + 40, cy + 260, cx + rx + 90, cy + 420); c.stroke(); }
  // grain falling off the lifted cup
  if (o.lift !== undefined && lift > 0 && lift < 1) { const r = rng(SEED48 + 70); for (let i = 0; i < 40; i++) { const q = (T * 1.4 + r()) % 1; c.fillStyle = 'rgba(232,190,90,0.9)'; c.beginPath(); c.ellipse(cupX + (r() - 0.5) * 200, lerp(cupBase - 200 * cs * 0.6, cy + 20, q), 4, 2.4, r() * 3, 0, 6.283); c.fill(); } }
  // the arms (hand round the stem)
  const hx = cupX, hy = cupBase - 40 * cs;
  if (o.put !== undefined && put < 1) sleeve48(c, 1180, -200, hx, hy, '#f2ede2', '#c49470', 52, { cuff: '#e0b85a' });
  if (o.put !== undefined && put >= 1 && o.away !== undefined && o.away < 1) { const away = ease(clamp(o.away)); sleeve48(c, 1180 + away * 300, -200 - away * 700, hx + away * 500, hy - away * 900, '#f2ede2', '#c49470', 52, { cuff: '#e0b85a' }); }
  if (o.lift !== undefined && o.hand !== false) sleeve48(c, -150, -150, hx, hy, '#5a3a2a', '#9a6a4c', 52, { cuff: '#a8843a' });
  if (gl > 0 && show) { rays(c, cupX, cupBase - 100 * cs, -Math.PI / 2, 6.28, 700, 18, '#fff2c8', 0.05 * gl, T, 48); }
  const v = c.createRadialGradient(540, 1200, 300, 540, 1150, 1100); v.addColorStop(0, 'rgba(10,4,2,0)'); v.addColorStop(1, 'rgba(10,4,2,0.55)'); c.fillStyle = v; c.fillRect(-600, -400, 2300, 2900);
  if (o.dim) { c.fillStyle = `rgba(14,10,8,${0.4 * o.dim})`; c.fillRect(-600, -400, 2300, 2900); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- the hall of Yusuf (the audience): egyptHall + a dais with a carved seat and two fan bearers; o.items(push) on the floor (depth sorted), o.yusuf = {pose, reach, x}
const HALLFY48 = 1420, DAISY48 = 1470;
function hall48(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150); const nt = o.night || 0;
  egyptHall(c, T, { fy: HALLFY48, lamps: true });
  // dais on the right: two steps, a rug, the seat
  const dx = o.daisX || 760;
  c.fillStyle = '#9a7048'; c.fillRect(dx - 40, DAISY48 - 60, 900, 60); c.fillStyle = '#b88a5a'; c.fillRect(dx - 40, DAISY48 - 66, 900, 8);
  c.fillStyle = '#7a5434'; c.fillRect(dx - 110, DAISY48 - 30, 1000, 30); c.fillStyle = '#a07850'; c.fillRect(dx - 110, DAISY48 - 34, 1000, 6);
  rug(c, dx + 200, DAISY48 - 62, 360, 40, '#7a2a22');
  const items = []; const push = (y, fn) => items.push([y, fn]);
  if (o.yusuf !== false) { const yo = o.yusuf || {}; push(DAISY48, cc => fig(cc, YUS48, NX48({ x: yo.x || dx + 190, y: DAISY48 - 64, h: yo.h || 330, dir: -1, t: T + 5, light: 1.05, wind: 0.2 }, yo))); }
  if (o.items) o.items(push);
  items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  if (o.light) lightFromAbove(c, T, o.lightX || 900, o.light, o.lightW || 320);
  if (nt) { c.fillStyle = `rgba(10,10,30,${0.4 * nt})`; c.fillRect(-900, -500, W + 1800, H + 1000); }
  if (o.tint) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = o.tint; c.fillRect(0, 0, W, H); c.restore(); }
  c.setTransform(1, 0, 0, 1, 0, 0);
}
const hH48 = y => Math.max(30, (y - 1150) * 1.1); // figure height on the hall floor

// ---------- Canaan: Ya'qub seated on a rug before his home, Benjamin beside him, the brothers standing (o.give 0→1 = Benjamin walks over to the brothers)
function canaan48(c, T, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1200);
  canaanLand(c, T, NX48({ fy: 1330, sky: 'gold', sunX: 260, sunY: 980, sunA: 0.9, seed: 9, dry: o.dry === undefined ? 0.6 : o.dry }, o.land || {}));
  camp(c, T, 640, 1338, 0.8, { lamp: 0.2, smoke: 1, sheep: false });
  oliveTree(c, 80, 1520, 1.75, mix('#6a7a48', '#7a6a4a', 0.5), '#4a5a30', Math.sin(T * 0.6) * 3);
  c.fillStyle = '#7a2a22'; c.beginPath(); c.moveTo(180, 1560); c.lineTo(520, 1560); c.lineTo(560, 1640); c.lineTo(140, 1640); c.closePath(); c.fill();
  c.strokeStyle = '#e0b85a'; c.lineWidth = 4; c.stroke();
  const items = []; const push = (y, fn) => items.push([y, fn]);
  push(1600, cc => lean(cc, 340, 1600, (o.bow || 0) * 0.06, () => fig(cc, YAQ48, { x: 340, y: 1600, h: 520, dir: 1, pose: 'sit', light: 0.95, t: T, wind: 0.3, dua: !!o.dua, reach: o.reach || 0 })));
  const g = ease(clamp(o.give || 0)), bx = lerp(560, 760, g);
  push(1640, cc => fig(cc, BENJ48, { x: bx, y: 1640, h: 400, dir: g > 0.02 && g < 0.98 ? 1 : -1, t: T + 3, light: 1.0, wind: 0.3, walk: g > 0.02 && g < 0.98 ? stepOf(g * 200, 400) : null }));
  [[860, 1560, 0], [980, 1600, 1], [900, 1700, 2], [1040, 1720, 3], [760, 1780, 4]].forEach(([x, y, i]) => { if (o.only && !o.only(i)) return; push(y, cc => fig(cc, BROS48[i], { x, y, h: (y - 1330) * 1.55, dir: -1, t: T + i, light: 0.9, wind: 0.3, ink: 0.6, reach: i === 1 ? (o.plead || 0) : 0, armUp: (o.oath || 0) * [0.62, 0.6, 0.55, 0.58, 0.6][i] })); });
  items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  if (o.light) lightFromAbove(c, T, o.lightX || 340, o.light, 300);
  blurLayer(c, 9, cc => grassFg(cc, T, '#6a6a3a'), 2);
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- the secret: a quiet room at night (dkRoom), Yusuf and his brother face to face, a lamp between them; o.hand 0→1 = Yusuf's hand on his shoulder, o.glow
function secret48(c, T, o = {}) {
  dkRoom(c, T, { z: o.z || 1, cx: o.cx || 540, cy: o.cy || 1180, night: 0.75, lamp: 1, shaft: 0, winShadow: 0 });
  const gl = o.glow || 0; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 540, 1300, 520, '#ffd8a0', 0.22 + 0.25 * gl); c.restore();
  oilLamp(c, 540, 1560, 1.4, 1, T);
  fig(c, BENJ48, { x: 700, y: 1640, h: 440, dir: -1, t: T + 3, light: 0.95, wind: 0, pose: o.kneel ? 'kneel' : 'stand' });
  fig(c, YUS48, { x: 380, y: 1640, h: 470, dir: 1, t: T + 5, light: 1.05, reach: o.hand || 0, veilGlow: 0.3 });
  if (gl > 0) lightRings(c, 540, 1300, T, 0.25 * gl, 3, 400);
  dkRoomFg(c, T);
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- the road to Egypt / famine: the brothers' caravan crossing (egyptRoad), steps driven by the distance
function caravan48(c, T, dist, o = {}) {
  const z = o.z || 1; cam(c, z, o.cx === undefined ? 540 : o.cx, o.cy || 1150);
  egyptRoad(c, T, { fy: 1300, sky: o.sky || 'gold', to: o.to, k: o.k, sunX: o.sunX === undefined ? 260 : o.sunX, sunY: o.sunY || 900, px: o.px || 0 });
  const y0 = 1520, L = o.list || [[0, 0, 0], [-170, 30, 'C'], [-360, -10, 1], [-480, 40, 2], [-640, 0, 'C'], [-830, 30, 3], [-950, -10, 4]];
  const items = []; const push = (y, fn) => items.push([y, fn]);
  L.forEach(([dx, dy, f], i) => { const y = y0 + dy, h = (y - 1300) * 1.3, x = (o.x0 || 0) + dx + dist;
    push(y, cc => { if (f === 'C') loadedCamel48(cc, x, y, h / 300 * 1.05, T, { dist, ph: i * 0.6, sackCol: SACKC48[i], load: o.load !== false });
      else fig(cc, BROS48[f], { x, y, h, dir: 1, t: T + i, light: 0.9, wind: 0.45, ink: 0.6, walk: stepOf(dist, h) + i * 0.13 }); }); });
  items.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn(c));
  c.setTransform(1, 0, 0, 1, 0, 0);
}

// ---------- the eleven sacks counter (repère de l'histoire): searched sacks grey; the current one pops; found = the last one gold with the cup
function sacks48(c, k, a, y = 1700, found = 0, lbl = 'LES SACS FOUILLÉS') { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.55)'; c.beginPath(); c.roundRect(60, y - 78, 960, 184, 28); c.fill();
  textGlow(c, found > 0.5 ? 'LE DERNIER SAC : CELUI DE SON FRÈRE' : lbl, W / 2, y - 44, '600 28px Lora', found > 0.5 ? '#f6c453' : '#fbe7c6', 0.95, '#000', 10);
  for (let i = 0; i < 11; i++) { const x = 118 + i * 84, kk = clamp(k - i), pop = kk > 0 && kk < 1 ? 1 + 0.25 * Math.sin(Math.PI * kk) : 1, last = i === 10;
    c.save(); c.translate(x, y + 74); c.scale(pop, pop);
    sack48(c, 0, 0, 0.42, 0, { col: last && found > 0 ? mix('#c8a878', '#f6c453', found) : SACKC48[i], open: kk, slump: last ? 0 : kk, cup: last && found > 0.3, glow: last ? found : 0, dim: !last && kk >= 1 ? 0.7 : 0 });
    c.restore();
    if (!last && kk >= 1) { c.strokeStyle = 'rgba(255,240,220,0.55)'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 14, y + 14); c.lineTo(x + 14, y + 42); c.moveTo(x + 14, y + 14); c.lineTo(x - 14, y + 42); c.stroke(); } }
  const num = Math.floor(clamp(k, 0, 11) + 0.001); textGlow(c, `${num} / 11`, W - 130, y - 44, '700 30px Lora', '#f6c453', 0.95 * (num > 0 ? 1 : 0), '#000', 10);
  c.restore(); }

// ---------- the hero frame (first and last image): the courtyard at the golden hour, the last sack open in front, the cup raised in the guard's hand gleaming,
// the brothers recoiling, Benjamin in teal beside his sack, Yusuf in white on the portico in the background
const HERO48 = NX48(SKY48.gold, { z: 1.32, cx: 560, cy: 1420 });
// the brothers in an arc behind the sack (reactions: recoil / hands raised / pointing)
const ARC48 = [[120, 1520], [250, 1500], [380, 1490], [870, 1500], [990, 1520], [60, 1600], [200, 1590], [930, 1600], [1060, 1620], [300, 1640]];
function heroItems48(T, o = {}) { const rc = o.recoil === undefined ? 1 : o.recoil; return push => {
  yusufTerrace48(push, T, 960);
  ARC48.forEach(([x, y], i) => bro48(push, T, i, x, y, { dir: x < 560 ? 1 : -1, armUp: [0.5, 0, 0.42, 0, 0.55, 0, 0.35, 0, 0, 0.5][i] * rc, reach: [0, 0.6, 0, 0.55, 0, 0.5, 0, 0.6, 0.4, 0][i] * rc }));
  benj48(push, T, 330, 1730, { dir: 1, dua: o.benjDua === undefined ? true : o.benjDua });
  const gx = 800, gy = 1770; push(gy, c => { const go = { x: gx, y: gy, h: hY48(gy), dir: -1, t: T + 8, light: 1.0, armUp: 0.92, wind: 0.2, ink: 0.6 }; fig(c, CRIER48, go);
    const [hx, hy] = handOf(go), cs = 0.8; cup48(c, hx + 2, hy + 44 * cs, cs, T, { glow: o.glow === undefined ? 1 : o.glow, shadow: false }); });
  push(1800, c => sack48(c, 560, 1800, 1.9, T, { col: SACKC48[10], open: 1, stamp: true }));
}; }
function loadedCamel48Push(push, T, x, y, i) { push(y, c => loadedCamel48(c, x, y, hY48(y) / 300 * 1.05, T, { ph: i, sackCol: SACKC48[i], dir: -1 })); }
function hero48(c, T, o = {}) { granary48(c, T, NX48(HERO48, { items: heroItems48(T, o), fg: true }, o)); }
function hookTexts48(c, a) { if (a <= 0) return; quote2(c, 'LA COUPE DU ROI…', 'DANS LE SAC DE SON FRÈRE', a, 260, 80, 62); seriesTag48(c, a); }

// ---------- extra people: a porter lifting a sack onto his shoulder (lift 0→1), the crier with his arm raised (on the portico steps), a guard kneeling at a sack
function porter48(push, T, i, x, y, lift, ex = {}) { push(y, c => { const h = hY48(y), o = NX48({ x, y, h, dir: 1, t: T + i, light: 0.9, wind: 0.25, ink: 0.6, armUp: lerp(0.15, 0.85, ease(clamp(lift))) }, ex), [hx, hy] = handOf(o);
  fig(c, BROS48[i % 10], o); sack48(c, hx - (o.dir || 1) * 10 * h / 300, hy + 40 * h / 300, h / 300 * 0.7, T, { col: SACKC48[i % 11] }); }); }
function crier48(push, T, x, y, call, ex = {}) { push(y, c => { const o = NX48({ x, y, h: hY48(y), dir: -1, t: T + 9, light: 0.95, wind: 0.3, ink: 0.6, armUp: 0.2 + 0.75 * ease(clamp(call)) }, ex); fig(c, CRIER48, o);
  if (call > 0.3) { const [hx, hy, r] = headOf(o); callRings48(c, hx - r * 1.5, hy, T, 0.6 * clamp(call), r * 5); } }); }
function callRings48(c, x, y, T, a, R) { T += 100; c.save(); c.strokeStyle = '#fff2d8'; c.lineCap = 'round'; for (let k = 0; k < 3; k++) { const q = (T * 0.9 + k / 3) % 1; c.globalAlpha = a * (1 - q); c.lineWidth = 4; c.beginPath(); c.arc(x, y, R * (0.4 + q), Math.PI * 0.8, Math.PI * 1.2); c.stroke(); } c.restore(); }
