import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
} from 'react';

// ── Constants ──────────────────────────────────────────────────────────────────
const SK = 'careerglow_v5';
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const YEARS = Array.from({ length: 12 }, (_, i) =>
  String(new Date().getFullYear() - i)
);
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1));
const ALL_CATS = [
  'Technical',
  'Leadership',
  'Process',
  'Customer',
  'Revenue',
  'Marketing',
  'Sales',
  'Operations',
  'Product',
  'Design',
  'Data & Analytics',
  'Finance',
  'HR & People',
  'Strategy',
  'Communication',
  'Training',
  'Research',
  'Innovation',
  'Healthcare',
  'Education',
  'Legal',
  'Creative',
  'Other',
];
const CAT_COLOR = {
  Technical: 'sky',
  Leadership: 'lilac',
  Process: 'mint',
  Customer: 'rose',
  Revenue: 'gold',
  Marketing: 'blush',
  Sales: 'peach',
  Operations: 'sage',
  Product: 'sky',
  Design: 'blush',
  'Data & Analytics': 'lilac',
  Finance: 'gold',
  'HR & People': 'rose',
  Strategy: 'lilac',
  Communication: 'mint',
  Training: 'sky',
  Research: 'peach',
  Innovation: 'blush',
  Healthcare: 'mint',
  Education: 'sky',
  Legal: 'sage',
  Creative: 'blush',
  Other: 'sage',
};
const STATUS_COLOR = {
  'To Do': 'lilac',
  'In progress': 'sky',
  Completed: 'mint',
  'On hold': 'gold',
  Cancelled: 'sage',
};
const SENT_COLOR = { Positive: 'mint', Constructive: 'gold', Mixed: 'sky' };
const CAT5_COLOR = {
  Career: 'rose',
  Skills: 'lilac',
  Network: 'peach',
  Personal: 'blush',
  Financial: 'gold',
};
const IMP_COLOR = {
  Revenue: 'gold',
  'Cost savings': 'mint',
  Efficiency: 'sky',
  'Team growth': 'lilac',
  'User growth': 'rose',
  Quality: 'peach',
  Culture: 'blush',
  Other: 'sage',
};
const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
const SKILL_COLOR = {
  Beginner: 'peach',
  Intermediate: 'sky',
  Advanced: 'lilac',
  Expert: 'mint',
};

// ── Theme System ───────────────────────────────────────────────────────────────
const ThemeCtx = createContext({ dark: false, palette: 'blossom' });
const useDark = () => useContext(ThemeCtx).dark;
const usePalette = () => useContext(ThemeCtx).palette;

const COLORS = {
  rose: {
    b: '#F9A8C9',
    sl: '#FCE7F3',
    sd: '#4a1530',
    tl: '#9D174D',
    td: '#F9A8C9',
  },
  lilac: {
    b: '#C4B5FD',
    sl: '#EDE9FE',
    sd: '#2d1a50',
    tl: '#5B21B6',
    td: '#C4B5FD',
  },
  peach: {
    b: '#FDBA74',
    sl: '#FFEDD5',
    sd: '#3d2800',
    tl: '#9A3412',
    td: '#FDBA74',
  },
  mint: {
    b: '#6EE7B7',
    sl: '#D1FAE5',
    sd: '#0a2e20',
    tl: '#065F46',
    td: '#6EE7B7',
  },
  sky: {
    b: '#93C5FD',
    sl: '#DBEAFE',
    sd: '#0a1e3a',
    tl: '#1E40AF',
    td: '#93C5FD',
  },
  gold: {
    b: '#FCD34D',
    sl: '#FEF3C7',
    sd: '#3a2c00',
    tl: '#92400E',
    td: '#FCD34D',
  },
  blush: {
    b: '#F0ABFC',
    sl: '#FAE8FF',
    sd: '#3a1040',
    tl: '#701A75',
    td: '#F0ABFC',
  },
  sage: {
    b: '#86EFAC',
    sl: '#DCFCE7',
    sd: '#0a2a14',
    tl: '#14532D',
    td: '#86EFAC',
  },
  teal: {
    b: '#5EEAD4',
    sl: '#CCFBF1',
    sd: '#0a2e28',
    tl: '#0F766E',
    td: '#5EEAD4',
  },
  amber: {
    b: '#FBD07C',
    sl: '#FFF3CD',
    sd: '#3a2800',
    tl: '#92600A',
    td: '#FBD07C',
  },
  coral: {
    b: '#F87171',
    sl: '#FEE2E2',
    sd: '#3a0e0e',
    tl: '#B91C1C',
    td: '#F87171',
  },
  slate: {
    b: '#94A3B8',
    sl: '#F1F5F9',
    sd: '#1e293b',
    tl: '#334155',
    td: '#94A3B8',
  },
};
function gc(name, dark) {
  const c = COLORS[name] || COLORS.sage;
  return { border: c.b, soft: dark ? c.sd : c.sl, text: dark ? c.td : c.tl };
}

// ── Palette Definitions ────────────────────────────────────────────────────────
// Each palette has light (L) and dark (D) variants
const PALETTES = {
  blossom: {
    label: '💖 Blossom',
    desc: 'Soft pink & lavender',
    accent1: '#C2185B',
    accent2: '#7C3AED',
    L: {
      bg: 'linear-gradient(160deg,#FFF0F5 0%,#F5F0FF 45%,#FFF7ED 100%)',
      nav: 'rgba(255,240,245,0.94)',
      navB: '#F9A8C933',
      card: '#FFFFFF',
      border: '#F9A8C9',
      inp: '#FFF0F5',
      pri: '#C2185B',
      txt: '#3D1A29',
      mut: '#9D7A8A',
      tabA: 'linear-gradient(135deg,#F9A8C9,#C4B5FD)',
      tabAt: '#4A0E35',
      modal: '#FFFAFD',
      over: 'rgba(60,10,40,0.35)',
      sg: [
        'linear-gradient(135deg,#FCE7F3,#FDF2F8)',
        'linear-gradient(135deg,#EDE9FE,#F5F0FF)',
        'linear-gradient(135deg,#FFEDD5,#FEF3C7)',
        'linear-gradient(135deg,#D1FAE5,#ECFDF5)',
        'linear-gradient(135deg,#FAE8FF,#FDF2F8)',
      ],
      tag: '#FCE7F3',
      dbg: '#E5D5DC',
      dtx: '#B08090',
      logo: '💖',
      scrollBtn: 'linear-gradient(135deg,#F9A8C9,#C4B5FD)',
      scrollShadow: '#F9A8C966',
      lvBg: 'linear-gradient(135deg,#FFF0F5,#F5F0FF)',
      lvBorder: '#F9A8C9',
      lvShadow: '#F9A8C988',
    },
    D: {
      bg: 'linear-gradient(160deg,#1a0d14 0%,#140d24 45%,#1a1308 100%)',
      nav: 'rgba(26,13,20,0.96)',
      navB: '#F9A8C911',
      card: '#2a1520',
      border: '#F9A8C944',
      inp: '#3a1e2c',
      pri: '#F472B6',
      txt: '#F5E6EE',
      mut: '#C49AB0',
      tabA: 'linear-gradient(135deg,#9D1760,#5B21B6)',
      tabAt: '#FCE7F3',
      modal: '#2a1520',
      over: 'rgba(0,0,0,0.65)',
      sg: [
        'linear-gradient(135deg,#3d1528,#4a1a30)',
        'linear-gradient(135deg,#2d1a50,#3a2060)',
        'linear-gradient(135deg,#3d2800,#4a3200)',
        'linear-gradient(135deg,#0d3020,#0d2e28)',
        'linear-gradient(135deg,#3a1040,#2a0830)',
      ],
      tag: '#5a2535',
      dbg: '#3a2030',
      dtx: '#7A5A6A',
      logo: '💖',
      scrollBtn: 'linear-gradient(135deg,#9D1760,#5B21B6)',
      scrollShadow: '#F9A8C933',
      lvBg: 'linear-gradient(135deg,#2a1025,#1e1040)',
      lvBorder: '#F9A8C966',
      lvShadow: '#F9A8C933',
    },
  },
  ocean: {
    label: '🌊 Ocean',
    desc: 'Navy, teal & clean',
    accent1: '#0E7490',
    accent2: '#1D4ED8',
    L: {
      bg: 'linear-gradient(160deg,#EFF6FF 0%,#ECFEFF 45%,#F0FDF4 100%)',
      nav: 'rgba(239,246,255,0.94)',
      navB: '#93C5FD33',
      card: '#FFFFFF',
      border: '#5EEAD4',
      inp: '#F0FDFA',
      pri: '#0E7490',
      txt: '#0F2744',
      mut: '#5B7FA0',
      tabA: 'linear-gradient(135deg,#5EEAD4,#93C5FD)',
      tabAt: '#0F2744',
      modal: '#F8FEFF',
      over: 'rgba(10,30,60,0.35)',
      sg: [
        'linear-gradient(135deg,#DBEAFE,#EFF6FF)',
        'linear-gradient(135deg,#CCFBF1,#F0FDFA)',
        'linear-gradient(135deg,#FEF9C3,#FFFBEB)',
        'linear-gradient(135deg,#D1FAE5,#ECFDF5)',
        'linear-gradient(135deg,#E0F2FE,#EFF6FF)',
      ],
      tag: '#CCFBF1',
      dbg: '#CBD5E1',
      dtx: '#7B9EB8',
      logo: '🌊',
      scrollBtn: 'linear-gradient(135deg,#5EEAD4,#93C5FD)',
      scrollShadow: '#5EEAD466',
      lvBg: 'linear-gradient(135deg,#EFF6FF,#ECFEFF)',
      lvBorder: '#5EEAD4',
      lvShadow: '#5EEAD488',
    },
    D: {
      bg: 'linear-gradient(160deg,#050e1a 0%,#071525 45%,#071a14 100%)',
      nav: 'rgba(5,14,26,0.96)',
      navB: '#5EEAD411',
      card: '#0d1f35',
      border: '#5EEAD444',
      inp: '#0a1e30',
      pri: '#5EEAD4',
      txt: '#E0F2FE',
      mut: '#7BAAC4',
      tabA: 'linear-gradient(135deg,#0E7490,#1D4ED8)',
      tabAt: '#CCFBF1',
      modal: '#0d1f35',
      over: 'rgba(0,0,0,0.65)',
      sg: [
        'linear-gradient(135deg,#0a1e3a,#0f2a4a)',
        'linear-gradient(135deg,#083344,#0c3a50)',
        'linear-gradient(135deg,#3a2800,#4a3200)',
        'linear-gradient(135deg,#0a2e20,#0d3830)',
        'linear-gradient(135deg,#0c2340,#102a50)',
      ],
      tag: '#0d2d44',
      dbg: '#1e3a50',
      dtx: '#4a7a90',
      logo: '🌊',
      scrollBtn: 'linear-gradient(135deg,#0E7490,#1D4ED8)',
      scrollShadow: '#5EEAD433',
      lvBg: 'linear-gradient(135deg,#0a1e3a,#071525)',
      lvBorder: '#5EEAD466',
      lvShadow: '#5EEAD433',
    },
  },
  ember: {
    label: '🔥 Ember',
    desc: 'Charcoal, amber & bold',
    accent1: '#D97706',
    accent2: '#DC2626',
    L: {
      bg: 'linear-gradient(160deg,#FFFBEB 0%,#FFF7ED 45%,#FEF2F2 100%)',
      nav: 'rgba(255,251,235,0.94)',
      navB: '#FBD07C33',
      card: '#FFFFFF',
      border: '#FBD07C',
      inp: '#FFFBEB',
      pri: '#D97706',
      txt: '#2D1A00',
      mut: '#9A7A40',
      tabA: 'linear-gradient(135deg,#FBD07C,#F87171)',
      tabAt: '#2D1A00',
      modal: '#FFFDF5',
      over: 'rgba(45,26,0,0.35)',
      sg: [
        'linear-gradient(135deg,#FEF3C7,#FFFBEB)',
        'linear-gradient(135deg,#FFEDD5,#FFF7ED)',
        'linear-gradient(135deg,#FEE2E2,#FEF2F2)',
        'linear-gradient(135deg,#D1FAE5,#ECFDF5)',
        'linear-gradient(135deg,#FEF9C3,#FFFBEB)',
      ],
      tag: '#FEF3C7',
      dbg: '#E5D5B0',
      dtx: '#B09060',
      logo: '🔥',
      scrollBtn: 'linear-gradient(135deg,#FBD07C,#F87171)',
      scrollShadow: '#FBD07C66',
      lvBg: 'linear-gradient(135deg,#FFFBEB,#FFF7ED)',
      lvBorder: '#FBD07C',
      lvShadow: '#FBD07C88',
    },
    D: {
      bg: 'linear-gradient(160deg,#18100a 0%,#1c1008 45%,#1a0a0a 100%)',
      nav: 'rgba(24,16,10,0.96)',
      navB: '#FBD07C11',
      card: '#251808',
      border: '#FBD07C44',
      inp: '#2e1e0a',
      pri: '#FBBF24',
      txt: '#FEF3C7',
      mut: '#C4A060',
      tabA: 'linear-gradient(135deg,#B45309,#991B1B)',
      tabAt: '#FEF3C7',
      modal: '#251808',
      over: 'rgba(0,0,0,0.65)',
      sg: [
        'linear-gradient(135deg,#3a2800,#4a3200)',
        'linear-gradient(135deg,#3d1e00,#4a2800)',
        'linear-gradient(135deg,#3a0e0e,#4a1414)',
        'linear-gradient(135deg,#0a2e20,#0d3828)',
        'linear-gradient(135deg,#382600,#4a3000)',
      ],
      tag: '#3a2000',
      dbg: '#2e1e00',
      dtx: '#7A6030',
      logo: '🔥',
      scrollBtn: 'linear-gradient(135deg,#B45309,#991B1B)',
      scrollShadow: '#FBD07C33',
      lvBg: 'linear-gradient(135deg,#251808,#1c1008)',
      lvBorder: '#FBD07C66',
      lvShadow: '#FBD07C33',
    },
  },
  forest: {
    label: '🌿 Forest',
    desc: 'Deep green & earthy',
    accent1: '#16A34A',
    accent2: '#15803D',
    L: {
      bg: 'linear-gradient(160deg,#F0FDF4 0%,#ECFDF5 45%,#FFFBEB 100%)',
      nav: 'rgba(240,253,244,0.94)',
      navB: '#86EFAC33',
      card: '#FFFFFF',
      border: '#86EFAC',
      inp: '#F0FDF4',
      pri: '#16A34A',
      txt: '#14290E',
      mut: '#5A8A6A',
      tabA: 'linear-gradient(135deg,#86EFAC,#FBD07C)',
      tabAt: '#14290E',
      modal: '#FAFFFE',
      over: 'rgba(10,42,20,0.35)',
      sg: [
        'linear-gradient(135deg,#DCFCE7,#F0FDF4)',
        'linear-gradient(135deg,#D1FAE5,#ECFDF5)',
        'linear-gradient(135deg,#FEF3C7,#FFFBEB)',
        'linear-gradient(135deg,#DBEAFE,#EFF6FF)',
        'linear-gradient(135deg,#CCFBF1,#F0FDFA)',
      ],
      tag: '#DCFCE7',
      dbg: '#C5D5C0',
      dtx: '#709070',
      logo: '🌿',
      scrollBtn: 'linear-gradient(135deg,#86EFAC,#FBD07C)',
      scrollShadow: '#86EFAC66',
      lvBg: 'linear-gradient(135deg,#F0FDF4,#ECFDF5)',
      lvBorder: '#86EFAC',
      lvShadow: '#86EFAC88',
    },
    D: {
      bg: 'linear-gradient(160deg,#071a0e 0%,#051a10 45%,#14120a 100%)',
      nav: 'rgba(7,26,14,0.96)',
      navB: '#86EFAC11',
      card: '#0d2416',
      border: '#86EFAC44',
      inp: '#0a1e10',
      pri: '#4ADE80',
      txt: '#DCFCE7',
      mut: '#6AAA80',
      tabA: 'linear-gradient(135deg,#166534,#B45309)',
      tabAt: '#DCFCE7',
      modal: '#0d2416',
      over: 'rgba(0,0,0,0.65)',
      sg: [
        'linear-gradient(135deg,#0a2e20,#0d3828)',
        'linear-gradient(135deg,#083320,#0c3a28)',
        'linear-gradient(135deg,#3a2800,#4a3200)',
        'linear-gradient(135deg,#0a1e3a,#0f2a4a)',
        'linear-gradient(135deg,#083344,#0c3a50)',
      ],
      tag: '#0d2e1a',
      dbg: '#1a3020',
      dtx: '#406A50',
      logo: '🌿',
      scrollBtn: 'linear-gradient(135deg,#166534,#B45309)',
      scrollShadow: '#86EFAC33',
      lvBg: 'linear-gradient(135deg,#0d2416,#071a0e)',
      lvBorder: '#86EFAC66',
      lvShadow: '#86EFAC33',
    },
  },
};

