// Figuras dos exercícios: bonecos anatômicos articulados, com ossos de tamanho fixo,
// desenhados num quadro virtual de 320 x 230.
const VW = 320, VH = 230, G = 204, UA = 26, FA = 24, TH = 38, SK = 38;
const INK = { skin: '#c2c2bf', far: '#a2a29f', belly: '#dedddb', bellyFar: '#b8b8b5', edge: '#454547', crease: 'rgba(69,69,71,0.5)',
  pad: '#2e2e30', frame: '#9a9b9e', floor: '#bdbcb6', mat: '#9fb3bf', shorts: '#3a3a3c', shortsFar: '#2b2b2d' };
const P = (x, y) => ({ x, y });
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => P(lerp(a.x, b.x, t), lerp(a.y, b.y, t));

// Cotovelo ou joelho entre dois pontos; (px, py) diz para que lado a articulação dobra.
function ik(a, c, l1, l2, px, py) {
  const dx = c.x - a.x, dy = c.y - a.y;
  const d = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(l1 + l2 - 0.01, Math.hypot(dx, dy) || 0.01));
  const base = Math.atan2(dy, dx), off = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const o1 = P(a.x + Math.cos(base + off) * l1, a.y + Math.sin(base + off) * l1);
  const o2 = P(a.x + Math.cos(base - off) * l1, a.y + Math.sin(base - off) * l1);
  return (o1.x - a.x) * px + (o1.y - a.y) * py >= (o2.x - a.x) * px + (o2.y - a.y) * py ? o1 : o2;
}
function edge(ctx) { ctx.strokeStyle = INK.edge; ctx.lineWidth = 1.3; ctx.stroke(); }
function fine(ctx) { ctx.strokeStyle = INK.crease; ctx.lineWidth = 0.8; ctx.stroke(); }
function flood(ctx, color) { ctx.fillStyle = color; ctx.fillRect(-600, -600, 1800, 1800); }
function bone(ctx, a, b, r1, r2, color, outlined = true) { limb(ctx, a, b, r1, r2, color, 0, 0, null, outlined); }
function dot(ctx, c, r, color, outlined = true) {
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill(); if (outlined) edge(ctx);
}
function ball(ctx, c, r, color) { dot(ctx, c, r, color); }
function blob(ctx, x, y, ra, rb, rot, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, ra, rb, rot, 0, Math.PI * 2); ctx.fill(); fine(ctx); }
function crease(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
  if (pts.length === 4) ctx.lineTo(pts[2], pts[3]); else ctx.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
  fine(ctx);
}
// Forma fechada por curvas: [x, y] inicial e depois trechos [cx, cy, x, y] ou [x, y].
function shape(ctx, pts, fill, outlined) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  pts.slice(1).forEach(q => q.length === 4 ? ctx.quadraticCurveTo(q[0], q[1], q[2], q[3]) : ctx.lineTo(q[0], q[1]));
  ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (outlined) edge(ctx); else if (outlined === false) fine(ctx);
}

