// Calistenia: desenhos, trilhas do iniciante ao avançado e os três modos de treino.

// ---------- Desenhos ----------
(() => {
  const box = (ctx, x1, x2, top) => { ctx.fillStyle = INK.pad; ctx.fillRect(x1, top, x2 - x1, 6); ctx.fillStyle = INK.frame; ctx.fillRect(x1 + 3, top + 6, 4, G - top - 6); ctx.fillRect(x2 - 7, top + 6, 4, G - top - 6); };
  const note = (ctx, text) => { ctx.fillStyle = '#5c5e62'; ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(text, 160, 22); };
  const along = (a, dir, d) => P(a.x + dir[0] * d, a.y + dir[1] * d);
  const unit = (a, b) => { const l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [(b.x - a.x) / l, (b.y - a.y) / l]; };

  // Flexões: hand e foot são as alturas de apoio.
  function pushup(ctx, p, hl, o = {}) {
    const footY = o.foot || 0, handY = o.hand || 0;
    const ank = P(74, G - 12 - footY), base = P(0, G - 4 - handY), at = q => { const y = base.y - lerp(48, footY ? 27 : 15, q), d = y - ank.y; return P(ank.x + Math.sqrt(124 * 124 - d * d), y); };
    const sh = at(p), hand = P(at(0).x + (o.low ? -9 : 1), base.y), hip = mix(sh, ank, 50 / 124), dir = unit(hip, sh);
    if (footY) box(ctx, 48, 88, G - footY); else mat(ctx, 58, 236);
    if (handY) box(ctx, hand.x - 16, hand.x + 26, G - handY);
    const j = { sh, hip, head: along(sh, unit(P(0, 0), P(dir[0], dir[1] - (footY ? 0.35 * p : 0))), 17), face: [0.2, 1], legN: { knee: mix(hip, ank, 0.5), ank, toe: P(ank.x - 3, ank.y + 9) }, armN: { el: ik(sh, hand, UA, FA, -1, -0.5), hand } };
    if (o.one) j.armF = { el: P(sh.x - 20, sh.y - 13), hand: P(sh.x - 38, sh.y - 6) };
    else { const fh = P(hand.x + (o.archer ? 16 : 6), hand.y - 1); j.armF = { el: ik(sh, fh, UA, FA, o.archer ? 0.4 : -1, -0.5), hand: fh }; }
    drawSide(ctx, j, hl, o.low ? { triceps: 1, chest: 1 } : { chest: 1, triceps: 1 });
    return P(250, G - 82);
  }
  // Pike: quadril alto e cabeça descendo entre as mãos.
  function pike(ctx, p, hl, up) {
    const ank = up ? P(98, G - 50) : P(90, G - 8), hand = up ? P(178, G - 4) : P(190, G - 4);
    if (up) box(ctx, 66, 112, G - 40); else mat(ctx, 72, 226);
    const hip = ik(ank, hand, 75, lerp(98, 82, p), 0, -1), sh = ik(hip, hand, 50, lerp(49, 40, p), -1, 0), dir = unit(hip, sh);
    drawSide(ctx, { sh, hip, head: along(sh, dir, 17), face: [-1, 0.2], legN: { knee: mix(hip, ank, 0.5), ank, toe: P(ank.x + 8, ank.y + 6) }, armN: { el: ik(sh, hand, UA, FA, 1, -0.2), hand } }, hl, { delt: 1, triceps: 1 });
    return P(236, G - 92);
  }
  function handstand(ctx, p, hl) {
    ctx.fillStyle = INK.frame; ctx.fillRect(186, -20, 6, G + 20);
    const hand = P(152, G - 4), sh = P(156, G - lerp(53, 31, p)), hip = P(164, sh.y - 49.5), ank = P(176, hip.y - 74);
    drawSide(ctx, { sh, hip, head: P(lerp(153, 146, p), sh.y + 15), face: [-1, 0], legN: { knee: mix(hip, ank, 0.5), ank, toe: P(172, ank.y - 10) }, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { delt: 1, triceps: 1 });
    return P(96, G - 92);
  }
  // Agachamento em uma perna.
  function pistol(ctx, p, hl, kind) {
    const ank = P(152, G - 5), low = kind === 'box' ? 47 : 36, hip = P(lerp(151, 128, p), lerp(G - 80, G - low, p)), lean = 0.05 + p * 0.5;
    if (kind === 'box') box(ctx, 96, 134, G - low + 11);
    if (kind === 'hold') bone(ctx, P(222, 40), P(222, G - 2), 3.5, 3.5, INK.frame);
    const sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), a = lerp(0.35, 1.5, p), far = P(hip.x + Math.sin(a) * 74, hip.y + Math.cos(a) * 74);
    const hand = kind === 'hold' ? P(Math.min(220, sh.x + 48), sh.y + 10) : P(sh.x + 47, sh.y + 6);
    drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.5) * 17, sh.y - Math.cos(lean * 0.5) * 17), legF: { knee: mix(hip, far, 0.5), ank: far, toe: P(far.x + 4, far.y - 11) },
      legN: { knee: ik(hip, ank, TH, SK, 1, -0.2), ank }, armN: { el: ik(sh, hand, UA, FA, 0, 1), hand } }, hl, { quads: 1, glute: 1 });
    return P(250, G - 120);
  }
  function bridge(ctx, p, hl, o = {}) {
    const lift = o.up || 0; mat(ctx, 56, 224); if (lift) box(ctx, 184, 224, G - lift);
    const ank = o.slide ? P(lerp(190, 221, p), G - 8) : P(197, G - 7 - lift);
    const hip = P(lerp(147, 149, p), lerp(G - 42, G - (o.slide ? 15 : 12), p)), dy = G - 12 - hip.y, sh = P(hip.x - Math.sqrt(2500 - dy * dy), G - 12);
    const hand = P(sh.x + 47, G - 5), dir = unit(sh, hip), j = { sh, hip, head: P(sh.x - 17, G - 13), face: [0, -1], armF: { el: P(sh.x + 24, G - 6), hand }, legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank, ...(o.slide && { toe: P(ank.x + 3, ank.y - 12) }) } };
    if (o.one) { const far = along(hip, unit(P(0, 0), P(dir[0], dir[1] - 0.35)), 74); j.legF = { knee: mix(hip, far, 0.5), ank: far, toe: P(far.x + 3, far.y - 11) }; }
    drawSide(ctx, j, hl, { glute: 1, hams: 1 });
    return P(252, G - 96);
  }
  function calf(ctx, p, hl, one) {
    ctx.fillStyle = INK.frame; ctx.fillRect(161, G - 11, 34, 12); ctx.fillRect(208, 20, 6, G - 20);
    const ank = P(lerp(158, 155, p), lerp(G - 24, G - 8, p)), hip = P(ank.x - 1, ank.y - 75.5), sh = P(hip.x + 2, hip.y - 50), hand = P(204, sh.y + 6);
    const j = { sh, hip, head: P(hip.x + 5, hip.y - 67), legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank, toe: P(168, G - 14) }, armN: { el: ik(sh, hand, UA, FA, 0, 1), hand } };
    if (one) { const k = P(hip.x + 3, hip.y + 38); j.legF = { knee: k, ank: P(k.x - 33, k.y + 18), toe: P(k.x - 40, k.y + 27) }; }
    drawSide(ctx, j, hl, { calf: 1 });
    return P(110, G - 92);
  }
  const barSide = (ctx, x) => { bone(ctx, P(x, -30), P(x, 14), 2.5, 2.5, INK.frame); dot(ctx, P(x, 16), 4.5, INK.pad, false); };
  // Pendurado na barra: bend dobra o joelho.
  function hang(ctx, p, hl, bend) {
    barSide(ctx, 146); const a = lerp(1.62, 0.08, p), tilt = lerp(0.2, 0.02, p), sh = P(146 - Math.sin(tilt) * 30, 65), hip = P(sh.x + Math.sin(tilt) * 50, sh.y + Math.cos(tilt) * 50), hand = P(146, 18);
    const knee = P(hip.x + Math.sin(a) * TH, hip.y + Math.cos(a) * TH), b = bend ? -0.15 : a, ank = P(knee.x + Math.sin(b) * SK, knee.y + Math.cos(b) * SK);
    drawSide(ctx, { sh, hip, head: P(sh.x + 5, sh.y - 17), legN: { knee, ank, toe: P(ank.x + Math.cos(b) * 5 + Math.sin(b) * 9, ank.y - Math.sin(b) * 5 + Math.cos(b) * 9) }, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { abs: 1 });
    return P(240, 150);
  }
  function lever(ctx, p, hl, legs) {
    const dy = (p - 0.5) * 2, sh = P(108, 66 + dy), hip = P(158, 65 + dy), hand = P(127, 19); barSide(ctx, 127);
    const straight = { knee: P(196, 65 + dy), ank: P(234, 65 + dy), toe: P(246, 63 + dy) }, tuck = { knee: P(150, 28 + dy), ank: P(186, 38 + dy), toe: P(197, 35 + dy) };
    drawSide(ctx, { sh, hip, head: P(91, 63 + dy), face: [0, -1], legN: legs === 'tuck' ? tuck : straight, legF: legs === 'one' ? tuck : null, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { abs: 1, back: 1 });
    return null;
  }
  function barFront(ctx, p, hl, one) {
    const cx = one ? 160 : 160 - lerp(24, 0, p), sy = 50 + p * 20, hy = sy + 48, foot = hy + 60;
    [-1, 1].forEach(s => bone(ctx, P(160 + s * 76, -20), P(160 + s * 76, 30), 3, 3, INK.frame)); bone(ctx, P(76, 30), P(244, 30), 3.2, 3.2, INK.pad);
    const handR = one ? P(cx + 40, 72) : P(204, 30);
    if (one) { ctx.strokeStyle = '#d9822b'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(handR.x, 32); ctx.lineTo(handR.x, 88); ctx.stroke(); }
    drawFront(ctx, cx, { sy, hy, handL: P(one ? cx - 22 : 116, 30), handR, footL: P(cx - 5, foot), footR: P(cx + 6, foot), bend: [1, 0.7], back: true }, hl, { lats: 1, arm: 1 });
    return P(268, 112);
  }

  Object.assign(SCENES, {
    pull_archer: (c, p, h) => barFront(c, p, h), pull_one: (c, p, h) => barFront(c, p, h, true),
    push_incline: (c, p, h) => pushup(c, p, h, { hand: 42 }), push_up: (c, p, h) => pushup(c, p, h),
    push_diamond: (c, p, h) => { const r = pushup(c, p, h, { low: true }); note(c, 'Mãos juntas embaixo do peito'); return r; },
    push_decline: (c, p, h) => pushup(c, p, h, { foot: 42 }),
    push_archer: (c, p, h) => { const r = pushup(c, p, h, { archer: true }); note(c, 'Um braço dobra, o outro estica'); return r; },
    push_one: (c, p, h) => { const r = pushup(c, p, h, { one: true }); note(c, 'Pés bem afastados'); return r; },
    pike: (c, p, h) => pike(c, p, h), pike_up: (c, p, h) => pike(c, p, h, true),
    handstand: (c, p, h) => { handstand(c, 0.04 * p, h); return null; }, hspu: handstand,
    squat(ctx, p, hl) {
      const ank = P(156, G - 5), hip = P(lerp(153, 129, p), lerp(G - 80, G - 42, p)), lean = 0.05 + p * 0.55, sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), hand = P(sh.x + 47, sh.y + 5);
      drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.5) * 17, sh.y - Math.cos(lean * 0.5) * 17), legN: { knee: ik(hip, ank, TH, SK, 1, -0.2), ank }, armN: { el: ik(sh, hand, UA, FA, 0, 1), hand } }, hl, { quads: 1, glute: 1 });
      return P(240, G - 60);
    },
    bulgarian(ctx, p, hl) {
      box(ctx, 76, 116, G - 36);
      const hip = P(148, lerp(G - 77, G - 47, p)), sh = P(152, hip.y - 50), fa = P(170, G - 5), ba = P(102, G - 43), hand = P(hip.x + 8, hip.y - 4);
      drawSide(ctx, { sh, hip, head: P(155, sh.y - 17), legF: { knee: ik(hip, ba, TH, SK, 0.3, 1), ank: ba, toe: P(ba.x - 10, ba.y + 3) }, legN: { knee: ik(hip, fa, TH, SK, 1, -0.3), ank: fa }, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { quads: 1, glute: 1 });
      return P(236, G - 92);
    },
    pistol_box: (c, p, h) => pistol(c, p, h, 'box'), pistol_hold: (c, p, h) => pistol(c, p, h, 'hold'), pistol: (c, p, h) => pistol(c, p, h),
    bridge: (c, p, h) => bridge(c, p, h), bridge_one: (c, p, h) => bridge(c, p, h, { one: true }), bridge_up: (c, p, h) => bridge(c, p, h, { one: true, up: 26 }), slide_curl: (c, p, h) => bridge(c, p, h, { slide: true }),
    nordic(ctx, p, hl) {
      mat(ctx, 60, 250); const knee = P(118, G - 9), ank = P(81, G - 9), a = lerp(0.04, 1.2, p), dir = [Math.sin(a), -Math.cos(a)], hip = along(knee, dir, 38), sh = along(knee, dir, 88);
      const hand = P(sh.x + lerp(17, 14, p), sh.y + lerp(18, 26, p));
      drawSide(ctx, { sh, hip, head: along(sh, dir, 17), legN: { knee, ank, toe: P(70, G - 5) }, armN: { el: ik(sh, hand, UA, FA, -1, 1), hand } }, hl, { hams: 1, glute: 1 });
      ctx.fillStyle = INK.pad; ctx.fillRect(56, G - 36, 40, 20); ctx.fillStyle = INK.frame; ctx.fillRect(58, G - 16, 4, 16);
      return P(236, G - 120);
    },
    calf_two: (c, p, h) => calf(c, p, h), calf_one: (c, p, h) => calf(c, p, h, true),
    knee_raise: (c, p, h) => hang(c, p, h, true), leg_raise: (c, p, h) => hang(c, p, h), l_hang: (c, p, h) => { hang(c, 0.03 + 0.03 * p, h); return null; },
    lever_tuck: (c, p, h) => lever(c, p, h, 'tuck'), lever_one: (c, p, h) => lever(c, p, h, 'one'), lever_full: (c, p, h) => lever(c, p, h, 'full')
  });
  ['push_incline', 'push_up', 'push_diamond', 'push_decline', 'push_archer', 'push_one', 'pike', 'pike_up', 'hspu', 'squat', 'bulgarian', 'pistol_box', 'pistol_hold', 'pistol', 'nordic'].forEach(k => { START[k] = 0; });
  ['handstand', 'l_hang', 'lever_tuck', 'lever_one', 'lever_full'].forEach(k => { START[k] = 0.5; SINGLE[k] = 1; HOLD[k] = 1; });
})();