const PALETTE_KEYS = Object.keys(PALETTES);

function getPalette(palette, dark) {
  const pal = PALETTES[palette] || PALETTES.blossom;
  return dark ? pal.D : pal.L;
}
function getAccents(palette) {
  const pal = PALETTES[palette] || PALETTES.blossom;
  return { a1: pal.accent1, a2: pal.accent2 };
}
// Legacy compat
const p = (dark, palette = 'blossom') => getPalette(palette, dark);
const L = getPalette('blossom', false);
const D = getPalette('blossom', true);

// ── Default Data ───────────────────────────────────────────────────────────────
const DEF = {
  accomplishments: [],
  projects: [],
  impact: [],
  plan: { vision: '', goals: [] },
  feedback: [],
  skills: [],
  streak: { last: '', count: 0 },
};

// ── Confetti ───────────────────────────────────────────────────────────────────
function fireConfetti() {
  const cols = [
    '#F9A8C9',
    '#C4B5FD',
    '#FDBA74',
    '#6EE7B7',
    '#93C5FD',
    '#F0ABFC',
    '#FCD34D',
  ];
  const wrap = document.createElement('div');
  wrap.style.cssText =
    'position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;';
  document.body.appendChild(wrap);
  for (let i = 0; i < 80; i++) {
    const el = document.createElement('div');
    const c = cols[Math.floor(Math.random() * cols.length)];
    const sz = Math.random() * 12 + 5;
    const lft = Math.random() * 100;
    const dl = Math.random() * 1.0;
    const dur = 1.5 + Math.random() * 1.5;
    const shape = Math.random() > 0.5 ? '50%' : '3px';
    el.style.cssText =
      'position:absolute;top:-20px;left:' +
      lft +
      '%;width:' +
      sz +
      'px;height:' +
      sz +
      'px;background:' +
      c +
      ';border-radius:' +
      shape +
      ';animation:cgfall ' +
      dur +
      's ' +
      dl +
      's ease-in forwards;';
    wrap.appendChild(el);
  }
  const st = document.createElement('style');
  st.textContent =
    '@keyframes cgfall{to{transform:translateY(110vh) rotate(720deg);opacity:0;}}';
  document.head.appendChild(st);
  setTimeout(function () {
    wrap.remove();
    st.remove();
  }, 4000);
}

// ── Career Score ───────────────────────────────────────────────────────────────
function calcScore(data) {
  const s =
    data.accomplishments.length * 10 +
    data.projects.filter((p) => p.status === 'Completed').length * 15 +
    data.impact.length * 12 +
    data.feedback.filter((f) => f.sentiment === 'Positive').length * 8 +
    data.plan.goals.filter((g) => g.done).length * 20 +
    data.skills.filter((s) => s.level === 'Expert' || s.level === 'Advanced')
      .length *
      10;
  return s;
}
function getLevel(score) {
  if (score >= 500)
    return { label: 'Legend 👑', next: null, pct: 100, color: '#FCD34D' };
  if (score >= 300)
    return {
      label: 'All-Star 🌟',
      next: 500,
      pct: Math.round((score - 300) / 2),
      color: '#F0ABFC',
    };
  if (score >= 150)
    return {
      label: 'Pro 💎',
      next: 300,
      pct: Math.round((score - 150) / 1.5),
      color: '#C4B5FD',
    };
  if (score >= 60)
    return {
      label: 'Rising Star ⭐',
      next: 150,
      pct: Math.round((score - 60) / 0.9),
      color: '#93C5FD',
    };
  return {
    label: 'Starter 🌱',
    next: 60,
    pct: Math.round(score / 0.6),
    color: '#6EE7B7',
  };
}

// ── Smart Resume Bullets ───────────────────────────────────────────────────────
function buildBullets(data) {
  const bullets = [];
  const verbs = [
    'Led',
    'Drove',
    'Built',
    'Delivered',
    'Achieved',
    'Improved',
    'Launched',
    'Managed',
    'Reduced',
    'Increased',
    'Developed',
    'Implemented',
    'Streamlined',
    'Executed',
    'Spearheaded',
  ];
  const v = () => verbs[Math.floor(Math.random() * verbs.length)];
  data.accomplishments.forEach((a) => {
    if (!a.title) return;
    let b = a.metric
      ? v() + ' ' + a.title + ' — ' + a.metric
      : v() +
        ' ' +
        a.title +
        (a.description
          ? ': ' +
            a.description.slice(0, 70) +
            (a.description.length > 70 ? '...' : '')
          : '');
    bullets.push('• ' + b);
  });
  data.projects.forEach((pr) => {
    if (!pr.name) return;
    let b = (pr.role || v()) + ' on ' + pr.name;
    if (pr.outcome) b += '; ' + pr.outcome;
    if (pr.tech) b += ' (' + pr.tech + ')';
    bullets.push('• ' + b);
  });
  data.impact.forEach((i) => {
    if (!i.metric) return;
    let b = 'Improved ' + i.metric;
    if (i.baseline && i.current)
      b += ' from ' + i.baseline + ' to ' + i.current;
    else if (i.current) b += ' to ' + i.current;
    if (i.area) b += ' — ' + i.area + ' impact';
    bullets.push('• ' + b);
  });
  return bullets;
}

// ── STAR Interview Answers ─────────────────────────────────────────────────────
function buildSTAR(acc) {
  const situation = acc.description
    ? 'In a situation where ' + acc.description.slice(0, 80) + ','
    : 'Faced with a key challenge in my role,';
  const task = 'I was tasked with ' + acc.title.toLowerCase() + '.';
  const action = acc.category
    ? 'I applied my ' +
      acc.category +
      ' skills to drive the initiative forward, collaborating with stakeholders and executing with precision.'
    : 'I took ownership of the situation and executed a structured plan.';
  const result = acc.metric
    ? 'As a result, ' + acc.metric + '.'
    : 'The outcome was a measurable improvement in team performance and visibility.';
  return situation + ' ' + task + '\n\n' + action + '\n\n' + result;
}

