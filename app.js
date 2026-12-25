    const WORKOUTS = [
      {
        id: 'supA', shortLabel: 'Seg / Qui', subLabel: 'Superior A', title: 'Superior A — Seg / Qui',
        exercises: [
          {
            id: 'supA_1', name: 'Barra fixa assistida (elástico Bravus) ou isometria no topo',
            sets: 3, reps: '5–8 reps', restLabel: '90–120s', timerSec: 105,
            tip: 'Depressão escapular antes de puxar; não balance o tronco; desça controlado.',
            muscle: 'Dorsal / Bíceps', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'pullup_band',
            posture: [
              { ok: true, text: 'Peito aberto e ombros longe das orelhas' },
              { ok: true, text: 'Cotovelos puxam para baixo e para trás' },
              { ok: false, text: 'Não balance as pernas para ganhar impulso' }
            ],
            yt: 'https://www.youtube.com/results?search_query=como+fazer+barra+fixa+assistida+elastico+execucao+correta'
          },
          {
            id: 'supA_2', name: 'Supino reto com halteres (no chão ou banco)',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90s', timerSec: 90,
            tip: 'Cotovelos ~45° do tronco; punhos neutros; encoste leve sem quicar.',
            muscle: 'Peitoral / Tríceps', tempo: 'DESCIDA (3s) • PAUSA • SUBIDA (1s)', animType: 'bench_flat',
            posture: [
              { ok: true, text: 'Escápulas retraídas e coladas no banco/chão' },
              { ok: true, text: 'Cotovelos a ~45° em relação ao tronco' },
              { ok: false, text: 'Não quique os halteres no fundo' }
            ],
            yt: 'https://www.youtube.com/results?search_query=supino+reto+com+halteres+execucao+correta'
          },
          {
            id: 'supA_3', name: 'Remada curvada com halteres',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90s', timerSec: 90,
            tip: 'Coluna neutra (trava de abdômen), puxe em direção ao quadril, não ao pescoço.',
            muscle: 'Costas / Dorsal', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'bent_row',
            posture: [
              { ok: true, text: 'Costas neutras e abdômen firme o tempo todo' },
              { ok: true, text: 'Puxe os halteres na direção do quadril' },
              { ok: false, text: 'Não arredonde a lombar ao descer o peso' }
            ],
            yt: 'https://www.youtube.com/results?search_query=remada+curvada+com+halteres+execucao+correta'
          },
          {
            id: 'supA_4', name: 'Desenvolvimento militar com halteres',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90s', timerSec: 90,
            tip: 'Costelas encaixadas; não hiperestenda a lombar ao empurrar.',
            muscle: 'Ombros / Tríceps', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'shoulder_press',
            posture: [
              { ok: true, text: 'Abdômen contraído e costelas encaixadas' },
              { ok: true, text: 'Antebraços verticais embaixo dos punhos' },
              { ok: false, text: 'Não arquear a lombar ao subir os halteres' }
            ],
            yt: 'https://www.youtube.com/results?search_query=desenvolvimento+militar+com+halteres+execucao+correta'
          },
          {
            id: 'supA_5', name: 'Rosca direta com halteres + Tríceps testa/francês (bi-set leve)',
            sets: 3, top: 15, minSets: 2, reps: '10–15 reps', restLabel: '60–75s', timerSec: 75,
            tip: 'Cotovelos fixos ao lado do corpo; evite roubar com o tronco.',
            muscle: 'Bíceps / Tríceps', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'arm_biset',
            posture: [
              { ok: true, text: 'Cotovelos fixos sem balançar o ombro' },
              { ok: true, text: 'Amplitude completa com controle na volta' },
              { ok: false, text: 'Não embale o tronco para subir a carga' }
            ],
            yt: 'https://www.youtube.com/results?search_query=rosca+direta+com+halteres+e+triceps+frances+execucao'
          }
        ]
      },
      {
        id: 'infA', shortLabel: 'Ter / Sex', subLabel: 'Inferior A', title: 'Inferior A — Ter / Sex',
        exercises: [
          {
            id: 'infA_1', name: 'Agachamento cálice (Goblet Squat) com 1 haltere',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90–120s', timerSec: 105,
            tip: 'Calcanhares firmes; joelhos acompanham a ponta do pé; tronco ereto.',
            muscle: 'Quadríceps / Glúteos', tempo: 'DESCIDA (3s) • PAUSA • SUBIDA (1s)', animType: 'goblet_squat',
            posture: [
              { ok: true, text: 'Calcanhares firmes no chão o tempo inteiro' },
              { ok: true, text: 'Joelhos alinhados na direção da ponta dos pés' },
              { ok: false, text: 'Não deixe os joelhos caírem para dentro' }
            ],
            yt: 'https://www.youtube.com/results?search_query=agachamento+calice+goblet+squat+execucao+correta'
          },
          {
            id: 'infA_2', name: 'Stiff (RDL) com halteres',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90s', timerSec: 90,
            tip: 'Destrave leve os joelhos; empurre o quadril para trás até sentir posterior.',
            muscle: 'Posterior / Glúteos', tempo: 'DESCIDA (3s) • PAUSA • SUBIDA (1s)', animType: 'rdl',
            posture: [
              { ok: true, text: 'Quadril empurra para trás com halteres rente às coxas' },
              { ok: true, text: 'Coluna reta e pescoço acompanhando o tronco' },
              { ok: false, text: 'Não arredonde as costas buscando mais amplitude' }
            ],
            yt: 'https://www.youtube.com/results?search_query=stiff+rdl+com+halteres+execucao+correta'
          },
          {
            id: 'infA_3', name: 'Afundo estático',
            sets: 3, top: 10, minSets: 2, reps: '8–10 reps/lado', restLabel: '75–90s', timerSec: 80,
            tip: 'Passo largo o suficiente para a canela ficar quase vertical.',
            muscle: 'Quadríceps / Glúteos', tempo: 'DESCIDA (3s) • PAUSA • SUBIDA (1s)', animType: 'lunge',
            posture: [
              { ok: true, text: 'Tronco ereto e peso apoiado no pé da frente' },
              { ok: true, text: 'Joelho de trás desce suave na direção do chão' },
              { ok: false, text: 'Não projete o tronco muito à frente' }
            ],
            yt: 'https://www.youtube.com/results?search_query=afundo+estatico+com+halteres+execucao+correta'
          },
          {
            id: 'infA_4', name: 'Elevação pélvica no chão com haltere',
            sets: 3, top: 15, reps: '12–15 reps', restLabel: '60–75s', timerSec: 70,
            tip: 'Pausa de 1s no topo contraindo glúteos; não jogue a lombar.',
            muscle: 'Glúteos / Posterior', tempo: 'SUBIDA (1s) • PAUSA (1s) • DESCIDA (2s)', animType: 'hip_thrust',
            posture: [
              { ok: true, text: 'Contraia forte os glúteos por 1 segundo no topo' },
              { ok: true, text: 'Empurre o chão pelos calcanhares' },
              { ok: false, text: 'Não hiperestenda a lombar no alto' }
            ],
            yt: 'https://www.youtube.com/results?search_query=elevacao+pelvica+no+chao+com+haltere+execucao+correta'
          },
          {
            id: 'infA_5', name: 'Bike ergométrica (intervalado moderado)',
            sets: 1, reps: '10–12 min', restLabel: '30s ritmo firme / 60s leve', timerSec: 60,
            tip: '30s ritmo firme / 60s leve (ou constante moderado se sentir pernas pesadas).',
            muscle: 'Cardio / Quadríceps', tempo: '30s FIRME • 60s LEVE', animType: 'bike',
            posture: [
              { ok: true, text: 'Altura do selim deixa joelho levemente flexionado embaixo' },
              { ok: true, text: 'Ombros relaxados e respiração ritmada' },
              { ok: false, text: 'Não trave os cotovelos no guidão' }
            ],
            yt: 'https://www.youtube.com/results?search_query=treino+intervalado+bike+ergometrica+iniciante'
          }
        ]
      },
      {
        id: 'supB', shortLabel: 'Qua / Sáb', subLabel: 'Superior B', title: 'Superior B — Qua / Sáb',
        exercises: [
          {
            id: 'supB_1', name: 'Remada unilateral (serrote) com halteres',
            sets: 3, top: 12, reps: '8–12 reps/lado', restLabel: '75–90s', timerSec: 80,
            tip: 'Mão/joelho firmes; puxe com o cotovelo, sem girar excessivamente o tronco.',
            muscle: 'Dorsal / Bíceps', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'single_row',
            posture: [
              { ok: true, text: 'Coluna estável e quadril nivelado' },
              { ok: true, text: 'Puxe o cotovelo rente ao corpo até o quadril' },
              { ok: false, text: 'Não gire o tronco para erguer o peso' }
            ],
            yt: 'https://www.youtube.com/results?search_query=remada+unilateral+serrote+halter+execucao+correta'
          },
          {
            id: 'supB_2', name: 'Supino inclinado com halteres (ou elástico ancorado alto)',
            sets: 3, top: 12, reps: '8–12 reps', restLabel: '90s', timerSec: 90,
            tip: 'Escápulas retraídas; amplitude confortável para o ombro anterior.',
            muscle: 'Peitoral Superior', tempo: 'DESCIDA (3s) • PAUSA • SUBIDA (1s)', animType: 'bench_incline',
            posture: [
              { ok: true, text: 'Peito aberto e escápulas firmes no apoio' },
              { ok: true, text: 'Desça os halteres na linha do peito superior' },
              { ok: false, text: 'Não abra demais os cotovelos (mantenha ~45°)' }
            ],
            yt: 'https://www.youtube.com/results?search_query=supino+inclinado+com+halteres+execucao+correta'
          },
          {
            id: 'supB_3', name: 'Barra fixa livre (cluster / séries curtas)',
            sets: 4, minSets: 3, reps: '2–3 reps', restLabel: '120s', timerSec: 120,
            tip: 'Se fadigar, complete as reps restantes com elástico para manter volume técnico.',
            muscle: 'Dorsal / Bíceps', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'pullup_free',
            posture: [
              { ok: true, text: 'Inicie descendo os ombros (depressão escapular)' },
              { ok: true, text: 'Suba firme levando o peito em direção à barra' },
              { ok: false, text: 'Não jogue o queixo esticando o pescoço' }
            ],
            yt: 'https://www.youtube.com/results?search_query=como+fazer+barra+fixa+livre+execucao+correta'
          },
          {
            id: 'supB_4', name: 'Elevação lateral com halteres (ou elástico)',
            sets: 3, top: 15, reps: '12–15 reps', restLabel: '60s', timerSec: 60,
            tip: 'Eleve até a linha do ombro; evite encolher o trapézio no início.',
            muscle: 'Ombro Lateral', tempo: 'SUBIDA (1s) • PAUSA • DESCIDA (3s)', animType: 'lat_raise',
            posture: [
              { ok: true, text: 'Cotovelos levemente flexionados e punhos neutros' },
              { ok: true, text: 'Eleve até a altura dos ombros sem impulso' },
              { ok: false, text: 'Não encolha os ombros em direção às orelhas' }
            ],
            yt: 'https://www.youtube.com/results?search_query=elevacao+lateral+com+halteres+execucao+correta'
          },
          {
            id: 'supB_5', name: 'Prancha frontal (ou Dead Bug no chão)',
            sets: 3, reps: '30–45s', restLabel: '45–60s', timerSec: 60,
            tip: 'Pelve neutra; respire curto sem deixar a lombar arquear.',
            muscle: 'Core / Abdômen', tempo: 'ISOMETRIA • RESPIRAÇÃO CURTA', animType: 'plank',
            posture: [
              { ok: true, text: 'Corpo em linha reta da cabeça aos calcanhares' },
              { ok: true, text: 'Abdômen e glúteos contraídos o tempo inteiro' },
              { ok: false, text: 'Não deixe o quadril cair arqueando a lombar' }
            ],
            yt: 'https://www.youtube.com/results?search_query=prancha+frontal+execucao+correta'
          }
        ]
      }
    ];

    const STORAGE_KEY = 'meu_treino_sup_inf_v4';
    const OLD_KEY = 'meu_treino_sup_inf_v3';
    const WEEKDAY = { 1: 'supA', 4: 'supA', 2: 'infA', 5: 'infA', 3: 'supB', 6: 'supB' };
    const IDLE_MS = 3 * 60 * 60 * 1000;

    const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const dateKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const brDate = k => k.split('-').reverse().slice(0, 2).join('/');
    const minSets = ex => ex.minSets || ex.sets;
    const doneSets = ex => (state.checks[ex.id] || []).filter(Boolean).length;
    const isDone = ex => doneSets(ex) >= minSets(ex);

    // Aceita só o formato esperado, inclusive em backup restaurado.
    function cleanState(raw) {
      const out = { activeDayId: 'supA', checks: {}, notes: {}, sessions: {}, history: [], autoRest: true };
      if (!isObj(raw)) return out;
      const day = id => WORKOUTS.some(w => w.id === id);
      const txt = v => String(v == null ? '' : v).slice(0, 60);
      if (day(raw.activeDayId)) out.activeDayId = raw.activeDayId;
      if (raw.autoRest === false) out.autoRest = false;
      WORKOUTS.forEach(w => {
        const ses = isObj(raw.sessions) && raw.sessions[w.id];
        if (isObj(ses) && /^\d{4}-\d\d-\d\d$/.test(ses.date) && Number.isFinite(ses.last)) out.sessions[w.id] = { date: ses.date, last: ses.last };
        w.exercises.forEach(ex => {
          const c = isObj(raw.checks) && raw.checks[ex.id], n = isObj(raw.notes) && raw.notes[ex.id];
          if (Array.isArray(c)) out.checks[ex.id] = Array.from({ length: ex.sets }, (_, i) => Boolean(c[i]));
          if (isObj(n)) out.notes[ex.id] = { weight: txt(n.weight), reps: txt(n.reps) };
        });
      });
      if (Array.isArray(raw.history)) raw.history.forEach(h => {
        if (!isObj(h) || !/^\d{4}-\d\d-\d\d$/.test(h.date) || !day(h.dayId) || !isObj(h.items)) return;
        const items = {};
        WORKOUTS.find(w => w.id === h.dayId).exercises.forEach(ex => {
          const it = h.items[ex.id];
          if (isObj(it)) items[ex.id] = { sets: Number(it.sets) || 0, weight: txt(it.weight), reps: txt(it.reps) };
        });
        out.history.push({ date: h.date, dayId: h.dayId, items });
      });
      out.history.sort((x, y) => x.date < y.date ? 1 : x.date > y.date ? -1 : 0);
      return out;
    }
    function loadState() {
      try { return cleanState(JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(OLD_KEY))); } catch (e) { return cleanState(null); }
    }
    function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {} }

    let state = loadState();

    // Registra o treino em andamento no histórico a cada alteração.
    function recordSession(workout) {
      const now = Date.now();
      const ses = state.sessions[workout.id] || (state.sessions[workout.id] = { date: dateKey(), last: now });
      ses.last = now;
      state.history = state.history.filter(h => !(h.date === ses.date && h.dayId === workout.id));
      const items = {};
      workout.exercises.forEach(ex => {
        const sets = doneSets(ex), n = state.notes[ex.id] || {};
        if (sets) items[ex.id] = { sets, weight: n.weight || '', reps: n.reps || '' };
      });
      if (Object.keys(items).length) state.history.unshift({ date: ses.date, dayId: workout.id, items });
      saveState();
    }

    // Em um novo dia, limpa séries e reps. A carga fica. Treino que passa da meia-noite não é cortado.
    function rollover() {
      let changed = false;
      WORKOUTS.forEach(w => {
        const ses = state.sessions[w.id];
        const marked = w.exercises.some(ex => doneSets(ex));
        if (ses ? (ses.date === dateKey() || Date.now() - ses.last < IDLE_MS) : !marked) return;
        w.exercises.forEach(ex => { delete state.checks[ex.id]; if (state.notes[ex.id]) state.notes[ex.id].reps = ''; });
        delete state.sessions[w.id];
        changed = true;
      });
      if (changed) saveState();
      return changed;
    }

    function lastTimeHtml(ex, workout) {
      const cur = (state.sessions[workout.id] || {}).date || dateKey();
      const h = state.history.find(e => e.date < cur && e.items[ex.id] && (e.items[ex.id].weight || e.items[ex.id].reps));
      if (!h) return '';
      const it = h.items[ex.id];
      const parts = [it.weight && `${esc(it.weight)} kg`, it.reps && esc(it.reps)].filter(Boolean).join(' • ');
      const nums = (it.reps.match(/\d+/g) || []).map(Number);
      const up = ex.top && nums.length >= minSets(ex) && nums.every(n => n >= ex.top);
      return `<p class="last-time">Última vez (${brDate(h.date)}): <strong>${parts}</strong>${up ? '<span class="level-up">↑ Topo da faixa em todas as séries. Se a técnica estava boa, suba a carga.</span>' : ''}</p>`;
    }

    const animInstances = {};

    const dayTabsEl = document.getElementById('dayTabs');
    const workoutTitleEl = document.getElementById('workoutTitle');
    const progressTextEl = document.getElementById('progressText');
    const progressBarEl = document.getElementById('progressBar');
    const exerciseListEl = document.getElementById('exerciseList');

    function smoothStep(t) { return t * t * (3 - 2 * t); }
    function evalCycle(u, mode) {
      if (mode === 'plank') return { p: 0.5 + 0.5 * Math.sin(u * Math.PI * 2), label: 'ISOMETRIA ATIVA', isEcc: false, bar: u };
      if (mode === 'bike') {
        const fast = u < 0.45;
        return { p: u, label: fast ? 'RITMO FIRME (30s)' : 'RITMO LEVE (60s)', isEcc: !fast, bar: u };
      }
      if (u < 0.52) return { p: smoothStep(u / 0.52), label: 'DESCIDA (3s)', isEcc: true, bar: u / 0.52 };
      if (u < 0.64) return { p: 1, label: 'PAUSA', isEcc: true, bar: 1 };
      return { p: smoothStep(1 - (u - 0.64) / 0.36), label: 'SUBIDA (1s)', isEcc: false, bar: (u - 0.64) / 0.36 };
    }

    function drawLimb(ctx, x1, y1, x2, y2, width, color) {
      ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
    }
    function drawJoint(ctx, x, y, r, color) {
      ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    function drawDumbbell(ctx, x, y, angle = 0, scale = 1) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(scale, scale);
      ctx.fillStyle = '#94a3b8'; ctx.fillRect(-13, -2.5, 26, 5);
      ctx.fillStyle = '#334155'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.2;
      [-12, 12].forEach(ox => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(ox - 5, -9, 10, 18, 3); else ctx.rect(ox - 5, -9, 10, 18); ctx.fill(); ctx.stroke(); });
      ctx.restore();
    }
    function drawGlow(ctx, x, y, rx, ry, color, alpha = 0.55) {
      ctx.save(); ctx.translate(x, y);
      const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, Math.max(rx, ry));
      grad.addColorStop(0, color); grad.addColorStop(1, 'rgba(16,185,129,0)');
      ctx.globalAlpha = alpha; ctx.fillStyle = grad;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    function drawArrow(ctx, x, y, dx, dy, color) {
      ctx.save(); const len = Math.hypot(dx, dy) || 1; const ux = dx / len, uy = dy / len;
      const ex = x + dx, ey = y + dy;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex, ey);
      ctx.lineTo(ex - ux * 7 - uy * 4.5, ey - uy * 7 + ux * 4.5);
      ctx.lineTo(ex - ux * 7 + uy * 4.5, ey - uy * 7 - ux * 4.5);
      ctx.closePath(); ctx.fill(); ctx.restore();
    }
    function drawFloor(ctx, w, h, y = 178) {
      ctx.save(); ctx.strokeStyle = 'rgba(100,116,139,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(22, y); ctx.lineTo(w - 22, y); ctx.stroke();
      ctx.strokeStyle = 'rgba(51,65,85,0.28)'; ctx.lineWidth = 1;
      for (let gx = 40; gx < w - 30; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx - 12, h); ctx.stroke(); }
      ctx.restore();
    }

    function drawExerciseFrame(ctx, w, h, type, p, pulse, isEcc) {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const glowColor = isEcc ? 'rgba(245,158,11,0.9)' : 'rgba(16,185,129,0.95)';
      const arrowColor = isEcc ? '#fbbf24' : '#34d399';
      const bodyCol = '#cbd5e1', suitCol = '#334155', accentCol = '#10b981';

      if (type === 'pullup_band' || type === 'pullup_free') {
        drawFloor(ctx, w, h, 186);
        ctx.fillStyle = '#475569'; ctx.fillRect(cx - 88, 22, 176, 8);
        drawLimb(ctx, cx - 72, 0, cx - 72, 24, 6, '#334155');
        drawLimb(ctx, cx + 72, 0, cx + 72, 24, 6, '#334155');
        const lift = (1 - p) * 38;
        const shoulderY = 98 - lift, hipY = shoulderY + 46, headY = shoulderY - 19;
        if (type === 'pullup_band') {
          ctx.save(); ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4; ctx.setLineDash([7, 3]);
          ctx.beginPath(); ctx.moveTo(cx, 30);
          ctx.quadraticCurveTo(cx - 22, (30 + hipY + 26) / 2, cx, hipY + 26);
          ctx.quadraticCurveTo(cx + 22, (30 + hipY + 26) / 2, cx, 30); ctx.stroke(); ctx.restore();
        }
        drawGlow(ctx, cx, shoulderY + 18, 30, 26, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx - 7, hipY, cx - 10, hipY + 34, 10, '#475569');
        drawLimb(ctx, cx + 7, hipY, cx + 10, hipY + 34, 10, '#475569');
        drawLimb(ctx, cx - 12, shoulderY + 2, cx + 12, shoulderY + 2, 16, accentCol);
        drawLimb(ctx, cx, shoulderY, cx, hipY, 24, suitCol);
        const elbowX = 36 + p * 8, elbowY = shoulderY - 12 - p * 18;
        drawLimb(ctx, cx - 16, shoulderY, cx - elbowX, elbowY, 9, bodyCol);
        drawLimb(ctx, cx - elbowX, elbowY, cx - 34, 28, 8, bodyCol);
        drawLimb(ctx, cx + 16, shoulderY, cx + elbowX, elbowY, 9, bodyCol);
        drawLimb(ctx, cx + elbowX, elbowY, cx + 34, 28, 8, bodyCol);
        drawJoint(ctx, cx, headY, 12, '#e2e8f0');
        drawArrow(ctx, cx + 68, isEcc ? 72 : 114, 0, isEcc ? 32 : -32, arrowColor);
        return;
      }

      if (type === 'bench_flat' || type === 'bench_incline') {
        drawFloor(ctx, w, h, 178);
        const incline = type === 'bench_incline';
        ctx.fillStyle = '#334155';
        if (incline) {
          drawLimb(ctx, cx - 72, 92, cx + 8, 138, 12, '#475569');
          drawLimb(ctx, cx + 8, 138, cx + 56, 138, 12, '#475569');
          drawLimb(ctx, cx - 44, 110, cx - 44, 176, 8, '#334155');
          drawLimb(ctx, cx + 38, 138, cx + 38, 176, 8, '#334155');
        } else {
          ctx.fillRect(cx - 80, 134, 148, 11);
          drawLimb(ctx, cx - 60, 145, cx - 60, 176, 8, '#334155');
          drawLimb(ctx, cx + 48, 145, cx + 48, 176, 8, '#334155');
        }
        const shX = incline ? cx - 46 : cx - 44, shY = incline ? 96 : 124;
        const hipX = incline ? cx + 6 : cx + 18, hipY = incline ? 126 : 124;
        drawGlow(ctx, shX + 10, shY - 8, 28, 20, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, hipX, hipY, cx + 58, 132, 12, '#475569');
        drawLimb(ctx, cx + 58, 132, cx + 70, 172, 10, '#475569');
        drawLimb(ctx, shX, shY, hipX, hipY, 22, suitCol);
        drawJoint(ctx, shX - 20, shY - (incline ? 16 : 6), 11, '#e2e8f0');
        const lift = (1 - p) * 44;
        const handX = shX + (incline ? 20 : 12), handY = shY - 12 - lift;
        const elbX = shX - 8 + (1 - p) * 14, elbY = shY + 14 - lift * 0.45;
        drawLimb(ctx, shX, shY, elbX, elbY, 9, bodyCol);
        drawLimb(ctx, elbX, elbY, handX, handY, 8, bodyCol);
        drawDumbbell(ctx, handX, handY, incline ? -0.2 : 0, 0.9);
        drawArrow(ctx, handX + 34, isEcc ? 66 : 104, 0, isEcc ? 30 : -30, arrowColor);
        return;
      }

      if (type === 'bent_row' || type === 'single_row') {
        drawFloor(ctx, w, h, 178);
        drawLimb(ctx, cx - 18, 114, cx - 24, 146, 12, '#475569');
        drawLimb(ctx, cx - 24, 146, cx - 18, 176, 10, '#475569');
        drawLimb(ctx, cx - 4, 114, cx + 2, 146, 12, '#475569');
        drawLimb(ctx, cx + 2, 146, cx + 8, 176, 10, '#475569');
        const shX = cx + 40, shY = 76;
        drawGlow(ctx, cx + 18, 92, 34, 22, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx - 12, 112, shX, shY, 22, suitCol);
        drawJoint(ctx, shX + 18, shY - 12, 11, '#e2e8f0');
        const pull = 1 - p;
        const handX = shX - pull * 24, handY = shY + 58 - pull * 36;
        const elbX = shX - 6 - pull * 18, elbY = shY + 26 - pull * 28;
        drawLimb(ctx, shX - 4, shY + 4, elbX, elbY, 9, bodyCol);
        drawLimb(ctx, elbX, elbY, handX, handY, 8, bodyCol);
        drawDumbbell(ctx, handX, handY, 0, 0.9);
        drawArrow(ctx, handX + 34, isEcc ? 96 : 132, isEcc ? 10 : -10, isEcc ? 28 : -28, arrowColor);
        return;
      }

      if (type === 'shoulder_press') {
        drawFloor(ctx, w, h, 178);
        drawLimb(ctx, cx - 10, 116, cx - 14, 174, 12, '#475569');
        drawLimb(ctx, cx + 10, 116, cx + 14, 174, 12, '#475569');
        drawGlow(ctx, cx - 22, 68, 16, 16, glowColor, 0.35 + pulse * 0.35);
        drawGlow(ctx, cx + 22, 68, 16, 16, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx, 68, cx, 116, 28, suitCol);
        drawJoint(ctx, cx, 46, 12, '#e2e8f0');
        const lift = (1 - p) * 44, handY = 66 - lift, elbY = 82 - lift * 0.55;
        drawLimb(ctx, cx - 18, 70, cx - 38, elbY, 9, bodyCol);
        drawLimb(ctx, cx - 38, elbY, cx - 32 + lift * 0.25, handY, 8, bodyCol);
        drawLimb(ctx, cx + 18, 70, cx + 38, elbY, 9, bodyCol);
        drawLimb(ctx, cx + 38, elbY, cx + 32 - lift * 0.25, handY, 8, bodyCol);
        drawDumbbell(ctx, cx - 32 + lift * 0.25, handY, 0, 0.8);
        drawDumbbell(ctx, cx + 32 - lift * 0.25, handY, 0, 0.8);
        drawArrow(ctx, cx + 66, isEcc ? 42 : 76, 0, isEcc ? 28 : -28, arrowColor);
        return;
      }

      if (type === 'arm_biset') {
        drawFloor(ctx, w, h, 178);
        const lx = cx - 58;
        ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('BÍCEPS', lx, 24);
        drawLimb(ctx, lx, 116, lx, 174, 11, '#475569'); drawLimb(ctx, lx, 66, lx, 116, 20, suitCol);
        drawJoint(ctx, lx, 44, 11, '#e2e8f0');
        drawGlow(ctx, lx + 8, 80, 14, 18, glowColor, 0.35 + pulse * 0.35);
        const curlAngle = (1 - p) * -1.9 + 0.35;
        const hx = lx + 6 + Math.cos(curlAngle) * 28, hy = 94 + Math.sin(curlAngle) * 28;
        drawLimb(ctx, lx + 6, 68, lx + 6, 94, 8, bodyCol); drawLimb(ctx, lx + 6, 94, hx, hy, 7, bodyCol);
        drawDumbbell(ctx, hx, hy, 0, 0.65);

        const rx = cx + 58;
        ctx.fillStyle = '#94a3b8'; ctx.fillText('TRÍCEPS', rx, 24);
        drawLimb(ctx, rx, 116, rx, 174, 11, '#475569'); drawLimb(ctx, rx, 66, rx, 116, 20, suitCol);
        drawJoint(ctx, rx, 44, 11, '#e2e8f0');
        drawGlow(ctx, rx - 4, 58, 12, 16, glowColor, 0.35 + pulse * 0.35);
        const ext = (1 - p), ty = 64 - ext * 26;
        drawLimb(ctx, rx, 66, rx, 46, 8, bodyCol); drawLimb(ctx, rx, 46, rx + (1 - ext) * 18, ty, 7, bodyCol);
        drawDumbbell(ctx, rx + (1 - ext) * 18, ty, 0, 0.65);
        return;
      }

      if (type === 'goblet_squat') {
        drawFloor(ctx, w, h, 178);
        const drop = p * 38, hipY = 104 + drop, shY = 58 + drop * 0.92, kneeY = 140 + drop * 0.1;
        drawGlow(ctx, cx, hipY + 18, 28, 26, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx - 10, hipY, cx - 26 - p * 12, kneeY, 13, '#475569');
        drawLimb(ctx, cx - 26 - p * 12, kneeY, cx - 22, 174, 11, '#475569');
        drawLimb(ctx, cx + 10, hipY, cx + 26 + p * 12, kneeY, 13, '#475569');
        drawLimb(ctx, cx + 26 + p * 12, kneeY, cx + 22, 174, 11, '#475569');
        drawLimb(ctx, cx, shY, cx, hipY, 26, suitCol);
        drawLimb(ctx, cx - 14, shY + 6, cx, shY + 22, 8, bodyCol);
        drawLimb(ctx, cx + 14, shY + 6, cx, shY + 22, 8, bodyCol);
        drawDumbbell(ctx, cx, shY + 22, Math.PI / 2, 0.78);
        drawJoint(ctx, cx, shY - 19, 12, '#e2e8f0');
        drawArrow(ctx, cx + 68, isEcc ? 66 : 104, 0, isEcc ? 32 : -32, arrowColor);
        return;
      }

      if (type === 'rdl') {
        drawFloor(ctx, w, h, 178);
        const hinge = p * 1.12, hipX = cx - p * 20, hipY = 104;
        drawGlow(ctx, hipX + 4, hipY + 22, 22, 32, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, hipX, hipY, cx - 4, 142, 12, '#475569');
        drawLimb(ctx, cx - 4, 142, cx - 4, 174, 11, '#475569');
        const shX = hipX + Math.sin(hinge) * 52, shY = hipY - Math.cos(hinge) * 52;
        drawLimb(ctx, hipX, hipY, shX, shY, 22, suitCol);
        drawJoint(ctx, shX + Math.sin(hinge) * 18, shY - Math.cos(hinge) * 18, 11, '#e2e8f0');
        drawLimb(ctx, shX, shY + 4, shX, shY + 56, 8, bodyCol);
        drawDumbbell(ctx, shX, shY + 56, 0, 0.85);
        drawArrow(ctx, cx + 68, isEcc ? 72 : 112, 0, isEcc ? 30 : -30, arrowColor);
        return;
      }

      if (type === 'lunge') {
        drawFloor(ctx, w, h, 178);
        const drop = p * 32, hipY = 104 + drop, shY = 56 + drop;
        drawGlow(ctx, cx + 18, hipY + 18, 22, 22, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx, hipY, cx + 38, hipY + 16, 12, '#475569');
        drawLimb(ctx, cx + 38, hipY + 16, cx + 40, 174, 11, '#475569');
        drawLimb(ctx, cx, hipY, cx - 28, 140 + drop * 0.85, 12, '#475569');
        drawLimb(ctx, cx - 28, 140 + drop * 0.85, cx - 48, 174, 10, '#475569');
        drawLimb(ctx, cx, shY, cx, hipY, 22, suitCol);
        drawJoint(ctx, cx, shY - 19, 11, '#e2e8f0');
        drawLimb(ctx, cx, shY + 6, cx + 6, hipY + 8, 8, bodyCol);
        drawDumbbell(ctx, cx + 6, hipY + 8, 0, 0.78);
        drawArrow(ctx, cx + 72, isEcc ? 64 : 102, 0, isEcc ? 30 : -30, arrowColor);
        return;
      }

      if (type === 'hip_thrust') {
        drawFloor(ctx, w, h, 170);
        const lift = (1 - p) * 26;
        const shX = cx - 58, shY = 158, hipX = cx - 2, hipY = 156 - lift, kneeX = cx + 38, kneeY = 128;
        drawGlow(ctx, hipX, hipY, 26, 20, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, hipX, hipY, kneeX, kneeY, 13, '#475569');
        drawLimb(ctx, kneeX, kneeY, cx + 60, 166, 11, '#475569');
        drawLimb(ctx, shX, shY, hipX, hipY, 20, suitCol);
        drawDumbbell(ctx, hipX - 2, hipY - 12, 0, 0.85);
        drawJoint(ctx, shX - 18, shY - 8, 11, '#e2e8f0');
        drawArrow(ctx, hipX + 66, isEcc ? 114 : 148, 0, isEcc ? 26 : -26, arrowColor);
        return;
      }

      if (type === 'bike') {
        drawFloor(ctx, w, h, 178);
        drawLimb(ctx, cx - 54, 172, cx + 54, 172, 6, '#475569');
        drawLimb(ctx, cx - 24, 112, cx - 10, 146, 6, '#64748b');
        drawLimb(ctx, cx + 38, 92, cx + 22, 166, 6, '#64748b');
        drawLimb(ctx, cx - 34, 112, cx - 12, 112, 7, '#94a3b8');
        drawLimb(ctx, cx + 26, 92, cx + 46, 92, 7, '#94a3b8');
        ctx.save(); ctx.strokeStyle = '#334155'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(cx - 10, 146, 22, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
        const ang = p * Math.PI * 2;
        const px = cx - 10 + Math.cos(ang) * 18, py = 146 + Math.sin(ang) * 18;
        drawGlow(ctx, cx - 8, 134, 28, 22, glowColor, 0.25 + pulse * 0.35);
        drawLimb(ctx, cx - 10, 146, px, py, 5, accentCol);
        drawLimb(ctx, cx - 20, 108, px, py, 10, '#475569');
        drawLimb(ctx, cx - 20, 108, cx + 10, 68, 18, suitCol);
        drawLimb(ctx, cx + 8, 72, cx + 34, 90, 8, bodyCol);
        drawJoint(ctx, cx + 16, 52, 11, '#e2e8f0');
        return;
      }

      if (type === 'lat_raise') {
        drawFloor(ctx, w, h, 178);
        drawLimb(ctx, cx - 10, 116, cx - 12, 174, 12, '#475569');
        drawLimb(ctx, cx + 10, 116, cx + 12, 174, 12, '#475569');
        drawGlow(ctx, cx - 22, 70, 16, 16, glowColor, 0.35 + pulse * 0.35);
        drawGlow(ctx, cx + 22, 70, 16, 16, glowColor, 0.35 + pulse * 0.35);
        drawLimb(ctx, cx, 68, cx, 116, 26, suitCol);
        drawJoint(ctx, cx, 46, 12, '#e2e8f0');
        const ang = (1 - p) * 1.45;
        const lx = cx - 16 - Math.sin(ang) * 44, ly = 72 + Math.cos(ang) * 44;
        const rx = cx + 16 + Math.sin(ang) * 44, ry = 72 + Math.cos(ang) * 44;
        drawLimb(ctx, cx - 16, 72, lx, ly, 8, bodyCol);
        drawLimb(ctx, cx + 16, 72, rx, ry, 8, bodyCol);
        drawDumbbell(ctx, lx, ly, 0, 0.72);
        drawDumbbell(ctx, rx, ry, 0, 0.72);
        drawArrow(ctx, cx + 68, isEcc ? 72 : 104, 0, isEcc ? 26 : -26, arrowColor);
        return;
      }

      if (type === 'plank') {
        drawFloor(ctx, w, h, 162);
        const breath = Math.sin(p * Math.PI * 2) * 2;
        drawGlow(ctx, cx, 122 + breath, 42, 16, glowColor, 0.35 + pulse * 0.4);
        drawLimb(ctx, cx - 58, 126 + breath, cx - 58, 156, 9, bodyCol);
        drawLimb(ctx, cx - 58, 156, cx - 32, 156, 8, bodyCol);
        drawLimb(ctx, cx - 58, 122 + breath, cx + 64, 134, 18, suitCol);
        drawLimb(ctx, cx + 64, 134, cx + 70, 158, 9, '#475569');
        drawJoint(ctx, cx - 76, 114 + breath, 11, '#e2e8f0');
      }
    }

    function ensureCanvasAnimation(ex) {
      if (animInstances[ex.id]) return animInstances[ex.id];
      const canvas = document.getElementById(`canvas-${ex.id}`);
      const phaseLabel = document.getElementById(`phase-label-${ex.id}`);
      const phaseBar = document.getElementById(`phase-bar-${ex.id}`);
      if (!canvas) return null;
      const ctx = canvas.getContext('2d');
      const instance = {
        paused: false, speed: 1, progress: 0, lastTs: performance.now(), rafId: null, visible: true,
        resize() {
          const rect = canvas.parentElement.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(260, Math.round(rect.width)), h = Math.max(190, Math.round(rect.height));
          canvas.width = w * dpr; canvas.height = h * dpr;
          canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          this.w = w; this.h = h;
        },
        loop(ts) {
          if (!this.visible) { this.rafId = null; return; }
          const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
          this.lastTs = ts;
          if (!this.paused) {
            const cycleDur = ex.animType === 'bike' ? 3.2 : 4.2;
            this.progress = (this.progress + (dt * this.speed) / cycleDur) % 1;
          }
          const cyc = evalCycle(this.progress, ex.animType);
          const pulse = 0.5 + 0.5 * Math.sin(ts * 0.008);
          drawExerciseFrame(ctx, this.w, this.h, ex.animType, cyc.p, pulse, cyc.isEcc);
          if (phaseLabel) { phaseLabel.textContent = cyc.label; phaseLabel.classList.toggle('ecc', cyc.isEcc); }
          if (phaseBar) { phaseBar.style.width = `${Math.round(cyc.bar * 100)}%`; phaseBar.style.background = cyc.isEcc ? '#f59e0b' : '#10b981'; }
          this.rafId = requestAnimationFrame(this.loop.bind(this));
        },
        start() { this.visible = true; this.resize(); this.lastTs = performance.now(); if (!this.rafId) this.rafId = requestAnimationFrame(this.loop.bind(this)); },
        stop() { this.visible = false; if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; } }
      };
      animInstances[ex.id] = instance;
      return instance;
    }

    function stopAllAnimations() {
      Object.keys(animInstances).forEach(k => { animInstances[k].stop(); delete animInstances[k]; });
    }

    function renderTabs() {
      dayTabsEl.innerHTML = WORKOUTS.map(w => `
        <button type="button" data-day="${w.id}" class="tab-btn ${w.id === state.activeDayId ? 'active' : ''}">
          <span class="tab-short">${w.shortLabel}</span>
          <span class="tab-sub">${w.subLabel}</span>
        </button>
      `).join('');
      document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          stopAllAnimations();
          state.activeDayId = btn.dataset.day;
          saveState();
          renderAll();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    function updateProgress(workout) {
      let done = 0;
      workout.exercises.forEach(ex => {
        if (isDone(ex)) done++;
      });
      const total = workout.exercises.length;
      workoutTitleEl.textContent = workout.title;
      progressTextEl.textContent = `${done} de ${total} concluídos`;
      progressBarEl.style.width = `${total > 0 ? Math.round((done / total) * 100) : 0}%`;
    }

    function renderExercises(workout) {
      exerciseListEl.innerHTML = workout.exercises.map((ex, idx) => {
        const exChecks = Array.from({ length: ex.sets }, (_, i) => Boolean((state.checks[ex.id] || [])[i]));
        const allDone = isDone(ex);
        const note = state.notes[ex.id] || { weight: '', reps: '' };
        const setsHtml = exChecks.map((checked, i) => `
          <button type="button" data-ex="${ex.id}" data-set="${i}" class="set-btn ${checked ? 'checked' : ''}">
            ${checked ? '✓ ' : ''}S${i + 1}
          </button>
        `).join('');
        const postureHtml = ex.posture.map(p => `<li class="${p.ok ? 'good' : 'bad'}">${p.text}</li>`).join('');

        return `
          <article class="ex-card ${allDone ? 'all-done' : ''}">
            <div class="ex-head">
              <div style="flex:1; min-width:0;">
                <div class="ex-meta">
                  <span class="ex-index">${idx + 1}</span>
                  <span class="ex-volume">${ex.minSets ? `${ex.minSets}–${ex.sets}` : ex.sets} ${ex.sets === 1 ? 'bloco' : 'séries'} • ${ex.reps}</span>
                </div>
                <h3 class="ex-name">${ex.name}</h3>
                <p class="ex-rest">Descanso: <strong>${ex.restLabel}</strong></p>
              </div>
              <button type="button" data-timer="${ex.timerSec}" data-label="${ex.name.split(' ')[0]}" class="btn-rest">⏱ ${ex.timerSec}s</button>
            </div>
            <div class="ex-tip"><strong>Dica:</strong> ${ex.tip}</div>
            <button type="button" data-toggle-anim="${ex.id}" class="btn-toggle-anim">
              <span>🎥 Ver movimento</span><span class="anim-arrow">▼</span>
            </button>
            <div id="anim-panel-${ex.id}" class="anim-panel">
              <div class="canvas-wrap">
                <canvas id="canvas-${ex.id}" class="motion-canvas"></canvas>
                <span class="muscle-tag">Alvo: ${ex.muscle}</span>
              </div>
              <div class="phase-box">
                <div class="phase-header">
                  <span id="phase-label-${ex.id}" class="phase-label">DESCIDA (3s)</span>
                  <span class="phase-tempo">${ex.tempo}</span>
                </div>
                <div class="phase-track"><div id="phase-bar-${ex.id}" class="phase-bar"></div></div>
              </div>
              <div class="anim-controls">
                <button type="button" data-pause-anim="${ex.id}" class="ctrl-btn">⏸ Pausar</button>
                <div class="speed-group">
                  <button type="button" data-speed-anim="${ex.id}" data-speed="0.5" class="speed-btn">0.5x Lento</button>
                  <button type="button" data-speed-anim="${ex.id}" data-speed="1" class="speed-btn active">1x Normal</button>
                </div>
              </div>
              <div class="posture-box">
                <div class="posture-title">Pontos-chave de postura</div>
                <ul class="posture-list">${postureHtml}</ul>
              </div>
              <a href="${ex.yt}" target="_blank" rel="noopener noreferrer" class="yt-link">▶ Ver vídeo real no YouTube</a>
            </div>
            <div class="sets-row">${setsHtml}</div>
            ${lastTimeHtml(ex, workout)}
            <div class="notes-grid">
              <label class="field-label">Carga (kg)
                <input type="number" step="0.5" inputmode="decimal" placeholder="Ex: 10" value="${esc(note.weight)}" data-ex="${ex.id}" data-field="weight" class="field-input note-input" />
              </label>
              <label class="field-label">Reps / Tempo
                <input type="text" placeholder="Ex: 10, 10, 9" value="${esc(note.reps)}" data-ex="${ex.id}" data-field="reps" class="field-input note-input" />
              </label>
            </div>
          </article>
        `;
      }).join('');

      document.querySelectorAll('.set-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.ex, setIdx = Number(btn.dataset.set);
          const ex = workout.exercises.find(e => e.id === exId);
          if (!state.checks[exId]) state.checks[exId] = Array(ex.sets).fill(false);
          state.checks[exId][setIdx] = !state.checks[exId][setIdx];
          recordSession(workout);
          if (state.checks[exId][setIdx] && state.autoRest && ex.sets > 1) startTimer(ex.timerSec, `Descanso (${ex.name.split(' ')[0]})`);
          btn.classList.toggle('checked', state.checks[exId][setIdx]);
          btn.textContent = `${state.checks[exId][setIdx] ? '✓ ' : ''}S${setIdx + 1}`;
          const card = btn.closest('.ex-card');
          if (card) card.classList.toggle('all-done', isDone(ex));
          updateProgress(workout);
        });
      });

      document.querySelectorAll('.note-input').forEach(input => {
        input.addEventListener('input', () => {
          const exId = input.dataset.ex;
          if (!state.notes[exId]) state.notes[exId] = { weight: '', reps: '' };
          state.notes[exId][input.dataset.field] = input.value;
          recordSession(workout);
        });
      });

      document.querySelectorAll('.btn-rest').forEach(btn => {
        btn.addEventListener('click', () => startTimer(Number(btn.dataset.timer), `Descanso (${btn.dataset.label})`));
      });

      document.querySelectorAll('.btn-toggle-anim').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.toggleAnim;
          const panel = document.getElementById(`anim-panel-${exId}`);
          const ex = workout.exercises.find(e => e.id === exId);
          if (!panel || !ex) return;
          const isOpen = panel.classList.toggle('open');
          btn.classList.toggle('open', isOpen);
          if (isOpen) { const inst = ensureCanvasAnimation(ex); if (inst) inst.start(); }
          else if (animInstances[exId]) animInstances[exId].stop();
        });
      });

      document.querySelectorAll('[data-pause-anim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const inst = animInstances[btn.dataset.pauseAnim];
          if (!inst) return;
          inst.paused = !inst.paused;
          btn.textContent = inst.paused ? '▶ Reproduzir' : '⏸ Pausar';
        });
      });

      document.querySelectorAll('[data-speed-anim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const inst = animInstances[btn.dataset.speedAnim];
          if (inst) inst.speed = Number(btn.dataset.speed);
          btn.parentElement.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    }

    function renderAll() {
      const workout = WORKOUTS.find(w => w.id === state.activeDayId) || WORKOUTS[0];
      renderTabs();
      updateProgress(workout);
      renderExercises(workout);
    }

    window.addEventListener('resize', () => { Object.values(animInstances).forEach(inst => { if (inst.visible) inst.resize(); }); });

    let timerTotal = 90, timerRemaining = 90, timerInterval = null, timerEnd = 0, audioCtx = null, wakeLock = null;
    const timerBadgeEl = document.getElementById('timerBadge');
    const timerStatusEl = document.getElementById('timerStatus');
    const timerSubEl = document.getElementById('timerSub');
    const timerToggleBtn = document.getElementById('timerToggleBtn');
    const timerResetBtn = document.getElementById('timerResetBtn');
    const timerDockEl = document.getElementById('timerDock');

    // O áudio precisa ser liberado por um toque para poder soar depois.
    function unlockAudio() {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC && !audioCtx) audioCtx = new AC();
        if (audioCtx && audioCtx.state !== 'running') audioCtx.resume().catch(() => {});
      } catch (e) {}
    }
    async function keepAwake() {
      try { if (navigator.wakeLock && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); if (!timerInterval) letSleep(); } } catch (e) {}
    }
    function letSleep() { if (wakeLock) wakeLock.release().catch(() => {}); }

    function playBeep() {
      try {
        if (!audioCtx) return;
        const ctx = audioCtx, now = ctx.currentTime;
        [0, 0.22].forEach(offset => {
          const osc = ctx.createOscillator(), gain = ctx.createGain();
          osc.type = 'sine'; osc.frequency.setValueAtTime(880, now + offset);
          gain.gain.setValueAtTime(0.001, now + offset);
          gain.gain.exponentialRampToValueAtTime(0.18, now + offset + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now + offset); osc.stop(now + offset + 0.18);
        });
      } catch (e) {}
    }

    function formatTime(sec) {
      if (sec >= 60) { const m = Math.floor(sec / 60), s = sec % 60; return s === 0 ? `${m}m` : `${m}:${String(s).padStart(2, '0')}`; }
      return `${sec}s`;
    }

    function updateTimerUI() {
      timerBadgeEl.textContent = formatTime(timerRemaining);
      if (timerInterval) { timerToggleBtn.textContent = 'Pausar'; timerToggleBtn.classList.add('running'); }
      else { timerToggleBtn.textContent = timerRemaining === 0 ? 'Reiniciar' : 'Iniciar'; timerToggleBtn.classList.remove('running'); }
    }

    function stopTimer() { if (timerInterval) { clearInterval(timerInterval); timerInterval = null; letSleep(); } updateTimerUI(); }

    function startTimer(seconds, label = 'Descansando...') {
      stopTimer(); timerDockEl.classList.remove('done');
      if (typeof seconds === 'number') { timerTotal = seconds; timerRemaining = seconds; }
      else if (timerRemaining <= 0) timerRemaining = timerTotal;
      timerStatusEl.textContent = label; timerSubEl.textContent = 'Em andamento';
      unlockAudio();
      timerEnd = Date.now() + timerRemaining * 1000;
      timerInterval = setInterval(tickTimer, 250);
      keepAwake();
      updateTimerUI();
    }

    // Conta pelo relógio: continua certo se a tela apagar ou o app ficar em segundo plano.
    function tickTimer() {
      if (!timerInterval) return;
      timerRemaining = Math.max(0, Math.ceil((timerEnd - Date.now()) / 1000));
      if (timerRemaining === 0) {
        stopTimer();
        timerStatusEl.textContent = 'Descanso finalizado!'; timerSubEl.textContent = 'Hora da próxima série';
        timerDockEl.classList.add('done'); playBeep();
        if (navigator.vibrate) navigator.vibrate([150, 80, 150]);
      }
      updateTimerUI();
    }

    timerToggleBtn.addEventListener('click', () => {
      if (timerInterval) { tickTimer(); if (!timerInterval) return; stopTimer(); timerStatusEl.textContent = 'Pausado'; timerSubEl.textContent = 'Toque em Iniciar para continuar'; }
      else startTimer();
    });
    timerResetBtn.addEventListener('click', () => {
      stopTimer(); timerDockEl.classList.remove('done'); timerRemaining = timerTotal;
      timerStatusEl.textContent = 'Cronômetro de descanso'; timerSubEl.textContent = 'Pronto para iniciar'; updateTimerUI();
    });
    document.querySelectorAll('.quick-btn').forEach(btn => {
      btn.addEventListener('click', () => startTimer(Number(btn.dataset.sec), `Descanso (${btn.dataset.sec}s)`));
    });

    const tipsModal = document.getElementById('tipsModal');
    const confirmModal = document.getElementById('confirmModal');
    document.getElementById('openTipsBtn').addEventListener('click', () => tipsModal.classList.add('open'));
    document.getElementById('closeTipsBtn').addEventListener('click', () => tipsModal.classList.remove('open'));
    document.getElementById('closeTipsBtnBottom').addEventListener('click', () => tipsModal.classList.remove('open'));
    tipsModal.addEventListener('click', e => { if (e.target === tipsModal) tipsModal.classList.remove('open'); });
    document.getElementById('resetDayBtn').addEventListener('click', () => confirmModal.classList.add('open'));
    document.getElementById('cancelResetBtn').addEventListener('click', () => confirmModal.classList.remove('open'));
    document.getElementById('confirmResetBtn').addEventListener('click', () => {
      const workout = WORKOUTS.find(w => w.id === state.activeDayId);
      if (workout) { workout.exercises.forEach(ex => { state.checks[ex.id] = Array(ex.sets).fill(false); }); recordSession(workout); delete state.sessions[workout.id]; saveState(); stopAllAnimations(); renderAll(); }
      confirmModal.classList.remove('open');
    });

    // Histórico e backup
    const histModal = document.getElementById('histModal');
    const autoRestEl = document.getElementById('autoRest');
    const backupMsg = document.getElementById('backupMsg');
    function renderHistory() {
      const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
      const week = state.history.filter(h => h.date >= dateKey(d)).length;
      document.getElementById('histWeek').textContent = `Esta semana: ${week} de 6 treinos`;
      document.getElementById('histList').innerHTML = state.history.slice(0, 30).map(h => {
        const w = WORKOUTS.find(x => x.id === h.dayId);
        const sets = Object.values(h.items).reduce((t, i) => t + i.sets, 0);
        return `<div class="hist-item"><span>${brDate(h.date)} • ${w.subLabel}</span><strong>${sets} ${sets === 1 ? 'série' : 'séries'}</strong></div>`;
      }).join('') || '<p>Marque a primeira série e o treino aparece aqui.</p>';
      autoRestEl.checked = state.autoRest;
    }
    document.getElementById('openHistBtn').addEventListener('click', () => { backupMsg.textContent = ''; renderHistory(); histModal.classList.add('open'); });
    document.getElementById('closeHistBtn').addEventListener('click', () => histModal.classList.remove('open'));
    histModal.addEventListener('click', e => { if (e.target === histModal) histModal.classList.remove('open'); });
    autoRestEl.addEventListener('change', () => { state.autoRest = autoRestEl.checked; saveState(); });
    document.getElementById('exportBtn').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }));
      a.download = `meu-treino-${dateKey()}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      backupMsg.textContent = 'Cópia gerada. Confira nos downloads.';
    });
    const importFile = document.getElementById('importFile');
    document.getElementById('importBtn').addEventListener('click', () => importFile.click());
    importFile.addEventListener('change', async () => {
      const f = importFile.files[0]; importFile.value = '';
      if (!f) return;
      try {
        const raw = JSON.parse(await f.text());
        if (!isObj(raw) || !Array.isArray(raw.history)) throw new Error('formato');
        try { localStorage.setItem(STORAGE_KEY + '_antes', JSON.stringify(state)); } catch (e) {}
        state = cleanState(raw); rollover(); saveState(); stopAllAnimations(); renderAll(); renderHistory();
        backupMsg.textContent = 'Cópia restaurada.';
      } catch (e) { backupMsg.textContent = 'Este arquivo não é uma cópia do Meu Treino. Nada foi alterado.'; }
    });

    function openToday() { const id = WEEKDAY[new Date().getDay()]; if (id) state.activeDayId = id; }
    let shownDate = dateKey();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      tickTimer();
      if (timerInterval) keepAwake();
      const changed = rollover();
      if (changed || (shownDate !== dateKey() && !Object.keys(state.sessions).length)) { openToday(); stopAllAnimations(); renderAll(); }
      shownDate = dateKey();
    });

    rollover();
    if (!Object.values(state.sessions).some(x => Date.now() - x.last < IDLE_MS)) openToday();
    renderAll();
    updateTimerUI();
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