// Membro com volume de músculo: f e k engrossam cada lado no meio. inner desenha os músculos por dentro do contorno.
function limb(ctx, a, b, r1, r2, color, f = 0, k = 0, inner, outlined = true) {
  const ang = Math.atan2(b.y - a.y, b.x - a.x), nx = Math.sin(ang), ny = -Math.cos(ang);
  const mx = lerp(a.x, b.x, 0.42), my = lerp(a.y, b.y, 0.42), rm = (r1 + r2) / 2;
  const path = () => {
    ctx.beginPath(); ctx.moveTo(a.x + nx * r1, a.y + ny * r1);
    ctx.quadraticCurveTo(mx + nx * (rm + f * 2), my + ny * (rm + f * 2), b.x + nx * r2, b.y + ny * r2);
    ctx.arc(b.x, b.y, r2, ang - Math.PI / 2, ang + Math.PI / 2);
    ctx.quadraticCurveTo(mx - nx * (rm + k * 2), my - ny * (rm + k * 2), a.x - nx * r1, a.y - ny * r1);
    ctx.arc(a.x, a.y, r1, ang + Math.PI / 2, ang + Math.PI * 1.5); ctx.closePath();
  };
  path(); ctx.fillStyle = color; ctx.fill();
  if (inner) { ctx.save(); ctx.clip(); inner(); ctx.restore(); path(); }
  if (outlined) edge(ctx);
}
// Ventre de um músculo ao longo do segmento a-b, do trecho t0 a t1, deslocado para o lado side.
function belly(ctx, a, b, side, t0, t1, off, hw, fill) {
  const ang = Math.atan2(b.y - a.y, b.x - a.x), len = Math.hypot(b.x - a.x, b.y - a.y), t = (t0 + t1) / 2;
  blob(ctx, lerp(a.x, b.x, t) + Math.sin(ang) * side * off, lerp(a.y, b.y, t) - Math.cos(ang) * side * off, len * (t1 - t0) / 2, hw, ang, fill);
}
function dumbbell(ctx, c, ang = 0, s = 1) {
  ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = '#8d8e90'; ctx.fillRect(-10, -1.8, 20, 3.6);
  ctx.fillStyle = INK.pad;
  [[-15, 5, 9.5], [-19, 4, 7.5], [10, 5, 9.5], [15, 4, 7.5]].forEach(([x, w, h]) => ctx.fillRect(x, -h, w, h * 2));
  ctx.restore();
}
// Halter visto de ponta
function plate(ctx, c, r = 8) { dot(ctx, c, r, INK.pad, false); dot(ctx, c, r * 0.58, '#55565a', false); dot(ctx, c, r * 0.24, '#a3a4a6', false); }
function mat(ctx, x1, x2) { ctx.fillStyle = INK.mat; ctx.fillRect(x1, G - 3, x2 - x1, 4); }