// ── Beautiful HTML Export ──────────────────────────────────────────────────────
function exportPDF(data, userName, sections) {
  const name = userName.split(' — ')[0] || 'Career';
  const role = userName.split(' — ')[1] || '';
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const fileDate = now
    .toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
    .replace(/ /g, '_');
  const inc = sections || {
    accomplishments: true,
    projects: true,
    impact: true,
    bullets: true,
    plan: true,
    skills: true,
    feedback: true,
  };
  const bullets = buildBullets(data);

  function pill(txt, color) {
    const cols = {
      rose: '#FCE7F3:#9D174D',
      lilac: '#EDE9FE:#5B21B6',
      mint: '#D1FAE5:#065F46',
      sky: '#DBEAFE:#1E40AF',
      gold: '#FEF3C7:#92400E',
      peach: '#FFEDD5:#9A3412',
      blush: '#FAE8FF:#701A75',
      sage: '#DCFCE7:#14532D',
    };
    const [bg, tx] = (cols[color] || cols.sage).split(':');
    return (
      '<span style="background:' +
      bg +
      ';color:' +
      tx +
      ';border-radius:12px;padding:1px 8px;font-size:10px;font-weight:600;margin-left:4px;white-space:nowrap">' +
      txt +
      '</span>'
    );
  }

  function sec(title, emoji, rows) {
    if (!rows.trim()) return '';
    return (
      '<div class="sec"><div class="sh"><span>' +
      emoji +
      '</span><span class="st">' +
      title +
      '</span></div><table class="tbl">' +
      rows +
      '</table></div>'
    );
  }

  let accs = '';
  if (inc.accomplishments) {
    data.accomplishments.forEach(function (a, i) {
      accs +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td><span class="ttl">' +
        a.title +
        '</span>' +
        (a.category ? pill(a.category, 'sky') : '') +
        (a.date ? '<span class="dt">' + a.date + '</span>' : '') +
        (a.description ? '<div class="sub">' + a.description + '</div>' : '') +
        (a.metric ? '<div class="met">📊 ' + a.metric + '</div>' : '') +
        '</td></tr>';
    });
  }

  let projs = '';
  if (inc.projects) {
    const sc = {
      Completed: 'mint',
      'In progress': 'sky',
      'On hold': 'gold',
      Cancelled: 'sage',
    };
    data.projects.forEach(function (pr, i) {
      projs +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td><span class="ttl">' +
        pr.name +
        '</span>' +
        pill(pr.status, sc[pr.status] || 'sage') +
        (pr.role ? '<span class="dt">' + pr.role + '</span>' : '') +
        (pr.outcome ? '<div class="met">✓ ' + pr.outcome + '</div>' : '') +
        (pr.tech ? '<div class="sub">🛠️ ' + pr.tech + '</div>' : '') +
        '</td></tr>';
    });
  }

  let imps = '';
  if (inc.impact) {
    data.impact.forEach(function (it, i) {
      imps +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td><span class="ttl">' +
        it.metric +
        '</span>' +
        (it.area ? pill(it.area, 'lilac') : '') +
        (it.date ? '<span class="dt">' + it.date + '</span>' : '') +
        (it.baseline && it.current
          ? '<div class="sub"><span class="bef">' +
            it.baseline +
            '</span> → <span class="aft">' +
            it.current +
            '</span></div>'
          : '') +
        (it.notes ? '<div class="sub">' + it.notes + '</div>' : '') +
        '</td></tr>';
    });
  }

  let buls = '';
  if (inc.bullets && bullets.length) {
    bullets.forEach(function (b, i) {
      buls +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td class="bline">' +
        b +
        '</td></tr>';
    });
  }

  let goals = '';
  if (inc.plan && data.plan.goals.length) {
    const ycolors = ['#F9A8C9', '#C4B5FD', '#FDBA74', '#6EE7B7', '#93C5FD'];
    const yrs = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];
    yrs.forEach(function (yr, yi) {
      const yg = data.plan.goals.filter(function (g) {
        return g.year === yr;
      });
      if (!yg.length) return;
      goals +=
        '<tr><td colspan="2" class="yr-hd" style="color:' +
        ycolors[yi] +
        '">' +
        yr +
        '</td></tr>';
      yg.forEach(function (g, i) {
        goals +=
          '<tr class="row' +
          (i % 2 === 0 ? ' even' : '') +
          '"><td class="num">' +
          (g.done ? '✅' : '○') +
          '</td><td><span class="ttl' +
          (g.done ? ' done' : '') +
          '">' +
          g.goal +
          '</span>' +
          (g.category ? pill(g.category, 'rose') : '') +
          (g.why ? '<div class="sub">💡 ' + g.why + '</div>' : '') +
          '</td></tr>';
      });
    });
  }

  let skills = '';
  if (inc.skills && data.skills && data.skills.length) {
    const lc = {
      Beginner: 'peach',
      Intermediate: 'sky',
      Advanced: 'lilac',
      Expert: 'mint',
    };
    data.skills.forEach(function (s, i) {
      skills +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td><span class="ttl">' +
        s.name +
        '</span>' +
        pill(s.level || 'Beginner', lc[s.level] || 'sage') +
        (s.category ? pill(s.category, 'blush') : '') +
        (s.target ? '<div class="sub">🎯 Target: ' + s.target + '</div>' : '') +
        '</td></tr>';
    });
  }

  let feed = '';
  if (inc.feedback && data.feedback && data.feedback.length) {
    const fc = { Positive: 'mint', Constructive: 'gold', Mixed: 'sky' };
    data.feedback.forEach(function (fb, i) {
      feed +=
        '<tr class="row' +
        (i % 2 === 0 ? ' even' : '') +
        '"><td class="num">' +
        (i + 1) +
        '</td><td><span class="ttl">' +
        fb.summary +
        '</span>' +
        pill(fb.sentiment || 'Mixed', fc[fb.sentiment] || 'sky') +
        (fb.source ? pill(fb.source, 'lilac') : '') +
        (fb.verbatim
          ? '<div class="sub itl">"' + fb.verbatim + '"</div>'
          : '') +
        (fb.action ? '<div class="met">→ ' + fb.action + '</div>' : '') +
        '</td></tr>';
    });
  }

  const totalEntries =
    data.accomplishments.length +
    data.projects.length +
    data.impact.length +
    data.plan.goals.length +
    (data.skills ? data.skills.length : 0) +
    data.feedback.length;

  const css =
    'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:linear-gradient(160deg,#FFF0F5,#F5F0FF,#FFF7ED);margin:0;padding:1.5rem 1rem;color:#3D1A29;font-size:13px}.wrap{max-width:760px;margin:0 auto}.hdr{text-align:center;background:#fff;border-radius:20px;border:1.5px solid #F9A8C9;padding:1.5rem;margin-bottom:16px;box-shadow:0 2px 20px #F9A8C911}.logo{font-size:32px;margin-bottom:6px}.brand{font-size:11px;font-weight:700;background:linear-gradient(135deg,#C2185B,#7C3AED);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:.1em;text-transform:uppercase}.rname{font-size:22px;font-weight:900;background:linear-gradient(135deg,#C2185B,#7C3AED);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin:4px 0 2px}.rrole{font-size:13px;color:#9D7A8A}.rdate{font-size:11px;color:#C4A8B8;background:#FCE7F3;display:inline-block;padding:2px 12px;border-radius:20px;margin-top:6px}.stats{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-bottom:16px}.stat{background:#fff;border-radius:12px;padding:10px 8px;text-align:center;border:1.5px solid #F9A8C9}.se{font-size:16px;margin-bottom:2px}.sl{font-size:8px;font-weight:700;color:#9D7A8A;text-transform:uppercase;letter-spacing:.05em}.sv{font-size:20px;font-weight:900;color:#3D1A29}.sec{background:#fff;border-radius:16px;border:1.5px solid #F9A8C9;margin-bottom:12px;overflow:hidden;box-shadow:0 2px 10px #F9A8C911;page-break-inside:avoid}.sh{display:flex;align-items:center;gap:8px;padding:10px 14px;background:linear-gradient(135deg,#FFF0F5,#F5F0FF);border-bottom:1px solid #FCE7F3}.st{font-size:14px;font-weight:800;background:linear-gradient(135deg,#C2185B,#7C3AED);-webkit-background-clip:text;-webkit-text-fill-color:transparent}.tbl{width:100%;border-collapse:collapse}.row td{padding:6px 12px;border-bottom:1px solid #FFF8FB;vertical-align:top}.even td{background:#FFFAFD}.num{width:28px;color:#C4A8B8;font-size:11px;text-align:center;font-weight:600}.ttl{font-weight:700;font-size:13px;color:#3D1A29}.done{text-decoration:line-through;opacity:.6}.dt{font-size:10px;color:#9D7A8A;background:#FCE7F3;border-radius:12px;padding:1px 7px;margin-left:4px}.sub{font-size:12px;color:#9D7A8A;margin-top:2px;line-height:1.5}.itl{font-style:italic;border-left:2px solid #F9A8C9;padding-left:6px}.met{font-size:11px;color:#065F46;background:#D1FAE5;display:inline-block;padding:2px 8px;border-radius:12px;margin-top:3px;border:1px solid #6EE7B7}.bef{background:#FCE7F3;padding:1px 7px;border-radius:12px;color:#9D7A8A;font-size:11px}.aft{background:#D1FAE5;padding:1px 7px;border-radius:12px;color:#065F46;font-weight:700;font-size:11px}.bline{font-size:12px;color:#3D1A29;line-height:1.6}.yr-hd{padding:6px 12px 3px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;background:#FFF8FB}.ftr{text-align:center;color:#C4A8B8;font-size:11px;padding:1rem;margin-top:4px}@media print{body{background:white;padding:.5rem}.sec{page-break-inside:avoid;margin-bottom:8px}.sh{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';

  const html =
    '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' +
    name +
    ' — CareerGlow Report</title><style>' +
    css +
    '</style></head><body><div class="wrap"><div class="hdr"><div class="logo">💖</div><div class="brand">CareerGlow — Career Report</div><div class="rname">' +
    name +
    "'s Career Report</div>" +
    (role ? '<div class="rrole">' + role + '</div>' : '') +
    '<div class="rdate">Generated ' +
    dateStr +
    ' · ' +
    totalEntries +
    ' total entries</div></div><div class="stats"><div class="stat"><div class="se">🏆</div><div class="sl">Wins</div><div class="sv">' +
    data.accomplishments.length +
    '</div></div><div class="stat"><div class="se">💼</div><div class="sl">Projects</div><div class="sv">' +
    data.projects.length +
    '</div></div><div class="stat"><div class="se">📈</div><div class="sl">Metrics</div><div class="sv">' +
    data.impact.length +
    '</div></div><div class="stat"><div class="se">🛠️</div><div class="sl">Skills</div><div class="sv">' +
    ((data.skills && data.skills.length) || 0) +
    '</div></div><div class="stat"><div class="se">💬</div><div class="sl">Feedback</div><div class="sv">' +
    data.feedback.length +
    '</div></div></div>' +
    (accs ? sec('Accomplishments', '🏆', accs) : '') +
    (projs ? sec('Projects', '💼', projs) : '') +
    (imps ? sec('Impact Metrics', '📈', imps) : '') +
    (buls ? sec('Resume Bullets', '✨', buls) : '') +
    (goals ? sec('5-Year Plan', '🗺️', goals) : '') +
    (skills ? sec('Skills', '🛠️', skills) : '') +
    (feed ? sec('Feedback', '💬', feed) : '') +
    '<div class="ftr">💖 Generated by CareerGlow — Your Private Career Vault · careerglow.app</div></div></body></html>';

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download =
    name.replace(/\s+/g, '_') + '_CareerGlow_Report_' + fileDate + '.html';
  a.click();
  URL.revokeObjectURL(url);
}

// ── Shared UI ──────────────────────────────────────────────────────────────────
function Pill({ name, children }) {
  const dark = useDark();
  const c = gc(name || 'sage', dark);
  return (
    <span
      style={{
        borderRadius: 20,
        fontWeight: 600,
        border: '1px solid ' + c.border,
        background: c.soft,
        color: c.text,
        fontSize: 11,
        padding: '3px 10px',
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
}

function Card({ children, style, glow }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <div
      style={{
        background: P.card,
        borderRadius: 20,
        border: '1.5px solid ' + (glow || P.border),
        padding: '1rem 1.25rem',
        boxShadow: '0 2px 14px ' + (glow || P.border) + '22',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Btn({ onClick, disabled, children, color, small }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const c = color ? gc(color, dark) : null;
  const bg = disabled
    ? P.dbg
    : c
    ? 'linear-gradient(135deg,' + c.border + ',' + c.soft + ')'
    : P.tabA;
  const tx = disabled ? P.dtx : c ? c.text : P.tabAt;
  const sh = disabled ? 'none' : '0 2px 8px ' + P.border + '66';
  function onEnt(e) {
    if (!disabled) e.currentTarget.style.transform = 'scale(1.04)';
  }
  function onLv(e) {
    e.currentTarget.style.transform = 'scale(1)';
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={onEnt}
      onMouseLeave={onLv}
      style={{
        background: bg,
        color: tx,
        border: 'none',
        borderRadius: 20,
        fontWeight: 600,
        padding: small ? '5px 14px' : '8px 18px',
        fontSize: small ? 12 : 13,
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxShadow: sh,
        transition: 'transform 0.1s',
      }}
    >
      {children}
    </button>
  );
}

function DateSel({ value, onChange }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const parts = value ? value.split(' ') : [];
  const mon = parts[0] || '',
    day = parts[1] || '',
    yr = parts[2] || '';
  function set(m, d, y) {
    onChange([m, d, y].filter(Boolean).join(' '));
  }
  const ss = {
    padding: '6px 10px',
    borderRadius: 20,
    border: '1.5px solid ' + P.border,
    background: P.inp,
    color: P.txt,
    fontSize: 12,
    cursor: 'pointer',
  };
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <select
        value={mon}
        onChange={(e) => set(e.target.value, day, yr)}
        style={ss}
      >
        <option value="">Month</option>
        {MONTHS.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>
      <select
        value={day}
        onChange={(e) => set(mon, e.target.value, yr)}
        style={{ ...ss, minWidth: 56 }}
      >
        <option value="">Day</option>
        {DAYS.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
      <select
        value={yr}
        onChange={(e) => set(mon, day, e.target.value)}
        style={ss}
      >
        <option value="">Year</option>
        {YEARS.map((y) => (
          <option key={y}>{y}</option>
        ))}
      </select>
    </div>
  );
}

function Sel({ value, onChange, opts, ph, sx }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <select
      value={value}
      onChange={onChange}
      style={{
        padding: '7px 12px',
        borderRadius: 20,
        border: '1.5px solid ' + P.border,
        background: P.inp,
        color: P.txt,
        fontSize: 12,
        width: '100%',
        boxSizing: 'border-box' as const,
        ...sx,
      }}
    >
      {ph && <option value="">{ph}</option>}
      {opts.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}

function Inp({ value, onChange, ph, sx, type }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <input
      type={type || 'text'}
      value={value || ''}
      onChange={onChange}
      placeholder={ph}
      style={{
        padding: '7px 14px',
        borderRadius: 20,
        border: '1.5px solid ' + P.border,
        background: P.inp,
        color: P.txt,
        fontSize: 13,
        width: '100%',
        outline: 'none',
        ...sx,
      }}
    />
  );
}

function Tex({ value, onChange, ph, rows }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <textarea
      value={value || ''}
      onChange={onChange}
      placeholder={ph}
      rows={rows || 3}
      style={{
        padding: '10px 14px',
        borderRadius: 16,
        border: '1.5px solid ' + P.border,
        background: P.inp,
        color: P.txt,
        fontSize: 13,
        width: '100%',
        resize: 'vertical',
        fontFamily: 'inherit',
      }}
    />
  );
}

function Lbl({ children }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <p
      style={{
        margin: '0 0 5px',
        fontSize: 12,
        fontWeight: 600,
        color: P.pri,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </p>
  );
}

function FF({ label, children }) {
  return (
    <div>
      <Lbl>{label}</Lbl>
      {children}
    </div>
  );
}
function FR({ children }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))',
        gap: 12,
      }}
    >
      {children}
    </div>
  );
}
function SC({ onSave, onCancel }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        justifyContent: 'flex-end',
        marginTop: 16,
      }}
    >
      <Btn onClick={onCancel} color="lilac" small>
        Cancel
      </Btn>
      <Btn onClick={onSave} small>
        Save ✨
      </Btn>
    </div>
  );
}