// ---------- Trilhas ----------
// [nome, desenho, mín, máx, unidade, dica, certo, certo, erro comum]
const TRACKS = {
  puxar: { name: 'Puxar', muscle: 'Costas / Bíceps', rest: 120, levels: [
    ['Barra fixa com elástico', 'pullup_band', 5, 8, 'reps', 'Escolha um elástico que deixe 2 reps sobrando.', 'Desça os ombros antes de puxar', 'Estique os braços embaixo', 'Não balance as pernas'],
    ['Barra fixa negativa', 'pullup_free', 3, 6, 'reps', 'Suba com ajuda de uma cadeira firme e desça em 5 segundos.', 'Comece com o queixo acima da barra', 'Desça na mesma velocidade até o fim', 'Não despenque na metade'],
    ['Barra fixa livre, séries curtas', 'pullup_free', 2, 5, 'reps', 'Pare antes da rep que sairia torta.', 'Peito sobe na direção da barra', 'Abdômen e glúteos firmes', 'Não estique o pescoço para passar o queixo'],
    ['Barra fixa livre', 'pullup_free', 5, 10, 'reps', 'Suba em 1 segundo e desça em 3.', 'Amplitude completa em todas', 'Ombros longe das orelhas', 'Não encurte a descida'],
    ['Barra arqueiro', 'pull_archer', 3, 6, 'lado', 'Pegada larga. Puxe para um lado enquanto o outro braço estica.', 'Corpo reto, sem girar', 'O braço esticado só acompanha', 'Não troque de lado com impulso'],
    ['Barra em um braço com elástico de apoio', 'pull_one', 2, 5, 'lado', 'A outra mão segura um elástico preso na barra e ajuda o mínimo.', 'Comece com o ombro encaixado', 'Desça bem controlado', 'Não insista com dor no cotovelo']
  ] },
  empurrar: { name: 'Empurrar', muscle: 'Peitoral / Tríceps', rest: 90, levels: [
    ['Flexão inclinada', 'push_incline', 8, 15, 'reps', 'Mãos num apoio firme, encostado na parede.', 'Corpo reto da cabeça aos pés', 'Cotovelos a cerca de 45°', 'Não deixe o quadril cair'],
    ['Flexão de braço', 'push_up', 6, 15, 'reps', 'Desça até o peito quase tocar o chão.', 'Mãos um pouco mais abertas que os ombros', 'Abdômen e glúteos firmes', 'Não abra os cotovelos em T'],
    ['Flexão diamante', 'push_diamond', 6, 12, 'reps', 'Polegares e indicadores próximos, embaixo do peito.', 'Cotovelos perto do corpo', 'Peito desce até as mãos', 'Não force se o punho doer'],
    ['Flexão declinada', 'push_decline', 8, 15, 'reps', 'Pés num apoio firme e mãos no chão.', 'Corpo reto do ombro ao calcanhar', 'Olhe para o chão, um pouco à frente', 'Não arqueie a lombar'],
    ['Flexão arqueiro', 'push_archer', 4, 8, 'lado', 'Mãos bem abertas. Desça sobre um braço e mantenha o outro esticado.', 'Quadril nivelado', 'Peso no braço que dobra', 'Não gire o tronco'],
    ['Flexão em um braço', 'push_one', 3, 6, 'lado', 'Pés bem afastados e a outra mão nas costas. Comece com a mão num apoio alto, se precisar.', 'Ombros e quadril nivelados', 'Cotovelo perto do corpo', 'Não deixe o ombro subir até a orelha']
  ] },
  ombro: { name: 'Ombro', muscle: 'Ombros / Tríceps', rest: 90, levels: [
    ['Flexão pike', 'pike', 6, 12, 'reps', 'Quadril alto. A cabeça desce um pouco à frente das mãos.', 'Quadril alto o tempo todo', 'Cotovelos apontam para trás', 'Não transforme em flexão comum'],
    ['Flexão pike com pés elevados', 'pike_up', 6, 10, 'reps', 'Pés num apoio firme. Quanto mais alto o quadril, mais difícil.', 'Tronco quase na vertical', 'Desça devagar até perto do chão', 'Não bata a cabeça no chão'],
    ['Parada de mão na parede', 'handstand', 20, 40, 'seg', 'Suba com cuidado, em espaço livre. Treine antes a saída, um pé de cada vez.', 'Empurre o chão e estique os cotovelos', 'Costelas para dentro e glúteos firmes', 'Não segure a respiração'],
    ['Descida lenta na parada de mão', 'hspu', 2, 5, 'reps', 'Desça em 4 a 5 segundos até a cabeça tocar uma almofada. Saia e suba de novo.', 'Almofada embaixo da cabeça', 'Mãos um pouco à frente da cabeça', 'Não solte o peso no pescoço'],
    ['Flexão na parada de mão', 'hspu', 3, 8, 'reps', 'Na parede, com almofada. Pare com 1 ou 2 reps sobrando.', 'Desça controlado', 'Suba empurrando o chão', 'Não treine esta até falhar']
  ] },
  perna: { name: 'Perna', muscle: 'Quadríceps / Glúteos', rest: 90, levels: [
    ['Agachamento livre', 'squat', 15, 25, 'reps', 'Desça em 3 segundos.', 'Calcanhares no chão', 'Joelhos na direção dos pés', 'Não arredonde a lombar embaixo'],
    ['Agachamento búlgaro', 'bulgarian', 8, 15, 'lado', 'Pé de trás num apoio firme e peso na perna da frente.', 'Desça reto, sem pressa', 'Pé da frente inteiro no chão', 'Não empurre com a perna de trás'],
    ['Pistol sentando no apoio', 'pistol_box', 5, 10, 'lado', 'Sente devagar numa cadeira firme e levante com uma perna.', 'Desça em 3 segundos', 'Joelho na direção do pé', 'Não se jogue na cadeira'],
    ['Pistol com apoio da mão', 'pistol_hold', 5, 8, 'lado', 'Segure num batente firme e use a mão só para equilibrar.', 'Calcanhar no chão', 'Perna livre esticada à frente', 'Não puxe o corpo com o braço'],
    ['Pistol livre', 'pistol', 3, 8, 'lado', 'Braços à frente para equilibrar.', 'Desça até o fim com controle', 'Suba sem impulso', 'Não insista com dor no joelho']
  ] },
  posterior: { name: 'Posterior', muscle: 'Posterior / Glúteos', rest: 75, levels: [
    ['Ponte de glúteos', 'bridge', 15, 25, 'reps', 'Segure 1 segundo no alto.', 'Empurre pelos calcanhares', 'Costelas para baixo', 'Não suba arqueando a lombar'],
    ['Ponte com uma perna', 'bridge_one', 8, 15, 'lado', 'Quadril nivelado, sem deixar um lado cair.', 'Suba até alinhar joelho, quadril e ombro', 'Desça em 3 segundos', 'Não gire o quadril'],
    ['Ponte com uma perna e pé elevado', 'bridge_up', 8, 15, 'lado', 'Calcanhar num apoio firme, que não escorregue.', 'Suba o quadril o máximo sem arquear', 'Segure 1 segundo no alto', 'Não apoie na ponta do pé'],
    ['Flexão de joelhos deslizando', 'slide_curl', 6, 12, 'reps', 'Calcanhares numa toalha, em piso liso. Estique devagar e puxe de volta.', 'Quadril alto do começo ao fim', 'Estique em 3 segundos', 'Não deixe o quadril cair na volta'],
    ['Nórdica, só a descida', 'nordic', 3, 6, 'reps', 'Pés presos num móvel pesado e joelhos numa almofada. Desça devagar e apare com as mãos.', 'Corpo reto do joelho ao ombro', 'Comece com pouca amplitude', 'Não dobre o quadril'],
    ['Nórdica completa', 'nordic', 3, 8, 'reps', 'Desça e volte com ajuda mínima das mãos.', 'Corpo reto o tempo todo', 'Descida lenta', 'Pare se sentir fisgada atrás da coxa']
  ] },
  panturrilha: { name: 'Panturrilha', muscle: 'Panturrilha', rest: 60, levels: [
    ['Panturrilha no degrau, duas pernas', 'calf_two', 15, 25, 'reps', 'Degrau firme e mão na parede.', 'Desça até alongar', 'Segure 1 segundo no alto', 'Não quique embaixo'],
    ['Panturrilha no degrau, uma perna', 'calf_one', 8, 15, 'lado', 'Mão na parede só para equilibrar.', 'Joelho quase reto', 'Suba o máximo que der', 'Não encurte a descida'],
    ['Panturrilha em uma perna com pausa', 'calf_one', 12, 20, 'lado', 'Pare 2 segundos embaixo e 2 segundos no alto.', 'Pausas completas', 'Descida em 3 segundos', 'Não use impulso']
  ] },
  core: { name: 'Core', muscle: 'Abdômen', rest: 60, levels: [
    ['Prancha frontal', 'plank', 30, 45, 'seg', 'Contraia glúteos e abdômen.', 'Corpo em linha reta', 'Respire curto', 'Não deixe o quadril cair'],
    ['Elevação de joelhos na barra', 'knee_raise', 8, 15, 'reps', 'Suba os joelhos acima do quadril, enrolando a bacia.', 'Ombros firmes, sem pendurar solto', 'Desça em 2 segundos', 'Não balance'],
    ['Elevação de pernas na barra', 'leg_raise', 6, 12, 'reps', 'Pernas quase retas, até a altura do quadril ou mais.', 'Enrole a bacia no alto', 'Desça devagar', 'Não use impulso'],
    ['L na barra', 'l_hang', 10, 20, 'seg', 'Segure as pernas esticadas na horizontal.', 'Joelhos retos', 'Ombros encaixados', 'Não prenda a respiração'],
    ['Front lever grupado', 'lever_tuck', 8, 15, 'seg', 'Joelhos no peito e costas na horizontal.', 'Braços esticados', 'Quadril na altura dos ombros', 'Não dobre os cotovelos'],
    ['Front lever com uma perna', 'lever_one', 5, 12, 'seg', 'Uma perna esticada e a outra grupada. Troque a cada série.', 'Corpo na horizontal', 'Glúteos firmes', 'Não deixe o quadril cair'],
    ['Front lever completo', 'lever_full', 3, 8, 'seg', 'Pare quando o quadril começar a cair.', 'Corpo inteiro em linha', 'Braços esticados', 'Não treine cansado: faça no começo']
  ] }
};
const TRACK_IDS = Object.keys(TRACKS);