// Boneco de perfil. j: head, sh, hip, face [x, y], armN/armF { el, hand }, legN/legF { knee, ank, toe }
// on: chest, abs, back, glute, delt, biceps, triceps, quads, hams, calf
function drawSide(ctx, j, red, on = {}) {
  const f = j.face || [1, 0];
  // fr e bk: volume na frente e atrás do corpo; inner recebe +1 quando a frente está do lado n do segmento.
  const part = (a, b, r1, r2, col, fr, bk, inner, outlined) => {
    const ang = Math.atan2(b.y - a.y, b.x - a.x), sg = Math.sin(ang) * f[0] - Math.cos(ang) * f[1] >= 0 ? 1 : -1;
    limb(ctx, a, b, r1, r2, col, sg > 0 ? fr : bk, sg > 0 ? bk : fr, inner && (() => inner(sg)), outlined);
  };
  const arm = (s, far) => {
    if (!s) return;
    const col = far ? INK.far : INK.skin, lite = far ? INK.bellyFar : INK.belly;
    part(s.el, s.hand, 4.8, 3.3, col, 1.4, 1, sg => belly(ctx, s.el, s.hand, sg, 0.02, 0.64, 1.5, 2.7, lite));
    ball(ctx, s.hand, 4.1, col);
    part(j.sh, s.el, 5.8, 4.8, col, 2.4, 2.2, sg => {
      belly(ctx, j.sh, s.el, sg, 0.28, 0.97, 3.3, 3.9, on.biceps ? red : lite);
      belly(ctx, j.sh, s.el, -sg, 0.2, 0.92, 3.5, 3.8, on.triceps ? red : lite);
    });
    limb(ctx, j.sh, mix(j.sh, s.el, 0.44), 7.2, 4.2, col, 0.6, 0.6, () => flood(ctx, on.delt ? red : lite));
  };
  const leg = (s, far) => {
    if (!s) return;
    const col = far ? INK.far : INK.skin, lite = far ? INK.bellyFar : INK.belly;
    bone(ctx, s.ank, s.toe || P(s.ank.x + 12, s.ank.y + 3), 4.3, 3, col);
    part(s.knee, s.ank, 6, 3.9, col, 0.6, 3, sg => {
      belly(ctx, s.knee, s.ank, -sg, 0.03, 0.62, 3.2, 3.8, on.calf ? red : lite);
      belly(ctx, s.knee, s.ank, sg, 0.1, 0.8, 3.2, 1.7, lite);
    });
    part(j.hip, s.knee, 8.8, 6.4, col, 2.8, 2, sg => {
      belly(ctx, j.hip, s.knee, sg, 0.12, 0.98, 3.6, 6.2, on.quads ? red : lite);
      belly(ctx, j.hip, s.knee, -sg, 0.12, 0.94, 4.4, 4.8, on.hams ? red : lite);
    });
    part(j.hip, mix(j.hip, s.knee, 0.3), 9.6, 8.8, far ? INK.shortsFar : INK.shorts, 0.6, 0.4, null, false);
  };
  arm(j.armF, true); if (j.farGear) j.farGear(); leg(j.legF, true);
  part(j.sh, j.head, 5.2, 5.2, INK.skin, 0, 0);
  part(j.sh, j.hip, 11.5, 9.2, INK.skin, 2.6, 1.2, sg => {
    belly(ctx, j.sh, j.hip, -sg, 0.1, 0.74, 5.5, 6, on.back ? red : INK.belly);
    belly(ctx, j.sh, j.hip, sg, 0.03, 0.42, 6.5, 6.5, on.chest ? red : INK.belly);
    belly(ctx, j.sh, j.hip, sg, 0.46, 0.94, 6.4, 4.6, on.abs ? red : INK.belly);
  });
  // cabeça de perfil: crânio, queixo e nariz
  const hl = Math.hypot(j.head.x - j.sh.x, j.head.y - j.sh.y) || 1, ux = (j.head.x - j.sh.x) / hl, uy = (j.head.y - j.sh.y) / hl;
  let fx = f[0] - (f[0] * ux + f[1] * uy) * ux, fy = f[1] - (f[0] * ux + f[1] * uy) * uy; const fl = Math.hypot(fx, fy) || 1; fx /= fl; fy /= fl;
  const head = [[0, 0, 10.2, 9.4], [-4.5, 3.6, 6, 6], [-0.5, 9.6, 1.9, 1.9]].map(([u, v, ra, rb]) => [j.head.x + ux * u + fx * v, j.head.y + uy * u + fy * v, ra, rb]);
  const rot = Math.atan2(uy, ux), each = fn => head.forEach(([x, y, ra, rb]) => { ctx.beginPath(); ctx.ellipse(x, y, ra, rb, rot, 0, Math.PI * 2); fn(); });
  each(() => { ctx.strokeStyle = INK.edge; ctx.lineWidth = 2.6; ctx.stroke(); }); each(() => { ctx.fillStyle = INK.skin; ctx.fill(); });
  ctx.beginPath(); ctx.ellipse(j.head.x - fx * 1.5 - ux * 0.5, j.head.y - fy * 1.5 - uy * 0.5, 3, 1.9, rot, 0, Math.PI * 2); fine(ctx);
  dot(ctx, j.hip, 9.8, INK.shorts, false); part(j.hip, mix(j.hip, j.sh, 0.15), 9.6, 10, INK.shorts, 0, 0, null, false);
  leg(j.legN, false);
  if (on.glute) {
    const len = Math.hypot(j.hip.x - j.sh.x, j.hip.y - j.sh.y), tx = (j.hip.x - j.sh.x) / len, ty = (j.hip.y - j.sh.y) / len;
    let nx = -ty, ny = tx; if (nx * f[0] + ny * f[1] < 0) { nx = -nx; ny = -ny; }
    blob(ctx, j.hip.x + tx - nx * 4, j.hip.y + ty - ny * 4, 7, 6.5, Math.atan2(ty, tx), red);
  }
  arm(j.armN, false);
}