function Modal({ title, emoji, onClose, children }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  function onBg(e) {
    if (e.target === e.currentTarget) onClose();
  }
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: P.over,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(4px)',
      }}
      onClick={onBg}
    >
      <div
        style={{
          background: P.modal,
          borderRadius: 24,
          border: '2px solid ' + P.border,
          padding: '1.75rem',
          width: 'min(540px,92vw)',
          maxHeight: '85vh',
          overflowY: 'auto',
          boxShadow: '0 8px 40px ' + P.border + '44',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 18,
          }}
        >
          <h3
            style={{ margin: 0, fontSize: 17, fontWeight: 700, color: P.txt }}
          >
            {emoji} {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              background: P.tag,
              border: 'none',
              borderRadius: 50,
              width: 28,
              height: 28,
              cursor: 'pointer',
              color: P.pri,
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function SBar({ value, onChange, ph }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <div style={{ position: 'relative', flex: 1 }}>
      <span
        style={{
          position: 'absolute',
          left: 12,
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: 13,
          color: P.mut,
        }}
      >
        🔍
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={ph || 'Search...'}
        style={{
          padding: '7px 14px 7px 34px',
          borderRadius: 20,
          border: '1.5px solid ' + P.border,
          background: P.inp,
          color: P.txt,
          fontSize: 13,
          width: '100%',
          outline: 'none',
          boxSizing: 'border-box' as const,
        }}
      />
    </div>
  );
}

function Pager({ page, total, onPage }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  if (total <= 1) return null;
  return (
    <div
      style={{
        display: 'flex',
        gap: 8,
        justifyContent: 'center',
        marginTop: 10,
        alignItems: 'center',
      }}
    >
      <button
        onClick={() => onPage(Math.max(0, page - 1))}
        disabled={page === 0}
        style={{
          background: P.tag,
          border: 'none',
          borderRadius: 20,
          padding: '4px 12px',
          cursor: page === 0 ? 'not-allowed' : 'pointer',
          color: P.mut,
          fontSize: 12,
        }}
      >
        ← Prev
      </button>
      <span style={{ fontSize: 12, color: P.mut }}>
        Page {page + 1} of {total}
      </span>
      <button
        onClick={() => onPage(Math.min(total - 1, page + 1))}
        disabled={page === total - 1}
        style={{
          background: P.tag,
          border: 'none',
          borderRadius: 20,
          padding: '4px 12px',
          cursor: page === total - 1 ? 'not-allowed' : 'pointer',
          color: P.mut,
          fontSize: 12,
        }}
      >
        Next →
      </button>
    </div>
  );
}

function Empty({ emoji, label, onAdd }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  return (
    <div style={{ textAlign: 'center', padding: '3rem 1rem', color: P.mut }}>
      <div style={{ fontSize: 44, marginBottom: 12 }}>{emoji}</div>
      <p style={{ margin: '0 0 16px', fontSize: 14 }}>
        No {label} yet — add your first one!
      </p>
      {onAdd && <Btn onClick={onAdd}>+ Add {label}</Btn>}
    </div>
  );
}

function LiveClock() {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const h = now.getHours() % 12 || 12,
    m = String(now.getMinutes()).padStart(2, '0'),
    s = String(now.getSeconds()).padStart(2, '0'),
    ap = now.getHours() >= 12 ? 'PM' : 'AM';
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return (
    <div style={{ textAlign: 'right', lineHeight: 1.3 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: P.pri }}>
        {h}:{m}:{s} {ap}
      </div>
      <div style={{ fontSize: 10, color: P.mut }}>
        {days[now.getDay()]}, {MONTHS[now.getMonth()]} {now.getDate()}{' '}
        {now.getFullYear()}
      </div>
    </div>
  );
}

// ── Welcome / PIN ──────────────────────────────────────────────────────────────
// In-memory store for PIN/name/palette (replaces localStorage for artifact compatibility)
const memStore: { name?: string; pin?: string; palette?: string } = {};

