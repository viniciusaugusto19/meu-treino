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
    const progressSegsEl = document.getElementById('progressSegs');
    const exerciseListEl = document.getElementById('exerciseList');

    function smoothStep(t) { return t * t * (3 - 2 * t); }
    function evalCycle(u, mode) {
      if (mode === 'plank') return { p: 0.5 + 0.5 * Math.sin(u * Math.PI * 2), label: 'Isometria', isEcc: false, bar: u };
      if (mode === 'bike') {
        const fast = u < 0.45;
        return { p: u, label: fast ? 'Ritmo firme (30s)' : 'Ritmo leve (60s)', isEcc: !fast, bar: u };
      }
      if (u < 0.52) return { p: smoothStep(u / 0.52), label: 'Descida (3s)', isEcc: true, bar: u / 0.52 };
      if (u < 0.64) return { p: 1, label: 'Pausa', isEcc: true, bar: 1 };
      return { p: smoothStep(1 - (u - 0.64) / 0.36), label: 'Subida (1s)', isEcc: false, bar: (u - 0.64) / 0.36 };
    }

    // ---------- Figuras ----------
    // Bonecos articulados com ossos de tamanho fixo, desenhados num quadro virtual de 320 x 230.
    const VW = 320, VH = 230, G = 204, UA = 26, FA = 24, TH = 38, SK = 38;
    const INK = { near: '#d2d2cf', far: '#adada9', edge: '#48484a', pad: '#2e2e30', frame: '#9a9b9e', floor: '#bdbcb6', mat: '#9fb3bf', shorts: '#3a3a3c', shortsFar: '#2b2b2d' };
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
    function edge(ctx) { ctx.strokeStyle = INK.edge; ctx.lineWidth = 1.4; ctx.stroke(); }
    function bone(ctx, a, b, r1, r2, color, outlined = true) {
      const ang = Math.atan2(b.y - a.y, b.x - a.x), nx = Math.sin(ang), ny = -Math.cos(ang);
      ctx.fillStyle = color; ctx.beginPath();
      ctx.moveTo(a.x + nx * r1, a.y + ny * r1); ctx.lineTo(b.x + nx * r2, b.y + ny * r2);
      ctx.arc(b.x, b.y, r2, ang - Math.PI / 2, ang + Math.PI / 2);
      ctx.lineTo(a.x - nx * r1, a.y - ny * r1);
      ctx.arc(a.x, a.y, r1, ang + Math.PI / 2, ang + Math.PI * 1.5);
      ctx.closePath(); ctx.fill(); if (outlined) edge(ctx);
    }
    function dot(ctx, c, r, color, outlined = true) {
      ctx.fillStyle = color; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill(); if (outlined) edge(ctx);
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

    // Membro com volume de músculo: f e k engrossam cada lado no meio do segmento.
    function limb(ctx, a, b, r1, r2, color, red, f = 0, k = 0, outlined = true) {
      const ang = Math.atan2(b.y - a.y, b.x - a.x), nx = Math.sin(ang), ny = -Math.cos(ang);
      const mx = lerp(a.x, b.x, 0.42), my = lerp(a.y, b.y, 0.42), rm = (r1 + r2) / 2;
      ctx.beginPath(); ctx.moveTo(a.x + nx * r1, a.y + ny * r1);
      ctx.quadraticCurveTo(mx + nx * (rm + f * 2), my + ny * (rm + f * 2), b.x + nx * r2, b.y + ny * r2);
      ctx.arc(b.x, b.y, r2, ang - Math.PI / 2, ang + Math.PI / 2);
      ctx.quadraticCurveTo(mx - nx * (rm + k * 2), my - ny * (rm + k * 2), a.x - nx * r1, a.y - ny * r1);
      ctx.arc(a.x, a.y, r1, ang + Math.PI / 2, ang + Math.PI * 1.5);
      ctx.closePath(); ctx.fillStyle = color; ctx.fill(); if (red) { ctx.fillStyle = red; ctx.fill(); } if (outlined) edge(ctx);
    }
    function ball(ctx, c, r, color, red) { dot(ctx, c, r, color, false); if (red) dot(ctx, c, r, red, false); ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); edge(ctx); }
    function blob(ctx, x, y, ra, rb, rot, color) { ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, ra, rb, rot, 0, Math.PI * 2); ctx.fill(); }
    function crease(ctx, pts) {
      ctx.strokeStyle = 'rgba(72,72,74,0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(pts[0], pts[1]);
      if (pts.length === 4) ctx.lineTo(pts[2], pts[3]); else ctx.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]);
      ctx.stroke();
    }

    // Boneco de perfil. j: head, sh, hip, face [x, y], armN/armF { el, hand }, legN/legF { knee, ank, toe }
    function drawSide(ctx, j, red, on = {}) {
      const f = j.face || [1, 0];
      const seg = (a, b, r1, r2, col, hl, fr, bk, outlined) => {
        const ang = Math.atan2(b.y - a.y, b.x - a.x), front = Math.sin(ang) * f[0] - Math.cos(ang) * f[1] >= 0;
        limb(ctx, a, b, r1, r2, col, hl, front ? fr : bk, front ? bk : fr, outlined);
      };
      const arm = (s, col) => {
        if (!s) return;
        seg(j.sh, s.el, 5.8, 4.8, col, on.arm && red, 2.2, 2.2);
        seg(s.el, s.hand, 4.6, 3.4, col, null, 1.2, 1.2); ball(ctx, s.hand, 3.9, col);
        ball(ctx, j.sh, 7, col, on.delt && red);
      };
      const leg = (s, col, shorts) => {
        if (!s) return;
        bone(ctx, s.ank, s.toe || P(s.ank.x + 12, s.ank.y + 3), 4.2, 3.2, col);
        seg(s.knee, s.ank, 6, 4, col, null, 0.5, 3);
        seg(j.hip, s.knee, 8.6, 6.4, col, on.thigh && red, 2.6, 1.8);
        seg(j.hip, mix(j.hip, s.knee, 0.42), 9.4, 8.4, shorts, null, 1, 0.6, false);
      };
      arm(j.armF, INK.far); if (j.farGear) j.farGear(); leg(j.legF, INK.far, INK.shortsFar);
      seg(j.sh, j.head, 5, 5, INK.near, null, 0, 0);
      seg(j.sh, j.hip, 11, 9.5, INK.near, null, 2, 1);
      const len = Math.hypot(j.hip.x - j.sh.x, j.hip.y - j.sh.y), ux = (j.hip.x - j.sh.x) / len, uy = (j.hip.y - j.sh.y) / len;
      let nx = -uy, ny = ux; if (nx * f[0] + ny * f[1] < 0) { nx = -nx; ny = -ny; }
      const rot = Math.atan2(uy, ux), at = (along, across) => [j.sh.x + ux * along + nx * across, j.sh.y + uy * along + ny * across];
      ball(ctx, j.head, 10, INK.near);
      if (on.chest) blob(ctx, ...at(10, 6), 11, 5.5, rot, red);
      if (on.back) blob(ctx, ...at(18, -5), 16, 5.5, rot, red);
      if (on.abs) blob(ctx, ...at(34, 5.5), 11, 4.5, rot, red);
      dot(ctx, j.hip, 10.2, INK.shorts, false); seg(j.hip, mix(j.hip, j.sh, 0.17), 10, 10.4, INK.shorts, null, 0, 0, false);
      leg(j.legN, INK.near, INK.shorts);
      if (on.glute) blob(ctx, ...at(len + 1, -4), 7, 6.5, rot, red);
      arm(j.armN, INK.near);
    }

    // Boneco de frente ou de costas. j: sy (ombros), hy (quadril), handL/R, footL/R, bend [x, y], back
    function drawFront(ctx, cx, j, red, on = {}) {
      const b = j.bend || [1, 0.5], sy = j.sy, hy = j.hy;
      [-1, 1].forEach(s => {
        const hip = P(cx + s * 9.5, hy), ft = s < 0 ? j.footL : j.footR, knee = P((hip.x + ft.x) / 2 + s * 1.5, (hip.y + ft.y) / 2);
        bone(ctx, ft, P(ft.x + s * 3, ft.y + 3), 4.6, 4.2, INK.near);
        limb(ctx, knee, ft, 6, 4.2, INK.near, null, s < 0 ? 2.4 : 0.4, s < 0 ? 0.4 : 2.4);
        limb(ctx, hip, knee, 8.8, 6.4, INK.near, null, s < 0 ? 2.4 : 0.8, s < 0 ? 0.8 : 2.4);
      });
      ctx.beginPath(); ctx.moveTo(cx - 7, sy - 10);
      ctx.quadraticCurveTo(cx - 14, sy - 5, cx - 25, sy - 2); ctx.quadraticCurveTo(cx - 28, sy + 16, cx - 19, sy + 27);
      ctx.quadraticCurveTo(cx - 13, sy + 38, cx - 15, hy - 3); ctx.lineTo(cx + 15, hy - 3);
      ctx.quadraticCurveTo(cx + 13, sy + 38, cx + 19, sy + 27); ctx.quadraticCurveTo(cx + 28, sy + 16, cx + 25, sy - 2);
      ctx.quadraticCurveTo(cx + 14, sy - 5, cx + 7, sy - 10); ctx.closePath(); ctx.fillStyle = INK.near; ctx.fill(); edge(ctx);
      if (on.lats) [-1, 1].forEach(s => blob(ctx, cx + s * 14, sy + 17, 7.5, 15, -s * 0.25, red));
      if (j.back) {
        crease(ctx, [cx, sy - 4, cx, hy - 6]);
        [-1, 1].forEach(s => crease(ctx, [cx + s * 5, sy + 2, cx + s * 14, sy + 8, cx + s * 9, sy + 20]));
      } else {
        [-1, 1].forEach(s => crease(ctx, [cx + s * 2, sy + 14, cx + s * 12, sy + 18, cx + s * 21, sy + 9]));
        crease(ctx, [cx, sy + 4, cx, hy - 8]);
        [22, 30].forEach(y => crease(ctx, [cx - 8, sy + y, cx + 8, sy + y]));
      }
      ctx.beginPath(); ctx.moveTo(cx - 16, hy - 7); ctx.lineTo(cx + 16, hy - 7); ctx.lineTo(cx + 20, hy + 22); ctx.lineTo(cx + 2, hy + 24);
      ctx.lineTo(cx, hy + 12); ctx.lineTo(cx - 2, hy + 24); ctx.lineTo(cx - 20, hy + 22); ctx.closePath(); ctx.fillStyle = INK.shorts; ctx.fill(); edge(ctx);
      limb(ctx, P(cx, sy - 6), P(cx, sy - 15), 5.5, 5.5, INK.near);
      ctx.beginPath(); ctx.ellipse(cx, sy - 24, 9.5, 11, 0, 0, Math.PI * 2); ctx.fillStyle = INK.near; ctx.fill(); edge(ctx);
      [-1, 1].forEach(s => {
        const sh = P(cx + s * 22, sy + 3), hand = s < 0 ? j.handL : j.handR, el = ik(sh, hand, UA, FA, s * b[0], b[1]);
        limb(ctx, sh, el, 6, 4.8, INK.near, on.arm && red, 2.2, 2.2);
        limb(ctx, el, hand, 4.8, 3.5, INK.near, null, 1.2, 1.2); ball(ctx, hand, 4, INK.near);
        ball(ctx, sh, 8, INK.near, on.delt && red);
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
        drawSide(ctx, L, hl, { arm: 1 }); plate(ctx, L.armN.hand, 6.5);
        const el2 = P(R.sh.x + 6, R.sh.y - 25), t2 = p * 2.1;
        R.armN = { el: el2, hand: P(el2.x - Math.sin(t2) * FA, el2.y - Math.cos(t2) * FA) };
        drawSide(ctx, R, hl, { arm: 1 }); plate(ctx, R.armN.hand, 6.5);
        ctx.fillStyle = '#5c5e62'; ctx.font = '600 11px system-ui, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Rosca direta', 98, 13); ctx.fillText('Tríceps francês', 228, 13);
        return null;
      },
      bench_flat(ctx, p, hl) {
        mat(ctx, 62, 224);
        const sh = P(100, G - 13), hip = P(150, G - 12), ank = P(203, G - 7);
        const hand = P(lerp(103, 111, p), lerp(G - 62, G - 36, p)), el = mix(P(102, G - 38), P(111, G - 10), p), far = q => P(q.x + 7, q.y - 2);
        drawSide(ctx, { sh, hip, head: P(83, G - 14), face: [0, -1], legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank },
          armF: { el: far(el), hand: far(hand) }, farGear: () => plate(ctx, far(hand), 8), armN: { el, hand } }, hl, { chest: 1, arm: 1 });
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
          armF: { el: far(el), hand: far(hand) }, farGear: () => plate(ctx, far(hand), 8), armN: { el, hand } }, hl, { chest: 1, arm: 1 });
        plate(ctx, hand, 8.5);
        return P(176, G - 112);
      },
      bent_row(ctx, p, hl) {
        const ank = P(146, G - 5), hip = P(132, G - 72), sh = P(178, G - 92);
        const hand = mix(P(163, G - 72), P(179, G - 44), p), fh = P(hand.x + 6, hand.y - 1);
        drawSide(ctx, { sh, hip, head: P(194, G - 100), face: [0, 1], legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank },
          armF: { el: ik(sh, fh, UA, FA, -1, -0.4), hand: fh }, farGear: () => dumbbell(ctx, fh, 0, 0.85), armN: { el: ik(sh, hand, UA, FA, -1, -0.4), hand } }, hl, { back: 1, arm: 1 });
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
          legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank }, armN: { el: ik(sh, hand, UA, FA, -1, -0.5), hand } }, hl, { back: 1, arm: 1 });
        dumbbell(ctx, hand, 0, 0.9);
        return P(236, G - 56);
      },
      goblet_squat(ctx, p, hl) {
        const ank = P(162, G - 5), hip = P(lerp(158, 134, p), lerp(G - 80, G - 42, p)), lean = 0.06 + p * 0.42;
        const sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), hand = P(sh.x + 15, sh.y + 17);
        drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.5) * 17, sh.y - Math.cos(lean * 0.5) * 17),
          legN: { knee: ik(hip, ank, TH, SK, 1, -0.2), ank }, armN: { el: ik(sh, hand, UA, FA, -0.2, 1), hand } }, hl, { thigh: 1, glute: 1 });
        dumbbell(ctx, P(hand.x + 2, hand.y - 3), Math.PI / 2, 0.9);
        return P(226, G - 92);
      },
      rdl(ctx, p, hl) {
        const ank = P(150, G - 5), hip = P(lerp(150, 130, p), lerp(G - 80, G - 77, p)), lean = 0.05 + p * 1.15;
        const sh = P(hip.x + Math.sin(lean) * 50, hip.y - Math.cos(lean) * 50), hand = P(sh.x + 1 - 6 * p, sh.y + 48);
        drawSide(ctx, { sh, hip, head: P(sh.x + Math.sin(lean * 0.9) * 17, sh.y - Math.cos(lean * 0.9) * 17),
          legN: { knee: ik(hip, ank, TH, SK, 1, 0), ank }, armN: { el: ik(sh, hand, UA, FA, -1, 0), hand } }, hl, { thigh: 1, glute: 1 });
        dumbbell(ctx, hand, 0, 0.9);
        return P(232, G - 84);
      },
      lunge(ctx, p, hl) {
        const hip = P(146, lerp(G - 73, G - 46, p)), sh = P(147, hip.y - 50), fa = P(175, G - 5), ba = P(104, G - 13), hand = P(sh.x, sh.y + 49);
        drawSide(ctx, { sh, hip, head: P(149, sh.y - 17), legF: { knee: ik(hip, ba, TH, SK, 0.4, 1), ank: ba, toe: P(ba.x + 6, G - 3) },
          legN: { knee: ik(hip, fa, TH, SK, 1, -0.3), ank: fa }, armN: { el: P(sh.x - 1, sh.y + UA), hand } }, hl, { thigh: 1, glute: 1 });
        dumbbell(ctx, hand, 0, 0.85);
        return P(226, G - 92);
      },
      hip_thrust(ctx, p, hl) {
        mat(ctx, 66, 222);
        const hip = P(lerp(147, 149, p), lerp(G - 42, G - 12, p)), dy = G - 12 - hip.y, sh = P(hip.x - Math.sqrt(2500 - dy * dy), G - 12);
        const ank = P(197, G - 7), hand = P(hip.x - 5, hip.y - 13);
        drawSide(ctx, { sh, hip, head: P(sh.x - 17, G - 13), face: [0, -1], legN: { knee: ik(hip, ank, TH, SK, 0, -1), ank },
          armN: { el: ik(sh, hand, UA, FA, 0, -1), hand } }, hl, { glute: 1, thigh: 1 });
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
          legN: leg(1), armN: { el: ik(sh, hand, UA, FA, 0, 1), hand } }, hl, { thigh: 1 });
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

    function ensureCanvasAnimation(ex) {
      if (animInstances[ex.id]) return animInstances[ex.id];
      const canvas = document.getElementById(`canvas-${ex.id}`);
      const phaseLabel = document.getElementById(`phase-label-${ex.id}`);
      const phaseBar = document.getElementById(`phase-bar-${ex.id}`);
      if (!canvas) return null;
      const ctx = canvas.getContext('2d');
      const instance = {
        paused: false, speed: 1, progress: 0, lastTs: performance.now(), rafId: null, visible: false,
        resize(height) {
          const rect = canvas.parentElement.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const w = Math.max(1, Math.round(rect.width)), h = Math.max(1, Math.round(height || rect.height) - 32);   // a faixa de baixo fica para as etiquetas
          canvas.width = w * dpr; canvas.height = h * dpr;
          canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          this.w = w; this.h = h;
        },
        // Pose parada, mostrada enquanto a animação está fechada.
        still(height) { this.resize(height); drawExerciseFrame(ctx, this.w, this.h, ex.animType, START[ex.animType] ?? 1, 0.6, false, !SINGLE[ex.animType]); },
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
          if (phaseBar) { phaseBar.style.width = `${Math.round(cyc.bar * 100)}%`; phaseBar.style.background = cyc.isEcc ? '#f2b632' : '#2fbf71'; }
          this.rafId = requestAnimationFrame(this.loop.bind(this));
        },
        start(height) { this.visible = true; this.resize(height); this.lastTs = performance.now(); if (!this.rafId) this.rafId = requestAnimationFrame(this.loop.bind(this)); },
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
          <span class="tab-short">${w.shortLabel}${w.id === WEEKDAY[new Date().getDay()] ? '<i class="today-dot" title="Treino de hoje"></i>' : ''}</span>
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
      workoutTitleEl.textContent = workout.subLabel;
      progressTextEl.textContent = `${done} de ${total} exercícios`;
      progressSegsEl.innerHTML = workout.exercises.map(ex => `<i class="${isDone(ex) ? 'on' : doneSets(ex) ? 'part' : ''}"></i>`).join('');
    }

    function renderExercises(workout) {
      stopAllAnimations();
      exerciseListEl.innerHTML = workout.exercises.map((ex, idx) => {
        const exChecks = Array.from({ length: ex.sets }, (_, i) => Boolean((state.checks[ex.id] || [])[i]));
        const allDone = isDone(ex);
        const note = state.notes[ex.id] || { weight: '', reps: '' };
        const setsHtml = exChecks.map((checked, i) => `
          <button type="button" data-ex="${ex.id}" data-set="${i}" class="set-btn ${checked ? 'checked' : ''}" aria-pressed="${checked}" aria-label="Série ${i + 1}">
            ${i + 1}
          </button>
        `).join('');
        const postureHtml = ex.posture.map(p => `<li class="${p.ok ? 'good' : 'bad'}">${p.text}</li>`).join('');

        const nSets = ex.minSets ? `${ex.minSets}–${ex.sets}` : ex.sets;
        const volume = ex.sets === 1 ? `<b>${ex.reps}</b>` : `<b>${nSets} séries × ${ex.reps}</b>, descanso de ${ex.restLabel}`;
        return `
          <article class="ex-card ${allDone ? 'all-done' : ''}">
            <button type="button" class="figure" data-toggle-anim="${ex.id}" aria-expanded="false" aria-label="Ver o movimento de ${esc(ex.name)}">
              <canvas id="canvas-${ex.id}" class="motion-canvas"></canvas>
              <span class="muscle-tag">${ex.muscle}</span>
              <span class="play-tag">Ver movimento</span>
            </button>
            <div id="anim-panel-${ex.id}" class="anim-panel">
              <span id="phase-label-${ex.id}" class="phase-label">Descida (3s)</span>
              <div class="phase-track"><div id="phase-bar-${ex.id}" class="phase-bar"></div></div>
              <div class="anim-controls">
                <button type="button" data-pause-anim="${ex.id}" class="ctrl-btn">Pausar</button>
                <div class="speed-group">
                  <button type="button" data-speed-anim="${ex.id}" data-speed="0.5" class="speed-btn">Lento</button>
                  <button type="button" data-speed-anim="${ex.id}" data-speed="1" class="speed-btn active">Normal</button>
                </div>
              </div>
              <ul class="posture-list">${postureHtml}</ul>
              <a href="${ex.yt}" target="_blank" rel="noopener noreferrer" class="yt-link">Ver vídeo no YouTube</a>
            </div>
            <div class="ex-body">
              <p class="ex-volume">${volume}</p>
              <h3 class="ex-name">${ex.name}</h3>
              <p class="ex-tip">${ex.tip}</p>
              <div class="sets-row">
                ${setsHtml}
                ${ex.sets > 1 ? `<button type="button" data-timer="${ex.timerSec}" data-label="${ex.name.split(' ')[0]}" class="btn-rest">Descansar ${ex.timerSec}s</button>` : ''}
              </div>
              ${lastTimeHtml(ex, workout)}
              <div class="notes-grid">
                <label class="field-label">Carga (kg)
                  <input type="number" step="0.5" inputmode="decimal" placeholder="10" value="${esc(note.weight)}" data-ex="${ex.id}" data-field="weight" class="field-input note-input" />
                </label>
                <label class="field-label">Reps por série
                  <input type="text" placeholder="10, 10, 9" value="${esc(note.reps)}" data-ex="${ex.id}" data-field="reps" class="field-input note-input" />
                </label>
              </div>
            </div>
          </article>
        `;
      }).join('');
      workout.exercises.forEach(ex => { const inst = ensureCanvasAnimation(ex); if (inst) inst.still(); });

      document.querySelectorAll('.set-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.ex, setIdx = Number(btn.dataset.set);
          const ex = workout.exercises.find(e => e.id === exId);
          if (!state.checks[exId]) state.checks[exId] = Array(ex.sets).fill(false);
          state.checks[exId][setIdx] = !state.checks[exId][setIdx];
          recordSession(workout);
          if (state.checks[exId][setIdx] && state.autoRest && ex.sets > 1) startTimer(ex.timerSec, `Descanso (${ex.name.split(' ')[0]})`);
          btn.classList.toggle('checked', state.checks[exId][setIdx]);
          btn.setAttribute('aria-pressed', state.checks[exId][setIdx]);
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

      document.querySelectorAll('[data-toggle-anim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.toggleAnim, inst = animInstances[exId];
          const panel = document.getElementById(`anim-panel-${exId}`);
          if (!panel || !inst) return;
          const isOpen = panel.classList.toggle('open');
          btn.classList.toggle('open', isOpen);
          btn.setAttribute('aria-expanded', isOpen);
          btn.querySelector('.play-tag').textContent = isOpen ? 'Fechar' : 'Ver movimento';
          if (isOpen) inst.start(272);
          else { inst.stop(); inst.still(202); }
        });
      });

      document.querySelectorAll('[data-pause-anim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const inst = animInstances[btn.dataset.pauseAnim];
          if (!inst) return;
          inst.paused = !inst.paused;
          btn.textContent = inst.paused ? 'Reproduzir' : 'Pausar';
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

    window.addEventListener('resize', () => { Object.values(animInstances).forEach(inst => { if (inst.visible) inst.resize(); else inst.still(); }); });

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
        timerStatusEl.textContent = 'Fim do descanso'; timerSubEl.textContent = 'Hora da próxima série';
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
      timerStatusEl.textContent = 'Descanso'; timerSubEl.textContent = 'Pronto para iniciar'; updateTimerUI();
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