// Boneco de frente ou de costas. j: sy (ombros), hy (quadril), handL/R, footL/R, bend [x, y], back
// on: chest, abs, lats, delt, arm
function drawFront(ctx, cx, j, red, on = {}) {
  const b = j.bend || [1, 0.5], sy = j.sy, hy = j.hy, lite = INK.belly, X = (s, d) => cx + s * d;
  [-1, 1].forEach(s => {
    const hip = P(X(s, 9.5), hy), ft = s < 0 ? j.footL : j.footR, knee = P(lerp(hip.x, ft.x, 0.5) + s * 1.5, lerp(hip.y, ft.y, 0.5));
    bone(ctx, ft, P(ft.x + s * 3.5, ft.y + 3), 4.8, 4.2, INK.skin);
    limb(ctx, knee, ft, 6, 4.2, INK.skin, s > 0 ? 2.6 : 1.4, s > 0 ? 1.4 : 2.6, () => {
      if (j.back) [-1, 1].forEach(q => belly(ctx, knee, ft, q, 0.02, 0.6, 2.7, 3.3, lite));
      else { belly(ctx, knee, ft, s, 0.04, 0.7, 2.6, 2.9, lite); belly(ctx, knee, ft, -s, 0.04, 0.55, 3, 2.4, lite); }
    });
    limb(ctx, hip, knee, 9, 6.4, INK.skin, s > 0 ? 2.6 : 1, s > 0 ? 1 : 2.6, () => {
      if (j.back) [-1, 1].forEach(q => belly(ctx, hip, knee, q, 0.2, 0.96, 3.5, 3.7, lite));
      else { belly(ctx, hip, knee, s, 0.14, 0.9, 3.8, 4.4, lite); belly(ctx, hip, knee, -s, 0.5, 0.99, 3.4, 3.2, lite); belly(ctx, hip, knee, -s, 0.1, 0.55, 4, 3, lite); }
    });
    if (!j.back) dot(ctx, knee, 3, INK.skin, false), (ctx.beginPath(), ctx.arc(knee.x, knee.y, 3, 0, Math.PI * 2), fine(ctx));
  });
  const torso = [[cx - 7, sy - 10], [cx - 14, sy - 5, cx - 25, sy - 2], [cx - 29, sy + 14, cx - 20, sy + 26], [cx - 12, sy + 38, cx - 14.5, hy - 3], [cx + 14.5, hy - 3],
    [cx + 12, sy + 38, cx + 20, sy + 26], [cx + 29, sy + 14, cx + 25, sy - 2], [cx + 14, sy - 5, cx + 7, sy - 10]];
  shape(ctx, torso, INK.skin); ctx.save(); ctx.clip();
  if (j.back) {
    [-1, 1].forEach(s => shape(ctx, [[X(s, 25), sy + 6], [X(s, 25), sy + 24, X(s, 11), sy + 41], [X(s, 2), sy + 35], [X(s, 5), sy + 20, X(s, 11), sy + 9]], on.lats ? red : lite, false));
    [-1, 1].forEach(s => blob(ctx, X(s, 14.5), sy + 7.5, 6.5, 4.2, s * 0.35, lite));
    shape(ctx, [[cx, sy - 11], [cx + 20, sy - 2], [cx + 8, sy + 5, cx, sy + 27], [cx - 8, sy + 5, cx - 20, sy - 2]], lite, false);
    crease(ctx, [cx, sy - 8, cx, hy - 4]); [-1, 1].forEach(s => crease(ctx, [X(s, 3.5), sy + 30, X(s, 4.5), hy - 4]));
  } else {
    [-1, 1].forEach(s => {
      shape(ctx, [[X(s, 1.2), sy + 1], [X(s, 12), sy - 4, X(s, 23), sy + 4], [X(s, 23), sy + 17, X(s, 12), sy + 18.5], [X(s, 4), sy + 19, X(s, 1.2), sy + 13]], on.chest ? red : lite, false);
      [21.5, 28.5, 35.5].forEach((y, i) => blob(ctx, X(s, 4.6), sy + y + 2.6, 3.7, 2.9 + i * 0.3, 0, on.abs ? red : lite));
      crease(ctx, [X(s, 13), sy + 22, X(s, 10), sy + 34, X(s, 11.5), hy - 6]);
    });
    crease(ctx, [cx - 7, sy - 4, cx, sy - 1, cx + 7, sy - 4]);
  }
  ctx.restore(); shape(ctx, torso, null, true);
  shape(ctx, [[cx - 15, hy - 7], [cx + 15, hy - 7], [cx + 20, hy + 22], [cx + 2, hy + 24], [cx, hy + 12], [cx - 2, hy + 24], [cx - 20, hy + 22]], INK.shorts, true);
  bone(ctx, P(cx, sy - 5), P(cx, sy - 15), 5.6, 5.2, INK.skin);
  const head = [[cx - 9.6, sy - 24, 1.9, 3.1], [cx + 9.6, sy - 24, 1.9, 3.1], [cx, sy - 25.5, 9.3, 10.4]].concat(j.back ? [] : [[cx, sy - 20.5, 7.2, 7]]);
  const each = fn => head.forEach(([x, y, ra, rb]) => { ctx.beginPath(); ctx.ellipse(x, y, ra, rb, 0, 0, Math.PI * 2); fn(); });
  each(() => { ctx.strokeStyle = INK.edge; ctx.lineWidth = 2.6; ctx.stroke(); }); each(() => { ctx.fillStyle = INK.skin; ctx.fill(); });
  [-1, 1].forEach(s => {
    const sh = P(X(s, 22), sy + 3), hand = s < 0 ? j.handL : j.handR, el = ik(sh, hand, UA, FA, s * b[0], b[1]);
    limb(ctx, el, hand, 4.9, 3.4, INK.skin, 1.3, 1.3, () => belly(ctx, el, hand, 0, 0.02, 0.64, 0, 3.2, lite));
    ball(ctx, hand, 4.2, INK.skin);
    limb(ctx, sh, el, 6, 4.8, INK.skin, 2.2, 2.2, () => belly(ctx, sh, el, 0, 0.3, 0.96, 0, 4.4, on.arm ? red : lite));
    limb(ctx, sh, mix(sh, el, 0.44), 8, 4.4, INK.skin, 0.8, 0.8, () => flood(ctx, on.delt ? red : lite));
  });
}

