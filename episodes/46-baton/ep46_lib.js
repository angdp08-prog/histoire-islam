// =====================================================================================================================
// ---------- episode 46: the staff of Sulayman (Saba 12-14) · « Histoires du Coran »
// Sulayman (peace be upon him) = white silhouette, face hidden by the veil of light (prophet: true). Allah is never depicted (light, calligraphy).
// The jinn are NEVER drawn: only dark smoke under the blocks they carry, dust, the work that goes on by itself. The angel of death is never drawn (light).
// His death is never shown: a column of soft light, then the broken staff on the flagstones and a fold of white cloth in the light.
// « standing in his sanctuary », « a termite », « about a year », « the Temple » = according to the exegetes / reports (Ibn Kathir, al-Tabari, al-Qurtubi).
// Central set: the sanctuary (sanct46) with its great arch opening on the worksite (outside46), revisited in most scenes;
// recurring motif: the staff and its foot on the flagstones (staffFoot46); marker: the moons that pass (moons46, 1 -> 12).
const NX46 = (...a) => Object.assign({}, ...a);
const SUL46 = { prophet: true, veilGlow: 0.42, robe: '#ece6d8', wrap: '#f8f4ea', skin: '#c49470', trim: '#cfae6a', band: '#b8954a', inner: '#fbf8f0' };
const FY46 = 1300;              // the sanctuary floor line (back wall foot)
const AX46 = 430, AW46 = 600, AH46 = 1080; // the great arch: centre x, width, height (bottom on FY46)
const SX46 = 770, SY46 = 1560, SH46 = 560; // where Sulayman stands (feet), his height
const STAFF46 = '#5a3d27';

// ---------- sky helper: 'gold' | 'dusk' | 'night' | 'day' | 'dawn' ... or ph (time-lapse fraction of a day)
function sky46(c, o) { if (o.ph !== undefined) return daySky(c, ((o.ph % 1) + 1) % 1); sky0(c, skyStops(o.sky || 'gold', o.to, o.k || 0)); const nt = o.sky === 'night' ? 1 : 0; return { day: 1 - nt, el: nt ? -1 : 0.3, gold: o.sky === 'gold' || o.sky === 'dusk' ? 1 : 0 }; }

// a stone basin « like a reservoir » (Saba 13): wide round basin of dressed stone, water reflecting the sky
function basin46(c, x, y, s, T, o = {}) { T += 100; c.save(); c.translate(x, y); c.scale(s, s); const nt = o.night || 0;
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 4, 250, 30, 0, 0, 6.283); c.fill();
  const g = c.createLinearGradient(-230, 0, 230, 0); g.addColorStop(0, mix('#8a7458', '#1a1a24', nt)); g.addColorStop(0.4, mix('#d8c09a', '#3a3a48', nt)); g.addColorStop(1, mix('#6a5640', '#141420', nt));
  c.fillStyle = g; c.beginPath(); c.moveTo(-230, -90); c.lineTo(-210, -6); c.quadraticCurveTo(0, 22, 210, -6); c.lineTo(230, -90); c.closePath(); c.fill();
  c.strokeStyle = hexA('#2a1a10', 0.35); c.lineWidth = 2; for (let k = 1; k < 6; k++) { const xx = -230 + k * 76; c.beginPath(); c.moveTo(xx, -88); c.lineTo(xx * 0.92, 8 - Math.abs(xx) * 0.04); c.stroke(); }
  c.fillStyle = mix('#e8d4b0', '#4a4a58', nt); c.beginPath(); c.ellipse(0, -90, 232, 34, 0, 0, 6.283); c.fill();
  const wg = c.createLinearGradient(0, -116, 0, -64); wg.addColorStop(0, mix('#7aa0c0', '#1a2440', nt)); wg.addColorStop(1, mix('#c8d8e0', '#2a3450', nt));
  c.fillStyle = wg; c.beginPath(); c.ellipse(0, -88, 212, 26, 0, 0, 6.283); c.fill();
  c.save(); c.beginPath(); c.ellipse(0, -88, 212, 26, 0, 0, 6.283); c.clip(); c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
  for (let k = 0; k < 4; k++) { const ph = (T * 0.25 + k / 4) % 1; c.beginPath(); c.ellipse(Math.sin(k * 2) * 60, -88, 30 + ph * 160, 4 + ph * 18, 0, 0, 6.283); c.globalAlpha = 0.6 * (1 - ph); c.stroke(); } c.restore();
  c.strokeStyle = hexA('#fff4dc', 0.5 * (1 - nt)); c.lineWidth = 3; c.beginPath(); c.ellipse(0, -90, 232, 34, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
  c.restore(); }
// a great cauldron « firmly anchored » (Saba 13): bronze pot set on a stone hearth, embers under it, steam
function cauldron46(c, x, y, s, T, o = {}) { T += 100; c.save(); c.translate(x, y); c.scale(s, s); const nt = o.night || 0, fire = o.fire === undefined ? 1 : o.fire;
  c.fillStyle = 'rgba(10,6,4,0.3)'; c.beginPath(); c.ellipse(0, 4, 200, 24, 0, 0, 6.283); c.fill();
  ashlar(c, -170, -120, 170, 0, mix('#b89a72', '#2a2a36', nt), 461); // the stone hearth
  c.fillStyle = '#140a06'; c.beginPath(); c.roundRect(-60, -96, 120, 80, 12); c.fill();
  if (fire > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -50, 150, '#ff8a3a', 0.45 * fire * (0.85 + 0.15 * Math.sin(T * 9))); c.restore();
    for (let i = 0; i < 5; i++) { const fx = -36 + i * 18, fh = 26 + 12 * Math.sin(T * 8 + i * 1.7); c.fillStyle = hexA(i % 2 ? '#ffb050' : '#ff7a2a', 0.85 * fire); c.beginPath(); c.moveTo(fx - 9, -20); c.quadraticCurveTo(fx, -20 - fh * 1.3, fx + 9, -20); c.fill(); } }
  const g = c.createLinearGradient(-190, 0, 190, 0); g.addColorStop(0, mix('#4a2a14', '#100c10', nt)); g.addColorStop(0.35, mix('#c07a3a', '#3a2a2a', nt)); g.addColorStop(0.55, mix('#e8a860', '#4a3a3a', nt)); g.addColorStop(1, mix('#3a200e', '#0c0a0e', nt));
  c.fillStyle = g; c.beginPath(); c.moveTo(-190, -300); c.quadraticCurveTo(-210, -150, -110, -112); c.lineTo(110, -112); c.quadraticCurveTo(210, -150, 190, -300); c.closePath(); c.fill();
  c.fillStyle = mix('#8a5a2a', '#2a2026', nt); c.beginPath(); c.ellipse(0, -300, 196, 26, 0, 0, 6.283); c.fill(); c.fillStyle = '#1a0e08'; c.beginPath(); c.ellipse(0, -300, 172, 18, 0, 0, 6.283); c.fill();
  c.strokeStyle = hexA('#2a1408', 0.5); c.lineWidth = 6; c.beginPath(); c.moveTo(-200, -250); c.quadraticCurveTo(0, -226, 200, -250); c.stroke();
  [-1, 1].forEach(d => { c.strokeStyle = mix('#6a4020', '#1a1418', nt); c.lineWidth = 10; c.beginPath(); c.arc(d * 206, -262, 22, -Math.PI / 2, Math.PI / 2, d < 0); c.stroke(); });
  if (o.steam !== 0) smoke(c, T, 0, -330, 5, 4611, mix('#f0e8e0', '#6a6a7a', nt), 0.18, 0.8, 22);
  c.restore(); }