// ---------- Modos ----------
const cal = (t, sets) => ({ id: `cal_${t}`, sets });
const same = (...ids) => ids.map(id => ({ id }));
const MODES = {
  halter: { name: 'Halteres', note: 'O treino original, com halteres, barra e bike.' },
  misto: { name: 'Misto', note: 'Trilhas de calistenia, com halteres onde o peso do corpo não basta.',
    days: {
      supA: [cal('puxar', 4), cal('empurrar', 4), ...same('supA_3'), cal('ombro', 3), ...same('supA_5')],
      infA: [cal('perna', 3), ...same('infA_2', 'infA_4', 'infA_6'), cal('core', 3)],
      supB: [cal('empurrar', 3), cal('puxar', 3), ...same('supB_1', 'supB_4'), cal('core', 3)]
    } },
  cali: { name: 'Calistenia', note: 'Só o peso do corpo. Usa a barra fixa e, nos níveis em que precisa, um elástico de ajuda.',
    days: {
      supA: [cal('puxar', 4), cal('empurrar', 4), cal('ombro', 3), cal('core', 3)],
      infA: [cal('perna', 4), cal('posterior', 4), cal('panturrilha', 3), cal('core', 2)],
      supB: [cal('ombro', 3), cal('puxar', 4), cal('empurrar', 4), cal('core', 3)]
    } }
};
// Do treino original, o que cabe no modo só calistenia.
const BODYWEIGHT = ['supA_1', 'supB_3', 'supB_5'];

