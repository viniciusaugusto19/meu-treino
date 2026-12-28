    const WORKOUTS = [
      {
        id: 'supA', shortLabel: 'Segunda', subLabel: 'Superior A', title: 'Superior A — Segunda',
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
            id: 'infA_6', name: 'Panturrilha em pé com halteres',
            sets: 3, top: 20, minSets: 2, reps: '12–20 reps', restLabel: '45–60s', timerSec: 60,
            tip: 'Ponta dos pés num degrau firme; desça o calcanhar até alongar e suba o máximo que der. Se precisar de equilíbrio, use um halter só e apoie a outra mão na parede.',
            muscle: 'Panturrilha', tempo: 'SUBIDA (1s) • PAUSA (1s) • DESCIDA (3s)', animType: 'calf_raise',
            posture: [
              { ok: true, text: 'Joelhos quase retos, sem travar' },
              { ok: true, text: 'Segure 1 segundo no alto, na ponta dos pés' },
              { ok: false, text: 'Não quique no fundo do movimento' }
            ],
            yt: 'https://www.youtube.com/results?search_query=panturrilha+em+pe+com+halteres+no+degrau+execucao+correta'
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
        id: 'supB', shortLabel: 'Quinta', subLabel: 'Superior B', title: 'Superior B — Quinta',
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
    // Mudanças feitas pelo treinador com IA. O treino original fica em BASE e nunca é alterado.
    const BASE = Object.fromEntries(WORKOUTS.map(w => [w.id, w.exercises.slice()]));
    MODES.halter.days = Object.fromEntries(Object.entries(BASE).map(([day, list]) => [day, list.map(ex => ({ id: ex.id }))]));
    let levels = {};   // nível atual de cada trilha, usado por toExercise
    const BASE_EX = Object.fromEntries(Object.values(BASE).flat().map(ex => [ex.id, ex]));
    const UNITS = { reps: ' reps', lado: ' reps/lado', seg: 's', min: ' min' };
    const MAX_EX = 8;
    const between = (v, lo, hi) => { const n = Math.round(Number(v)); return n >= lo && n <= hi ? n : null; };
    // Guarda só campos conhecidos. ref aponta para um exercício do treino original.
    function cleanEntry(e) {
      if (!isObj(e) || !/^[a-zA-Z0-9_]{1,60}$/.test(e.id)) return null;
      const s = (v, n) => String(v == null ? '' : v).trim().slice(0, n), out = { id: e.id };
      const sets = between(e.sets, 1, 6), min = between(e.min, 1, 180), max = between(e.max, 1, 180), rest = between(e.rest, 15, 300);
      if (sets) out.sets = sets;
      if (min && max && max >= min && Object.hasOwn(UNITS, e.unit)) Object.assign(out, { min, max, unit: e.unit });
      if (rest) out.rest = rest;
      if (Object.hasOwn(TRACKS, e.id.replace(/^cal_/, '')) && e.id.startsWith('cal_')) return { id: e.id, ...(sets && { sets }), ...(rest && { rest }) };
      if (Object.hasOwn(BASE_EX, e.id)) return out;
      if (Object.hasOwn(BASE_EX, e.ref || '')) return { ...out, ref: e.ref };
      if (!s(e.name, 80) || !out.sets || !out.min) return null;
      return { rest: 90, ...out, name: s(e.name, 80), tip: s(e.tip, 240), muscle: s(e.muscle, 60), anim: Object.hasOwn(SCENES, e.anim) ? e.anim : '',
        posture: (Array.isArray(e.posture) ? e.posture : []).filter(isObj).slice(0, 4).map(q => ({ ok: Boolean(q.ok), text: s(q.text, 120) })) };
    }
    function cleanPlan(raw) {
      const plan = {};
      if (isObj(raw)) Object.keys(BASE).forEach(day => {
        if (!Array.isArray(raw[day])) return;
        const seen = new Set(), list = raw[day].map(cleanEntry).filter(e => e && !seen.has(e.id) && seen.add(e.id)).slice(0, MAX_EX);
        if (list.length) plan[day] = list;
      });
      return plan;
    }
    function toExercise(e, day) {
      if (e.id.startsWith('cal_')) return trackExercise(e, day, levels[e.id.slice(4)]);
      const base = BASE_EX[e.id] || BASE_EX[e.ref];
      const ex = base ? { ...base, id: e.id } : { id: e.id, name: e.name, tip: e.tip, muscle: e.muscle, animType: e.anim, posture: e.posture,
        yt: `https://www.youtube.com/results?search_query=${encodeURIComponent(e.name + ' execução correta')}` };
      if (e.sets && e.sets !== ex.sets) { ex.sets = e.sets; delete ex.minSets; }
      if (e.min) { ex.reps = `${e.min === e.max ? e.min : `${e.min}–${e.max}`}${UNITS[e.unit]}`; delete ex.top; if (e.unit === 'reps' || e.unit === 'lado') ex.top = e.max; }
      if (e.rest) { ex.timerSec = e.rest; ex.restLabel = `${e.rest}s`; }
      return ex;
    }
    const entriesOf = (st, day) => st.plan[day] || MODES[st.mode].days[day];
    function applyPlan(st) { levels = st.levels; WORKOUTS.forEach(w => { w.exercises = entriesOf(st, w.id).map(e => toExercise(e, w.id)); }); }
    const WEEKDAY = { 1: 'supA', 2: 'infA', 4: 'supB', 5: 'infA' };
    const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
    // Treino de hoje ou, em dia de descanso, o próximo.
    function nextWorkout() {
      const d = new Date().getDay();
      for (let i = 0; i < 7; i++) { const day = (d + i) % 7; if (WEEKDAY[day]) return { id: WEEKDAY[day], day, rest: i > 0 }; }
    }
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
      const out = { activeDayId: 'supA', checks: {}, notes: {}, sessions: {}, history: [], autoRest: true, food: {}, goal: 120, goalK: 0, weights: {}, mode: 'halter', plan: {}, planBefore: null, otherPlans: {}, levels: {}, nextLevels: {}, tested: false };
      if (isObj(raw)) {
        if (Object.hasOwn(MODES, raw.mode || '')) out.mode = raw.mode;
        out.plan = cleanPlan(raw.plan);
        if (isObj(raw.otherPlans)) Object.keys(MODES).forEach(m => { const other = cleanPlan(raw.otherPlans[m]); if (Object.keys(other).length) out.otherPlans[m] = other; });
        out.tested = raw.tested === true;
        ['levels', 'nextLevels'].forEach(k => { if (isObj(raw[k])) TRACK_IDS.forEach(t => { const n = raw[k][t]; if (Number.isInteger(n) && n >= 0 && n < TRACKS[t].levels.length) out[k][t] = n; }); });
      }
      applyPlan(out);
      if (!isObj(raw)) return out;
      if (isObj(raw.planBefore)) out.planBefore = cleanPlan(raw.planBefore);
      const day = id => WORKOUTS.some(w => w.id === id);
      const txt = v => String(v == null ? '' : v).slice(0, 60);
      if (day(raw.activeDayId)) out.activeDayId = raw.activeDayId;
      if (raw.autoRest === false) out.autoRest = false;
      if (Number(raw.goal) >= 40 && Number(raw.goal) <= 300) out.goal = Math.round(Number(raw.goal));
      if (Number(raw.goalK) >= 1500 && Number(raw.goalK) <= 6000) out.goalK = Math.round(Number(raw.goalK));
      if (isObj(raw.weights)) Object.keys(raw.weights).filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-400).forEach(k => {
        const v = Number(raw.weights[k]);
        if (v >= 35 && v <= 250) out.weights[k] = Math.round(v * 10) / 10;
      });
      if (isObj(raw.food)) Object.keys(raw.food).filter(k => /^\d{4}-\d\d-\d\d$/.test(k)).sort().slice(-120).forEach(k => {
        if (!Array.isArray(raw.food[k])) return;
        const list = raw.food[k].filter(i => isObj(i) && Number(i.g) >= 0 && Number(i.g) <= 200).slice(0, 40).map(i => {
          const o = { n: txt(i.n), g: Math.round(Number(i.g)) };
          if (Number.isFinite(i.k) && i.k >= 0 && i.k <= 3000) o.k = Math.round(i.k);
          return o;
        });
        if (list.length) out.food[k] = list;
      });
      WORKOUTS.forEach(w => {
        const ses = isObj(raw.sessions) && raw.sessions[w.id];
        if (isObj(ses) && /^\d{4}-\d\d-\d\d$/.test(ses.date) && Number.isFinite(ses.last)) out.sessions[w.id] = { date: ses.date, last: ses.last };
        w.exercises.forEach(ex => {
          const c = isObj(raw.checks) && raw.checks[ex.id];
          if (Array.isArray(c)) out.checks[ex.id] = Array.from({ length: ex.sets }, (_, i) => Boolean(c[i]));
        });
      });
      // Exercício que saiu do treino mantém carga e histórico, para o caso de voltar.
      const known = id => /^[a-zA-Z0-9_]{1,60}$/.test(id);
      if (isObj(raw.notes)) Object.keys(raw.notes).filter(known).slice(0, 200).forEach(id => {
        const n = raw.notes[id];
        if (isObj(n)) out.notes[id] = { weight: txt(n.weight), reps: txt(n.reps) };
      });
      if (Array.isArray(raw.history)) raw.history.forEach(h => {
        if (!isObj(h) || !/^\d{4}-\d\d-\d\d$/.test(h.date) || !day(h.dayId) || !isObj(h.items)) return;
        const items = {};
        Object.keys(h.items).filter(known).slice(0, 30).forEach(id => {
          const it = h.items[id];
          if (isObj(it)) items[id] = { sets: Number(it.sets) || 0, weight: txt(it.weight), reps: txt(it.reps) };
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
      const same = h => h.date === ses.date && h.dayId === workout.id, before = state.history.find(same);
      state.history = state.history.filter(h => !same(h));
      const items = {};
      // Séries de um exercício trocado no meio do treino continuam valendo.
      if (before) Object.keys(before.items).filter(id => !workout.exercises.some(ex => ex.id === id)).forEach(id => { items[id] = before.items[id]; });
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
      // Nível novo só entra com o treino do dia encerrado, para não mexer no que já foi marcado.
      if (Object.keys(state.nextLevels).length && !Object.keys(state.sessions).length) {
        Object.assign(state.levels, state.nextLevels); state.nextLevels = {}; applyPlan(state); changed = true;
      }
      if (changed) saveState();
      return changed;
    }

    // Registro do exercício num treino. Na trilha, vale o mesmo nível feito em qualquer dia.
    const itemOf = (h, ex) => h.items[ex.id] || (ex.hist && h.items[Object.keys(h.items).find(k => k.endsWith(`_${ex.hist}`))]) || null;
    // Treinos seguidos em que todas as séries chegaram ao topo da faixa. O de hoje só conta quando completo.
    function streak(ex) {
      const byDate = {};
      state.history.forEach(h => {
        const it = itemOf(h, ex); if (!it) return;
        const nums = (it.reps.match(/\d+/g) || []).map(Number), hit = it.sets >= ex.sets && nums.length >= ex.sets && nums.every(n => n >= ex.top);
        byDate[h.date] = byDate[h.date] || hit;
      });
      let n = 0;
      for (const d of Object.keys(byDate).sort().reverse()) { if (byDate[d]) n++; else if (d !== dateKey()) break; }
      return n;
    }
    const WIN = 2;
    function levelHtml(ex) {
      const t = TRACKS[ex.track], n = Math.min(WIN, streak(ex)), next = t.levels[ex.level + 1], wait = state.nextLevels[ex.track];
      const goal = `${ex.sets} séries de ${ex.top}${ex.unit === 'seg' ? 's' : ''}`;
      let text;
      if (wait !== undefined && wait !== ex.level) text = `No próximo treino: <strong>${esc(t.levels[wait][0])}</strong>.`;
      else if (!next) text = 'Último nível da trilha. Agora é ganhar reps com técnica limpa.';
      else if (n >= WIN) text = `Meta batida em ${WIN} treinos. Se a técnica estava boa, suba para <strong>${esc(next[0])}</strong>.<button type="button" class="btn-full" data-levelup="${ex.track}">Subir de nível</button>`;
      else text = `Para subir: ${goal} em ${WIN} treinos seguidos (${n} de ${WIN}).`;
      return `<strong>${esc(t.name)}, nível ${ex.level + 1} de ${t.levels.length}</strong><span class="level-dots">${t.levels.map((_, i) => `<i class="${i <= ex.level ? 'on' : ''}"></i>`).join('')}</span><span>${text}</span>`;
    }
    function setLevel(track, n) {
      if (n === (state.levels[track] || 0)) delete state.nextLevels[track]; else state.nextLevels[track] = n;
      if (!rollover()) saveState();
    }
    function lastTimeHtml(ex, workout) {
      const cur = (state.sessions[workout.id] || {}).date || dateKey();
      const h = state.history.find(e => { const it = e.date < cur && itemOf(e, ex); return it && (it.weight || it.reps); });
      if (!h) return '';
      const it = itemOf(h, ex);
      const parts = [it.weight && `${esc(it.weight)} kg`, it.reps && esc(it.reps) + (ex.unit === 'seg' ? ' s' : '')].filter(Boolean).join(' • ');
      const nums = (it.reps.match(/\d+/g) || []).map(Number);
      const up = !ex.track && ex.top && nums.length >= minSets(ex) && nums.every(n => n >= ex.top);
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
      if (HOLD[mode]) return { p: 0.5 + 0.5 * Math.sin(u * Math.PI * 2), label: 'Isometria', isEcc: false, bar: u };
      if (mode === 'bike') {
        const fast = u < 0.45;
        return { p: u, label: fast ? 'Ritmo firme (30s)' : 'Ritmo leve (60s)', isEcc: !fast, bar: u };
      }
      if (u < 0.52) return { p: smoothStep(u / 0.52), label: 'Descida (3s)', isEcc: true, bar: u / 0.52 };
      if (u < 0.64) return { p: 1, label: 'Pausa', isEcc: true, bar: 1 };
      return { p: smoothStep(1 - (u - 0.64) / 0.36), label: 'Subida (1s)', isEcc: false, bar: (u - 0.64) / 0.36 };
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
      const next = nextWorkout(), restEl = document.getElementById('restNote');
      restEl.hidden = !next.rest;
      if (next.rest) restEl.textContent = `Hoje é descanso${new Date().getDay() === 3 ? ', ou 20 min de bike leve' : ''}. Próximo treino: ${WORKOUTS.find(w => w.id === next.id).subLabel}, ${DAY_NAMES[next.day]}.`;
      workoutTitleEl.textContent = workout.subLabel;
      document.getElementById('modeName').textContent = MODES[state.mode].name;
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
        const postureHtml = ex.posture.map(p => `<li class="${p.ok ? 'good' : 'bad'}">${esc(p.text)}</li>`).join('');

        const nSets = ex.minSets ? `${ex.minSets}–${ex.sets}` : ex.sets;
        const volume = ex.sets === 1 ? `<b>${ex.reps}</b>` : `<b>${nSets} séries × ${ex.reps}</b>, descanso de ${ex.restLabel}`;
        return `
          <article class="ex-card ${allDone ? 'all-done' : ''}">
            <button type="button" class="figure ${ex.animType ? '' : 'plain'}" data-toggle-anim="${ex.id}" aria-expanded="false" aria-label="Ver o movimento de ${esc(ex.name)}">
              ${ex.animType ? `<canvas id="canvas-${ex.id}" class="motion-canvas"></canvas>` : ''}
              <span class="muscle-tag">${esc(ex.muscle)}</span>
              <span class="play-tag">${ex.animType ? 'Ver movimento' : 'Como fazer'}</span>
            </button>
            <div id="anim-panel-${ex.id}" class="anim-panel">
              ${ex.animType ? `<span id="phase-label-${ex.id}" class="phase-label">Descida (3s)</span>
              <div class="phase-track"><div id="phase-bar-${ex.id}" class="phase-bar"></div></div>
              <div class="anim-controls">
                <button type="button" data-pause-anim="${ex.id}" class="ctrl-btn">Pausar</button>
                <div class="speed-group">
                  <button type="button" data-speed-anim="${ex.id}" data-speed="0.5" class="speed-btn">Lento</button>
                  <button type="button" data-speed-anim="${ex.id}" data-speed="1" class="speed-btn active">Normal</button>
                </div>
              </div>` : ''}
              <ul class="posture-list">${postureHtml}</ul>
              <a href="${ex.yt}" target="_blank" rel="noopener noreferrer" class="yt-link">Ver vídeo no YouTube</a>
            </div>
            <div class="ex-body">
              <p class="ex-volume">${volume}</p>
              <h3 class="ex-name">${esc(ex.name)}</h3>
              <p class="ex-tip">${esc(ex.tip)}</p>
              <div class="sets-row">
                ${setsHtml}
                ${ex.sets > 1 ? `<button type="button" data-timer="${ex.timerSec}" data-label="${esc(ex.name.split(' ')[0])}" class="btn-rest">Descansar ${ex.timerSec}s</button>` : ''}
              </div>
              ${lastTimeHtml(ex, workout)}
              ${ex.track ? `<div class="level-box" data-level-ex="${ex.id}">${levelHtml(ex)}</div>` : ''}
              <div class="notes-grid ${ex.track ? 'one' : ''}">
                ${ex.track ? '' : `<label class="field-label">Carga (kg)
                  <input type="number" step="0.5" inputmode="decimal" placeholder="10" value="${esc(note.weight)}" data-ex="${ex.id}" data-field="weight" class="field-input note-input" />
                </label>`}
                <label class="field-label">${ex.unit === 'seg' ? 'Segundos' : 'Reps'} por série${ex.unit === 'lado' ? ', o lado mais fraco' : ''}
                  <input type="text" placeholder="${ex.track ? Array(ex.sets).fill(ex.top).join(', ') : '10, 10, 9'}" value="${esc(note.reps)}" data-ex="${ex.id}" data-field="reps" class="field-input note-input" />
                </label>
              </div>
            </div>
          </article>
        `;
      }).join('');
      workout.exercises.forEach(ex => { const inst = ensureCanvasAnimation(ex); if (inst) inst.still(); });

      function paintLevel(exId) {
        const box = document.querySelector(`[data-level-ex="${exId}"]`), ex = workout.exercises.find(e => e.id === exId);
        if (box && ex) box.innerHTML = levelHtml(ex);
      }
      document.querySelectorAll('.level-box').forEach(box => box.addEventListener('click', e => {
        const b = e.target.closest('[data-levelup]'); if (!b) return;
        const ex = workout.exercises.find(x => x.id === box.dataset.levelEx);
        setLevel(ex.track, ex.level + 1); renderAll();
      }));
      document.querySelectorAll('.set-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.ex, setIdx = Number(btn.dataset.set);
          const ex = workout.exercises.find(e => e.id === exId);
          if (!state.checks[exId]) state.checks[exId] = Array(ex.sets).fill(false);
          state.checks[exId][setIdx] = !state.checks[exId][setIdx];
          recordSession(workout); paintLevel(exId);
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
          recordSession(workout); paintLevel(exId);
        });
      });

      document.querySelectorAll('.btn-rest').forEach(btn => {
        btn.addEventListener('click', () => startTimer(Number(btn.dataset.timer), `Descanso (${btn.dataset.label})`));
      });

      document.querySelectorAll('[data-toggle-anim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.toggleAnim, inst = animInstances[exId];
          const panel = document.getElementById(`anim-panel-${exId}`);
          if (!panel) return;
          const isOpen = panel.classList.toggle('open');
          btn.classList.toggle('open', isOpen);
          btn.setAttribute('aria-expanded', isOpen);
          btn.querySelector('.play-tag').textContent = isOpen ? 'Fechar' : inst ? 'Ver movimento' : 'Como fazer';
          if (!inst) return;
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
      if (workout) { workout.exercises.forEach(ex => { state.checks[ex.id] = Array(ex.sets).fill(false); }); const day = (state.sessions[workout.id] || {}).date; state.history = state.history.filter(h => !(h.date === day && h.dayId === workout.id)); delete state.sessions[workout.id]; saveState(); stopAllAnimations(); renderAll(); }
      confirmModal.classList.remove('open');
    });

    // Histórico e backup
    const histModal = document.getElementById('histModal');
    const autoRestEl = document.getElementById('autoRest');
    const backupMsg = document.getElementById('backupMsg');
    function renderHistory() {
      const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
      const week = state.history.filter(h => h.date >= dateKey(d)).length;
      document.getElementById('histWeek').textContent = `Esta semana: ${week} de ${Object.keys(WEEKDAY).length} treinos`;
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
        ['food', 'goal', 'goalK', 'weights', 'mode', 'plan', 'planBefore', 'otherPlans', 'levels', 'nextLevels', 'tested'].forEach(k => { if (!(k in raw)) raw[k] = state[k]; });
        state = cleanState(raw); rollover(); saveState(); stopAllAnimations(); renderAll(); renderHistory();
        backupMsg.textContent = 'Cópia restaurada.';
      } catch (e) { backupMsg.textContent = 'Este arquivo não é uma cópia do Meu Treino. Nada foi alterado.'; }
    });

    // Comida: proteína (g) e calorias do dia. Valores aproximados por porção pronta.
    const FOODS = [
      ['Almoço', [['Frango, arroz e legumes', 45, 620], ['Carne desfiada, arroz e salada', 40, 800], ['Filé de frango (130 g)', 40, 220], ['Bife (120 g)', 34, 270], ['Arroz, 4 colheres', 3, 130], ['Concha de feijão', 5, 80]]],
      ['Janta leve', [['Omelete de 3 ovos com queijo', 25, 330], ['Salada com frango', 30, 220], ['Sanduíche de atum com queijo', 27, 350], ['Sopa com carne ou frango', 30, 280]]],
      ['Café e lanche', [['Ovo', 6, 75], ['Copo de leite', 6, 120], ['Fatia de queijo', 7, 95], ['Dose de whey', 24, 120], ['Lata de atum', 22, 120], ['Pão francês', 4, 140], ['Banana', 1, 90], ['Copo de suco', 1, 110]]]
    ];
    const foodModal = document.getElementById('foodModal');
    const foodGoalEl = document.getElementById('foodGoal'), foodGoalKEl = document.getElementById('foodGoalK');
    const KCAL = Object.fromEntries(FOODS.flatMap(([, list]) => list.map(([n, , k]) => [n, k])));
    const kcalOf = i => i.k ?? KCAL[i.n] ?? 0;
    const foodTotal = k => (state.food[k] || []).reduce((t, i) => t + i.g, 0);
    const kcalTotal = k => (state.food[k] || []).reduce((t, i) => t + kcalOf(i), 0);
    const num = v => v.toLocaleString('pt-BR');
    const kg = v => v.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return dateKey(d); };
    document.getElementById('foodQuick').innerHTML = FOODS.map(([title, list], a) => `
      <h4>${title}</h4>
      <div class="food-chips">${list.map(([n, g, k], b) => `<button type="button" class="food-chip" data-food="${a}-${b}">${n}<small><b>${g} g</b>, ${k} kcal</small></button>`).join('')}</div>`).join('');
    function renderFood() {
      const today = dateKey(), total = foodTotal(today), left = state.goal - total, kcal = kcalTotal(today), leftK = state.goalK - kcal;
      document.getElementById('foodTotal').innerHTML = `<strong>${total} g</strong> de ${state.goal} g de proteína`;
      document.getElementById('foodBar').style.width = `${Math.min(100, total / state.goal * 100)}%`;
      document.getElementById('foodLeft').textContent = left > 0 ? `Faltam ${left} g de proteína hoje.` : 'Meta de proteína batida hoje.';
      document.getElementById('kcalTotal').innerHTML = `<strong>${num(kcal)}</strong> ${state.goalK ? `de ${num(state.goalK)} ` : ''}kcal`;
      document.getElementById('kcalTrack').hidden = !state.goalK;
      document.getElementById('kcalBar').style.width = state.goalK ? `${Math.min(100, kcal / state.goalK * 100)}%` : 0;
      document.getElementById('kcalLeft').textContent = !state.goalK ? 'Sem meta de calorias. Dá para definir no fim desta tela.' : leftK > 0 ? `Faltam cerca de ${num(leftK)} kcal hoje.` : 'Meta de calorias atingida hoje.';
      document.getElementById('foodList').innerHTML = (state.food[today] || []).map((it, i) => `
        <div class="hist-item"><span>${esc(it.n)}</span><span class="food-right"><span><strong>${it.g} g</strong>, ${num(kcalOf(it))} kcal</span><button type="button" class="food-del" data-del="${i}" aria-label="Remover ${esc(it.n)}">&times;</button></span></div>`).join('')
        || '<p>Toque no que você comeu para somar.</p>';
      const days = Object.keys(state.food).filter(k => k >= daysAgo(7) && k < today), avg = fn => Math.round(days.reduce((t, k) => t + fn(k), 0) / days.length);
      document.getElementById('foodAvg').textContent = days.length
        ? `Média dos últimos dias anotados: ${avg(foodTotal)} g e ${num(avg(kcalTotal))} kcal (${days.length} ${days.length === 1 ? 'dia' : 'dias'}).` : '';
      renderWeight();
    }

    // Peso: compara a média dos últimos 7 dias com a dos 7 anteriores.
    function renderWeight() {
      const keys = Object.keys(state.weights).sort().reverse(), today = dateKey();
      const now = keys.filter(k => k > daysAgo(7) && k <= today), before = keys.filter(k => k > daysAgo(14) && k <= daysAgo(7));
      const mean = list => list.reduce((t, k) => t + state.weights[k], 0) / list.length;
      document.getElementById('weightAvg').innerHTML = now.length ? `<strong>${kg(mean(now))} kg</strong> de média em 7 dias` : '';
      let msg = 'Pese-se 3 ou 4 vezes por semana, ao acordar. Vale a média, não o dia.';
      if (now.length >= 3 && before.length >= 3) {
        const d = Math.round((mean(now) - mean(before)) * 10) / 10, how = `${d > 0 ? '+' : ''}${kg(d)} kg em relação à semana anterior. `;
        msg = how + (d < -0.3 ? 'Está caindo rápido: coma um pouco mais para não perder músculo.'
          : d < -0.1 ? 'Queda leve, boa para definir sem perder músculo.'
          : d <= 0.1 ? 'Estável: você está comendo perto da manutenção.'
          : 'Subindo: você está comendo acima da manutenção. Acompanhe também a cintura.');
      } else if (now.length) msg = 'A comparação aparece com 3 pesagens nesta semana e 3 na anterior.';
      document.getElementById('weightMsg').textContent = msg;
      document.getElementById('weightList').innerHTML = keys.slice(0, 5).map(k => `
        <div class="hist-item"><span>${brDate(k)}</span><span class="food-right"><strong>${kg(state.weights[k])} kg</strong><button type="button" class="food-del" data-delw="${k}" aria-label="Remover peso de ${brDate(k)}">&times;</button></span></div>`).join('');
    }
    document.getElementById('weightForm').addEventListener('submit', e => {
      e.preventDefault();
      const el = document.getElementById('weightInput'), v = Number(el.value.trim().replace(',', '.'));
      if (!(v >= 35 && v <= 250)) { document.getElementById('weightMsg').textContent = 'Digite o peso em kg, como 70,4.'; return el.focus(); }
      state.weights[dateKey()] = Math.round(v * 10) / 10; el.value = ''; saveState(); renderWeight();
    });
    function addFood(n, g, k) {
      const d = dateKey(), list = state.food[d] || (state.food[d] = []);
      if (list.length >= 40) return;
      list.push({ n, g, k }); saveState(); renderFood();
    }
    document.getElementById('openFoodBtn').addEventListener('click', () => { foodGoalEl.value = state.goal; foodGoalKEl.value = state.goalK || ''; renderFood(); foodModal.classList.add('open'); });
    document.getElementById('closeFoodBtn').addEventListener('click', () => foodModal.classList.remove('open'));
    foodModal.addEventListener('click', e => {
      if (e.target === foodModal) return foodModal.classList.remove('open');
      const chip = e.target.closest('[data-food]'), del = e.target.closest('[data-del]'), delW = e.target.closest('[data-delw]');
      if (delW) { delete state.weights[delW.dataset.delw]; saveState(); renderWeight(); }
      if (chip) { const [a, b] = chip.dataset.food.split('-'); addFood(...FOODS[a][1][b]); }
      if (del) {
        const k = dateKey(), list = state.food[k] || [];
        list.splice(Number(del.dataset.del), 1); if (!list.length) delete state.food[k];
        saveState(); renderFood();
      }
    });
    document.getElementById('foodForm').addEventListener('submit', e => {
      e.preventDefault();
      const n = document.getElementById('foodName'), g = document.getElementById('foodGrams'), k = document.getElementById('foodKcal');
      const vg = Math.round(Number(g.value)), vk = Math.round(Number(k.value));
      if (!(vg >= 0 && vg <= 200)) return g.focus();
      if (!(vk >= 0 && vk <= 3000)) return k.focus();
      if (!vg && !vk) return g.focus();
      addFood(n.value.trim().slice(0, 60) || 'Outro', vg, vk); n.value = g.value = k.value = '';
    });
    foodGoalEl.addEventListener('change', () => {
      const v = Math.round(Number(foodGoalEl.value));
      if (v >= 40 && v <= 300) { state.goal = v; saveState(); }
      foodGoalEl.value = state.goal; renderFood();
    });
    foodGoalKEl.addEventListener('change', () => {
      const v = Math.round(Number(foodGoalKEl.value)), note = document.getElementById('goalKNote');
      note.textContent = '';
      if (!foodGoalKEl.value.trim()) state.goalK = 0;
      else if (v >= 1500 && v <= 6000) state.goalK = v;
      else note.textContent = 'Use um valor entre 1.500 e 6.000 kcal. Abaixo disso, só com acompanhamento profissional.';
      foodGoalKEl.value = state.goalK || ''; saveState(); renderFood();
    });

    // Modos, teste inicial e evolução
    const calModal = document.getElementById('calModal'), testForm = document.getElementById('testForm');
    let testing = false;
    function renderCal() {
      const cal = state.mode !== 'halter';
      document.getElementById('modeList').innerHTML = Object.entries(MODES).map(([id, m]) => `
        <button type="button" class="mode-btn ${id === state.mode ? 'active' : ''}" data-mode="${id}" aria-pressed="${id === state.mode}"><strong>${m.name}</strong><span>${m.note}</span></button>`).join('');
      testForm.hidden = !cal || (state.tested && !testing);
      const evo = document.getElementById('evoBox'); evo.hidden = !cal || !testForm.hidden;
      const next = nextWorkout();
      document.getElementById('calGoBox').hidden = !testForm.hidden;
      document.getElementById('calGoBtn').textContent = next.rest ? `Ver o próximo treino, ${DAY_NAMES[next.day]}` : 'Ir para o treino de hoje';
      document.getElementById('evoList').innerHTML = TRACK_IDS.map(id => {
        const t = TRACKS[id], now = state.levels[id] || 0, n = state.nextLevels[id] ?? now, next = t.levels[n + 1];
        return `<div class="evo"><div><strong>${t.name}</strong><span>Nível ${n + 1} de ${t.levels.length}${n !== now ? ', a partir do próximo treino' : ''}</span></div>
          <p class="evo-now">${esc(t.levels[n][0])}</p><span class="level-dots">${t.levels.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>
          <span>${next ? `Depois: ${esc(next[0])}` : 'Último nível'}</span>
          <div class="evo-btns"><button type="button" class="btn-timer-sub" data-lv="${id}:${n - 1}" ${n ? '' : 'disabled'}>Voltar um nível</button><button type="button" class="btn-timer-sub" data-lv="${id}:${n + 1}" ${next ? '' : 'disabled'}>Avançar</button></div></div>`;
      }).join('');
    }
    function setMode(mode) {
      if (mode === state.mode) return;
      const otherPlans = { ...state.otherPlans, [state.mode]: state.plan };
      state = cleanState({ ...state, mode, plan: otherPlans[mode] || {}, planBefore: null, otherPlans });
      saveState(); renderAll();
    }
    document.getElementById('modeBtn').addEventListener('click', () => { testing = false; renderCal(); calModal.classList.add('open'); });
    document.getElementById('calGoBtn').addEventListener('click', () => { calModal.classList.remove('open'); openToday(); saveState(); renderAll(); window.scrollTo({ top: 0 }); });
    document.getElementById('closeCalBtn').addEventListener('click', () => calModal.classList.remove('open'));
    document.getElementById('retestBtn').addEventListener('click', () => { testing = true; renderCal(); testForm.scrollIntoView({ block: 'start' }); });
    calModal.addEventListener('click', e => {
      if (e.target === calModal) return calModal.classList.remove('open');
      const m = e.target.closest('[data-mode]'), lv = e.target.closest('[data-lv]');
      if (m) { setMode(m.dataset.mode); renderCal(); if (!testForm.hidden) testForm.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
      if (lv) { const [t, n] = lv.dataset.lv.split(':'); setLevel(t, Number(n)); renderCal(); renderAll(); }
    });
    testForm.addEventListener('submit', e => {
      e.preventDefault();
      const v = Object.fromEntries([...testForm.querySelectorAll('input')].map(i => [i.name, Math.max(0, Math.floor(Number(i.value) || 0))]));
      Object.entries(levelsFromTest(v)).forEach(([t, n]) => { if (n === (state.levels[t] || 0)) delete state.nextLevels[t]; else state.nextLevels[t] = n; });
      state.tested = true; testing = false;
      if (!rollover()) saveState();
      renderCal(); renderAll(); document.getElementById('evoBox').scrollIntoView({ block: 'start' });
    });

    function openToday() { state.activeDayId = nextWorkout().id; }
    let shownDate = dateKey();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible') return;
      tickTimer();
      if (timerInterval) keepAwake();
      if (foodModal.classList.contains('open')) renderFood();
      const changed = rollover();
      if (changed || (shownDate !== dateKey() && !Object.keys(state.sessions).length)) { openToday(); stopAllAnimations(); renderAll(); }
      shownDate = dateKey();
    });

    rollover();
    if (!Object.values(state.sessions).some(x => Date.now() - x.last < IDLE_MS)) openToday();
    renderAll();
    updateTimerUI();
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