// a wall of the sanctuary under construction: courses of dressed stone up to h (0..1 of hMax), scaffold of poles and ropes
function wallBuild46(c, x0, x1, y, hMax, k, T, o = {}) { const top = y - hMax * clamp(k), nt = o.night || 0, col = mix('#d6b98e', '#4a4658', nt * 0.85);
  if (k > 0) { ashlar(c, x0, top, x1, y, col, o.seed || 4621);
    c.fillStyle = hexA(mix('#fff2dc', '#8a8aa0', nt), 0.25); c.fillRect(x0, top - 3, x1 - x0, 4); // fresh top course
    const r = rng((o.seed || 4621) + 1); for (let x = x0; x < x1 - 40; x += 120) if (r() > 0.35) { c.fillStyle = col; c.fillRect(x + 4, top - 44, 112, 42); c.strokeStyle = hexA('#1a0c06', 0.3); c.lineWidth = 2; c.strokeRect(x + 4, top - 44, 112, 42); } }
  if (o.scaffold !== false && k > 0) { const ph = Math.max(top - 110, y - hMax - 60); c.strokeStyle = mix('#6a4a2a', '#1a1418', nt); c.lineWidth = 6; c.lineCap = 'round';
    for (let x = x0 + 20; x <= x1 - 10; x += 170) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4, ph); c.stroke(); }
    for (let yy = y - 150; yy > ph + 20; yy -= 150) { c.beginPath(); c.moveTo(x0 + 10, yy); c.lineTo(x1 - 10, yy); c.stroke(); }
    c.lineWidth = 3; c.strokeStyle = mix('#8a6a3a', '#2a2228', nt); for (let x = x0 + 20; x < x1 - 170; x += 340) { if (y - 150 > ph + 20) { c.beginPath(); c.moveTo(x, y - 10); c.lineTo(x + 170, y - 150); c.stroke(); } } }
}
// a jinn at work: never drawn. Only a coil of dark smoke under the block it carries (no form, no face, no eyes)
function jinnSmoke46(c, T, x, y, s, a = 1, seed = 1) { if (a <= 0) return; T += 100; const r = rng(seed);
  const g0 = c.createRadialGradient(x, y + 4 * s, 0, x, y + 4 * s, 110 * s); g0.addColorStop(0, `rgba(170,140,105,${0.3 * a})`); g0.addColorStop(1, 'rgba(170,140,105,0)'); c.fillStyle = g0; c.fillRect(x - 110 * s, y - 106 * s, 220 * s, 220 * s); // dust raised on the ground
  for (let i = 0; i < 26; i++) { const q = r(), R = (46 + 40 * (1 - q) + r() * 20) * s, sw = Math.sin(T * 1.8 + q * 6 + seed) * 26 * s, dx = sw * (0.4 + q) + (r() - 0.5) * 30 * s * (1 - q), dy = -q * 215 * s;
    const g = c.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, R); g.addColorStop(0, `rgba(22,16,30,${0.2 * a * (1 - q * 0.35)})`); g.addColorStop(0.6, `rgba(22,16,30,${0.08 * a})`); g.addColorStop(1, 'rgba(22,16,30,0)');
    c.fillStyle = g; c.fillRect(x + dx - R, y + dy - R, R * 2, R * 2); }
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgba(255,220,170,${0.06 * a})`; c.lineWidth = 3 * s; // a faint shimmer winding up the vapour
  c.beginPath(); for (let i = 0; i <= 20; i++) { const q = i / 20, px = x + Math.sin(q * 9 - T * 3 + seed) * 34 * s * (1 - q * 0.4), py = y - q * 220 * s; i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.restore();
}
function stoneBlock46(c, x, y, s, nt = 0, rot = 0) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const col = mix('#d6b98e', '#4a4658', nt * 0.85);
  c.fillStyle = mix(col, '#1a0c06', 0.35); c.beginPath(); c.moveTo(-60, -22); c.lineTo(-44, -40); c.lineTo(76, -40); c.lineTo(60, -22); c.closePath(); c.fill(); // top face
  c.fillStyle = col; c.fillRect(-60, -22, 120, 46); c.fillStyle = mix(col, '#1a0c06', 0.45); c.beginPath(); c.moveTo(60, -22); c.lineTo(76, -40); c.lineTo(76, 6); c.lineTo(60, 24); c.closePath(); c.fill();
  c.strokeStyle = hexA('#1a0c06', 0.3); c.lineWidth = 2; c.strokeRect(-60, -22, 120, 46); c.restore(); }
// a block carried by an unseen worker along a path (pts), phase ph 0..1 (loops); it is set down at the end (the wall top)
function carry46(c, T, pts, ph, s, a, nt, seed) { if (a <= 0) return; const m = pts.length - 1, f = clamp(ph) * m, i = Math.min(m - 1, Math.floor(f)), u = f - i;
  const x = lerp(pts[i][0], pts[i + 1][0], u), y = lerp(pts[i][1], pts[i + 1][1], u), fade = Math.min(1, ph / 0.08, (1 - ph) / 0.08);
  jinnSmoke46(c, T, x, y + 10 * s, s, a * fade, seed); c.save(); c.globalAlpha *= a * fade; stoneBlock46(c, x, y - 225 * s, s * 1.15, nt, Math.sin(T * 1.6 + seed) * 0.05); c.restore(); }

// ---------- the worksite seen through the arch / from outside: hills, the walls going up, basins, cauldrons, unseen workers.
// o: sky/to/k/ph, night, stars, moon, sun, work (0..1 activity), build (wall height 0..1), stop (0..1: everything stops, blocks drop), wind, copper
function outside46(c, T, o = {}) {
  const sk = sky46(c, o), nt = o.night !== undefined ? o.night : (o.ph !== undefined ? 1 - sk.day : 0);
  if (o.stars || nt > 0.3) stars(c, T, 140, 4630, [-400, -400, W + 800, 1100], (o.stars || 1) * clamp(nt * 1.4 - 0.3));
  if (o.ph !== undefined) { const p = ((o.ph % 1) + 1) % 1, sa = (p - 0.25) * 2, ma = ((p + 0.5) % 1 - 0.25) * 2; // sun by day, moon by night, crossing the arch
    if (sa > 0 && sa < 1) { const sx = lerp(-80, 1160, sa), sy = 980 - Math.sin(sa * Math.PI) * 640; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 300, '#ffd6a0', 0.35); c.restore(); sun(c, sx, sy, 40, '#ffe8b8', 1); }
    if (ma > 0 && ma < 1) moon(c, lerp(-80, 1160, ma), 980 - Math.sin(ma * Math.PI) * 640, 34, 0.95, o.moonPh === undefined ? 0.42 : o.moonPh); }
  if (o.moonA) moon(c, o.moonX || 760, o.moonY || 420, 34, o.moonA, 0.42);
  if (o.sunA) { const sx = o.sunX === undefined ? 300 : o.sunX, sy = o.sunY === undefined ? 900 : o.sunY; c.save(); c.globalCompositeOperation = 'lighter'; glow(c, sx, sy, 460, '#ffc890', 0.42 * o.sunA); c.restore(); sun(c, sx, sy, 36, '#ffe2a8', o.sunA); }
  const wind = o.wind || 0; cloudBank(c, T, 300, 5, mix('#ffe6c8', '#2a2a44', nt), 0.14 + 0.1 * wind, 4631, 6 + wind * 260);
  const hz = mix('#f6caa0', '#202848', nt);
  ridgeW(c, 980, 120, 0.0032, 4632, mix('#8a7a9a', '#121628', nt)); hazeW(c, 1010, 220, hz, 0.55);
  if (o.city) { city(c, 560, 1500, 1060, 120, 0.5, mix('#d8c0a0', '#3a3a4c', nt), 4636, { palace: true, walls: true }); hazeW(c, 1070, 90, hz, 0.3); }
  ridgeW(c, 1070, 70, 0.0045, 4633, mix('#7a6a62', '#10121c', nt)); hazeW(c, 1090, 140, hz, 0.4);
  for (let i = -6; i < 16; i++) cedar(c, -700 + i * 150 + (i % 3) * 20, 1150 + (i % 2) * 8, 0.24 + (i % 3) * 0.03, mix('#3a4030', '#0e1014', nt), T * (1 + wind * 4), i + 4);
  // the plateau of the worksite
  const gy = 1250, gg = c.createLinearGradient(0, 1140, 0, gy + 400); gg.addColorStop(0, mix('#c8a878', '#22222e', nt)); gg.addColorStop(1, mix('#8a6a48', '#12121a', nt));
  c.fillStyle = gg; c.beginPath(); c.moveTo(-1400, gy + 900); c.lineTo(-1400, 1160); for (let x = -1400; x <= 2500; x += 40) c.lineTo(x, 1160 + Math.sin(x * 0.004 + 1) * 10); c.lineTo(2500, gy + 900); c.closePath(); c.fill();
  // the sanctuary walls going up (far), with the unseen workers carrying blocks to the top
  const b = o.build === undefined ? 0.55 : o.build, stop = o.stop || 0, work = (o.work === undefined ? 1 : o.work) * (1 - stop);
  wallBuild46(c, 80, 760, 1190, 300, b, T, { night: nt, seed: 4634 }); wallBuild46(c, 820, 1180, 1200, 220, b * 0.8, T, { night: nt, seed: 4635 });
  if (o.lamp) { c.save(); c.globalCompositeOperation = 'lighter'; [200, 520, 980].forEach((lx, k) => glow(c, lx, 1190 - 300 * b - 60, 60, '#ffb060', 0.35 * o.lamp * (0.9 + 0.1 * Math.sin(T * 5 + k)))); c.restore(); }
  const top = 1190 - 300 * b;
  for (let k = 0; k < 4; k++) { const ph = (T * 0.09 + k * 0.25 + 0.03) % 1, x0 = -100 + k * 60, s = 0.42;
    carry46(c, T, [[x0, 1300], [x0 + 260, 1250], [380 + k * 70, top + 96]], ph, s, work, nt, 4640 + k); }
  for (let k = 0; k < 3; k++) { const ph = (T * 0.11 + k * 0.33) % 1; carry46(c, T, [[1300, 1310], [1080, 1270], [880 + k * 90, 1200 - 220 * b * 0.8 + 96]], ph, 0.38, work, nt, 4650 + k); }
  // blocks left where they were when everything stopped (they settle on the ground in dust)
  if (stop > 0) { [[300, 1300], [620, 1280], [1010, 1290]].forEach(([x, y], k) => { const f = ease(seg(stop, k * 0.12, k * 0.12 + 0.35)); stoneBlock46(c, x, lerp(y - 220, y, f), 0.4, nt, 0.2 * (1 - f)); }); }
  // copper spring (Saba 12) on the left, basins and cauldrons in the near ground
  if (o.copper) copper46(c, T, -40, 1250, 0.9, o.copper, nt);
  if (!o.copper) { basin46(c, 250, 1440, 0.62, T, { night: nt }); basin46(c, 640, 1470, 0.5, T, { night: nt }); } if (!o.copper) cauldron46(c, 930, 1460, 0.55, T, { night: nt, fire: 1 - stop * 0.7 });
  if (o.dust) { c.save(); c.globalAlpha = o.dust; dustCloud(c, T, -200, 1300, 1260, 140, mix('#d8b888', '#3a3a48', nt), 0.25, 4670); c.restore(); }
  if (wind > 0) windStreaks(c, T, wind * 0.6, 4671, 200, 1300);
}
// the spring of molten copper (Saba 12): it wells out of a dark cleft at the foot of a rock face and runs toward us as a glowing stream in its bed, crust on the edges, heat haze
function copper46(c, T, x, y, s, a, nt = 0) { if (a <= 0) return; T += 100; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha *= a;
  // rock face: irregular blocks of stone (natural, cracked), shaded, warm light from below
  const r = rng(4682);
  const fg = c.createLinearGradient(0, -520, 0, 0); fg.addColorStop(0, mix('#7a604c', '#1e1c26', nt)); fg.addColorStop(1, mix('#4a3428', '#0e0c12', nt));
  c.fillStyle = fg; c.beginPath(); c.moveTo(-420, 10); c.lineTo(-420, -360); for (let i = 0; i <= 16; i++) { const xx = -420 + i * 55; c.lineTo(xx, -420 - Math.sin(i * 1.3) * 50 - r() * 40); } c.lineTo(460, 10); c.closePath(); c.fill();
  c.save(); c.clip();
  c.strokeStyle = 'rgba(16,8,4,0.28)'; c.lineWidth = 3; for (let j = 0; j < 9; j++) { c.beginPath(); c.moveTo(-440, -400 + j * 48); for (let xx = -440; xx <= 480; xx += 40) c.lineTo(xx, -400 + j * 48 + Math.sin(xx * 0.012 + j) * 10 + r() * 4); c.stroke(); } // strata
  for (let i = 0; i < 14; i++) { const bx = -400 + r() * 840, by = -420 + r() * 380; c.strokeStyle = 'rgba(12,6,2,0.35)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + (r() - 0.5) * 30, by + 30 + r() * 40); c.lineTo(bx + (r() - 0.5) * 50, by + 70 + r() * 50); c.stroke(); } // cracks
  for (let i = 0; i < 26; i++) { const bx = -420 + r() * 860, by = -440 + r() * 420, R = 30 + r() * 70; const g = c.createRadialGradient(bx, by, 0, bx, by, R); g.addColorStop(0, hexA(r() > 0.5 ? '#c8a07a' : '#140c08', 0.12)); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(bx - R, by - R, R * 2, R * 2); } // mottling
  const lg = c.createLinearGradient(0, 0, 0, -380); lg.addColorStop(0, 'rgba(255,140,50,0.45)'); lg.addColorStop(1, 'rgba(255,140,50,0)'); c.globalCompositeOperation = 'lighter'; c.fillStyle = lg; c.fillRect(-300, -380, 600, 390);
  c.restore();
  // the cleft the copper comes out of
  c.fillStyle = '#0e0604'; c.beginPath(); c.moveTo(-80, 6); c.lineTo(-62, -60); c.lineTo(-40, -82); c.lineTo(-30, -130); c.lineTo(-4, -118); c.lineTo(14, -150); c.lineTo(30, -96); c.lineTo(56, -70); c.lineTo(86, 6); c.closePath(); c.fill();
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 0, -40, 160, '#ff8a2a', 0.6 * (0.9 + 0.1 * Math.sin(T * 4))); c.restore();
  // the stream bed in perspective toward the viewer (ground below y=0 in this local frame)
  const P = q => [Math.sin(q * 3.2) * 60 * q + 4, lerp(0, 760, q * q * 0.6 + q * 0.4)], Wd = q => 34 + 220 * q;
  const band = (k, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 30; i++) { const q = i / 30, [px, py] = P(q); c.lineTo(px - Wd(q) * k, py); } for (let i = 30; i >= 0; i--) { const q = i / 30, [px, py] = P(q); c.lineTo(px + Wd(q) * k, py); } c.closePath(); c.fill(); };
  band(1.3, mix('#3a2a20', '#121016', nt)); band(1.1, '#3a140a'); c.save(); c.filter = 'blur(6px)'; band(0.95, '#c04a1a'); band(0.7, '#ff8c2c'); band(0.36, '#ffd890'); c.restore();
  for (let i = 0; i < 26; i++) { const q = ((T * 0.18 + i / 26) % 1), [px, py] = P(q), off = Math.sin(i * 2.7) * Wd(q) * 0.55; c.fillStyle = `rgba(255,244,205,${0.6 * Math.sin(q * Math.PI)})`; c.beginPath(); c.ellipse(px + off, py, 4 + q * 12, 1.5 + q * 3, 0, 0, 6.283); c.fill(); }
  c.strokeStyle = 'rgba(60,20,6,0.5)'; c.lineWidth = 3; for (let k = 0; k < 6; k++) { const q = ((T * 0.12 + k / 6) % 1), [px, py] = P(q); c.beginPath(); c.ellipse(px, py, Wd(q) * 0.6, 4 + q * 10, 0, 0.3, 2.8); c.stroke(); } // slow crust folds
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 40, 260, 420, '#ff8a3a', 0.3); c.restore();
  smoke(c, T, 20, 80, 8, 4681, '#f0d8c0', 0.1, 1.6, 16);
  c.restore(); }

// ---------- the sanctuary seen from inside: ashlar walls, the great arch on the worksite, two columns, hanging lamps, flagstones, Sulayman leaning on his staff.
// o: z cx cy (camera), sky/ph/... passed to outside46, lamp (0..1), sul (false = nobody), lean, staff, light (column of soft light), dust (0..1 dust on the floor),
//    broken (0..1: the staff lies broken, a fold of white cloth in the light; no body), tilt (0..1: the very first moment the staff gives)
function sanct46(c, T, o = {}) { const z = o.z || 1; cam(c, z + 0.003 * Math.sin(T * 0.2), o.cx === undefined ? 540 : o.cx, o.cy === undefined ? 960 : o.cy, ...(o.shake ? shake(T, o.shake, 8) : [0, 0]));
  const lamp = o.lamp === undefined ? 1 : o.lamp, nt = o.night !== undefined ? o.night : (o.sky === 'night' ? 1 : 0);
  // outside, through the arch
  c.save(); c.beginPath(); archPath(c, AX46, FY46, AW46, AH46); c.clip();
  c.save(); c.translate(AX46, FY46 - 40); c.scale(0.62, 0.62); c.translate(-540, -1250); outside46(c, T, o); c.restore();
  if (o.light) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, AX46, FY46 - 500, 700, '#fff6e0', 0.5 * o.light); c.restore(); }
  c.restore();
  const outCol = o.ph !== undefined ? mix('#203050', '#ffd8a0', clamp(Math.sin((((o.ph % 1) + 1) % 1 - 0.25) * 6.283) * 2 + 0.4)) : (nt > 0.5 ? '#2a3a6a' : o.sky === 'day' ? '#f0e6d0' : '#ffc890');
  // the walls, with the arch cut in
  c.save(); c.beginPath(); c.rect(-1600, -1200, W + 3200, FY46 + 1200); archPath(c, AX46, FY46, AW46, AH46); c.clip('evenodd');
  const wc = mix('#c8a67a', '#3a3a52', nt * 0.7); ashlar(c, -1600, -1200, W + 1600, FY46, wc, 4690);
  c.fillStyle = `rgba(14,8,6,${0.25 + 0.35 * (1 - lamp) * 0.6})`; c.fillRect(-1600, -1200, W + 3200, FY46 + 1200);
  c.restore();
  // arch frame: deep reveal, carved band, gold trim
  c.save(); c.lineJoin = 'round'; c.strokeStyle = mix('#8a6a48', '#2a2a3a', nt * 0.7); c.lineWidth = 46; c.beginPath(); archPath(c, AX46, FY46, AW46 + 46, AH46 + 30); c.stroke();
  c.strokeStyle = mix('#e8cfa4', '#5a5a70', nt * 0.7); c.lineWidth = 12; c.beginPath(); archPath(c, AX46, FY46, AW46 + 86, AH46 + 56); c.stroke();
  c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 5; c.beginPath(); archPath(c, AX46, FY46, AW46 + 104, AH46 + 68); c.stroke(); c.restore();
  column(c, AX46 - AW46 / 2 - 110, FY46, 84, 1100, mix('#d8b88e', '#4a4a5c', nt * 0.7)); column(c, AX46 + AW46 / 2 + 110, FY46, 84, 1100, mix('#d8b88e', '#4a4a5c', nt * 0.7));
  // floor
  flagFloor(c, FY46, AX46, mix('#b8986e', '#3a3848', nt * 0.7));
  // the light from the arch falling on the floor (towards the viewer)
  c.save(); c.globalCompositeOperation = 'lighter'; const lg = c.createLinearGradient(0, FY46, 0, FY46 + 700); lg.addColorStop(0, hexA(outCol, 0.32)); lg.addColorStop(1, hexA(outCol, 0));
  c.fillStyle = lg; c.beginPath(); c.moveTo(AX46 - AW46 / 2, FY46); c.lineTo(AX46 + AW46 / 2, FY46); c.lineTo(AX46 + AW46 * 0.9 + 160, FY46 + 700); c.lineTo(AX46 - AW46 * 0.9 + 160, FY46 + 700); c.closePath(); c.fill(); c.restore();
  // dust that settles on the floor over the months
  if (o.dust) { const r = rng(4691); for (let i = 0; i < 260; i++) { const x = -200 + r() * 1500, y = FY46 + 10 + Math.pow(r(), 1.5) * 700; c.fillStyle = hexA('#d8c8a8', 0.18 * o.dust * r()); c.beginPath(); c.ellipse(x, y, 3 + r() * 10, 1.5 + r() * 3, 0, 0, 6.283); c.fill(); } }
  // rug in front of the arch
  c.fillStyle = mix('#6a1a22', '#2a1424', nt * 0.6); c.beginPath(); c.moveTo(AX46 - 200, FY46 + 60); c.lineTo(AX46 + 200, FY46 + 60); c.lineTo(AX46 + 330, FY46 + 300); c.lineTo(AX46 - 330, FY46 + 300); c.closePath(); c.fill();
  c.strokeStyle = hexA(GOLD, 0.8); c.lineWidth = 4; c.beginPath(); c.moveTo(AX46 - 180, FY46 + 74); c.lineTo(AX46 + 180, FY46 + 74); c.lineTo(AX46 + 300, FY46 + 286); c.lineTo(AX46 - 300, FY46 + 286); c.closePath(); c.stroke();
  // hanging lamps
  [[AX46 - AW46 / 2 - 110, 300], [AX46 + AW46 / 2 + 110, 300]].forEach(([lx, ly], k) => { c.strokeStyle = '#2a1a10'; c.lineWidth = 2; c.beginPath(); c.moveTo(lx, -900); c.lineTo(lx, ly - 30); c.stroke();
    if (lamp > 0.02) { c.save(); c.globalAlpha *= clamp(lamp * 1.5); lanternBox(c, lx, ly, 1.3, T, k); c.restore(); } else { c.fillStyle = '#3e2814'; c.fillRect(lx - 14, ly - 22, 28, 46); } });
  if (lamp > 0) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, AX46 - AW46 / 2 - 110, 320, 380, '#ffb060', 0.2 * lamp); glow(c, AX46 + AW46 / 2 + 110, 320, 380, '#ffb060', 0.2 * lamp); c.restore(); }
  // Sulayman, standing, leaning on his staff, facing the arch (his people and the workers see him from outside)
  if (o.sul !== false && !o.broken) { const tilt = o.tilt || 0, ang = -0.035 - 0.12 * ease(tilt);
    lean(c, SX46, SY46, ang, () => fig(c, SUL46, { x: SX46, y: SY46, h: SH46, dir: -1, t: o.still ? 0 : T, staff: true, light: 1, wind: 0, ink: 0.7 })); }
  if (o.broken) brokenStaff46(c, T, o.broken);
  if (o.colLight) { c.save(); c.globalCompositeOperation = 'lighter'; const k = o.colLight, g = c.createLinearGradient(0, -400, 0, SY46 + 60); g.addColorStop(0, `rgba(255,252,240,${0.55 * k})`); g.addColorStop(1, `rgba(255,252,240,${0.12 * k})`);
    c.fillStyle = g; c.beginPath(); c.moveTo(SX46 - 120, -400); c.lineTo(SX46 + 120, -400); c.lineTo(SX46 + 260, SY46 + 60); c.lineTo(SX46 - 260, SY46 + 60); c.closePath(); c.fill(); glow(c, SX46, SY46 - 280, 340, '#fffaf0', 0.35 * k); c.restore(); }
  // dust motes floating in the light of the arch (kept low, far from any head)
  const r = rng(4692); c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 40; i++) { const ph = ((T + 100) * (0.02 + r() * 0.03) + r()) % 1, x = AX46 - 260 + r() * 640 + Math.sin(T * 0.4 + i) * 20, y = FY46 - 80 - ph * 600 + 300 * r(); c.fillStyle = hexA('#fff0d0', 0.25 * Math.sin(ph * Math.PI)); c.beginPath(); c.arc(x, y, 1.5 + r() * 2, 0, 6.283); c.fill(); }
  c.restore();
  if (o.fg !== false) { blurred(c, 8, () => { c.fillStyle = mix('#2a1a10', '#0a0a12', nt); c.fillRect(-400, -1400, 140 + 400, 4000); c.fillStyle = hexA(mix('#c8a67a', '#3a3a52', nt), 0.3); c.fillRect(110, -1400, 30, 4000); }); } // a pillar edge in the near foreground (left)
  c.setTransform(1, 0, 0, 1, 0, 0);
}
// after the fall: no body. The two halves of the staff on the flagstones, a fold of white cloth at the edge of the light, soft light
function brokenStaff46(c, T, k) { c.save(); c.globalAlpha *= clamp(k);
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse(SX46 - 80, SY46 + 4, 220, 12, 0, 0, 6.283); c.fill();
  c.save(); c.translate(SX46 - 200, SY46 - 6); c.rotate(-0.06); c.fillStyle = STAFF46; c.fillRect(0, -6, 210, 13); c.fillStyle = '#7a5537'; c.fillRect(0, -6, 210, 4); c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(210, -6); c.lineTo(222, -2); c.lineTo(212, 2); c.lineTo(224, 6); c.lineTo(210, 7); c.fill(); c.restore();
  c.save(); c.translate(SX46 + 30, SY46 - 4); c.rotate(0.12); c.fillStyle = STAFF46; c.fillRect(0, -6, 160, 12); c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(0, -6); c.lineTo(-12, -2); c.lineTo(-2, 1); c.lineTo(-14, 5); c.lineTo(0, 6); c.fill(); c.restore();
  const sd = rng(4693); for (let i = 0; i < 40; i++) { c.fillStyle = hexA('#c8a070', 0.6); c.fillRect(SX46 + 10 + (sd() - 0.5) * 60, SY46 - 2 + (sd() - 0.5) * 10, 3, 2); } // splinters and wood dust
  c.save(); c.globalCompositeOperation = 'lighter'; glow(c, SX46 + 140, SY46 - 30, 260, '#fffaf0', 0.45); c.restore();
  const g = c.createLinearGradient(SX46 + 120, 0, SX46 + 420, 0); g.addColorStop(0, '#fbf8f0'); g.addColorStop(1, '#d8d0c0'); c.fillStyle = g; // a fold of white cloth at the right edge, in the light
  c.beginPath(); c.moveTo(SX46 + 150, SY46 + 4); c.quadraticCurveTo(SX46 + 190, SY46 - 40, SX46 + 260, SY46 - 50); c.quadraticCurveTo(SX46 + 360, SY46 - 56, SX46 + 460, SY46 - 30); c.lineTo(SX46 + 460, SY46 + 6); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,110,90,0.35)'; c.lineWidth = 3; c.beginPath(); c.moveTo(SX46 + 200, SY46 - 10); c.quadraticCurveTo(SX46 + 280, SY46 - 40, SX46 + 380, SY46 - 30); c.stroke();
  c.restore(); }

// ---------- the termite (Saba 14 « dabbat al-ard », a termite according to the exegetes): pale soft body, brown head, straight beaded antennae, six legs
function termite46(c, x, y, s, T, o = {}) { T += 100; c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s * (o.dir || 1), s);
  const wk = o.walk === undefined ? T * 6 : o.walk, legC = '#a8845a';
  c.fillStyle = 'rgba(20,10,4,0.3)'; c.beginPath(); c.ellipse(-10, 18, 70, 8, 0, 0, 6.283); c.fill();
  for (let k = 0; k < 3; k++) [-1, 1].forEach(sd => { const ph = wk + k * 2.1 + (sd > 0 ? Math.PI : 0), sw = Math.sin(ph) * 8, bx = 20 - k * 16;
    c.strokeStyle = sd < 0 ? mix(legC, '#000000', 0.35) : legC; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(bx, 0); c.lineTo(bx + 10 + sw, -14 * sd * 0.2 - 4); c.lineTo(bx + 18 + sw * 1.4, 16 + Math.max(0, Math.cos(ph)) * -4); c.stroke(); });
  const ag = c.createRadialGradient(-34, -8, 2, -30, 0, 50); ag.addColorStop(0, '#fbf2dc'); ag.addColorStop(0.6, '#e8d4b0'); ag.addColorStop(1, '#b89a70'); // abdomen
  c.fillStyle = ag; c.beginPath(); c.ellipse(-30, 0, 46, 20, 0.04, 0, 6.283); c.fill();
  c.strokeStyle = 'rgba(140,110,70,0.5)'; c.lineWidth = 2; for (let k = 0; k < 6; k++) { c.beginPath(); c.ellipse(-62 + k * 12, 0, 4, 18 - Math.abs(k - 2.5) * 2, 0, -1.4, 1.4); c.stroke(); }
  c.fillStyle = '#e0c8a0'; c.beginPath(); c.ellipse(10, -2, 18, 13, 0, 0, 6.283); c.fill(); // thorax
  const hg = c.createRadialGradient(36, -8, 1, 36, -2, 18); hg.addColorStop(0, '#d89a5a'); hg.addColorStop(1, '#8a4a1a'); c.fillStyle = hg; c.beginPath(); c.ellipse(36, -2, 16, 13, 0, 0, 6.283); c.fill(); // head
  c.fillStyle = '#4a200a'; c.beginPath(); c.moveTo(48, 2); c.lineTo(62, -2 + Math.sin(T * 12) * 2); c.lineTo(50, 8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(48, 6); c.lineTo(60, 12 - Math.sin(T * 12) * 2); c.lineTo(46, 10); c.closePath(); c.fill(); // mandibles
  [0, 1].forEach(k => { const wq = Math.sin(T * 5 + k * 2) * 4; c.fillStyle = '#b07a40'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(42 + i * 5, -12 - i * (k ? 3 : 1.6) + wq * i / 8, 2.4, 0, 6.283); c.fill(); } });
  c.restore(); }
// ---------- extreme close-up of the foot of the staff on the flagstone, the white hem of his robe behind it.
// o: eaten (0..1 the wood hollowed: tunnels, holes, a heap of wood dust), termites (n), crack (0..1), snap (0..1: the staff gives), dust (floor dust), night, lamp
function staffFoot46(c, T, o = {}) { const z = o.z || 1; cam(c, z, o.cx || 540, o.cy || 960); T += 100;
  const nt = o.night || 0, e = o.eaten || 0, crack = o.crack || 0, snap = ease(clamp(o.snap || 0)), lamp = o.lamp === undefined ? 0.7 : o.lamp;
  // background: the dim sanctuary, out of focus
  sky0(c, [[0, mix('#3a2a1e', '#0e0e18', nt)], [0.5, mix('#6a4a32', '#1a1a28', nt)], [1, mix('#2a1a10', '#08080e', nt)]]);
  blurred(c, 14, () => { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, 160, 500, 420, '#ffb060', 0.3 * lamp); glow(c, 960, 360, 300, mix('#ffd8a0', '#5a6aa0', nt), 0.25); c.restore();
    c.fillStyle = mix('#8a6a48', '#2a2a3a', nt); c.fillRect(-200, 980, W + 400, 30); });
  // flagstone floor (close, in perspective)
  const fy = 1180, g = c.createLinearGradient(0, fy, 0, H + 300); g.addColorStop(0, mix('#9a7a58', '#2a2a36', nt)); g.addColorStop(1, mix('#4a3424', '#0e0e14', nt)); c.fillStyle = g; c.fillRect(-400, fy, W + 800, H + 600);
  c.strokeStyle = 'rgba(30,16,8,0.4)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-400, 1420); c.lineTo(W + 400, 1460); c.moveTo(220, fy); c.lineTo(80, H + 300); c.moveTo(900, fy); c.lineTo(1120, H + 300); c.stroke();
  const rr = rng(4694); for (let i = 0; i < 120; i++) { c.fillStyle = hexA(rr() > 0.5 ? '#d8c0a0' : '#1a0e08', 0.15); c.fillRect(rr() * W, fy + rr() * 800, 3, 3); }
  if (o.dust) { for (let i = 0; i < 200; i++) { c.fillStyle = hexA('#d8c8a8', 0.2 * o.dust); c.beginPath(); c.ellipse(rr() * W, fy + 20 + rr() * 700, 2 + rr() * 6, 1 + rr() * 2, 0, 0, 6.283); c.fill(); } }
  // the white hem of the robe and the sandal behind the staff (the figure itself is out of frame)
  const hg = c.createLinearGradient(560, 0, 1100, 0); hg.addColorStop(0, '#d8d0c0'); hg.addColorStop(0.4, '#fbf8f0'); hg.addColorStop(1, '#c8c0b0');
  c.fillStyle = hg; c.beginPath(); c.moveTo(600, -200); c.lineTo(1200, -200); c.lineTo(1200, 1290); c.quadraticCurveTo(900, 1310 + Math.sin(T * 0.5) * 2, 620, 1280); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(120,110,90,0.35)'; c.lineWidth = 4; for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(680 + k * 120, -200); c.quadraticCurveTo(700 + k * 120, 600, 660 + k * 130, 1280); c.stroke(); }
  c.strokeStyle = '#cfae6a'; c.lineWidth = 12; c.beginPath(); c.moveTo(620, 1262); c.quadraticCurveTo(900, 1292, 1200, 1272); c.stroke(); // hem band
  c.fillStyle = 'rgba(10,6,4,0.35)'; c.beginPath(); c.ellipse(860, 1316, 300, 22, 0, 0, 6.283); c.fill();
  c.save(); c.translate(700, 1318); c.scale(-2.6, 2.6); sandal(c, 0, 0, 0, '#c49470'); c.restore(); // his sandal under the hem
  c.fillStyle = hg; c.beginPath(); c.moveTo(640, 1240); c.quadraticCurveTo(760, 1250, 860, 1290); c.lineTo(640, 1292); c.closePath(); c.fill();
  // the staff: thick wood, grain, knots; foot on the flagstone at (420, 1320)
  const sx = 400, sw = 74, sBot = 1320;
  const drawStaff = (y0, y1, off) => { c.save(); c.translate(off[0], off[1]); c.rotate(off[2]);
    const wg = c.createLinearGradient(sx - sw / 2, 0, sx + sw / 2, 0); wg.addColorStop(0, '#2a1a0e'); wg.addColorStop(0.35, '#7a5537'); wg.addColorStop(0.6, STAFF46); wg.addColorStop(1, '#1e1208');
    c.fillStyle = wg; c.beginPath(); c.roundRect(sx - sw / 2, y0, sw, y1 - y0, 10); c.fill();
    c.save(); c.beginPath(); c.rect(sx - sw / 2, y0, sw, y1 - y0); c.clip();
    c.strokeStyle = 'rgba(20,10,4,0.45)'; c.lineWidth = 2.5; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(sx - 30 + k * 12, -400); for (let y = -400; y < 1400; y += 40) c.lineTo(sx - 30 + k * 12 + Math.sin(y * 0.01 + k) * 4, y); c.stroke(); }
    c.fillStyle = '#2a1608'; c.beginPath(); c.ellipse(sx + 8, 700, 9, 20, 0, 0, 6.283); c.fill(); c.strokeStyle = '#1a0c04'; c.lineWidth = 3; c.beginPath(); c.ellipse(sx + 8, 700, 15, 30, 0, 0, 6.283); c.stroke();
    // the hollowing: tunnels and holes, more and more, from the foot upwards
    if (e > 0) { const r = rng(4695); for (let i = 0; i < 70; i++) { const q = r(), y = sBot - 20 - Math.pow(q, 1.3) * 900, x = sx - 28 + r() * 56, on = clamp((e - q * 0.7) / 0.3); if (on <= 0) continue;
        c.fillStyle = hexA('#140a04', 0.85 * on); c.beginPath(); c.ellipse(x, y, (3 + r() * 6) * on, (4 + r() * 12) * on, 0, 0, 6.283); c.fill();
        if (r() > 0.6) { c.strokeStyle = hexA('#120804', 0.7 * on); c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + (r() - 0.5) * 30, y - 30, x + (r() - 0.5) * 20, y - 60 * on); c.stroke(); } } }
    c.restore();
    c.fillStyle = 'rgba(255,230,190,0.15)'; c.fillRect(sx - 20, y0, 8, y1 - y0); // rim light
    c.restore(); };
  if (snap <= 0) { drawStaff(-400, sBot, [0, 0, 0]);
    if (crack > 0) { c.strokeStyle = `rgba(16,8,2,${0.9 * crack})`; c.lineWidth = 4; c.beginPath(); c.moveTo(sx - sw / 2, 980); for (let i = 0; i <= 8; i++) c.lineTo(sx - sw / 2 + i * sw / 8, 980 + (i % 2 ? 14 : -10) * crack); c.stroke();
      c.lineWidth = 2; c.beginPath(); c.moveTo(sx - 10, 980); c.lineTo(sx - 16, 980 - 90 * crack); c.moveTo(sx + 14, 986); c.lineTo(sx + 20, 986 + 80 * crack); c.stroke(); } }
  else { // the staff gives at the hollowed point: the foot stays, the upper part slides away and falls out of frame to the left
    drawStaff(986, sBot, [0, 0, 0]);
    c.fillStyle = '#c8a070'; c.beginPath(); c.moveTo(sx - sw / 2, 990); for (let i = 0; i <= 8; i++) c.lineTo(sx - sw / 2 + i * sw / 8, 986 + (i % 2 ? 12 : -12)); c.lineTo(sx + sw / 2, 996); c.closePath(); c.fill();
    c.save(); c.beginPath(); c.rect(-400, -600, W + 800, fy + 600); c.clip(); c.translate(-snap * 220, snap * snap * 260); c.translate(sx - 20, 980); c.rotate(-snap * 1.1); c.translate(-(sx - 20), -980); drawStaff(-400, 980, [0, 0, 0]); c.restore();
    const r = rng(4696); for (let i = 0; i < 40; i++) { const vx = (r() - 0.5) * 300, vy = -r() * 400, tt = snap * 1.2; const px = sx + vx * tt, py = 980 + vy * tt + 600 * tt * tt; if (py > sBot) continue; c.fillStyle = hexA('#c8a070', 0.9 * (1 - snap * 0.6)); c.fillRect(px, py, 4, 3); } }
  // wood dust heap at the foot
  if (e > 0) { c.fillStyle = hexA('#c8a070', 0.9); c.beginPath(); c.ellipse(sx - 6, sBot + 2, 30 + 120 * e, 6 + 18 * e, 0, Math.PI, 0); c.fill();
    const r = rng(4697); for (let i = 0; i < 60 * e; i++) { c.fillStyle = hexA(r() > 0.5 ? '#e0c090' : '#8a6040', 0.8); c.fillRect(sx - 140 * e + r() * 280 * e, sBot - 6 + r() * 14, 3, 2); }
    if (e < 0.98 && !snap) for (let i = 0; i < 6; i++) { const ph = (T * 0.6 + i / 6) % 1; c.fillStyle = 'rgba(224,192,144,0.85)'; c.fillRect(sx - 20 + i * 8, lerp(1180, sBot - 4, ph), 3, 3); } } // grains of dust falling
  // termites at work on the wood
  const n = o.termites || 0; for (let i = 0; i < n; i++) { const ph = (T * 0.05 + i * 0.37) % 1, y = sBot - 60 - ((i * 170 + ph * 300) % 700), x = sx + (i % 2 ? 18 : -18);
    if (!snap || y > 990) termite46(c, x, y, o.tS || 0.55, T + i, { rot: -Math.PI / 2 + (i % 2 ? 0.15 : -0.15), walk: (ph * 300) / 20 }); }
  if (o.bigTermite) termite46(c, sx + 90, sBot - 8, 1.5, T, { walk: T * 4, dir: -1 });
  c.setTransform(1, 0, 0, 1, 0, 0);
  const v = c.createRadialGradient(W / 2, H * 0.55, H * 0.25, W / 2, H * 0.55, H * 0.8); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
}
// the moons that pass (marker): n = moons gone (fractional fills the next one)
function moons46(c, n, a, y = 640, lbl = 'LES MOIS PASSENT') { if (a <= 0) return; c.save(); c.globalAlpha = a;
  c.fillStyle = 'rgba(8,10,20,0.5)'; c.beginPath(); c.roundRect(70, y - 70, 940, 160, 28); c.fill();
  textGlow(c, lbl, W / 2, y - 36, '600 28px Lora', '#fbe7c6', 0.95, '#000', 10);
  for (let i = 0; i < 12; i++) { const x = 130 + i * 74, k = clamp(n - i); iconMoon(c, x, y + 26, 18, k);
    if (k > 0.5) { c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y + 26, 30, '#fff2c0', 0.25 * k); c.restore(); } }
  c.restore(); }

function seriesTag46(c, a) { textGlow(c, 'HISTOIRES DU CORAN  ·  ÉPISODE 46', W / 2, 112, '600 32px Lora', '#fbe7c6', a * 0.92, '#000000', 12); }
function ctaText46(c, a) { ctaText29(c, a); }
const quote46 = quote42;
// ---------- the hero frame (first and last image): inside the sanctuary at dusk, Sulayman leaning on his staff before the arch, the unseen workers busy outside
const HERO46 = { z: 1.32, cx: 640, cy: 1150, sky: 'gold', to: 'dusk', k: 0.35, sunA: 0.8, sunX: 260, sunY: 980, lamp: 0.9 };
function hero46(c, T, o = {}) { sanct46(c, T, NX46(HERO46, o)); }
function hookTexts46(c, a) { if (a <= 0) return; quote2(c, 'IL EST MORT DEBOUT…', 'APPUYÉ SUR SON BÂTON', a, 260, 84, 72); seriesTag46(c, a); }