// Exercício do nível atual da trilha. slot é o lugar no treino; hist junta o registro de todos os dias.
function trackExercise(entry, day, level) {
  const id = entry.id.slice(4), t = TRACKS[id], n = Math.min(t.levels.length - 1, Math.max(0, level || 0));
  const [name, animType, min, max, unit, tip, ok1, ok2, bad] = t.levels[n];
  return { id: `${day}_cal_${id}_${n}`, slot: entry.id, track: id, level: n, hist: `cal_${id}_${n}`, name, animType, tip, muscle: t.muscle, sets: entry.sets || 3, timerSec: entry.rest || t.rest, restLabel: `${entry.rest || t.rest}s`,
    top: max, unit, reps: `${min}–${max}${{ reps: ' reps', lado: ' reps/lado', seg: 's' }[unit]}`,
    posture: [{ ok: true, text: ok1 }, { ok: true, text: ok2 }, { ok: false, text: bad }],
    yt: `https://www.youtube.com/results?search_query=${encodeURIComponent('calistenia ' + name + ' execução correta')}` };
}

// Nível inicial a partir do teste. Os avançados só se alcançam pelo treino.
function levelsFromTest(v) {
  const step = (n, cuts) => cuts.filter(c => n >= c).length;
  return { puxar: step(v.barra, [1, 3, 6]), empurrar: step(v.flexao, [6, 16, 25]), ombro: step(v.pike, [12]), perna: step(v.agacha, [25]),
    posterior: step(v.ponte, [8, 16]), panturrilha: step(v.agacha, [25]), core: step(v.prancha, [45]) };
}
