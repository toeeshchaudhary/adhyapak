'use strict';
/* adhyapak SPA — vanilla JS. Views: dashboard, today, lessons, lesson, practice, map, coverage. */

// ---------- tiny helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = () => $('#view');
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== null && v !== undefined) e.setAttribute(k, v);
  }
  for (const kid of kids.flat()) if (kid != null) e.append(kid.nodeType ? kid : document.createTextNode(kid));
  return e;
}
async function api(path, opts) {
  const r = await fetch('/api' + path, opts);
  if (!r.ok) throw new Error(path + ' ' + r.status);
  return r.json();
}
async function postEvent(ev) { try { return await api('/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(ev) }); } catch (_) { return null; } }
let TOAST_T;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(TOAST_T); TOAST_T = setTimeout(() => t.classList.remove('show'), 1800); }

let MANIFEST = { chapters: [] };
const byId = id => MANIFEST.chapters.find(c => c.id === id);
const SUBJ = { foundations: 'Foundations', physics: 'Physics', chemistry: 'Chemistry', maths: 'Maths' };

// ---------- theme (pywal) + reading prefs ----------
const SANS = "'Inter','Noto Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
const SERIF = "Georgia,'Iowan Old Style','Noto Serif','Times New Roman',serif";
let READPREFS = { scale: 1, body: 'sans' };
async function applyTheme() {
  // Fixed academic-white palette lives in style.css :root — intentionally NOT
  // wallpaper/pywal-driven, so the study theme stays bright and stable. (The
  // /theme endpoint still exists but we no longer let it override the colors.)
  try { const p = await api('/profile'); READPREFS = { ...READPREFS, ...(p.reading || {}) }; } catch (_) {}
  applyReadPrefs();
}
function applyReadPrefs() {
  const r = document.documentElement.style;
  r.setProperty('--read-scale', READPREFS.scale || 1);
  r.setProperty('--reading', READPREFS.body === 'serif' ? SERIF : SANS);
}
function saveReadPrefs() { applyReadPrefs(); api('/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reading: READPREFS }) }).catch(() => {}); }
function readabilityControl() {
  const mk = (txt, fn) => h('button', { class: 'btn', style: 'padding:3px 9px', onclick: fn }, txt);
  return h('div', { class: 'read-ctl' },
    h('span', { class: 'label', style: 'margin:0' }, 'Aa'),
    mk('A−', () => { READPREFS.scale = Math.max(0.8, (READPREFS.scale || 1) - 0.1); saveReadPrefs(); }),
    mk('A＋', () => { READPREFS.scale = Math.min(1.5, (READPREFS.scale || 1) + 0.1); saveReadPrefs(); }),
    mk('serif/sans', () => { READPREFS.body = READPREFS.body === 'serif' ? 'sans' : 'serif'; saveReadPrefs(); }));
}

// ---------- markdown + math ----------
function renderMarkdown(md, container) {
  const math = [];
  let s = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, x) => { math.push({ d: true, x }); return `@@M${math.length - 1}@@`; })
            .replace(/\$([^\$\n]+?)\$/g, (_, x) => { math.push({ d: false, x }); return `@@M${math.length - 1}@@`; });
  s = s.replace(/\[\[([a-z0-9\-]+)\]\]/g, (_, slug) => {
    const c = byId(slug);
    return c ? `<a class="wl" data-id="${slug}">${c.title}</a>` : `<a class="wl dead" title="not a chapter yet">${slug}</a>`;
  });
  let html = marked.parse(s, { mangle: false, headerIds: false });
  html = html.replace(/@@M(\d+)@@/g, (_, i) => {
    const m = math[+i];
    try { return katex.renderToString(m.x, { displayMode: m.d, throwOnError: false }); } catch (_) { return m.x; }
  });
  container.innerHTML = html;
  $$('a.wl:not(.dead)', container).forEach(a => a.addEventListener('click', () => go('lesson/' + a.dataset.id)));
}

// ---------- charts ----------
function heatmapEl(days) {
  const max = Math.max(1, ...days.map(d => d.xp));
  const lvl = x => x === 0 ? 0 : x >= max * 0.75 ? 4 : x >= max * 0.5 ? 3 : x >= max * 0.25 ? 2 : 1;
  const wrap = h('div', { class: 'heat' });
  days.forEach(d => wrap.append(h('i', { 'data-l': lvl(d.xp), title: `${d.day}: ${d.xp} XP` })));
  return wrap;
}
function lineChart(node, activity, key = 'xp', color = '#9a7518') {
  const xs = activity.map((_, i) => i);
  const ys = activity.map(a => (a[key] == null ? null : a[key]));
  const opts = {
    width: node.clientWidth || 640, height: 150,
    cursor: { show: true }, legend: { show: false },
    scales: { x: { time: false }, y: key === 'acc' ? { range: [0, 100] } : {} },
    axes: [
      { stroke: '#6e6a61', grid: { stroke: '#e8e4db' }, values: (u, v) => v.map(i => activity[i] ? activity[i].day.slice(5) : '') },
      { stroke: '#6e6a61', grid: { stroke: '#e8e4db' } },
    ],
    series: [{}, { stroke: color, width: 2, fill: key === 'acc' ? null : 'rgba(154,117,24,.10)', points: { show: key === 'acc', size: 4 }, spanGaps: false }],
  };
  new uPlot(opts, [xs, ys], node);
}

// ---------- views ----------
async function vDashboard() {
  const d = await api('/dashboard');
  LAST_LEVEL = d.level.level; window.__bosses = d.bosses_cleared || [];
  const root = view(); root.innerHTML = '';
  root.append(h('div', { class: 'page-h' },
    h('h1', {}, `नमस्ते, ${d.profile.name}`),
    h('div', { class: 'sub' }, `${d.days_to_exam} days to ${d.profile.target_exam} · ${d.coverage.total} chapters mapped`)));

  const cards = h('div', { class: 'grid cols-4' });
  // XP / level
  const lc = h('div', { class: 'card' },
    h('div', { class: 'label' }, 'Level', d.rank ? h('span', { class: 'rank-pill' }, d.rank.title) : null),
    h('div', { class: 'big gold' }, String(d.level.level)),
    h('div', { class: 'note' }, `${d.xp.toLocaleString()} XP · ${d.level.xp_into}/${d.level.xp_needed} to L${d.level.level + 1}`),
    h('div', { class: 'bar' }, h('i', { style: `width:${Math.round(100 * d.level.xp_into / d.level.xp_needed)}%` })));
  // streak
  const sc = h('div', { class: 'card' },
    h('div', { class: 'label' }, 'Streak'), h('div', { class: 'big rose' }, `${d.streak}🔥`),
    h('div', { class: 'note' }, `best ${d.best_streak} days`));
  // today goal ring
  const rc = h('div', { class: 'card', style: 'display:flex;gap:14px;align-items:center' },
    h('div', { class: 'ring', style: `--p:${d.goal_pct}` }, h('span', {}, d.goal_pct + '%')),
    h('div', {}, h('div', { class: 'label' }, "Today's goal"), h('div', { class: 'note' }, `${d.today_xp}/${d.daily_goal_xp} XP`),
      h('div', { class: 'note' }, `${d.due_count} reviews due`)));
  // accuracy
  const ac = h('div', { class: 'card' },
    h('div', { class: 'label' }, 'Accuracy'), h('div', { class: 'big green' }, d.accuracy_overall + '%'),
    h('div', { class: 'note' }, `${d.totals.questions_correct}/${d.totals.questions_attempted} questions`));
  cards.append(lc, sc, rc, ac);
  root.append(cards);

  // coverage row
  const cov = h('div', { class: 'grid cols-2', style: 'margin-top:14px' });
  const taughtCard = h('div', { class: 'card' },
    h('div', { class: 'label' }, 'Syllabus taught'), h('div', { class: 'big blue' }, d.coverage.taught_pct + '%'),
    h('div', { class: 'note' }, `${d.coverage.taught}/${d.coverage.total} chapters written`),
    h('div', { class: 'bar blue' }, h('i', { style: `width:${d.coverage.taught_pct}%` })));
  const masterCard = h('div', { class: 'card' },
    h('div', { class: 'label' }, 'Mastered'), h('div', { class: 'big green' }, d.coverage.mastered_pct + '%'),
    h('div', { class: 'note' }, `${d.coverage.mastered}/${d.coverage.total} at ≥70% mastery · ${d.coverage.started} started`),
    h('div', { class: 'bar green' }, h('i', { style: `width:${d.coverage.mastered_pct}%` })));
  cov.append(taughtCard, masterCard);
  root.append(cov);

  // daily quests + achievements
  const dq = h('div', { class: 'grid cols-2', style: 'margin-top:14px' });
  const questCard = h('div', { class: 'card' }, h('div', { class: 'label' }, "Daily quests"));
  (d.quests || []).forEach(q => questCard.append(h('div', { class: 'quest' + (q.done ? ' done' : '') },
    h('span', { class: 'ql' }, (q.done ? '✓ ' : '') + q.label),
    h('span', { class: 'qbar' }, h('i', { style: `width:${Math.round(100 * q.progress / q.target)}%` })),
    h('span', { class: 'qr' }, `+${q.reward}`))));
  if (!d.quests || !d.quests.length) questCard.append(h('div', { class: 'note' }, 'come back tomorrow for new quests'));
  const achCard = h('div', { class: 'card' },
    h('div', { class: 'label' }, `Achievements — ${d.achievements_unlocked}/${d.achievements_total}`),
    h('div', { class: 'chips', style: 'margin-top:6px' },
      ...(d.achievements || []).slice().sort((a, b) => (b.unlocked - a.unlocked)).slice(0, 10).map(a =>
        h('span', { class: 'chip', title: a.name + ' — ' + a.desc, style: a.unlocked ? '' : 'opacity:.35;filter:grayscale(1)' }, a.icon))),
    h('div', { style: 'margin-top:10px' }, h('a', { class: 'wl', onclick: () => go('achievements') }, 'see all →')));
  dq.append(questCard, achCard);
  root.append(dq);

  // heatmap
  root.append(h('div', { class: 'sub-h' }, 'Activity'));
  const hm = h('div', { class: 'card' });
  hm.append(heatmapEl(d.heatmap));
  hm.append(h('div', { class: 'legend' }, 'less', h('i', { 'data-l': 0, style: 'background:#e8e4db' }),
    h('i', { 'data-l': 1, style: 'background:#cfe6d3' }), h('i', { 'data-l': 2, style: 'background:#9fd0a9' }),
    h('i', { 'data-l': 3, style: 'background:#6fb47f' }), h('i', { 'data-l': 4, style: 'background:#3f8a55' }), 'more'));
  root.append(hm);
  const chartCard = h('div', { class: 'card', style: 'margin-top:14px' }, h('div', { class: 'label' }, 'Accuracy — last 30 days'));
  const chartNode = h('div'); chartCard.append(chartNode); root.append(chartCard);
  setTimeout(() => lineChart(chartNode, d.activity, 'acc', '#3f8a55'), 0);

  // weakest chapters + review widgets
  const wk = h('div', { class: 'grid cols-2', style: 'margin-top:14px' });
  const weakCard = h('div', { class: 'card' }, h('div', { class: 'label' }, 'Weakest — revise these'));
  if (d.weakest && d.weakest.length) d.weakest.forEach(w => weakCard.append(h('div', { class: 'quest', onclick: () => go('practice/' + w.id), style: 'cursor:pointer' },
    h('span', { class: 'ql' }, w.title), h('span', { class: 'qbar' }, h('i', { style: `width:${Math.round(w.mastery * 100)}%` })), h('span', { class: 'qr' }, Math.round(w.mastery * 100) + '%'))));
  else weakCard.append(h('div', { class: 'note' }, 'start a chapter to see your weak spots'));
  const revCard = h('div', { class: 'card' }, h('div', { class: 'label' }, 'Review queue'),
    h('div', { class: 'row', style: 'margin-top:8px', onclick: () => go('mistakes') }, h('span', { class: 'badge' }, '🧯'), h('span', { class: 'grow' }, 'Mistakes notebook'), h('span', {}, `${d.mistakes_count} →`)),
    h('div', { class: 'row', onclick: () => go('flagged') }, h('span', { class: 'badge' }, '★'), h('span', { class: 'grow' }, 'Flagged questions'), h('span', {}, `${d.flagged_count} →`)),
    h('div', { class: 'row', onclick: () => go('today') }, h('span', { class: 'badge' }, '🔁'), h('span', { class: 'grow' }, 'Spaced-repetition due'), h('span', {}, `${d.due_count} →`)));
  wk.append(weakCard, revCard);
  root.append(wk);

  // per-subject coverage
  root.append(h('div', { class: 'sub-h' }, 'By subject'));
  const subjWrap = h('div', { class: 'grid cols-4' });
  for (const s of Object.keys(SUBJ)) {
    const chs = MANIFEST.chapters.filter(c => c.subject === s);
    const taught = chs.filter(c => c.status === 'taught').length;
    const pct = chs.length ? Math.round(100 * taught / chs.length) : 0;
    subjWrap.append(h('div', { class: 'card' }, h('div', { class: 'label' }, SUBJ[s]),
      h('div', { class: 'big' }, pct + '%'), h('div', { class: 'note' }, `${taught}/${chs.length} taught`),
      h('div', { class: 'bar' }, h('i', { style: `width:${pct}%` }))));
  }
  root.append(subjWrap);
}

async function vToday() {
  const t = await api('/today');
  const root = view(); root.innerHTML = '';
  root.append(h('div', { class: 'page-h' }, h('h1', {}, "Today's plan"),
    h('div', { class: 'sub' }, `${t.today_xp}/${t.daily_goal_xp} XP · ${t.reviews_due} reviews due`)));
  root.append(h('div', { class: 'sub-h' }, 'Lessons'));
  if (!t.lessons.length) root.append(h('div', { class: 'card' }, 'No lessons queued yet — author chapters or mark them taught.'));
  t.lessons.forEach(l => root.append(h('div', { class: 'row', onclick: () => go('lesson/' + l.id) },
    h('span', { class: 'badge ' + (l.kind === 'new' ? 'drafted' : 'reviewed') }, l.kind),
    h('span', { class: 'grow' }, l.title), l.mastery != null ? h('span', { class: 'note' }, l.mastery + '%') : null)));
  root.append(h('div', { class: 'sub-h' }, `Spaced repetition (${t.reviews_due})`));
  if (!t.due_cards.length) root.append(h('div', { class: 'card' }, 'Nothing due. ✓'));
  else root.append(h('div', { class: 'row', onclick: () => go('practice/due') },
    h('span', { class: 'badge' }, 'SRS'), h('span', { class: 'grow' }, `${t.due_cards.length} questions due for review`), h('span', {}, '→')));
}

async function vLessons() {
  const root = view(); root.innerHTML = '';
  root.append(h('div', { class: 'page-h' }, h('h1', {}, 'Learn'),
    h('input', { class: 'search', placeholder: '/ search…', oninput: e => filter(e.target.value) })));
  const container = h('div'); root.append(container);
  let seq = 0;
  const render = async (q = '') => {
    const mine = ++seq;
    container.innerHTML = '';
    if (q && q.length >= 2) {
      // full-text search across every lesson (server-side grep), with snippets
      const { results } = await api('/search?q=' + encodeURIComponent(q)).catch(() => ({ results: [] }));
      if (mine !== seq) return;
      container.append(h('div', { class: 'sub-h' }, `Found in ${results.length} lessons`));
      if (!results.length) container.append(h('div', { class: 'card' }, 'No matches in any lesson.'));
      results.forEach(r => container.append(h('div', { class: 'row', onclick: () => go('lesson/' + r.id) },
        h('span', { class: 'badge' }, SUBJ[r.subject] ? SUBJ[r.subject][0] : '?'),
        h('div', { class: 'grow' }, h('div', {}, r.title), r.snippet ? h('div', { class: 'note', style: 'white-space:normal' }, '…' + r.snippet + '…') : null))));
      return;
    }
    for (const s of Object.keys(SUBJ)) {
      const chs = MANIFEST.chapters.filter(c => c.subject === s);
      container.append(h('div', { class: 'sub-h' }, SUBJ[s]));
      chs.forEach(c => container.append(h('div', { class: 'row', 'data-id': c.id, onclick: () => go('lesson/' + c.id) },
        h('span', { class: 'badge ' + c.status }, c.status),
        h('span', { class: 'grow' }, `${String(c.order).padStart(2, '0')}. ${c.title}`),
        c.prereqs && c.prereqs.length ? h('span', { class: 'note' }, `needs ${c.prereqs.length}`) : null)));
    }
  };
  render();
  function filter(q) { render(q); }
}

async function vLesson(id) {
  const root = view(); root.innerHTML = '<div class="loading">loading…</div>';
  const c = await api('/chapter/' + id);
  postEvent({ type: 'lesson_view', chapter: id });
  const dash = await api('/dashboard').catch(() => ({ per_chapter: {} }));
  root.innerHTML = '';
  root.append(h('div', { class: 'page-h' }, h('h1', {}, c.title),
    h('div', { class: 'sub' }, `${SUBJ[c.subject]} · ${c.status}`)));
  // prerequisite nudge: any prereq you haven't built up yet
  const shaky = (c.prereqs || []).filter(p => ((dash.per_chapter[p] || {}).mastery || 0) < 0.5);
  if (shaky.length) {
    const banner = h('div', { class: 'callout', style: 'max-width:760px' }, h('b', {}, '🧱 Build the ground first: '));
    shaky.forEach((p, n) => { const ch = byId(p); banner.append(n ? ', ' : '', h('a', { class: 'wl', onclick: () => go('lesson/' + p) }, ch ? ch.title : p)); });
    banner.append(' — these are prerequisites you haven\'t mastered yet.');
    root.append(banner);
  }
  const wrap = h('div', { class: 'lesson-wrap' });
  const prose = h('article', { class: 'prose' });
  renderMarkdown(c.lesson, prose);
  wireCheckpoints(prose, id);
  // aside: prereqs + links + actions
  const aside = h('aside', { class: 'aside' });
  aside.append(h('button', { class: 'btn primary', style: 'width:100%', onclick: () => go('practice/' + id) }, 'Start the climb →'));
  if (c.formulas) { const b = h('button', { class: 'btn', style: 'width:100%;margin-top:8px', onclick: () => openFormulas(c) }, 'Formula sheet'); aside.append(b); }
  aside.append(h('div', { class: 'label' }, 'Reading'), readabilityControl());
  if (c.prereqs.length) {
    aside.append(h('div', { class: 'label' }, 'Prerequisites'));
    c.prereqs.forEach(p => { const ch = byId(p); aside.append(h('div', {}, h('a', { class: 'wl', onclick: () => go('lesson/' + p) }, ch ? ch.title : p))); });
  }
  const links = (c.links || []).filter(l => l !== id);
  if (links.length) {
    aside.append(h('div', { class: 'label' }, 'Linked concepts'));
    links.forEach(l => { const ch = byId(l); aside.append(h('div', {}, h('a', { class: 'wl' + (ch ? '' : ' dead'), onclick: () => ch && go('lesson/' + l) }, ch ? ch.title : l))); });
  }
  aside.append(h('div', { class: 'label' }, 'Map'));
  aside.append(h('a', { class: 'wl', onclick: () => go('map?focus=' + id) }, 'see in concept map →'));
  wrap.append(prose, aside);
  root.append(wrap);
  // checkpoints from <details class="check"> already styled; wire any data-check answer buttons handled inside content
  view().scrollTop = 0;
}
function openFormulas(c) {
  const m = view(); m.innerHTML = '';
  m.append(h('div', { class: 'page-h' }, h('h1', {}, c.title + ' — formulas'), h('a', { class: 'btn', onclick: () => go('lesson/' + c.id) }, '← back')));
  const prose = h('article', { class: 'prose' }); renderMarkdown(c.formulas, prose); m.append(prose);
}

// ---------- juice (feedback popups) ----------
let LAST_LEVEL = null;
function pop(msg, cls = '') {
  const j = $('#juice'); if (!j) return;
  const el = h('div', { class: 'pop ' + cls }, msg); j.append(el);
  setTimeout(() => el.remove(), 1600);
}
function juice(res) {
  if (!res) return;
  if (res.gained) pop(`+${res.gained} XP${res.mult > 1 ? `  ×${res.mult}` : ''}`, res.mult > 1 ? 'gold' : '');
  if (LAST_LEVEL !== null && res.level && res.level.level > LAST_LEVEL) pop(`⬆ LEVEL ${res.level.level} — ${res.rank ? res.rank.title : ''}`, 'big');
  if (res.level) LAST_LEVEL = res.level.level;
  (res.questsCompleted || []).forEach(q => pop(`✓ Quest done: ${q.label}  +${q.reward}`, 'quest'));
  (res.newAchievements || []).forEach(a => pop(`${a.icon} ${a.name} unlocked!`, 'ach'));
}
// turn inert lesson checkpoints into self-assessed mastery events
function wireCheckpoints(prose, chapter) {
  $$('details.check', prose).forEach(d => {
    let done = false;
    const ctl = h('div', { class: 'check-ctl' },
      h('span', { class: 'note' }, 'Did you get it?'),
      h('button', { class: 'btn', onclick: e => { e.preventDefault(); if (done) return; done = true; postEvent({ type: 'checkpoint', chapter, correct: true }).then(juice); ctl.replaceChildren(h('span', { class: 'note', style: 'color:var(--green)' }, '✓ got it')); } }, 'Got it'),
      h('button', { class: 'btn', onclick: e => { e.preventDefault(); if (done) return; done = true; postEvent({ type: 'checkpoint', chapter, correct: false }).then(juice); ctl.replaceChildren(h('span', { class: 'note', style: 'color:var(--rose)' }, 'noted — revisit this')); } }, 'Missed'));
    d.append(ctl);
  });
}

// ---------- practice / quiz ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtT = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const diffRank = d => ({ hard: 3, medium: 2, easy: 1 }[d] || 2);

const MODES = {
  practice: { name: 'Practice', icon: '📚', desc: 'Untimed. Instant solutions. Learn at your pace.' },
  rapidfire: { name: 'Rapid Fire', icon: '⚡', desc: '90 seconds. Answer as many as you can. Combos stack XP.' },
  survival: { name: 'Survival', icon: '💀', desc: 'One wrong answer ends the run. How far can you go?' },
  mock: { name: 'Mock Test', icon: '📝', desc: 'JEE pattern: +4 / −1, on the clock, results at the end.' },
  boss: { name: 'Boss Fight', icon: '👹', desc: 'The hardest questions. Score 80%+ to conquer the chapter.' },
};

async function vPractice(arg, params) {
  const root = view(); root.innerHTML = '';
  if (!arg) {
    root.append(h('div', { class: 'page-h' }, h('h1', {}, 'Drill'), h('div', { class: 'sub' }, 'pick a chapter → choose a game mode')));
    for (const s of Object.keys(SUBJ)) {
      const chs = MANIFEST.chapters.filter(c => c.subject === s);
      root.append(h('div', { class: 'sub-h' }, SUBJ[s]));
      chs.forEach(c => root.append(h('div', { class: 'row', onclick: () => go('practice/' + c.id) },
        h('span', { class: 'badge ' + c.status }, c.status), h('span', { class: 'grow' }, c.title), h('span', {}, '→'))));
    }
    return;
  }
  const c = await api('/chapter/' + arg);
  const qs = c.questions || [];
  if (!qs.length) { root.append(h('div', { class: 'page-h' }, h('h1', {}, c.title))); root.append(h('div', { class: 'card' }, 'No questions yet for this chapter — but the lesson is ready in Learn.')); return; }

  const mode = params && params.mode;
  // topic-filtered practice (from the mind-map): practice/<id>?topic=slug
  if (params && params.topic) {
    const tq = qs.filter(q => (q.topic || 'general') === params.topic);
    if (tq.length) { runQuiz(root, c, tq, 'rung', { questions: tq, label: params.topic.replace(/-/g, ' '), icon: '🎯', need: 0.7, batch: Math.min(10, tq.length) }); return; }
  }
  if (mode && MODES[mode]) { runQuiz(root, c, qs, mode); return; }

  const dash = await api('/dashboard');
  renderClimb(root, c, qs, dash);
}

// ---------- the climb (graduated difficulty) + chapter mind-map ----------
const RUNGS = [
  { key: 'warmup', label: 'Warm-up', diff: 'easy', icon: '🌱', need: 0.7 },
  { key: 'builder', label: 'Builder', diff: 'medium', icon: '🔨', need: 0.7 },
  { key: 'challenge', label: 'Challenge', diff: 'hard', icon: '🔥', need: 0.7 },
  { key: 'boss', label: 'Boss', diff: 'boss', icon: '👹', need: 0.8 },
];
function rungQuestions(qs, diff) {
  if (diff === 'boss') return shuffle(qs).sort((a, b) => diffRank(b.difficulty) - diffRank(a.difficulty)).slice(0, Math.min(10, qs.length));
  return qs.filter(q => (q.difficulty || 'medium') === diff);
}
function renderClimb(root, c, qs, dash) {
  const arg = c.id;
  const conquered = (dash.bosses_cleared || []).includes(arg);
  // build only the rungs that have questions
  const rungs = RUNGS.map(r => ({ ...r, qs: rungQuestions(qs, r.diff) })).filter(r => r.key === 'boss' ? qs.length >= 5 : r.qs.length > 0);
  const userRung = Math.min((dash.per_chapter[arg] || {}).rung || 0, rungs.length - 1);

  root.append(h('div', { class: 'page-h' }, h('h1', {}, c.title + (conquered ? ' ⚔' : '')),
    h('div', { class: 'sub' }, `the climb · ${qs.length} PYQs · build up ground by ground`)));

  // --- the path ---
  root.append(h('div', { class: 'sub-h' }, 'The climb'));
  const path = h('div', { class: 'climb' });
  rungs.forEach((r, i) => {
    const locked = i > userRung;
    const done = i < userRung || (r.key === 'boss' && conquered);
    const launch = () => {
      if (locked) { toast('Clear the previous rung first'); return; }
      if (r.key === 'boss') { go(`practice/${arg}?mode=boss`); return; }
      runQuiz(view(), c, r.qs, 'rung', {
        questions: r.qs, label: r.label, icon: r.icon, need: r.need,
        batch: Math.min(8, r.qs.length), unlocksNext: i === userRung && i < rungs.length - 1,
        onPass: () => { if (i === userRung) postEvent({ type: 'rung_clear', chapter: arg, rung: i + 1 }).then(juice); },
      });
    };
    path.append(h('div', { class: 'rung' + (locked ? ' locked' : '') + (done ? ' done' : ''), onclick: launch },
      h('div', { class: 'rung-ic' }, done ? '✓' : (locked ? '🔒' : r.icon)),
      h('div', { class: 'rung-body' },
        h('div', { class: 'rung-name' }, r.label),
        h('div', { class: 'rung-sub' }, locked ? 'locked' : `${r.qs.length} questions${r.key === 'boss' ? ' · score 80%' : ''}`)),
      h('div', { class: 'rung-go' }, locked ? '' : (done ? 'redo' : (i === userRung ? 'play →' : 'play')))));
    if (i < rungs.length - 1) path.append(h('div', { class: 'rung-link' + (i < userRung ? ' on' : '') }));
  });
  root.append(path);

  // --- mind-map: sub-topics with your accuracy ---
  const topics = {};
  qs.forEach(q => { const t = q.topic || 'general'; (topics[t] = topics[t] || { n: 0 }).n++; });
  const tkeys = Object.keys(topics).sort((a, b) => topics[b].n - topics[a].n);
  if (tkeys.length) {
    root.append(h('div', { class: 'sub-h' }, `Sub-topics — ${tkeys.length} (click to drill)`));
    const mm = h('div', { class: 'mindmap' });
    tkeys.forEach(t => {
      const st = dash.per_topic[arg + '|' + t] || { seen: 0, correct: 0 };
      const acc = st.seen ? Math.round(100 * st.correct / st.seen) : null;
      const col = acc == null ? 'var(--overlay)' : acc >= 70 ? 'var(--green)' : acc >= 40 ? 'var(--gold)' : 'var(--rose)';
      mm.append(h('div', { class: 'mnode', onclick: () => go(`practice/${arg}?topic=${encodeURIComponent(t)}`) },
        h('span', { class: 'mdot', style: `background:${col}` }),
        h('span', { class: 'mname' }, t.replace(/-/g, ' ')),
        h('span', { class: 'mmeta' }, acc == null ? `${topics[t].n} Q` : `${acc}% · ${topics[t].n} Q`)));
    });
    root.append(mm);
  }

  // --- free play ---
  root.append(h('div', { class: 'sub-h' }, 'Free play'));
  const fp = h('div', { class: 'chips' });
  ['rapidfire', 'survival', 'mock', 'boss'].forEach(k => {
    const m = MODES[k]; const few = (k === 'mock' || k === 'boss') && qs.length < 5;
    fp.append(h('span', { class: 'chip' + (few ? '' : ''), style: few ? 'opacity:.4' : '', onclick: () => { if (!few) go(`practice/${arg}?mode=${k}`); } }, `${m.icon} ${m.name}`));
  });
  root.append(fp);
  root.append(h('div', { style: 'margin-top:14px' }, h('a', { class: 'wl', onclick: () => go('lesson/' + arg) }, '← back to lesson')));
}

function runQuiz(root, chapter, allQs, mode, ropts = {}) {
  const cfg = MODES[mode] || { icon: ropts.icon || '🧗', name: ropts.label || 'Climb' };
  const chId = chapter.id, title = chapter.title;
  // build the queue per mode
  let queue, total, deferred = false, marks = 0, timeLeft = 0, timed = false;
  if (mode === 'rung') { queue = shuffle(ropts.questions || allQs).slice(0, ropts.batch || 8); total = queue.length; }
  else if (mode === 'mock') { queue = shuffle(allQs).slice(0, Math.min(20, allQs.length)); total = queue.length; deferred = true; timed = true; timeLeft = total * 90; }
  else if (mode === 'boss') { queue = shuffle(allQs).sort((a, b) => diffRank(b.difficulty) - diffRank(a.difficulty)).slice(0, Math.min(10, allQs.length)); total = queue.length; timed = true; timeLeft = total * 60; }
  else if (mode === 'rapidfire') { queue = shuffle(allQs); total = Infinity; timed = true; timeLeft = 90; }
  else if (mode === 'survival') { queue = shuffle(allQs); total = Infinity; }
  else { queue = allQs; total = queue.length; }

  let i = 0, correct = 0, combo = 0, maxCombo = 0, answers = [], ended = false;
  root.innerHTML = '';
  const head = h('div', { class: 'page-h' },
    h('h1', {}, `${cfg.icon} ${cfg.name}`),
    h('div', { class: 'sub quiz-hud' }));
  root.append(head);
  const mount = h('div'); root.append(mount);
  const hud = head.querySelector('.quiz-hud');

  let timer;
  function startTimer() {
    if (!timed) return;
    timer = setInterval(() => { timeLeft--; updateHud(); if (timeLeft <= 0) { clearInterval(timer); finish(); } }, 1000);
  }
  function updateHud() {
    const bits = [];
    if (total !== Infinity) bits.push(`${Math.min(i + 1, total)}/${total}`); else bits.push(`Q${i + 1}`);
    bits.push(`✓ ${correct}`);
    if (combo >= 2) bits.push(`🔥${combo} combo`);
    if (mode === 'mock' || mode === 'boss') bits.push(`${marks} marks`);
    if (mode === 'survival') bits.push(`streak ${correct}`);
    if (timed) bits.push(`⏱ ${fmtT(Math.max(0, timeLeft))}`);
    hud.textContent = bits.join('   ·   ');
  }

  function nextQ() {
    if (ended) return;
    if (total !== Infinity && i >= total) return finish();
    if (i >= queue.length) { if (total === Infinity) { queue = shuffle(allQs); i = 0; } else return finish(); }
    const q = queue[i]; mount.innerHTML = '';
    const card = h('div', { class: 'q-card' });
    card.append(h('div', { class: 'q-meta' }, q.exam || 'PYQ', q.year ? String(q.year) : '', q.difficulty || ''));
    const stem = h('div', { class: 'prose' }); renderMarkdown(q.question, stem); card.append(stem);
    let answered = false;
    const opts = q.options || [];
    const qid = q.id || `${chId}::${(q.question || '').slice(0, 40)}`;   // stable per question (no shuffle-index collisions)

    async function submit(right, chosenEl) {
      if (answered || ended) return; answered = true;
      if (right) { correct++; combo++; maxCombo = Math.max(maxCombo, combo); marks += 4; }
      else { combo = 0; if (mode === 'mock' || mode === 'boss') marks -= 1; }
      answers.push({ q, right });
      if (chosenEl) chosenEl.classList.add(right ? 'correct' : 'wrong');
      if (!right && opts.length && card.querySelectorAll('.q-opt')[q.answer]) card.querySelectorAll('.q-opt')[q.answer].classList.add('correct');
      updateHud();
      const res = await postEvent({ type: 'question', chapter: q.chapter || chId, qid, topic: q.topic, correct: right, combo });
      if (mode !== 'mock') juice(res); // mock stays quiet until results
      if (mode === 'survival' && !right) { return endSurvival(); }
      if (deferred) { i++; setTimeout(nextQ, 250); }
      else reveal(right);
    }
    function reveal(right) {
      const sol = h('div', { class: 'callout ' + (right ? 'tip' : '') }, h('b', {}, right ? 'Correct ✓' : 'Not quite'));
      if (q.solution) { const sd = h('div', { class: 'prose' }); renderMarkdown(q.solution, sd); sol.append(sd); }
      card.append(sol);
      let flagged = false;
      const flagBtn = h('button', { class: 'btn', onclick: () => { flagged = !flagged; postEvent({ type: 'flag', chapter: q.chapter || chId, qid }); flagBtn.textContent = flagged ? '★ flagged' : '☆ flag'; } }, '☆ flag');
      card.append(h('div', { class: 'q-actions' }, h('button', { class: 'btn primary', onclick: () => { i++; nextQ(); } }, 'Next →'), flagBtn));
    }
    if (opts.length) {
      opts.forEach((opt, idx) => {
        const o = h('label', { class: 'q-opt' });
        const od = h('div', { class: 'prose', style: 'display:inline-block' }); renderMarkdown(opt, od);
        o.append(od); o.addEventListener('click', () => submit(idx === q.answer, o));
        card.append(o);
      });
    } else {
      const inp = h('input', { class: 'num-in', placeholder: 'numeric answer' });
      const go2 = () => submit(String(inp.value).trim() === String(q.answer).trim(), null);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') go2(); });
      card.append(inp, h('div', { class: 'q-actions' }, h('button', { class: 'btn primary', onclick: go2 }, 'Check')));
    }
    mount.append(card); updateHud();
  }

  function endSurvival() {
    ended = true; if (timer) clearInterval(timer);
    postEvent({ type: 'survival_end', survived: correct }).then(juice);
    endScreen(`You survived ${correct} in a row 💀`, `Max combo ${maxCombo}`);
  }
  function finish() {
    if (ended) return; ended = true; if (timer) clearInterval(timer);
    const attempted = answers.length;
    const pct = attempted ? Math.round(100 * correct / attempted) : 0;
    if (mode === 'rung') {
      const need = Math.round((ropts.need || 0.7) * 100);
      const passed = pct >= need;
      if (passed && ropts.onPass) ropts.onPass();
      endScreen(passed ? `${ropts.icon || '✓'} ${ropts.label} cleared — ${pct}%` : `${pct}% — need ${need}% to clear ${ropts.label}`,
        `${correct}/${attempted} correct${passed && ropts.unlocksNext ? ' · next rung unlocked!' : ''}`, passed);
    } else if (mode === 'boss') {
      const won = pct >= 80;
      if (won) postEvent({ type: 'boss_clear', chapter: chId }).then(r => { juice(r); pop('⚔ CHAPTER CONQUERED', 'big'); });
      endScreen(won ? `👹 BOSS DEFEATED — ${pct}%` : `Boss survived. You scored ${pct}% (need 80%).`,
        `${correct}/${attempted} correct · ${marks} marks · max combo ${maxCombo}`, won);
    } else if (mode === 'mock') {
      postEvent({ type: 'mock_done', total: attempted, correct }).then(juice);
      endScreen(`Mock complete — ${marks} marks`, `${correct}/${attempted} correct (${pct}%) · max combo ${maxCombo}`, false, true);
    } else {
      endScreen(`Done — ${correct}/${attempted} (${pct}%)`, `Max combo ${maxCombo}`);
    }
  }
  function endScreen(headline, sub, win, review) {
    mount.innerHTML = ''; hud.textContent = '';
    const card = h('div', { class: 'q-card' }, h('h2', { style: win ? 'color:var(--green)' : '' }, headline), h('p', { class: 'note' }, sub));
    if (review && answers.length) {
      card.append(h('div', { class: 'sub-h' }, 'Review'));
      answers.forEach((a, n) => card.append(h('details', { class: 'check' },
        h('summary', {}, `Q${n + 1} ${a.right ? '✓' : '✗'} — ${a.q.exam || ''} ${a.q.year || ''}`),
        (() => { const d = h('div', { class: 'prose' }); renderMarkdown(a.q.question + (a.q.solution ? '\n\n**Solution:** ' + a.q.solution : ''), d); return d; })())));
    }
    card.append(h('div', { class: 'q-actions' },
      h('button', { class: 'btn primary', onclick: () => runQuiz(root, chapter, allQs, mode, ropts) }, 'Again'),
      h('button', { class: 'btn', onclick: () => go('practice/' + chId) }, mode === 'rung' ? 'The climb' : 'Modes'),
      h('button', { class: 'btn', onclick: () => go('practice') }, 'Chapters')));
    mount.append(card);
    refreshRail();
  }

  startTimer(); nextQ();
}

// ---------- concept map ----------
async function vMap(params) {
  const root = view(); root.innerHTML = '';
  const g = await api('/graph');
  const dash = await api('/dashboard');
  const col = { foundations: '#7a55a8', physics: '#3a6cae', chemistry: '#3f8a55', maths: '#9a7518' };
  const masteryColor = id => { const m = (dash.per_chapter[id] || {}).mastery || 0; return m >= 0.7 ? '#3f8a55' : m > 0 ? '#9a7518' : null; };
  const prereqsOf = id => g.edges.filter(e => e.type === 'prereq' && e.target === id).map(e => e.source);
  const unlocksOf = id => g.edges.filter(e => e.type === 'prereq' && e.source === id).map(e => e.target);

  let scope = (params && params.focus && byId(params.focus)) ? byId(params.focus).subject : 'physics';
  let showLinks = false;

  root.append(h('div', { class: 'page-h' }, h('h1', {}, 'Concept map'),
    h('div', { class: 'sub' }, 'one subject at a time · arrows = prerequisites · click a node to spotlight it')));

  const chipRow = h('div', { style: 'display:flex;gap:8px;align-items:center;margin-bottom:12px;flex-wrap:wrap' });
  const subjChips = ['foundations', 'physics', 'chemistry', 'maths', 'all'].map(s =>
    h('span', { class: 'chip', 'data-s': s, onclick: () => { scope = s; render(); } }, SUBJ[s] || 'all map'));
  const linkChip = h('span', { class: 'chip', onclick: () => { showLinks = !showLinks; render(); } }, '+ related links');
  chipRow.append(...subjChips, h('span', { style: 'flex:1' }), linkChip);
  root.append(chipRow);

  const stage = h('div', { style: 'position:relative' });
  const cyDiv = h('div', { id: 'cy' });
  const panel = h('div', { class: 'cy-panel', style: 'display:none' });
  stage.append(cyDiv, panel); root.append(stage);
  root.append(h('div', { class: 'legend', style: 'margin-top:8px' }, 'mastery:',
    h('i', { style: 'background:#e8e4db' }), 'none', h('i', { style: 'background:#9a7518' }), 'learning',
    h('i', { style: 'background:#3f8a55' }), 'mastered'));

  let cy;
  function showPanel(id) {
    const c = byId(id); if (!c) return;
    const m = Math.round(((dash.per_chapter[id] || {}).mastery || 0) * 100);
    const list = (ids, label) => ids.length ? h('div', {}, h('div', { class: 'label' }, label),
      ...ids.map(p => { const ch = byId(p); return h('div', {}, h('a', { class: 'wl', onclick: () => { scope = ch.subject; render(p); } }, ch ? ch.title : p)); })) : null;
    panel.innerHTML = ''; panel.style.display = 'block';
    panel.append(
      h('div', { class: 'cy-panel-h' }, h('b', {}, c.title), h('span', { class: 'x', onclick: () => clearFocus() }, '×')),
      h('div', { class: 'note' }, `${SUBJ[c.subject]} · ${m}% mastery`),
      h('button', { class: 'btn primary', style: 'width:100%;margin:8px 0', onclick: () => go('lesson/' + id) }, 'Open lesson →'),
      list(prereqsOf(id), 'needs first'),
      list(unlocksOf(id), 'unlocks'));
  }
  function clearFocus() { if (cy) cy.elements().removeClass('dim hl'); panel.style.display = 'none'; }

  function render(focusId) {
    subjChips.forEach(c => c.classList.toggle('on', c.dataset.s === scope));
    linkChip.classList.toggle('on', showLinks);
    const nodes = g.nodes.filter(n => scope === 'all' || n.subject === scope);
    const ids = new Set(nodes.map(n => n.id));
    const edges = g.edges.filter(e => ids.has(e.source) && ids.has(e.target) && (showLinks || e.type === 'prereq'));
    const elements = [
      ...nodes.map(n => ({ data: { id: n.id, label: n.label, subject: n.subject } })),
      ...edges.map(e => ({ data: { id: e.source + '_' + e.target + '_' + e.type, source: e.source, target: e.target, type: e.type } })),
    ];
    if (cy) cy.destroy();
    panel.style.display = 'none';
    cy = cytoscape({
      container: cyDiv, elements,
      style: [
        { selector: 'node', style: { 'background-color': e => masteryColor(e.id()) || col[e.data('subject')] || '#9c968b', 'label': 'data(label)', 'color': '#22201c', 'font-family': 'JetBrains Mono', 'font-size': 9, 'text-wrap': 'wrap', 'text-max-width': 96, 'width': 18, 'height': 18, 'text-valign': 'bottom', 'text-margin-y': 4, 'border-width': 2, 'border-color': '#ffffff' } },
        { selector: 'edge', style: { 'width': 1.4, 'line-color': '#c8c2b6', 'target-arrow-color': '#a39d91', 'target-arrow-shape': 'triangle', 'arrow-scale': 0.8, 'curve-style': 'bezier' } },
        { selector: 'edge[type="link"]', style: { 'line-color': '#ddd8cd', 'line-style': 'dashed', 'target-arrow-shape': 'none' } },
        { selector: '.dim', style: { 'opacity': 0.12 } },
        { selector: '.hl', style: { 'border-color': '#9a7518', 'border-width': 3 } },
      ],
      layout: scope === 'all'
        ? { name: 'cose', animate: false, idealEdgeLength: 95, nodeRepulsion: 14000, padding: 30 }
        : { name: 'breadthfirst', directed: true, animate: false, spacingFactor: 1.15, padding: 30 },
    });
    cy.on('tap', 'node', evt => {
      const n = evt.target;
      cy.elements().addClass('dim');
      n.closedNeighborhood().removeClass('dim'); cy.elements().removeClass('hl'); n.addClass('hl');
      showPanel(n.id());
    });
    cy.on('tap', evt => { if (evt.target === cy) clearFocus(); });
    if (focusId) { const n = cy.$id(focusId); if (n && n.length) { cy.center(n); cy.elements().addClass('dim'); n.closedNeighborhood().removeClass('dim'); n.addClass('hl'); showPanel(focusId); } }
  }
  render(params && params.focus);
}

async function vCoverage() {
  const root = view(); root.innerHTML = '';
  const dash = await api('/dashboard');
  root.append(h('div', { class: 'page-h' }, h('h1', {}, 'Syllabus coverage'),
    h('div', { class: 'sub' }, `${dash.coverage.taught}/${dash.coverage.total} taught · ${dash.coverage.mastered} mastered`)));
  for (const s of Object.keys(SUBJ)) {
    const chs = MANIFEST.chapters.filter(c => c.subject === s);
    const taught = chs.filter(c => c.status === 'taught').length;
    root.append(h('div', { class: 'sub-h' }, `${SUBJ[s]} — ${taught}/${chs.length}`));
    chs.forEach(c => {
      const m = Math.round(((dash.per_chapter[c.id] || {}).mastery || 0) * 100);
      root.append(h('div', { class: 'row', onclick: () => go('lesson/' + c.id) },
        h('span', { class: 'badge ' + c.status }, c.status),
        h('span', { class: 'grow' }, `${String(c.order).padStart(2, '0')}. ${c.title}`),
        h('div', { class: 'minibar', title: m + '% mastery' }, h('i', { style: `width:${m}%` }))));
    });
  }
}

async function vAchievements() {
  const d = await api('/dashboard');
  const root = view(); root.innerHTML = '';
  const list = d.achievements || [];
  const pct = list.length ? Math.round(100 * d.achievements_unlocked / list.length) : 0;
  root.append(h('div', { class: 'page-h' }, h('h1', {}, '🏆 Trophy Case'),
    h('div', { class: 'sub' }, `${d.achievements_unlocked} / ${list.length} unlocked`)));

  // header: big ring + tier counts + combat stats
  const tierCount = t => list.filter(a => a.tier === t && a.unlocked).length;
  const tierTotal = t => list.filter(a => a.tier === t).length;
  const TLAB = [[1, 'Bronze', '#b5835a'], [2, 'Silver', '#b9b9c4'], [3, 'Gold', '#e0c373'], [4, 'Platinum', '#7fd0c8']];
  const head = h('div', { class: 'trophy-head' });
  head.append(h('div', { class: 'ring', style: `--p:${pct};width:104px;height:104px` }, h('span', { style: 'width:80px;height:80px;font-size:18px' }, pct + '%')));
  const tiers = h('div', { class: 'tier-col' });
  TLAB.forEach(([t, name, col]) => tiers.append(h('div', { class: 'tier-row' },
    h('span', { class: 'tier-dot', style: `background:${col}` }), h('span', { class: 'tier-name' }, name),
    h('span', { class: 'tier-num' }, `${tierCount(t)}/${tierTotal(t)}`))));
  const stats = h('div', { class: 'tier-col' },
    h('div', { class: 'tier-row' }, h('span', {}, '⚔️ Bosses'), h('span', { class: 'tier-num' }, String(d.bosses_cleared.length))),
    h('div', { class: 'tier-row' }, h('span', {}, '🔗 Best combo'), h('span', { class: 'tier-num' }, String(d.best_combo))),
    h('div', { class: 'tier-row' }, h('span', {}, '💀 Best survival'), h('span', { class: 'tier-num' }, String(d.best_survival))));
  head.append(tiers, stats);
  root.append(head);

  // grouped by category
  const cats = [...new Set(list.map(a => a.cat))];
  for (const cat of cats) {
    const items = list.filter(a => a.cat === cat);
    const got = items.filter(a => a.unlocked).length;
    root.append(h('div', { class: 'sub-h' }, `${cat} — ${got}/${items.length}`));
    const grid = h('div', { class: 'ach-grid' });
    items.forEach(a => {
      const secret = cat === 'Secret' && !a.unlocked;
      grid.append(h('div', { class: 'ach-badge ' + (a.unlocked ? 'got' : 'locked'), style: a.unlocked ? `border-color:${a.color}` : '', title: `${a.tier_name}${a.on ? ' · ' + a.on : ''}` },
        h('span', { class: 'ai', style: a.unlocked ? `color:${a.color}` : '' }, secret ? '❔' : a.icon),
        h('div', {}, h('div', { class: 'an' }, secret ? '???' : a.name),
          h('div', { class: 'ad' }, secret ? 'Hidden — keep studying to reveal' : (a.unlocked ? a.desc : '🔒 ' + a.desc)))));
    });
    root.append(grid);
  }
}

async function vReview(which) {
  const flagged = which === 'flagged';
  const root = view(); root.innerHTML = '<div class="loading">loading…</div>';
  const data = await api(flagged ? '/flagged' : '/mistakes');
  const qs = data.questions || [];
  root.innerHTML = '';
  if (!qs.length) { root.append(h('div', { class: 'page-h' }, h('h1', {}, flagged ? 'Flagged' : 'Mistakes notebook'))); root.append(h('div', { class: 'card' }, flagged ? 'No flagged questions yet — ☆ flag them during a quiz.' : 'No mistakes logged — clean slate! Get some wrong and they collect here to re-drill.')); return; }
  runQuiz(root, { id: flagged ? 'flagged' : 'mistakes', title: flagged ? 'Flagged' : 'Review Mistakes' }, qs, 'rung',
    { questions: qs, label: flagged ? 'Flagged' : 'Mistakes', icon: flagged ? '★' : '🧯', need: 0.7, batch: Math.min(15, qs.length) });
}

async function vCards() {
  const root = view(); root.innerHTML = '<div class="loading">loading…</div>';
  const data = await api('/cards/due?n=40');
  let deck = data.cards || []; let idx = 0, done = 0;
  root.innerHTML = '';
  const head = h('div', { class: 'page-h' }, h('h1', {}, '🃏 Flashcards'), h('div', { class: 'sub flash-hud' }));
  root.append(head);
  const mount = h('div'); root.append(mount);
  const hud = () => head.querySelector('.flash-hud').textContent = `${data.due} due · ${done} reviewed`;
  function show() {
    hud();
    if (idx >= deck.length) {
      mount.innerHTML = '';
      mount.append(h('div', { class: 'q-card', style: 'text-align:center' }, h('h2', {}, done ? `Reviewed ${done} cards ✓` : 'No cards due 🎉'),
        h('p', { class: 'note' }, done ? 'Spaced repetition will resurface them right when you\'re about to forget.' : 'Read lessons to unlock their cards, or come back later.'),
        h('div', { class: 'q-actions', style: 'justify-content:center' }, h('button', { class: 'btn', onclick: () => go('dashboard') }, 'Done'))));
      return;
    }
    const card = deck[idx]; mount.innerHTML = '';
    const wrap = h('div', { class: 'flashcard' });
    wrap.append(h('div', { class: 'fc-meta' }, card.chapterTitle, ' · ', card.kind));
    const front = h('div', { class: 'prose fc-front' }); renderMarkdown(card.front, front); wrap.append(front);
    const backWrap = h('div', { class: 'fc-back', style: 'display:none' });
    const back = h('div', { class: 'prose' }); renderMarkdown(card.back, back); backWrap.append(h('div', { class: 'label' }, 'Answer'), back);
    wrap.append(backWrap);
    const reveal = h('div', { class: 'q-actions', style: 'justify-content:center' },
      h('button', { class: 'btn primary', onclick: () => { backWrap.style.display = 'block'; reveal.style.display = 'none'; grades.style.display = 'flex'; } }, 'Show answer  (space)'));
    const grade = (q, label, cls) => h('button', { class: 'btn ' + cls, onclick: () => { postEvent({ type: 'flashcard', id: card.id, quality: q, chapter: card.chapter }).then(juice); done++; idx++; show(); } }, label);
    const grades = h('div', { class: 'q-actions fc-grades', style: 'display:none;justify-content:center;flex-wrap:wrap' },
      grade(0, 'Again', 'g-again'), grade(3, 'Hard', 'g-hard'), grade(4, 'Good', 'g-good'), grade(5, 'Easy', 'g-easy'));
    wrap.append(reveal, grades);
    mount.append(wrap);
    wrap._reveal = reveal; wrap._grades = grades; wrap._back = backWrap;
    currentCard = wrap;
  }
  show();
}
let currentCard = null;

// ---------- router ----------
const ROUTES = { dashboard: vDashboard, today: vToday, lessons: vLessons, lesson: vLesson, practice: vPractice, map: vMap, coverage: vCoverage, achievements: vAchievements, cards: vCards, mistakes: () => vReview('mistakes'), flagged: () => vReview('flagged') };
function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '') || 'dashboard';
  const [pathPart, queryPart] = raw.split('?');
  const [name, arg] = pathPart.split('/');
  const params = {}; if (queryPart) queryPart.split('&').forEach(kv => { const [k, v] = kv.split('='); params[k] = v; });
  return { name, arg, params };
}
async function route() {
  const { name, arg, params } = parseHash();
  $$('.navlink').forEach(n => n.classList.toggle('active', n.dataset.route === name));
  const fn = ROUTES[name] || vDashboard;
  try { await fn(arg, params); } catch (e) { view().innerHTML = `<div class="card">Error: ${e.message}</div>`; }
  refreshRail();
}
function go(to) { location.hash = '#/' + to; }
window.addEventListener('hashchange', route);