function standSide(x) {
  const ank = P(x, G - 5), hip = P(x - 1, G - 80.5);
  return { hip, sh: P(hip.x + 2, hip.y - 50), head: P(hip.x + 5, hip.y - 67), legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank } };
}
function pullup(ctx, p, hl, band) {
  const cx = 160, sy = 50 + p * 25, hy = sy + 48, foot = hy + 60;
  [-1, 1].forEach(s => bone(ctx, P(cx + s * 76, -20), P(cx + s * 76, 30), 3, 3, INK.frame));
  bone(ctx, P(cx - 84, 30), P(cx + 84, 30), 3.2, 3.2, INK.pad);
  if (band) {
    ctx.strokeStyle = '#d9822b'; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - 6, 32);
    ctx.bezierCurveTo(cx - 52, 60, cx - 40, foot - 10, cx, foot + 9); ctx.bezierCurveTo(cx + 40, foot - 10, cx + 52, 60, cx + 6, 32); ctx.stroke();
  }
  drawFront(ctx, cx, { sy, hy, handL: P(cx - 37, 30), handR: P(cx + 37, 30), footL: P(cx - 5, foot), footR: P(cx + 6, foot), bend: [1, 0.7], back: true }, hl, { lats: 1, arm: 1 });
  return P(cx + 108, 112);
}