function Welcome({ onEnter }) {
  const [step, setStep] = useState('name');
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [pin, setPin] = useState('');
  const [pin2, setPin2] = useState('');
  const [err, setErr] = useState('');
  const [selPalette, setSelPalette] = useState('blossom');

  // Live preview of the selected palette on the welcome screen
  const PW = getPalette(selPalette, false);
  const accW = getAccents(selPalette);

  useEffect(() => {
    if (memStore.name) {
      setName(memStore.name);
      setSelPalette(memStore.palette || 'blossom');
      setStep('unlock');
    }
  }, []);

  function goTheme() {
    if (!name.trim()) return;
    setStep('theme');
  }
  function goPin() {
    setStep('setpin');
  }
  function saveNew() {
    if (pin.length < 4) {
      setErr('PIN must be at least 4 digits');
      return;
    }
    if (pin !== pin2) {
      setErr("PINs don't match");
      return;
    }
    const fullName = name.trim() + (role ? ' — ' + role : '');
    memStore.name = fullName;
    memStore.pin = pin;
    memStore.palette = selPalette;
    fireConfetti();
    setTimeout(() => onEnter(fullName, selPalette), 400);
  }
  function checkPin() {
    if (pin === memStore.pin) {
      fireConfetti();
      setTimeout(
        () => onEnter(memStore.name || name, memStore.palette || 'blossom'),
        400
      );
    } else {
      setErr('Wrong PIN — try again');
      setPin('');
    }
  }
  function reset() {
    if (!window.confirm('This will clear your session. Are you sure?')) return;
    memStore.name = undefined;
    memStore.pin = undefined;
    memStore.palette = undefined;
    setStep('name');
    setName('');
    setRole('');
    setPin('');
    setPin2('');
    setErr('');
    setSelPalette('blossom');
  }

  const ibox = {
    padding: '12px 16px',
    borderRadius: 20,
    border: '1.5px solid ' + PW.border,
    background: PW.inp,
    color: PW.txt,
    fontSize: 14,
    width: '100%',
    outline: 'none',
    boxSizing: 'border-box' as const,
    transition: 'border-color 0.3s,background 0.3s',
  };
  const pbox = {
    ...ibox,
    fontSize: 22,
    letterSpacing: 8,
    textAlign: 'center' as const,
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: PW.bg,
        padding: '2rem',
        transition: 'background 0.4s',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 460, width: '100%' }}>
        <div style={{ fontSize: 60, marginBottom: 10 }}>{PW.logo}</div>
        <h1
          style={{
            margin: '0 0 4px',
            fontSize: 32,
            fontWeight: 900,
            background:
              'linear-gradient(135deg,' + accW.a1 + ',' + accW.a2 + ')',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            transition: 'all 0.3s',
          }}
        >
          CareerGlow
        </h1>
        <p style={{ margin: '0 0 24px', fontSize: 13, color: PW.mut }}>
          Your private career vault ✨
        </p>
        <div
          style={{
            background: PW.card,
            borderRadius: 28,
            border: '1.5px solid ' + PW.border,
            padding: '1.75rem',
            boxShadow: '0 8px 48px ' + PW.border + '33',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            transition: 'all 0.3s',
          }}
        >
          {step === 'name' && (
            <>
              <div style={{ textAlign: 'left' }}>
                <Lbl>Your name *</Lbl>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && goTheme()}
                  placeholder="e.g. Comfort"
                  autoFocus
                  style={ibox}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <Lbl>Your role / title</Lbl>
                <input
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && goTheme()}
                  placeholder="e.g. Operations Manager"
                  style={ibox}
                />
              </div>
              <button
                onClick={goTheme}
                disabled={!name.trim()}
                style={{
                  background: name.trim()
                    ? 'linear-gradient(135deg,' + accW.a1 + ',' + accW.a2 + ')'
                    : '#CBD5E1',
                  color: name.trim() ? '#fff' : '#94A3B8',
                  border: 'none',
                  borderRadius: 20,
                  fontWeight: 700,
                  padding: '12px',
                  fontSize: 14,
                  cursor: name.trim() ? 'pointer' : 'not-allowed',
                  marginTop: 4,
                  transition: 'all 0.3s',
                }}
              >
                Next → Pick your theme 🎨
              </button>
            </>
          )}

          {step === 'theme' && (
            <>
              <p
                style={{
                  margin: 0,
                  fontSize: 15,
                  fontWeight: 700,
                  color: PW.txt,
                }}
              >
                Hi <b>{name.trim()}</b>! Pick your vibe 🎨
              </p>
              <p style={{ margin: '0 0 4px', fontSize: 12, color: PW.mut }}>
                This sets the colour theme for your whole app. You can't change
                it later, so choose wisely!
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 10,
                }}
              >
                {PALETTE_KEYS.map((pk) => {
                  const pal = PALETTES[pk];
                  const PLt = getPalette(pk, false);
                  const isSelected = selPalette === pk;
                  return (
                    <button
                      key={pk}
                      onClick={() => setSelPalette(pk)}
                      style={{
                        padding: '14px 12px',
                        borderRadius: 20,
                        border: isSelected
                          ? '3px solid ' + PLt.pri
                          : '2px solid ' + PLt.border,
                        background: isSelected ? PLt.tabA : PLt.tag,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.2s',
                        transform: isSelected ? 'scale(1.04)' : 'scale(1)',
                        boxShadow: isSelected
                          ? '0 4px 20px ' + PLt.border + '88'
                          : 'none',
                      }}
                    >
                      <div style={{ fontSize: 22, marginBottom: 4 }}>
                        {PLt.logo}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: isSelected ? PLt.tabAt : PLt.txt,
                        }}
                      >
                        {pal.label}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: isSelected ? PLt.tabAt : PLt.mut,
                          marginTop: 2,
                        }}
                      >
                        {pal.desc}
                      </div>
                      <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                        {PLt.sg.slice(0, 3).map((g, i) => (
                          <div
                            key={i}
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: '50%',
                              background: g,
                              border: '1px solid ' + PLt.border,
                            }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
              <button
                onClick={goPin}
                style={{
                  background:
                    'linear-gradient(135deg,' + accW.a1 + ',' + accW.a2 + ')',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 20,
                  fontWeight: 700,
                  padding: '12px',
                  fontSize: 14,
                  cursor: 'pointer',
                  marginTop: 4,
                  transition: 'all 0.3s',
                }}
              >
                Looks good → Set PIN 🔐
              </button>
              <button
                onClick={() => setStep('name')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: PW.mut,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                ← Back
              </button>
            </>
          )}

          {step === 'setpin' && (
            <>
              <p style={{ margin: 0, fontSize: 14, color: PW.txt }}>
                Almost there! Set a PIN to protect your vault 🔐
              </p>
              <div style={{ textAlign: 'left' }}>
                <Lbl>Create PIN (min 4 digits)</Lbl>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setErr('');
                  }}
                  placeholder="••••"
                  style={pbox}
                />
              </div>
              <div style={{ textAlign: 'left' }}>
                <Lbl>Confirm PIN</Lbl>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin2}
                  onChange={(e) => {
                    setPin2(e.target.value);
                    setErr('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && saveNew()}
                  placeholder="••••"
                  style={pbox}
                />
              </div>
              {err && (
                <p style={{ margin: 0, color: accW.a1, fontSize: 13 }}>{err}</p>
              )}
              <button
                onClick={saveNew}
                style={{
                  background:
                    'linear-gradient(135deg,' + accW.a1 + ',' + accW.a2 + ')',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 20,
                  fontWeight: 700,
                  padding: '12px',
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              >
                Enter my vault ✨
              </button>
              <button
                onClick={() => setStep('theme')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: PW.mut,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                ← Back
              </button>
            </>
          )}

          {step === 'unlock' && (
            <>
              <p style={{ margin: 0, fontSize: 14, color: PW.txt }}>
                Welcome back! {PW.logo} Enter your PIN.
              </p>
              <div style={{ textAlign: 'left' }}>
                <Lbl>Your PIN</Lbl>
                <input
                  type="password"
                  inputMode="numeric"
                  value={pin}
                  onChange={(e) => {
                    setPin(e.target.value);
                    setErr('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && checkPin()}
                  placeholder="••••"
                  autoFocus
                  style={pbox}
                />
              </div>
              {err && (
                <p style={{ margin: 0, color: accW.a1, fontSize: 13 }}>{err}</p>
              )}
              <button
                onClick={checkPin}
                style={{
                  background:
                    'linear-gradient(135deg,' + accW.a1 + ',' + accW.a2 + ')',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 20,
                  fontWeight: 700,
                  padding: '12px',
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
              >
                Unlock 🔓
              </button>
              <button
                onClick={reset}
                style={{
                  background: 'none',
                  border: 'none',
                  color: PW.mut,
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                Reset vault (clears all data)
              </button>
            </>
          )}
        </div>
        <p style={{ margin: '16px 0 0', fontSize: 11, color: PW.mut }}>
          Your data stays private — saved only in this session 🔒
        </p>
      </div>
    </div>
  );
}

// ── Career Score Widget ────────────────────────────────────────────────────────
function ScoreWidget({ data, streak }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const score = calcScore(data);
  const lv = getLevel(score);
  const ptsToNext = lv.next ? lv.next - score : 0;
  const LEVELS = [
    { label: 'Starter 🌱', pts: 0, color: '#6EE7B7' },
    { label: 'Rising Star ⭐', pts: 60, color: '#93C5FD' },
    { label: 'Pro 💎', pts: 150, color: '#C4B5FD' },
    { label: 'All-Star 🌟', pts: 300, color: '#F0ABFC' },
    { label: 'Legend 👑', pts: 500, color: '#FCD34D' },
  ];
  const howTo = [
    { action: 'Log an accomplishment', pts: 10, emoji: '🏆' },
    { action: 'Complete a project', pts: 15, emoji: '💼' },
    { action: 'Add an impact metric', pts: 12, emoji: '📈' },
    { action: 'Log positive feedback', pts: 8, emoji: '💬' },
    { action: 'Tick off a goal', pts: 20, emoji: '🗺️' },
    { action: 'Add Advanced/Expert skill', pts: 10, emoji: '🛠️' },
  ];
  return (
    <Card style={{ background: P.sg[0], marginBottom: 16 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ flex: 1, minWidth: 200 }}>
          <p
            style={{
              margin: '0 0 2px',
              fontSize: 12,
              fontWeight: 700,
              color: P.pri,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            Career Level
          </p>
          <p
            style={{
              margin: '0 0 6px',
              fontSize: 22,
              fontWeight: 900,
              color: lv.color,
            }}
          >
            {lv.label}
          </p>
          <div
            style={{
              width: '100%',
              maxWidth: 260,
              height: 10,
              borderRadius: 10,
              background: P.tag,
              overflow: 'hidden',
              marginBottom: 6,
            }}
          >
            <div
              style={{
                width: lv.pct + '%',
                height: '100%',
                borderRadius: 10,
                background:
                  'linear-gradient(90deg,' + lv.color + ',' + acc.a1 + ')',
                transition: 'width 0.8s ease',
              }}
            />
          </div>
          <p style={{ margin: '0 0 12px', fontSize: 11, color: P.mut }}>
            {score} pts
            {lv.next
              ? ' — only ' +
                ptsToNext +
                ' pts to ' +
                lv.next +
                ' (' +
                getLevel(lv.next).label +
                ')'
              : ''}
          </p>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {LEVELS.map(function (l, i) {
              const done = score >= l.pts;
              return (
                <div
                  key={i}
                  style={{
                    fontSize: 10,
                    padding: '2px 8px',
                    borderRadius: 20,
                    background: done ? l.color : P.tag,
                    color: done ? '#fff' : P.mut,
                    fontWeight: done ? 700 : 400,
                    transition: 'all 0.3s',
                  }}
                >
                  {l.label}
                </div>
              );
            })}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <div style={{ textAlign: 'center', minWidth: 60 }}>
            <div style={{ fontSize: 32 }}>
              {streak.count >= 7 ? '🔥' : streak.count >= 3 ? '⚡' : '✨'}
            </div>
            <p
              style={{
                margin: '2px 0 0',
                fontSize: 20,
                fontWeight: 900,
                color: P.pri,
              }}
            >
              {streak.count}
            </p>
            <p style={{ margin: 0, fontSize: 11, color: P.mut }}>day streak</p>
          </div>
          {lv.next && (
            <div
              style={{
                background: P.card,
                borderRadius: 16,
                padding: '10px 12px',
                border: '1px solid ' + P.border,
                minWidth: 160,
              }}
            >
              <p
                style={{
                  margin: '0 0 8px',
                  fontSize: 11,
                  fontWeight: 700,
                  color: P.pri,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                }}
              >
                Earn more points
              </p>
              {howTo.map(function (h, i) {
                return (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontSize: 11, color: P.mut }}>
                      {h.emoji} {h.action}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: lv.color,
                        marginLeft: 8,
                      }}
                    >
                      +{h.pts}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

// ── Accomplishments ────────────────────────────────────────────────────────────
function AccomplishmentsTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [fCat, setFCat] = useState('');
  const [page, setPage] = useState(0);
  const PG = 8;
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));

  function openAdd() {
    setForm({ title: '', date: '', category: '', description: '', metric: '' });
    setModal('add');
  }
  function openEdit(item) {
    setForm({
      ...item,
      _custom: ALL_CATS.includes(item.category) ? '' : item.category || '',
    });
    setModal(item.id);
  }
  function save() {
    if (!form.title) return;
    if (modal === 'add') {
      setData((d) => ({
        ...d,
        accomplishments: [...d.accomplishments, { ...form, id: Date.now() }],
      }));
      fireConfetti();
    } else
      setData((d) => ({
        ...d,
        accomplishments: d.accomplishments.map((a) =>
          a.id === modal ? { ...form, id: modal } : a
        ),
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({
      ...d,
      accomplishments: d.accomplishments.filter((a) => a.id !== id),
    }));
  }

  const filtered = data.accomplishments
    .filter((a) => {
      const q = search.toLowerCase();
      return (
        (!q ||
          (a.title || '').toLowerCase().includes(q) ||
          (a.description || '').toLowerCase().includes(q) ||
          (a.metric || '').toLowerCase().includes(q)) &&
        (!fCat || a.category === fCat)
      );
    })
    .slice()
    .reverse();
  const pages = Math.ceil(filtered.length / PG);
  const paged = filtered.slice(page * PG, (page + 1) * PG);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          🏆 {data.accomplishments.length} total
        </p>
        <Btn onClick={openAdd} small>
          + Add accomplishment
        </Btn>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginBottom: 12,
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <SBar
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(0);
            }}
            ph="Search accomplishments..."
          />
        </div>
        <div style={{ flexShrink: 0, width: 160 }}>
          <Sel
            value={fCat}
            onChange={(e) => {
              setFCat(e.target.value);
              setPage(0);
            }}
            opts={ALL_CATS}
            ph="All categories"
            sx={{ width: '100%' }}
          />
        </div>
      </div>
      {filtered.length === 0 ? (
        <Empty emoji="🌟" label="accomplishments" onAdd={openAdd} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {paged.map((a) => (
            <Card key={a.id} glow={COLORS[CAT_COLOR[a.category] || 'sage']?.b}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      marginBottom: 6,
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{ fontWeight: 700, fontSize: 14, color: P.txt }}
                    >
                      {a.title}
                    </span>
                    {a.category && (
                      <Pill name={CAT_COLOR[a.category] || 'sage'}>
                        {a.category}
                      </Pill>
                    )}
                    {a.date && (
                      <span
                        style={{
                          fontSize: 11,
                          color: P.mut,
                          background: P.tag,
                          borderRadius: 20,
                          padding: '2px 8px',
                        }}
                      >
                        {a.date}
                      </span>
                    )}
                  </div>
                  {a.description && (
                    <p
                      style={{
                        margin: '0 0 6px',
                        fontSize: 13,
                        color: P.mut,
                        lineHeight: 1.6,
                      }}
                    >
                      {a.description}
                    </p>
                  )}
                  {a.metric && (
                    <div
                      style={{
                        fontSize: 12,
                        color: gc('mint', dark).text,
                        background: gc('mint', dark).soft,
                        display: 'inline-flex',
                        gap: 4,
                        padding: '3px 10px',
                        borderRadius: 20,
                        border: '1px solid ' + COLORS.mint.b,
                      }}
                    >
                      📊 {a.metric}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
                  <button
                    onClick={() => openEdit(a)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => del(a.id)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </Card>
          ))}
          <Pager page={page} total={pages} onPage={setPage} />
        </div>
      )}
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="🌟"
          title={modal === 'add' ? 'Add accomplishment' : 'Edit accomplishment'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FF label="Title *">
              <Inp
                value={form.title}
                onChange={f('title')}
                ph="What did you accomplish?"
              />
            </FF>
            <FR>
              <FF label="Date">
                <DateSel
                  value={form.date || ''}
                  onChange={(v) => setForm((pr) => ({ ...pr, date: v }))}
                />
              </FF>
              <FF label="Category">
                <Sel
                  value={
                    ALL_CATS.includes(form.category)
                      ? form.category
                      : form.category
                      ? 'Other'
                      : ''
                  }
                  onChange={(e) => {
                    if (e.target.value === 'Other')
                      setForm((pr) => ({
                        ...pr,
                        category: 'Other',
                        _custom: '',
                      }));
                    else
                      setForm((pr) => ({
                        ...pr,
                        category: e.target.value,
                        _custom: '',
                      }));
                  }}
                  opts={ALL_CATS}
                  ph="Select..."
                />
                {(form.category === 'Other' ||
                  (!ALL_CATS.includes(form.category) && form.category)) && (
                  <Inp
                    value={form._custom || ''}
                    onChange={(e) =>
                      setForm((pr) => ({
                        ...pr,
                        category: e.target.value || 'Other',
                        _custom: e.target.value,
                      }))
                    }
                    ph="Type your category..."
                    sx={{ marginTop: 6 }}
                  />
                )}
              </FF>
            </FR>
            <FF label="Description">
              <Tex
                value={form.description}
                onChange={f('description')}
                ph="What was the context and what did you do?"
              />
            </FF>
            <FF label="Quantifiable metric">
              <Inp
                value={form.metric}
                onChange={f('metric')}
                ph="e.g. Reduced costs by 40%, grew team by 5"
              />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Projects ───────────────────────────────────────────────────────────────────
function ProjectsTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [fSt, setFSt] = useState('');
  const [page, setPage] = useState(0);
  const PG = 6;
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));
  function openAdd() {
    setForm({
      name: '',
      status: 'To Do',
      role: '',
      description: '',
      outcome: '',
      tech: '',
    });
    setModal('add');
  }
  function openEdit(pr) {
    setForm({ ...pr });
    setModal(pr.id);
  }
  function save() {
    if (!form.name) return;
    if (modal === 'add')
      setData((d) => ({
        ...d,
        projects: [...d.projects, { ...form, id: Date.now() }],
      }));
    else
      setData((d) => ({
        ...d,
        projects: d.projects.map((pr) =>
          pr.id === modal ? { ...form, id: modal } : pr
        ),
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({
      ...d,
      projects: d.projects.filter((pr) => pr.id !== id),
    }));
  }
  const filtered = data.projects.filter((pr) => {
    const q = search.toLowerCase();
    return (
      (!q ||
        (pr.name || '').toLowerCase().includes(q) ||
        (pr.role || '').toLowerCase().includes(q) ||
        (pr.outcome || '').toLowerCase().includes(q)) &&
      (!fSt || pr.status === fSt)
    );
  });
  const pages = Math.ceil(filtered.length / PG);
  const paged = filtered.slice(page * PG, (page + 1) * PG);
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          💼 {data.projects.length} total
        </p>
        <Btn onClick={openAdd} small>
          + Add project
        </Btn>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginBottom: 12,
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <SBar
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(0);
            }}
            ph="Search projects..."
          />
        </div>
        <div style={{ flexShrink: 0, width: 150 }}>
          <Sel
            value={fSt}
            onChange={(e) => {
              setFSt(e.target.value);
              setPage(0);
            }}
            opts={Object.keys(STATUS_COLOR)}
            ph="All statuses"
            sx={{ width: '100%' }}
          />
        </div>
      </div>
      {filtered.length === 0 ? (
        <Empty emoji="💼" label="projects" onAdd={openAdd} />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))',
            gap: 12,
          }}
        >
          {paged.map((pr) => (
            <Card
              key={pr.id}
              glow={COLORS[STATUS_COLOR[pr.status] || 'sage']?.b}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <Pill name={STATUS_COLOR[pr.status] || 'sage'}>
                  {pr.status}
                </Pill>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    onClick={() => openEdit(pr)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => del(pr.id)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p
                style={{
                  margin: '0 0 4px',
                  fontWeight: 700,
                  fontSize: 14,
                  color: P.txt,
                }}
              >
                {pr.name}
              </p>
              {pr.role && (
                <p style={{ margin: '0 0 4px', fontSize: 12, color: P.mut }}>
                  Role: {pr.role}
                </p>
              )}
              {pr.description && (
                <p
                  style={{
                    margin: '0 0 6px',
                    fontSize: 12,
                    color: P.mut,
                    lineHeight: 1.6,
                  }}
                >
                  {pr.description}
                </p>
              )}
              {pr.outcome && (
                <div
                  style={{
                    fontSize: 12,
                    color: gc('mint', dark).text,
                    background: gc('mint', dark).soft,
                    padding: '3px 10px',
                    borderRadius: 20,
                    display: 'inline-block',
                    marginBottom: 4,
                  }}
                >
                  ✓ {pr.outcome}
                </div>
              )}
              {pr.tech && (
                <div
                  style={{
                    fontSize: 11,
                    color: P.mut,
                    background: P.tag,
                    padding: '2px 8px',
                    borderRadius: 20,
                    display: 'inline-block',
                  }}
                >
                  {pr.tech}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
      <Pager page={page} total={pages} onPage={setPage} />
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="💼"
          title={modal === 'add' ? 'Add project' : 'Edit project'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FF label="Project name *">
              <Inp
                value={form.name}
                onChange={f('name')}
                ph="Name of the project"
              />
            </FF>
            <FR>
              <FF label="Status">
                <Sel
                  value={form.status || 'In progress'}
                  onChange={f('status')}
                  opts={Object.keys(STATUS_COLOR)}
                />
              </FF>
              <FF label="Your role">
                <Inp
                  value={form.role}
                  onChange={f('role')}
                  ph="e.g. Tech Lead"
                />
              </FF>
            </FR>
            <FF label="Description">
              <Tex
                value={form.description}
                onChange={f('description')}
                rows={2}
              />
            </FF>
            <FF label="Outcome / result">
              <Inp
                value={form.outcome}
                onChange={f('outcome')}
                ph="What was the impact?"
              />
            </FF>
            <FF label="Tech / tools used">
              <Inp
                value={form.tech}
                onChange={f('tech')}
                ph="e.g. React, AWS, Python"
              />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Impact ─────────────────────────────────────────────────────────────────────
function ImpactTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));
  function openAdd() {
    setForm({
      area: '',
      metric: '',
      baseline: '',
      current: '',
      date: '',
      notes: '',
    });
    setModal('add');
  }
  function openEdit(i) {
    setForm({ ...i });
    setModal(i.id);
  }
  function save() {
    if (!form.metric) return;
    if (modal === 'add')
      setData((d) => ({
        ...d,
        impact: [...d.impact, { ...form, id: Date.now() }],
      }));
    else
      setData((d) => ({
        ...d,
        impact: d.impact.map((i) =>
          i.id === modal ? { ...form, id: modal } : i
        ),
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({ ...d, impact: d.impact.filter((i) => i.id !== id) }));
  }
  const filtered = data.impact.filter((i) => {
    const q = search.toLowerCase();
    return (
      !q ||
      (i.metric || '').toLowerCase().includes(q) ||
      (i.area || '').toLowerCase().includes(q) ||
      (i.notes || '').toLowerCase().includes(q)
    );
  });
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          📈 {data.impact.length} total
        </p>
        <Btn onClick={openAdd} small>
          + Add metric
        </Btn>
      </div>
      <div style={{ marginBottom: 12 }}>
        <SBar
          value={search}
          onChange={setSearch}
          ph="Search impact metrics..."
        />
      </div>
      {filtered.length === 0 ? (
        <Empty emoji="📈" label="impact metrics" onAdd={openAdd} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((item) => (
            <Card
              key={item.id}
              glow={COLORS[IMP_COLOR[item.area] || 'sage']?.b}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      marginBottom: 8,
                      flexWrap: 'wrap',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      style={{ fontWeight: 700, fontSize: 14, color: P.txt }}
                    >
                      {item.metric}
                    </span>
                    {item.area && (
                      <Pill name={IMP_COLOR[item.area] || 'sage'}>
                        {item.area}
                      </Pill>
                    )}
                    {item.date && (
                      <span
                        style={{
                          fontSize: 11,
                          color: P.mut,
                          background: P.tag,
                          borderRadius: 20,
                          padding: '2px 8px',
                        }}
                      >
                        {item.date}
                      </span>
                    )}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'center',
                      flexWrap: 'wrap',
                    }}
                  >
                    {item.baseline && (
                      <div
                        style={{
                          fontSize: 13,
                          background: P.tag,
                          padding: '4px 12px',
                          borderRadius: 20,
                          color: P.mut,
                        }}
                      >
                        Before: <b>{item.baseline}</b>
                      </div>
                    )}
                    {item.baseline && item.current && (
                      <span style={{ fontSize: 16, color: P.pri }}>→</span>
                    )}
                    {item.current && (
                      <div
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: gc('mint', dark).text,
                          background: gc('mint', dark).soft,
                          padding: '4px 12px',
                          borderRadius: 20,
                          border: '1px solid ' + COLORS.mint.b,
                        }}
                      >
                        {item.current}
                      </div>
                    )}
                  </div>
                  {item.notes && (
                    <p
                      style={{ margin: '8px 0 0', fontSize: 13, color: P.mut }}
                    >
                      {item.notes}
                    </p>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
                  <button
                    onClick={() => openEdit(item)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => del(item.id)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="📈"
          title={modal === 'add' ? 'Add impact metric' : 'Edit impact metric'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FF label="Metric name *">
              <Inp
                value={form.metric}
                onChange={f('metric')}
                ph="e.g. Page load time, ARR, Team size"
              />
            </FF>
            <FR>
              <FF label="Area">
                <Sel
                  value={form.area || ''}
                  onChange={f('area')}
                  opts={Object.keys(IMP_COLOR)}
                  ph="Select..."
                />
              </FF>
              <FF label="Date">
                <DateSel
                  value={form.date || ''}
                  onChange={(v) => setForm((pr) => ({ ...pr, date: v }))}
                />
              </FF>
            </FR>
            <FR>
              <FF label="Baseline (before)">
                <Inp
                  value={form.baseline}
                  onChange={f('baseline')}
                  ph="e.g. 4.2s"
                />
              </FF>
              <FF label="Current / after">
                <Inp
                  value={form.current}
                  onChange={f('current')}
                  ph="e.g. 1.1s"
                />
              </FF>
            </FR>
            <FF label="Notes">
              <Tex value={form.notes} onChange={f('notes')} rows={2} />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Skills ─────────────────────────────────────────────────────────────────────
function SkillsTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));
  function openAdd() {
    setForm({
      name: '',
      level: 'Beginner',
      category: '',
      target: '',
      cert: '',
      notes: '',
    });
    setModal('add');
  }
  function openEdit(s) {
    setForm({ ...s });
    setModal(s.id);
  }
  function save() {
    if (!form.name) return;
    if (modal === 'add')
      setData((d) => ({
        ...d,
        skills: [...d.skills, { ...form, id: Date.now() }],
      }));
    else
      setData((d) => ({
        ...d,
        skills: d.skills.map((s) =>
          s.id === modal ? { ...form, id: modal } : s
        ),
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s.id !== id) }));
  }
  const lvPct = { Beginner: 25, Intermediate: 50, Advanced: 75, Expert: 100 };
  const filtered = data.skills.filter((s) => {
    const q = search.toLowerCase();
    return (
      !q ||
      (s.name || '').toLowerCase().includes(q) ||
      (s.category || '').toLowerCase().includes(q)
    );
  });
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          🛠️ {data.skills.length} skills tracked
        </p>
        <Btn onClick={openAdd} small>
          + Add skill
        </Btn>
      </div>
      <div style={{ marginBottom: 12 }}>
        <SBar value={search} onChange={setSearch} ph="Search skills..." />
      </div>
      {filtered.length === 0 ? (
        <Empty emoji="🛠️" label="skills" onAdd={openAdd} />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill,minmax(240px,1fr))',
            gap: 12,
          }}
        >
          {filtered.map((s) => (
            <Card key={s.id} glow={COLORS[SKILL_COLOR[s.level] || 'sage']?.b}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: 8,
                }}
              >
                <Pill name={SKILL_COLOR[s.level] || 'sage'}>{s.level}</Pill>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    onClick={() => openEdit(s)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => del(s.id)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <p
                style={{
                  margin: '0 0 6px',
                  fontWeight: 700,
                  fontSize: 14,
                  color: P.txt,
                }}
              >
                {s.name}
              </p>
              {s.category && (
                <p style={{ margin: '0 0 8px', fontSize: 12, color: P.mut }}>
                  {s.category}
                </p>
              )}
              <div
                style={{
                  width: '100%',
                  height: 6,
                  borderRadius: 10,
                  background: P.tag,
                  overflow: 'hidden',
                  marginBottom: 4,
                }}
              >
                <div
                  style={{
                    width: (lvPct[s.level] || 0) + '%',
                    height: '100%',
                    borderRadius: 10,
                    background:
                      'linear-gradient(90deg,' +
                      COLORS[SKILL_COLOR[s.level]]?.b +
                      ',#F9A8C9)',
                    transition: 'width 0.6s ease',
                  }}
                />
              </div>
              {s.target && (
                <p style={{ margin: '4px 0 0', fontSize: 11, color: P.mut }}>
                  🎯 Target: {s.target}
                </p>
              )}
              {s.cert && (
                <p
                  style={{
                    margin: '2px 0 0',
                    fontSize: 11,
                    color: gc('gold', dark).text,
                  }}
                >
                  🏆 {s.cert}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="🛠️"
          title={modal === 'add' ? 'Add skill' : 'Edit skill'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FF label="Skill name *">
              <Inp
                value={form.name}
                onChange={f('name')}
                ph="e.g. Python, Public Speaking, Excel"
              />
            </FF>
            <FR>
              <FF label="Level">
                <Sel
                  value={form.level || 'Beginner'}
                  onChange={f('level')}
                  opts={SKILL_LEVELS}
                />
              </FF>
              <FF label="Category">
                <Inp
                  value={form.category}
                  onChange={f('category')}
                  ph="e.g. Technical, Soft skill"
                />
              </FF>
            </FR>
            <FF label="Target date">
              <DateSel
                value={form.target || ''}
                onChange={(v) => setForm((pr) => ({ ...pr, target: v }))}
              />
            </FF>
            <FF label="Certification (if any)">
              <Inp
                value={form.cert}
                onChange={f('cert')}
                ph="e.g. AWS Certified Solutions Architect"
              />
            </FF>
            <FF label="Notes">
              <Tex value={form.notes} onChange={f('notes')} rows={2} />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── 5-Year Plan ────────────────────────────────────────────────────────────────
function PlanTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [editV, setEditV] = useState(false);
  const [vDraft, setVDraft] = useState(data.plan.vision);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));
  const YRS = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];
  const CATS = ['Career', 'Skills', 'Network', 'Personal', 'Financial'];
  const YRC = ['#F9A8C9', '#C4B5FD', '#FDBA74', '#6EE7B7', '#93C5FD'];
  function openAdd() {
    setForm({
      year: 'Year 1',
      category: 'Career',
      goal: '',
      why: '',
      m1: '',
      m2: '',
    });
    setModal('add');
  }
  function openEdit(g) {
    setForm({ ...g });
    setModal(g.id);
  }
  function save() {
    if (!form.goal) return;
    if (modal === 'add')
      setData((d) => ({
        ...d,
        plan: {
          ...d.plan,
          goals: [...d.plan.goals, { ...form, id: Date.now(), done: false }],
        },
      }));
    else
      setData((d) => ({
        ...d,
        plan: {
          ...d.plan,
          goals: d.plan.goals.map((g) =>
            g.id === modal ? { ...form, id: modal } : g
          ),
        },
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({
      ...d,
      plan: { ...d.plan, goals: d.plan.goals.filter((g) => g.id !== id) },
    }));
  }
  function toggle(id) {
    setData((d) => ({
      ...d,
      plan: {
        ...d.plan,
        goals: d.plan.goals.map((g) =>
          g.id === id ? { ...g, done: !g.done } : g
        ),
      },
    }));
  }
  function saveV() {
    setData((d) => ({ ...d, plan: { ...d.plan, vision: vDraft } }));
    setEditV(false);
  }
  return (
    <div>
      <Card style={{ marginBottom: 16, background: P.sg[0] }}>
        <p
          style={{
            margin: '0 0 8px',
            fontSize: 12,
            fontWeight: 700,
            color: P.pri,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          ✨ Your 5-year vision
        </p>
        {editV ? (
          <div>
            <Tex
              value={vDraft}
              onChange={(e) => setVDraft(e.target.value)}
              ph="Where do you want to be in 5 years?"
              rows={3}
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <Btn onClick={saveV} small>
                Save ✨
              </Btn>
              <Btn
                onClick={() => {
                  setVDraft(data.plan.vision);
                  setEditV(false);
                }}
                color="lilac"
                small
              >
                Cancel
              </Btn>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.75,
                color: data.plan.vision ? P.txt : P.mut,
                fontStyle: data.plan.vision ? 'normal' : 'italic',
                flex: 1,
              }}
            >
              {data.plan.vision || 'Tap edit to write your vision...'}
            </p>
            <button
              onClick={() => {
                setVDraft(data.plan.vision);
                setEditV(true);
              }}
              style={{
                background: P.tag,
                border: 'none',
                borderRadius: 12,
                padding: '4px 10px',
                cursor: 'pointer',
                marginLeft: 12,
                fontSize: 12,
                color: P.pri,
              }}
            >
              ✏️ Edit
            </button>
          </div>
        )}
      </Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          🗺️ {data.plan.goals.length} goals
        </p>
        <Btn onClick={openAdd} small>
          + Add goal
        </Btn>
      </div>
      {data.plan.goals.length === 0 ? (
        <Empty emoji="🗺️" label="goals" onAdd={openAdd} />
      ) : (
        YRS.map((yr, yi) => {
          const goals = data.plan.goals.filter((g) => g.year === yr);
          if (!goals.length) return null;
          return (
            <div key={yr} style={{ marginBottom: 16 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    background: YRC[yi],
                  }}
                />
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    fontWeight: 700,
                    color: P.txt,
                  }}
                >
                  {yr}
                </p>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  paddingLeft: 18,
                  borderLeft: '2px dashed ' + YRC[yi],
                }}
              >
                {goals.map((g) => (
                  <Card key={g.id} style={{ opacity: g.done ? 0.6 : 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'flex-start',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={g.done || false}
                        onChange={() => toggle(g.id)}
                        style={{
                          marginTop: 3,
                          cursor: 'pointer',
                          accentColor: P.pri,
                        }}
                      />
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: 'flex',
                            gap: 8,
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            marginBottom: 4,
                          }}
                        >
                          <span
                            style={{
                              fontWeight: 700,
                              fontSize: 14,
                              color: P.txt,
                              textDecoration: g.done ? 'line-through' : 'none',
                            }}
                          >
                            {g.goal}
                          </span>
                          {g.category && (
                            <Pill name={CAT5_COLOR[g.category] || 'rose'}>
                              {g.category}
                            </Pill>
                          )}
                        </div>
                        {g.why && (
                          <p
                            style={{
                              margin: '0 0 4px',
                              fontSize: 13,
                              color: P.mut,
                            }}
                          >
                            💡 {g.why}
                          </p>
                        )}
                        {(g.m1 || g.m2) && (
                          <div style={{ fontSize: 12, color: P.mut }}>
                            {g.m1 && <div>• {g.m1}</div>}
                            {g.m2 && <div>• {g.m2}</div>}
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          onClick={() => openEdit(g)}
                          style={{
                            background: P.tag,
                            border: 'none',
                            borderRadius: 10,
                            padding: '3px 7px',
                            cursor: 'pointer',
                            fontSize: 12,
                          }}
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => del(g.id)}
                          style={{
                            background: P.tag,
                            border: 'none',
                            borderRadius: 10,
                            padding: '3px 7px',
                            cursor: 'pointer',
                            fontSize: 12,
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          );
        })
      )}
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="🗺️"
          title={modal === 'add' ? 'Add goal' : 'Edit goal'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FF label="Goal *">
              <Inp
                value={form.goal}
                onChange={f('goal')}
                ph="What do you want to achieve?"
              />
            </FF>
            <FR>
              <FF label="Year">
                <Sel
                  value={form.year || 'Year 1'}
                  onChange={f('year')}
                  opts={YRS}
                />
              </FF>
              <FF label="Category">
                <Sel
                  value={form.category || 'Career'}
                  onChange={f('category')}
                  opts={CATS}
                />
              </FF>
            </FR>
            <FF label="Why this goal?">
              <Inp
                value={form.why}
                onChange={f('why')}
                ph="Your motivation..."
              />
            </FF>
            <FF label="Milestone 1">
              <Inp value={form.m1} onChange={f('m1')} ph="A stepping stone" />
            </FF>
            <FF label="Milestone 2">
              <Inp value={form.m2} onChange={f('m2')} ph="Another step" />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Feedback ───────────────────────────────────────────────────────────────────
function FeedbackTab({ data, setData }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [search, setSearch] = useState('');
  const [fSent, setFSent] = useState('');
  const [page, setPage] = useState(0);
  const PG = 8;
  const f = (k) => (v) =>
    setForm((prev) => ({ ...prev, [k]: v?.target?.value ?? v }));
  const SRCS = [
    'Manager',
    'Peer',
    'Direct report',
    'Cross-functional',
    'Customer',
    'Self-assessment',
  ];
  function openAdd() {
    setForm({
      source: 'Manager',
      person: '',
      date: '',
      sentiment: 'Positive',
      summary: '',
      verbatim: '',
      action: '',
    });
    setModal('add');
  }
  function openEdit(fb) {
    setForm({ ...fb });
    setModal(fb.id);
  }
  function save() {
    if (!form.summary) return;
    if (modal === 'add')
      setData((d) => ({
        ...d,
        feedback: [...d.feedback, { ...form, id: Date.now() }],
      }));
    else
      setData((d) => ({
        ...d,
        feedback: d.feedback.map((fb) =>
          fb.id === modal ? { ...form, id: modal } : fb
        ),
      }));
    setModal(null);
  }
  function del(id) {
    setData((d) => ({
      ...d,
      feedback: d.feedback.filter((fb) => fb.id !== id),
    }));
  }
  const filtered = data.feedback
    .filter((fb) => {
      const q = search.toLowerCase();
      return (
        (!q ||
          (fb.summary || '').toLowerCase().includes(q) ||
          (fb.person || '').toLowerCase().includes(q)) &&
        (!fSent || fb.sentiment === fSent)
      );
    })
    .slice()
    .reverse();
  const pages = Math.ceil(filtered.length / PG);
  const paged = filtered.slice(page * PG, (page + 1) * PG);
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 12,
        }}
      >
        <p style={{ margin: 0, fontSize: 13, color: P.mut }}>
          💬 {data.feedback.length} total
        </p>
        <Btn onClick={openAdd} small>
          + Log feedback
        </Btn>
      </div>
      <div
        style={{
          display: 'flex',
          gap: 8,
          marginBottom: 12,
          alignItems: 'center',
        }}
      >
        <div style={{ flex: '1 1 0', minWidth: 0 }}>
          <SBar
            value={search}
            onChange={(v) => {
              setSearch(v);
              setPage(0);
            }}
            ph="Search feedback..."
          />
        </div>
        <div style={{ flexShrink: 0, width: 150 }}>
          <Sel
            value={fSent}
            onChange={(e) => {
              setFSent(e.target.value);
              setPage(0);
            }}
            opts={Object.keys(SENT_COLOR)}
            ph="All sentiments"
            sx={{ width: '100%' }}
          />
        </div>
      </div>
      {filtered.length === 0 ? (
        <Empty emoji="💬" label="feedback" onAdd={openAdd} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {paged.map((fb) => (
            <Card
              key={fb.id}
              glow={COLORS[SENT_COLOR[fb.sentiment] || 'sky']?.b}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      marginBottom: 8,
                      flexWrap: 'wrap',
                      alignItems: 'center',
                    }}
                  >
                    <Pill name={SENT_COLOR[fb.sentiment] || 'sky'}>
                      {fb.sentiment}
                    </Pill>
                    <Pill name="lilac">{fb.source}</Pill>
                    {fb.person && (
                      <span style={{ fontSize: 12, color: P.mut }}>
                        from {fb.person}
                      </span>
                    )}
                    {fb.date && (
                      <span
                        style={{
                          fontSize: 11,
                          color: P.mut,
                          background: P.tag,
                          borderRadius: 20,
                          padding: '2px 8px',
                        }}
                      >
                        {fb.date}
                      </span>
                    )}
                  </div>
                  <p
                    style={{
                      margin: '0 0 6px',
                      fontSize: 14,
                      fontWeight: 600,
                      color: P.txt,
                    }}
                  >
                    {fb.summary}
                  </p>
                  {fb.verbatim && (
                    <p
                      style={{
                        margin: '0 0 6px',
                        fontSize: 13,
                        color: P.mut,
                        borderLeft: '3px solid ' + P.border,
                        paddingLeft: 12,
                        fontStyle: 'italic',
                      }}
                    >
                      "{fb.verbatim}"
                    </p>
                  )}
                  {fb.action && (
                    <div
                      style={{
                        fontSize: 12,
                        color: gc('mint', dark).text,
                        background: gc('mint', dark).soft,
                        display: 'inline-block',
                        padding: '3px 10px',
                        borderRadius: 20,
                      }}
                    >
                      → {fb.action}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 4, marginLeft: 8 }}>
                  <button
                    onClick={() => openEdit(fb)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => del(fb.id)}
                    style={{
                      background: P.tag,
                      border: 'none',
                      borderRadius: 10,
                      padding: '3px 7px',
                      cursor: 'pointer',
                      fontSize: 12,
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </Card>
          ))}
          <Pager page={page} total={pages} onPage={setPage} />
        </div>
      )}
      {(modal === 'add' || typeof modal === 'number') && (
        <Modal
          emoji="💬"
          title={modal === 'add' ? 'Log feedback' : 'Edit feedback'}
          onClose={() => setModal(null)}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <FR>
              <FF label="Source">
                <Sel
                  value={form.source || 'Manager'}
                  onChange={f('source')}
                  opts={SRCS}
                />
              </FF>
              <FF label="Sentiment">
                <Sel
                  value={form.sentiment || 'Positive'}
                  onChange={f('sentiment')}
                  opts={Object.keys(SENT_COLOR)}
                />
              </FF>
            </FR>
            <FR>
              <FF label="Person (optional)">
                <Inp
                  value={form.person}
                  onChange={f('person')}
                  ph="Name or role"
                />
              </FF>
              <FF label="Date">
                <DateSel
                  value={form.date || ''}
                  onChange={(v) => setForm((pr) => ({ ...pr, date: v }))}
                />
              </FF>
            </FR>
            <FF label="Summary *">
              <Inp
                value={form.summary}
                onChange={f('summary')}
                ph="What was the key message?"
              />
            </FF>
            <FF label="Verbatim quote">
              <Tex
                value={form.verbatim}
                onChange={f('verbatim')}
                ph="Exact words said..."
                rows={2}
              />
            </FF>
            <FF label="Action item">
              <Inp
                value={form.action}
                onChange={f('action')}
                ph="What will you do about this?"
              />
            </FF>
            <SC onSave={save} onCancel={() => setModal(null)} />
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Resume + Interview Prep ────────────────────────────────────────────────────
function ResumeTab({ data, userName }) {
  const dark = useDark();
  const palette = usePalette();
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);
  const [bullets, setBullets] = useState([]);
  const [mode, setMode] = useState('resume'); // resume | interview
  const [selAcc, setSelAcc] = useState(null);
  const [starAnswer, setStarAnswer] = useState('');
  const [editing, setEditing] = useState(null);
  const [editVal, setEditVal] = useState('');
  const [copied, setCopied] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [expSecs, setExpSecs] = useState({
    accomplishments: true,
    projects: true,
    impact: true,
    bullets: true,
    plan: true,
    skills: true,
    feedback: true,
  });
  const total =
    data.accomplishments.length + data.projects.length + data.impact.length;

  function generate() {
    setBullets(buildBullets(data));
    setGenerated(true);
  }
  function copyAll() {
    navigator.clipboard.writeText(bullets.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  function delB(i) {
    setBullets((b) => b.filter((_, idx) => idx !== i));
  }
  function editB(i, v) {
    setBullets((b) => b.map((x, idx) => (idx === i ? v : x)));
  }
  function genSTAR(acc) {
    setSelAcc(acc);
    setStarAnswer(buildSTAR(acc));
  }
  function toggleSec(k) {
    setExpSecs((s) => ({ ...s, [k]: !s[k] }));
  }
  function doExport() {
    exportPDF(data, userName, expSecs);
    setShowExport(false);
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button
          onClick={() => setMode('resume')}
          style={{
            padding: '7px 18px',
            borderRadius: 20,
            border: 'none',
            background: mode === 'resume' ? P.tabA : 'transparent',
            color: mode === 'resume' ? P.tabAt : P.mut,
            fontWeight: mode === 'resume' ? 700 : 500,
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          ✨ Resume Bullets
        </button>
        <button
          onClick={() => setMode('interview')}
          style={{
            padding: '7px 18px',
            borderRadius: 20,
            border: 'none',
            background: mode === 'interview' ? P.tabA : 'transparent',
            color: mode === 'interview' ? P.tabAt : P.mut,
            fontWeight: mode === 'interview' ? 700 : 500,
            cursor: 'pointer',
            fontSize: 13,
          }}
        >
          🎤 Interview Prep
        </button>
      </div>

      {mode === 'resume' && (
        <>
          <Card style={{ marginBottom: 16, background: P.sg[0] }}>
            <p
              style={{
                margin: '0 0 6px',
                fontSize: 15,
                fontWeight: 700,
                color: P.txt,
              }}
            >
              ✨ Resume Bullet Builder
            </p>
            <p
              style={{
                margin: '0 0 12px',
                fontSize: 13,
                color: P.mut,
                lineHeight: 1.7,
              }}
            >
              Instantly turns everything you've logged into professional resume
              bullets — ready to copy and paste into your CV. No AI needed,
              works everywhere.
            </p>
            {total === 0 && (
              <p
                style={{
                  margin: '0 0 12px',
                  fontSize: 13,
                  color: P.pri,
                  fontWeight: 500,
                }}
              >
                👆 Add entries in other tabs first!
              </p>
            )}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Btn onClick={generate} disabled={total === 0}>
                {generated
                  ? '🔄 Regenerate'
                  : '✨ Build my bullets (' + total + ' entries)'}
              </Btn>
              {bullets.length > 0 && (
                <>
                  <Btn onClick={copyAll} color="mint" small>
                    {copied ? '✓ Copied!' : '📋 Copy all'}
                  </Btn>
                </>
              )}
              <Btn onClick={() => setShowExport(true)} color="sky" small>
                📄 Export report
              </Btn>
            </div>
          </Card>
          {bullets.length > 0 && (
            <>
              <p style={{ margin: '0 0 10px', fontSize: 13, color: P.mut }}>
                💅 {bullets.length} bullets — click ✏️ to edit before copying
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {bullets.map((b, i) => (
                  <Card
                    key={i}
                    style={{ padding: '10px 16px' }}
                    glow={COLORS.lilac.b}
                  >
                    {editing === i ? (
                      <div
                        style={{
                          display: 'flex',
                          gap: 8,
                          alignItems: 'flex-start',
                        }}
                      >
                        <Tex
                          value={editVal}
                          onChange={(e) => setEditVal(e.target.value)}
                          rows={2}
                        />
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 4,
                          }}
                        >
                          <Btn
                            onClick={() => {
                              editB(i, editVal);
                              setEditing(null);
                            }}
                            small
                          >
                            ✓
                          </Btn>
                          <Btn
                            onClick={() => setEditing(null)}
                            color="lilac"
                            small
                          >
                            ✕
                          </Btn>
                        </div>
                      </div>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          gap: 8,
                        }}
                      >
                        <p
                          style={{
                            margin: 0,
                            fontSize: 13,
                            lineHeight: 1.75,
                            flex: 1,
                            color: P.txt,
                          }}
                        >
                          {b}
                        </p>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button
                            onClick={() => {
                              setEditVal(b);
                              setEditing(i);
                            }}
                            style={{
                              background: dark ? '#2d1a50' : '#F5F0FF',
                              border: 'none',
                              borderRadius: 10,
                              padding: '3px 7px',
                              cursor: 'pointer',
                              fontSize: 12,
                            }}
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => delB(i)}
                            style={{
                              background: P.tag,
                              border: 'none',
                              borderRadius: 10,
                              padding: '3px 7px',
                              cursor: 'pointer',
                              fontSize: 12,
                            }}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </>
          )}
        </>
      )}

      {mode === 'interview' && (
        <>
          <Card style={{ marginBottom: 16, background: P.sg[0] }}>
            <p
              style={{
                margin: '0 0 6px',
                fontSize: 15,
                fontWeight: 700,
                color: P.txt,
              }}
            >
              🎤 Interview Prep Mode
            </p>
            <p
              style={{
                margin: '0 0 0',
                fontSize: 13,
                color: P.mut,
                lineHeight: 1.7,
              }}
            >
              Pick any accomplishment below and get a full STAR-format interview
              answer — Situation, Task, Action, Result — ready to practice out
              loud.
            </p>
          </Card>
          {data.accomplishments.length === 0 ? (
            <Empty emoji="🎤" label="accomplishments (add some first!)" />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {data.accomplishments.map((a) => (
                <Card
                  key={a.id}
                  glow={selAcc?.id === a.id ? COLORS.lilac.b : undefined}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <p
                        style={{
                          margin: '0 0 4px',
                          fontWeight: 700,
                          fontSize: 14,
                          color: P.txt,
                        }}
                      >
                        {a.title}
                      </p>
                      {a.category && (
                        <Pill name={CAT_COLOR[a.category] || 'sage'}>
                          {a.category}
                        </Pill>
                      )}
                    </div>
                    <Btn
                      onClick={() => genSTAR(a)}
                      color={selAcc?.id === a.id ? 'lilac' : undefined}
                      small
                    >
                      Generate STAR →
                    </Btn>
                  </div>
                  {selAcc?.id === a.id && starAnswer && (
                    <div
                      style={{
                        marginTop: 12,
                        padding: '12px 16px',
                        borderRadius: 16,
                        background: P.inp,
                        border: '1px solid ' + P.border,
                      }}
                    >
                      <p
                        style={{
                          margin: '0 0 8px',
                          fontSize: 12,
                          fontWeight: 700,
                          color: P.pri,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                        }}
                      >
                        Your STAR Answer
                      </p>
                      <p
                        style={{
                          margin: 0,
                          fontSize: 13,
                          lineHeight: 1.8,
                          color: P.txt,
                          whiteSpace: 'pre-line',
                        }}
                      >
                        {starAnswer}
                      </p>
                      <div style={{ marginTop: 10 }}>
                        <Btn
                          onClick={() => {
                            navigator.clipboard.writeText(starAnswer);
                          }}
                          color="mint"
                          small
                        >
                          📋 Copy answer
                        </Btn>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </>
      )}

      {showExport && (
        <Modal
          title="Export Career Report"
          emoji="📄"
          onClose={() => setShowExport(false)}
        >
          <p
            style={{
              margin: '0 0 14px',
              fontSize: 13,
              color: P.mut,
              lineHeight: 1.6,
            }}
          >
            Choose which sections to include in your exported report. Untick any
            you don't need.
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              marginBottom: 16,
            }}
          >
            {[
              {
                k: 'accomplishments',
                label: '🏆 Accomplishments',
                count: data.accomplishments.length,
              },
              {
                k: 'projects',
                label: '💼 Projects',
                count: data.projects.length,
              },
              {
                k: 'impact',
                label: '📈 Impact Metrics',
                count: data.impact.length,
              },
              {
                k: 'bullets',
                label: '✨ Resume Bullets',
                count: buildBullets(data).length,
              },
              {
                k: 'plan',
                label: '🗺️ 5-Year Plan',
                count: data.plan.goals.length,
              },
              {
                k: 'skills',
                label: '🛠️ Skills',
                count: (data.skills || []).length,
              },
              {
                k: 'feedback',
                label: '💬 Feedback',
                count: data.feedback.length,
              },
            ].map(function (s) {
              return (
                <label
                  key={s.k}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '8px 12px',
                    borderRadius: 14,
                    border: '1.5px solid ' + (expSecs[s.k] ? P.border : '#ddd'),
                    background: expSecs[s.k] ? P.tag : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={expSecs[s.k]}
                    onChange={() => toggleSec(s.k)}
                    style={{ accentColor: P.pri, width: 15, height: 15 }}
                  />
                  <span
                    style={{
                      flex: 1,
                      fontSize: 13,
                      fontWeight: 600,
                      color: P.txt,
                    }}
                  >
                    {s.label}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: P.mut,
                      background: P.tag,
                      padding: '1px 8px',
                      borderRadius: 20,
                    }}
                  >
                    {s.count} entr{s.count === 1 ? 'y' : 'ies'}
                  </span>
                </label>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <Btn onClick={() => setShowExport(false)} color="lilac" small>
              Cancel
            </Btn>
            <Btn onClick={doExport} small>
              📄 Download HTML Report
            </Btn>
          </div>
          <p style={{ margin: '10px 0 0', fontSize: 11, color: P.mut }}>
            💡 Open the downloaded file in your browser → Ctrl+P → Save as PDF
            for a print-ready version
          </p>
        </Modal>
      )}
    </div>
  );
}

// ── Main App ───────────────────────────────────────────────────────────────────
const TABS = [
  'accomplishments',
  'projects',
  'impact',
  'skills',
  'plan',
  'feedback',
  'resume',
];
const TMETA = {
  accomplishments: { l: 'Wins', e: '🏆' },
  projects: { l: 'Projects', e: '💼' },
  impact: { l: 'Impact', e: '📈' },
  skills: { l: 'Skills', e: '🛠️' },
  plan: { l: '5-Year', e: '🗺️' },
  feedback: { l: 'Feedback', e: '💬' },
  resume: { l: 'Resume', e: '✨' },
};

export default function App() {
  const [tab, setTab] = useState('accomplishments');
  const [data, setDataRaw] = useState(DEF);
  const [loaded, setLoaded] = useState(false);
  const [userName, setUserName] = useState('');
  const [dark, setDark] = useState(false);
  const [palette, setPalette] = useState('blossom');
  const [locked, setLocked] = useState(true);
  const [showUp, setShowUp] = useState(false);
  const [streak, setStreak] = useState({ last: '', count: 0 });
  const [levelUpMsg, setLevelUpMsg] = useState(null);
  const P = getPalette(palette, dark);
  const acc = getAccents(palette);

  useEffect(() => {
    setLoaded(true);
  }, []);

  useEffect(() => {
    const fn = () => setShowUp(window.scrollY > 300);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  function toggleDark() {
    setDark((d) => !d);
  }

  function updateStreak() {
    const today = new Date().toDateString();
    if (streak.last === today) return;
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    const newStreak = {
      last: today,
      count: streak.last === yesterday ? streak.count + 1 : 1,
    };
    setStreak(newStreak);
  }

  const setData = useCallback(
    (updater) => {
      setDataRaw((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        updateStreak();
        const oldLv = getLevel(calcScore(prev)).label;
        const newLv = getLevel(calcScore(next)).label;
        if (oldLv !== newLv) {
          fireConfetti();
          setLevelUpMsg(newLv);
          setTimeout(function () {
            setLevelUpMsg(null);
          }, 4500);
        }
        return next;
      });
    },
    [streak]
  );

  function enter(name, chosenPalette) {
    setUserName(name);
    if (chosenPalette) setPalette(chosenPalette);
    setLocked(false);
    updateStreak();
  }

  if (!loaded)
    return (
      <div style={{ padding: '2rem', color: L.mut, fontSize: 14 }}>
        Loading CareerGlow...
      </div>
    );
  if (locked) return <Welcome onEnter={enter} />;

  const nm = userName.split(' — ')[0];
  const rl = userName.split(' — ')[1] || '';
  const STATS = [
    { l: 'Wins', v: data.accomplishments.length, e: '🏆', g: P.sg[0] },
    { l: 'Projects', v: data.projects.length, e: '💼', g: P.sg[1] },
    { l: 'Metrics', v: data.impact.length, e: '📈', g: P.sg[2] },
    { l: 'Skills', v: data.skills.length, e: '🛠️', g: P.sg[4] },
    { l: 'Feedback', v: data.feedback.length, e: '💬', g: P.sg[3] },
  ];

  return (
    <ThemeCtx.Provider value={{ dark, palette }}>
      <div style={{ minHeight: '100vh', background: P.bg }}>
        {/* Sticky nav */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            background: P.nav,
            backdropFilter: 'blur(14px)',
            borderBottom: '1px solid ' + P.navB,
            padding: '10px 1rem',
          }}
        >
          <div
            style={{
              maxWidth: 800,
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 14,
                fontWeight: 900,
                background:
                  'linear-gradient(135deg,' + acc.a1 + ',' + acc.a2 + ')',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                flexShrink: 0,
              }}
            >
              {P.logo} CareerGlow
            </span>
            <div
              style={{
                display: 'flex',
                gap: 4,
                overflowX: 'auto',
                flex: 1,
                justifyContent: 'center',
                padding: '2px 0',
              }}
            >
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  style={{
                    padding: '5px 10px',
                    fontSize: 11,
                    whiteSpace: 'nowrap',
                    borderRadius: 20,
                    border: tab === t ? 'none' : '1px solid ' + P.border,
                    background: tab === t ? P.tabA : 'transparent',
                    color: tab === t ? P.tabAt : P.mut,
                    fontWeight: tab === t ? 700 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  {TMETA[t].e} {TMETA[t].l}
                </button>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                gap: 8,
                alignItems: 'center',
                flexShrink: 0,
              }}
            >
              <LiveClock />
              <button
                onClick={() => setDark((d) => !d)}
                style={{
                  background: P.tag,
                  border: 'none',
                  borderRadius: 20,
                  padding: '5px 10px',
                  cursor: 'pointer',
                  fontSize: 14,
                }}
              >
                {dark ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>

        {/* Page content */}
        <div
          style={{ padding: '1.5rem 1rem', maxWidth: 800, margin: '0 auto' }}
        >
          <div style={{ marginBottom: 16 }}>
            <h2
              style={{
                margin: '0 0 2px',
                fontSize: 20,
                fontWeight: 900,
                background:
                  'linear-gradient(135deg,' + acc.a1 + ',' + acc.a2 + ')',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {nm
                ? nm + "'s Career Dashboard " + P.logo
                : 'My Career Dashboard ' + P.logo}
            </h2>
            {rl && (
              <p style={{ margin: 0, fontSize: 12, color: P.mut }}>{rl}</p>
            )}
          </div>

          {/* Career Score */}
          <ScoreWidget data={data} streak={streak} />

          {/* Stats row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5,1fr)',
              gap: 8,
              marginBottom: 20,
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.l}
                style={{
                  background: s.g,
                  borderRadius: 16,
                  padding: '10px 12px',
                  border: '1.5px solid ' + P.border,
                }}
              >
                <div style={{ fontSize: 16, marginBottom: 2 }}>{s.e}</div>
                <p
                  style={{
                    margin: '0 0 1px',
                    fontSize: 9,
                    fontWeight: 700,
                    color: P.mut,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  {s.l}
                </p>
                <span style={{ fontSize: 22, fontWeight: 900, color: P.txt }}>
                  {s.v}
                </span>
              </div>
            ))}
          </div>

          {tab === 'accomplishments' && (
            <AccomplishmentsTab data={data} setData={setData} />
          )}
          {tab === 'projects' && <ProjectsTab data={data} setData={setData} />}
          {tab === 'impact' && <ImpactTab data={data} setData={setData} />}
          {tab === 'skills' && <SkillsTab data={data} setData={setData} />}
          {tab === 'plan' && <PlanTab data={data} setData={setData} />}
          {tab === 'feedback' && <FeedbackTab data={data} setData={setData} />}
          {tab === 'resume' && <ResumeTab data={data} userName={userName} />}
        </div>

        {showUp && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              position: 'fixed',
              bottom: 24,
              right: 24,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: P.scrollBtn,
              border: 'none',
              cursor: 'pointer',
              fontSize: 18,
              boxShadow: '0 4px 16px ' + P.scrollShadow,
              zIndex: 999,
            }}
          >
            ↑
          </button>
        )}
        {levelUpMsg && (
          <div
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%,-50%)',
              zIndex: 9000,
              textAlign: 'center',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                background: P.lvBg,
                border: '2px solid ' + P.lvBorder,
                borderRadius: 28,
                padding: '2rem 2.5rem',
                boxShadow: '0 12px 60px ' + P.lvShadow,
                animation: 'lvpop 0.4s cubic-bezier(0.34,1.56,0.64,1)',
              }}
            >
              <div style={{ fontSize: 56, marginBottom: 8 }}>🎉</div>
              <p
                style={{
                  margin: '0 0 4px',
                  fontSize: 13,
                  fontWeight: 700,
                  color: P.mut,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                Level Up!
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: 28,
                  fontWeight: 900,
                  background:
                    'linear-gradient(135deg,' + acc.a1 + ',' + acc.a2 + ')',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {levelUpMsg}
              </p>
              <p style={{ margin: '8px 0 0', fontSize: 13, color: P.mut }}>
                Keep logging to level up again! 💪
              </p>
            </div>
          </div>
        )}
        <style>
          {
            '@keyframes lvpop{from{transform:translate(-50%,-50%) scale(0.5);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}'
          }
        </style>
      </div>
    </ThemeCtx.Provider>
  );
}