async function refreshRail() {
  try {
    const d = await api('/dashboard');
    $('#rail-stats').innerHTML = `<b>L${d.level.level}</b><br><span class="fire">${d.streak}🔥</span><br>${d.goal_pct}%<br>${d.due_count}due`;
  } catch (_) {}
}

// ---------- keyboard ----------
const KEYS = { d: 'dashboard', t: 'today', l: 'lessons', q: 'practice', m: 'map', c: 'coverage', a: 'achievements', f: 'cards' };
document.addEventListener('keydown', e => {
  if (e.target.matches('input,textarea')) { if (e.key === 'Escape') e.target.blur(); return; }
  if (e.key === '/') { const s = $('.search'); if (s) { e.preventDefault(); s.focus(); } return; }
  // space reveals a flashcard answer
  if (e.key === ' ' && currentCard && currentCard._reveal && currentCard._reveal.style.display !== 'none') {
    e.preventDefault(); currentCard._reveal.querySelector('.btn').click(); return;
  }
  if (KEYS[e.key]) { go(KEYS[e.key]); }
});
$$('.navlink').forEach(n => n.addEventListener('click', () => go(n.dataset.route)));

// ---------- boot ----------
(async function () {
  marked.setOptions({ breaks: false, gfm: true });
  await applyTheme();
  MANIFEST = await api('/manifest');
  await route();
})();