// Cada cena desenha o exercício em p (0 = topo, 1 = fundo) e devolve onde vai a seta.
const SCENES = {
  pullup_band: (ctx, p, hl) => pullup(ctx, p, hl, true),
  pullup_free: (ctx, p, hl) => pullup(ctx, p, hl, false),
  shoulder_press(ctx, p, hl) {
    const cx = 160, sy = 78, hand = s => P(cx + s * lerp(26, 41, p), lerp(sy - 44, sy - 4, p));
    drawFront(ctx, cx, { sy, hy: 128, handL: hand(-1), handR: hand(1), footL: P(cx - 12, G - 4), footR: P(cx + 12, G - 4), bend: [1, 0.6], back: true }, hl, { delt: 1, arm: 1 });
    dumbbell(ctx, hand(-1), 0, 0.85); dumbbell(ctx, hand(1), 0, 0.85);
    return P(cx + 96, 62);
  },
  lat_raise(ctx, p, hl) {
    const cx = 160, sy = 78, a = 0.1 + (1 - p) * 1.4, hand = s => P(cx + s * (21 + Math.sin(a) * 48.5), sy + 2 + Math.cos(a) * 48.5);
    drawFront(ctx, cx, { sy, hy: 128, handL: hand(-1), handR: hand(1), footL: P(cx - 12, G - 4), footR: P(cx + 12, G - 4), bend: [0.3, 1] }, hl, { delt: 1 });
    plate(ctx, hand(-1), 6.5); plate(ctx, hand(1), 6.5);
    return P(cx + 112, 100);
  },
  arm_biset(ctx, p, hl) {
    const L = standSide(96), R = standSide(226);
    const el = P(L.sh.x + 1, L.sh.y + UA), t1 = 0.12 + (1 - p) * 2.25;
    L.armN = { el, hand: P(el.x + Math.sin(t1) * FA, el.y + Math.cos(t1) * FA) };
    drawSide(ctx, L, hl, { biceps: 1 }); plate(ctx, L.armN.hand, 6.5);
    const el2 = P(R.sh.x + 6, R.sh.y - 25), t2 = p * 2.1;
    R.armN = { el: el2, hand: P(el2.x - Math.sin(t2) * FA, el2.y - Math.cos(t2) * FA) };
    drawSide(ctx, R, hl, { triceps: 1 }); plate(ctx, R.armN.hand, 6.5);
    ctx.fillStyle = '#5c5e62'; ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Rosca direta', 98, 13); ctx.fillText('Tríceps francês', 228, 13);
    return null;
  },
  bench_flat(ctx, p, hl) {
    mat(ctx, 62, 224);
    const sh = P(100, G - 13), hip = P(150, G - 12), ank = P(203, G - 7);
    const hand = P(lerp(103, 111, p), lerp(G - 62, G - 36, p)), el = mix(P(102, G - 38), P(111, G - 10), p), far = q => P(q.x + 7, q.y - 2);
    drawSide(ctx, { sh, hip, head: P(83, G - 14), face: [0, -1], legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank },
      armF: { el: far(el), hand: far(hand) }, farGear: () => plate(ctx, far(hand), 8), armN: { el, hand } }, hl, { chest: 1, triceps: 1 });
    plate(ctx, hand, 8.5);
    return P(152, G - 62);
  },
  bench_incline(ctx, p, hl) {
    bone(ctx, P(110, G - 2), P(196, G - 2), 2.5, 2.5, INK.frame);
    bone(ctx, P(128, G - 48), P(128, G - 2), 2.5, 2.5, INK.frame); bone(ctx, P(178, G - 31), P(178, G - 2), 2.5, 2.5, INK.frame);
    bone(ctx, P(152, G - 31), P(104, G - 65), 3.5, 3.5, INK.pad); bone(ctx, P(152, G - 31), P(190, G - 31), 3.5, 3.5, INK.pad);
    const sh = P(117, G - 73), hip = P(158, G - 44), ank = P(202, G - 7);
    const hand = P(lerp(121, 131, p), lerp(G - 121, G - 89, p)), el = mix(P(120, G - 98), P(136, G - 65), p), far = q => P(q.x + 6, q.y - 3);
    drawSide(ctx, { sh, hip, head: P(104, G - 84), face: [0.5, -1], legN: { knee: ik(hip, ank, TH, SK, 0.3, -1), ank },
      armF: { el: far(el), hand: far(hand) }, farGear: () => plate(ctx, far(hand), 8), armN: { el, hand } }, hl, { chest: 1, triceps: 1 });
    plate(ctx, hand, 8.5);
    return P(176, G - 112);
  },
  bent_row(ctx, p, hl) {
    const ank = P(146, G - 5), hip = P(132, G - 72), sh = P(178, G - 92);
    const hand = mix(P(163, G - 72), P(179, G - 44), p), fh = P(hand.x + 6, hand.y - 1);
    drawSide(ctx, { sh, hip, head: P(194, G - 100), face: [0, 1], legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank },
      armF: { el: ik(sh, fh, UA, FA, -1, -0.4), hand: fh }, farGear: () => dumbbell(ctx, fh, 0, 0.85), armN: { el: ik(sh, hand, UA, FA, -1, -0.4), hand } }, hl, { back: 1, biceps: 1 });
    dumbbell(ctx, hand, 0, 0.9);
    return P(232, G - 58);
  },
  single_row(ctx, p, hl) {
    bone(ctx, P(102, G - 34), P(102, G - 2), 2.5, 2.5, INK.frame); bone(ctx, P(194, G - 34), P(194, G - 2), 2.5, 2.5, INK.frame);
    bone(ctx, P(90, G - 36), P(206, G - 36), 3.5, 3.5, INK.pad);
    const hip = P(128, G - 81), sh = P(178, G - 84), ank = P(121, G - 5), fh = P(181, G - 43);
    const hand = mix(P(165, G - 62), P(179, G - 37), p);
    drawSide(ctx, { sh, hip, head: P(195, G - 89), face: [0, 1],
      legF: { knee: P(134, G - 45), ank: P(97, G - 47), toe: P(87, G - 44) }, armF: { el: ik(sh, fh, UA, FA, -1, 0), hand: fh },
      legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank }, armN: { el: ik(sh, hand, UA, FA, -1, -0.5), hand } }, hl, { back: 1, biceps: 1 });
    dumbbell(ctx, hand, 0, 0.9);
    return P(236, G - 56);
  },
  goblet_squat(ctx, p, hl) {
    const ank = P(162, G - 5), hip = P(lerp(158, 134, p), lerp(G - 80, G - 42, p)), lean = 0.06 + p * 0.42;
    const sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), hand = P(sh.x + 15, sh.y + 17);
    drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.5) * 17, sh.y - Math.cos(lean * 0.5) * 17),
      legN: { knee: ik(hip, ank, TH, SK, 1, -0.2), ank }, armN: { el: ik(sh, hand, UA, FA, -0.2, 1), hand } }, hl, { quads: 1, glute: 1 });
    dumbbell(ctx, P(hand.x + 2, hand.y - 3), Math.PI / 2, 0.9);
    return P(226, G - 92);
  },
  rdl(ctx, p, hl) {
    const ank = P(150, G - 5), hip = P(lerp(150, 130, p), lerp(G - 80, G - 77, p)), lean = 0.05 + p * 1.15;
    const sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), hand = P(sh.x + 1 - 6 * p, sh.y + 48);
    drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.9) * 17, sh.y - Math.cos(lean * 0.9) * 17),
      legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank }, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { hams: 1, glute: 1 });
    dumbbell(ctx, hand, 0, 0.9);
    return P(232, G - 84);
  },
  lunge(ctx, p, hl) {
    const hip = P(146, lerp(G - 73, G - 46, p)), sh = P(147, hip.y - 50), fa = P(175, G - 5), ba = P(104, G - 13), hand = P(sh.x, sh.y + 49);
    drawSide(ctx, { sh, hip, head: P(149, sh.y - 17), legF: { knee: ik(hip, ba, TH, SK, 0.4, 1), ank: ba, toe: P(ba.x + 6, G - 3) },
      legN: { knee: ik(hip, fa, TH, SK, 1, -0.3), ank: fa }, armN: { el: P(sh.x - 1, sh.y + UA), hand } }, hl, { quads: 1, glute: 1 });
    dumbbell(ctx, hand, 0, 0.85);
    return P(226, G - 92);
  },
  calf_raise(ctx, p, hl) {
    ctx.fillStyle = INK.frame; ctx.fillRect(161, G - 11, 34, 12);
    const ank = P(lerp(158, 155, p), lerp(G - 24, G - 8, p)), hip = P(ank.x - 1, ank.y - 75.5), sh = P(hip.x + 2, hip.y - 50), hand = P(sh.x, sh.y + 49);
    drawSide(ctx, { sh, hip, head: P(hip.x + 5, hip.y - 67), legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank, toe: P(168, G - 14) },
      armN: { el: P(sh.x - 1, sh.y + UA), hand } }, hl, { calf: 1 });
    dumbbell(ctx, hand, 0, 0.85);
    return P(226, G - 92);
  },
  hip_thrust(ctx, p, hl) {
    mat(ctx, 66, 222);
    const hip = P(lerp(147, 149, p), lerp(G - 42, G - 12, p)), dy = G - 12 - hip.y, sh = P(hip.x - Math.sqrt(2500 - dy * dy), G - 12);
    const ank = P(197, G - 7), hand = P(hip.x - 5, hip.y - 13);
    drawSide(ctx, { sh, hip, head: P(sh.x - 17, G - 13), face: [0, -1], legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank },
      armN: { el: ik(sh, hand, UA, FA, 0, -1), hand } }, hl, { glute: 1, hams: 1 });
    plate(ctx, P(hip.x, hip.y - 17), 8);
    return P(238, G - 66);
  },
  bike(ctx, p, hl) {
    const cr = P(160, G - 36), a = p * Math.PI * 4, hip = P(134, G - 88), sh = P(164, G - 128), hand = P(200, G - 104);
    const ped = s => P(cr.x + s * Math.cos(a) * 15, cr.y + s * Math.sin(a) * 15);
    bone(ctx, P(112, G - 3), P(240, G - 3), 3, 3, INK.frame); bone(ctx, cr, P(160, G - 3), 3, 3, INK.frame);
    ctx.strokeStyle = '#6f7074'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(212, G - 31, 23, 0, Math.PI * 2); ctx.stroke(); dot(ctx, P(212, G - 31), 4, INK.pad, false);
    bone(ctx, cr, P(212, G - 31), 3, 3, INK.frame); bone(ctx, cr, P(137, G - 72), 3, 3, INK.frame); bone(ctx, P(212, G - 31), P(198, G - 100), 3, 3, INK.frame);
    bone(ctx, P(124, G - 76), P(146, G - 76), 3.5, 3, INK.pad); bone(ctx, P(192, G - 102), P(206, G - 106), 3, 3, INK.pad);
    const leg = s => { const q = ped(s), ank = P(q.x - 3, q.y - 6); return { knee: ik(hip, ank, TH, SK, 1, -0.6), ank, toe: P(q.x + 9, q.y - 2) }; };
    bone(ctx, cr, ped(-1), 2, 2, INK.pad);
    drawSide(ctx, { sh, hip, head: P(173, G - 143), legF: leg(-1), farGear: () => bone(ctx, cr, ped(1), 2, 2, INK.pad),
      legN: leg(1), armN: { el: ik(sh, hand, UA, FA, 0, 1), hand } }, hl, { quads: 1, calf: 1 });
    return null;
  },
  plank(ctx, p, hl) {
    mat(ctx, 56, 232);
    const b = (p - 0.5) * 1.6, sh = P(196, G - 33 + b), hip = P(146, G - 31 + b), ank = P(71, G - 12);
    drawSide(ctx, { sh, hip, head: P(213, G - 39 + b), face: [0, 1], legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank, toe: P(68, G - 3) },
      armN: { el: P(197, G - 6), hand: P(221, G - 6) } }, hl, { abs: 1 });
    return null;
  }
};
// Posição inicial de cada exercício (0 = topo); os demais começam no fundo.
const START = { goblet_squat: 0, rdl: 0, lunge: 0, bench_flat: 0, bench_incline: 0, bike: 0.07, plank: 0.5, arm_biset: 1 };
const SINGLE = { bike: 1, plank: 1, arm_biset: 1 };
const HOLD = { plank: 1 };

// pair: em vez de um boneco animado, mostra lado a lado o início e o fim do movimento.
function drawExerciseFrame(ctx, w, h, type, p, pulse, isEcc, pair) {
  ctx.clearRect(0, 0, w, h);
  const s = Math.min(w / VW, h / VH), scene = SCENES[type] || SCENES.plank, red = `rgba(216,74,47,${0.7 + pulse * 0.28})`;
  const top = (h - VH * s) / 2, floorY = top + (G + 1) * s;
  ctx.lineJoin = 'round'; ctx.strokeStyle = INK.floor; ctx.lineWidth = 2 * s; ctx.beginPath(); ctx.moveTo(0, floorY); ctx.lineTo(w, floorY); ctx.stroke();
  const paint = (center, q, clipX, clipW) => {
    ctx.save(); ctx.beginPath(); ctx.rect(clipX, 0, clipW, h); ctx.clip();
    ctx.translate(center - (VW / 2) * s, top); ctx.scale(s, s);
    const at = scene(ctx, q, red); ctx.restore(); return at;
  };
  if (pair) { paint(w * 0.25, p, 0, w / 2); paint(w * 0.75, 1 - p, w / 2, w / 2); return; }
  const at = paint(w / 2, p, 0, w);
  if (at) {
    const d = isEcc ? 1 : -1, x = w / 2 + (at.x - VW / 2) * s, y = top + at.y * s;
    ctx.strokeStyle = ctx.fillStyle = isEcc ? '#c98300' : '#1f9d57'; ctx.lineWidth = 3 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - d * 13 * s); ctx.lineTo(x, y + d * 7 * s); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y + d * 15 * s); ctx.lineTo(x - 7 * s, y + d * 5 * s); ctx.lineTo(x + 7 * s, y + d * 5 * s); ctx.closePath(); ctx.fill();
  }
}

