'use strict';
// Progress store: plain-text only. No DB.
//   progress/profile.json   — user profile (name, target date, daily goal)
//   progress/state.json     — derived persistent state (xp, mastery, days, etc.)
//   progress/srs.json       — SM-2 flashcard schedule (one card per question seen)
//   progress/log.jsonl      — append-only event log (one JSON object per line)
//   progress/STATS.md       — human-readable mirror, regenerated on every write
const fs = require('fs');
const path = require('path');
const G = require('./gamify');

const ROOT = path.resolve(__dirname, '..');
const DIR = path.join(ROOT, 'progress');

const FILES = {
  profile: path.join(DIR, 'profile.json'),
  state: path.join(DIR, 'state.json'),
  srs: path.join(DIR, 'srs.json'),
  log: path.join(DIR, 'log.jsonl'),
  statsMd: path.join(DIR, 'STATS.md'),
};

// ---------- date helpers (local day keys) ----------
function dayKey(d = new Date()) {
  return d.toISOString().slice(0, 10); // YYYY-MM-DD (UTC-based, stable)
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
function daysBetween(a, b) {
  return Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 86400000);
}

// ---------- io ----------
function readJSON(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (_) { return fallback; }
}
function writeJSON(file, obj) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp';                       // atomic: write temp then rename
  fs.writeFileSync(tmp, JSON.stringify(obj, null, 2) + '\n');
  fs.renameSync(tmp, file);
}

// ---------- defaults ----------
const DEFAULT_PROFILE = {
  name: 'Rizwan',
  target_exam: 'JEE 2027',
  target_date: '2027-01-20',
  daily_goal_xp: 150,
  created: dayKey(),
};
const DEFAULT_STATE = {
  xp: 0,
  per_chapter: {},      // id -> {views, checks_seen, checks_correct, q_seen, q_correct, mastery, last_seen, rung}
  per_topic: {},        // "chapter|topic" -> {seen, correct}
  per_day: {},          // dayKey -> {xp, minutes, lessons, questions, correct, best_combo}
  best_streak: 0,
  combo: 0,             // current consecutive-correct streak (resets on wrong)
  best_combo: 0,
  best_survival: 0,
  achievements: {},     // id -> unlock dayKey
  quest_awarded: {},    // "dayKey:questId" -> true
  bosses_cleared: {},   // chapter id -> dayKey
  mistakes: {},         // qid -> chapter (wrong answers to re-drill; cleared when answered right)
  flagged: {},          // qid -> chapter (bookmarked)
  perfect_mocks: 0,
  best_mock_pct: 0,
  totals: { lessons_read: 0, questions_attempted: 0, questions_correct: 0, minutes: 0 },
  updated: null,
};

function loadProfile() {
  let p = readJSON(FILES.profile, null);
  if (!p) { p = { ...DEFAULT_PROFILE }; writeJSON(FILES.profile, p); }
  return p;
}
function loadState() { return readJSON(FILES.state, JSON.parse(JSON.stringify(DEFAULT_STATE))); }
function loadSrs() { return readJSON(FILES.srs, { cards: {} }); }
function updateProfile(patch) {
  const p = { ...loadProfile(), ...(patch || {}) };
  writeJSON(FILES.profile, p);
  return p;
}

// ---------- XP / level ----------
const XP = { lesson_view: 20, checkpoint_correct: 8, checkpoint_wrong: 2, question_correct: 12, question_wrong: 3, mastered_bonus: 100 };
// Level curve: cumulative xp to *reach* level L is 100 * (L-1)^1.6 (so level 1 = 0 xp).
function thresh(L) { return Math.floor(100 * Math.pow(L - 1, 1.6)); }
function levelFromXp(xp) {
  let lvl = 1;
  while (thresh(lvl + 1) <= xp) lvl++;
  const cur = thresh(lvl), next = thresh(lvl + 1);
  return { level: lvl, xp_into: xp - cur, xp_needed: next - cur, next_at: next };
}

// ---------- mastery ----------
function recomputeMastery(c) {
  const viewScore = c.views > 0 ? 0.25 : 0;
  const checkScore = c.checks_seen > 0 ? 0.35 * (c.checks_correct / c.checks_seen) : 0;
  const quizScore = c.q_seen > 0 ? 0.40 * (c.q_correct / c.q_seen) : 0;
  c.mastery = Math.min(1, +(viewScore + checkScore + quizScore).toFixed(3));
  return c.mastery;
}
// Retention decay: mastery fades after a week without review (half-life ~30d), floored at 30%
// of the earned value — you don't forget everything, but you must revisit to stay "mastered".
function decayedMastery(c, today) {
  const m = c.mastery || 0;
  if (!m || !c.last_seen) return m;
  const days = daysBetween(c.last_seen, today);
  if (days <= 7) return m;
  return Math.max(+(m * 0.3).toFixed(3), +(m * Math.pow(0.5, (days - 7) / 30)).toFixed(3));
}
function chapterEntry(state, id) {
  if (!state.per_chapter[id]) {
    state.per_chapter[id] = { views: 0, checks_seen: 0, checks_correct: 0, q_seen: 0, q_correct: 0, mastery: 0, last_seen: null, rung: 0 };
  }
  if (state.per_chapter[id].rung == null) state.per_chapter[id].rung = 0;
  return state.per_chapter[id];
}

// ---------- streak (with freeze tolerance) ----------
// A small budget of *consecutive* missed days (streak_freezes, default 2) is forgiven,
// so one slipped day doesn't nuke a long streak.
function computeStreak(state) {
  const p = loadProfile();
  const goal = p.daily_goal_xp;
  const freezes = p.streak_freezes != null ? p.streak_freezes : 2;
  const active = new Set(Object.entries(state.per_day).filter(([, v]) => (v.xp || 0) >= goal).map(([k]) => k));
  if (!active.size) return 0;
  let streak = 0, gap = 0, started = false, cursor = dayKey();
  for (let n = 0; n < 1000; n++) {
    if (active.has(cursor)) { streak++; gap = 0; started = true; }
    else { if (!started && n > freezes) break; gap++; if (gap > freezes) break; }
    cursor = addDays(cursor, -1);
  }
  return streak;
}

// ---------- SM-2 ----------
function sm2(card, quality) {
  // quality 0..5; >=3 is a pass
  card = card || { ef: 2.5, interval: 0, reps: 0, lapses: 0 };
  if (quality < 3) {
    card.reps = 0; card.interval = 1; card.lapses = (card.lapses || 0) + 1;
  } else {
    card.reps = (card.reps || 0) + 1;
    if (card.reps === 1) card.interval = 1;
    else if (card.reps === 2) card.interval = 6;
    else card.interval = Math.round(card.interval * card.ef);
  }
  card.ef = Math.max(1.3, card.ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  card.due = addDays(dayKey(), card.interval);
  card.last = dayKey();
  return card;
}

// ---------- event ingestion ----------
// event: { type, chapter?, qid?, correct?, quality?, minutes?, mode?, score?, survived? }
//   type: lesson_view | checkpoint | question | boss_clear | survival_end
function record(event) {
  const state = loadState();
  const srs = loadSrs();
  const replay = !!event._replay;                       // rebuild_state.js replays with original ts
  const now = replay && event.ts ? new Date(event.ts) : new Date();
  const today = dayKey(now);
  if (!replay) event.ts = now.toISOString();

  const day = state.per_day[today] || { xp: 0, minutes: 0, lessons: 0, questions: 0, correct: 0, best_combo: 0 };
  if (day.correct == null) day.correct = 0;
  if (day.best_combo == null) day.best_combo = 0;
  let gained = 0;
  let mult = 1, combo = state.combo || 0;

  if (event.type === 'question' && event.chapter) {
    const c = chapterEntry(state, event.chapter); c.last_seen = today;
    c.q_seen++; state.totals.questions_attempted++; day.questions++;
    // combo is per-quiz-session: prefer the client's running count, fall back to server's
    if (typeof event.combo === 'number') combo = event.correct ? event.combo : 0;
    else combo = event.correct ? combo + 1 : 0;
    if (event.correct) {
      mult = G.comboMult(combo);
      c.q_correct++; state.totals.questions_correct++; day.correct++;
      gained += Math.round(XP.question_correct * mult);
    } else { gained += XP.question_wrong; }
    state.combo = combo;
    state.best_combo = Math.max(state.best_combo || 0, combo);
    day.best_combo = Math.max(day.best_combo || 0, combo);
    if (event.topic) {                                   // per sub-topic accuracy (for the mind-map)
      if (!state.per_topic) state.per_topic = {};
      const tk = event.chapter + '|' + event.topic;
      const t = state.per_topic[tk] || { seen: 0, correct: 0 };
      t.seen++; if (event.correct) t.correct++;
      state.per_topic[tk] = t;
    }
    if (event.qid) {
      const q = typeof event.quality === 'number' ? event.quality : (event.correct ? 4 : 1);
      srs.cards[event.qid] = sm2(srs.cards[event.qid], q);
      srs.cards[event.qid].chapter = event.chapter;
      if (!state.mistakes) state.mistakes = {};
      if (event.correct) delete state.mistakes[event.qid];        // fixed it → off the list
      else state.mistakes[event.qid] = event.chapter;            // got it wrong → mistakes notebook
    }
    const before = c.mastery; recomputeMastery(c);
    if (before < 0.7 && c.mastery >= 0.7) gained += XP.mastered_bonus;
  } else if (event.type === 'lesson_view' && event.chapter) {
    const c = chapterEntry(state, event.chapter); c.last_seen = today;
    c.views++; state.totals.lessons_read++; day.lessons++; gained += XP.lesson_view;
    recomputeMastery(c);
  } else if (event.type === 'checkpoint' && event.chapter) {
    const c = chapterEntry(state, event.chapter); c.last_seen = today;
    c.checks_seen++; if (event.correct) { c.checks_correct++; gained += XP.checkpoint_correct; } else gained += XP.checkpoint_wrong;
    recomputeMastery(c);
  } else if (event.type === 'boss_clear' && event.chapter) {
    if (!state.bosses_cleared) state.bosses_cleared = {};
    const fresh = !state.bosses_cleared[event.chapter];
    state.bosses_cleared[event.chapter] = today;
    const c = chapterEntry(state, event.chapter); c.last_seen = today;
    c.boss = true; if (c.mastery < 0.85) recomputeMastery(c), c.mastery = Math.max(c.mastery, 0.85);
    gained += fresh ? 200 : 50;
  } else if (event.type === 'survival_end') {
    state.best_survival = Math.max(state.best_survival || 0, event.survived || 0);
  } else if (event.type === 'flashcard' && event.id) {
    const q = typeof event.quality === 'number' ? event.quality : 3;
    srs.cards[event.id] = sm2(srs.cards[event.id], q);
    srs.cards[event.id].chapter = event.chapter;
    srs.cards[event.id].kind = 'flashcard';
    if (event.chapter) { const c = chapterEntry(state, event.chapter); c.last_seen = today; }
    gained += q >= 3 ? 6 : 2;
  } else if (event.type === 'flag' && event.qid) {
    if (!state.flagged) state.flagged = {};
    if (state.flagged[event.qid]) delete state.flagged[event.qid]; else state.flagged[event.qid] = event.chapter;
  } else if (event.type === 'rung_clear' && event.chapter) {
    const c = chapterEntry(state, event.chapter); c.last_seen = today;
    c.rung = Math.max(c.rung || 0, event.rung || 0);     // unlock up to the cleared rung's next
  } else if (event.type === 'mock_done') {
    const pct = event.total ? Math.round(100 * (event.correct || 0) / event.total) : 0;
    state.best_mock_pct = Math.max(state.best_mock_pct || 0, pct);
    if ((event.total || 0) >= 10 && event.correct === event.total) state.perfect_mocks = (state.perfect_mocks || 0) + 1;
  }

  if (event.minutes) { day.minutes += event.minutes; state.totals.minutes += event.minutes; }

  day.xp += gained; state.xp += gained;
  state.per_day[today] = day;
  state.best_streak = Math.max(state.best_streak || 0, computeStreak(state));
  state.updated = event.ts;

  // ---- daily quests: award XP for any newly-completed quest ----
  const questsCompleted = [];
  if (!state.quest_awarded) state.quest_awarded = {};
  for (const q of G.todaysQuests(state, today)) {
    const key = today + ':' + q.id;
    if (q.done && !state.quest_awarded[key]) {
      state.quest_awarded[key] = true;
      state.xp += q.reward; day.xp += q.reward;
      questsCompleted.push({ id: q.id, label: q.label, reward: q.reward });
    }
  }

  // ---- achievements: detect newly unlocked ----
  const lvl = levelFromXp(state.xp);
  const ctx = { streak: computeStreak(state), level: lvl.level, hour: now.getHours() };
  if (!state.achievements) state.achievements = {};
  const newAchievements = [];
  for (const id of G.evalAchievements(state, ctx)) {
    if (!state.achievements[id]) {
      state.achievements[id] = today;
      const def = G.ACHIEVEMENTS.find(a => a.id === id);
      newAchievements.push({ id, name: def.name, icon: def.icon, desc: def.desc });
    }
  }

  fs.mkdirSync(DIR, { recursive: true });
  if (!replay) fs.appendFileSync(FILES.log, JSON.stringify(event) + '\n');
  else { delete event._replay; }
  try { if (!replay && fs.existsSync(FILES.state)) fs.copyFileSync(FILES.state, FILES.state + '.bak'); } catch (_) {} // last-known-good
  writeJSON(FILES.state, state);
  writeJSON(FILES.srs, srs);
  writeStatsMd(state);
  return {
    gained, xp: state.xp, level: levelFromXp(state.xp), rank: G.rankFor(lvl.level),
    combo: state.combo, mult, best_combo: state.best_combo,
    newAchievements, questsCompleted,
  };
}

// ---------- dashboard payload ----------
function dueCards(srs, on = dayKey()) {
  return Object.entries(srs.cards || {}).filter(([, c]) => !c.due || c.due <= on).map(([id, c]) => ({ id, ...c }));
}
function heatmap(state, days = 182) {
  const out = [];
  let d = dayKey();
  for (let i = 0; i < days; i++) { out.push({ day: d, xp: (state.per_day[d] || {}).xp || 0 }); d = addDays(d, -1); }
  return out.reverse();
}
function accuracySeries(state, days = 30) {
  const out = [];
  let d = dayKey();
  for (let i = 0; i < days; i++) {
    const v = state.per_day[d] || {};
    out.push({ day: d, questions: v.questions || 0, correct: v.correct || 0, xp: v.xp || 0, acc: v.questions ? Math.round(100 * (v.correct || 0) / v.questions) : null });
    d = addDays(d, -1);
  }
  return out.reverse();
}

function dashboard(manifest) {
  const state = loadState();
  const srs = loadSrs();
  const profile = loadProfile();
  const lvl = levelFromXp(state.xp);
  const chapters = manifest.chapters || [];
  const taught = chapters.filter(c => c.status === 'taught').length;
  const today = dayKey();
  // per-chapter view with retention decay applied
  const pcView = {};
  for (const [id, c] of Object.entries(state.per_chapter)) pcView[id] = { ...c, mastery: decayedMastery(c, today) };
  const mastered = chapters.filter(c => (pcView[c.id] || {}).mastery >= 0.7).length;
  const started = chapters.filter(c => state.per_chapter[c.id]).length;
  // weakest = started/taught chapters with the lowest (decayed) mastery
  const weakest = chapters.filter(c => c.status === 'taught' && pcView[c.id])
    .map(c => ({ id: c.id, title: c.title, subject: c.subject, mastery: pcView[c.id].mastery }))
    .sort((a, b) => a.mastery - b.mastery).slice(0, 6);
  const todayXp = (state.per_day[today] || {}).xp || 0;
  const daysToExam = daysBetween(today, profile.target_date);
  return {
    profile,
    xp: state.xp,
    level: lvl,
    streak: computeStreak(state),
    best_streak: state.best_streak || 0,
    today_xp: todayXp,
    daily_goal_xp: profile.daily_goal_xp,
    goal_pct: Math.min(100, Math.round((todayXp / profile.daily_goal_xp) * 100)),
    days_to_exam: daysToExam,
    coverage: {
      total: chapters.length, taught, mastered, started,
      taught_pct: chapters.length ? Math.round((taught / chapters.length) * 100) : 0,
      mastered_pct: chapters.length ? Math.round((mastered / chapters.length) * 100) : 0,
    },
    due_count: dueCards(srs, today).length,
    totals: state.totals,
    accuracy_overall: state.totals.questions_attempted ? Math.round((state.totals.questions_correct / state.totals.questions_attempted) * 100) : 0,
    heatmap: heatmap(state),
    activity: accuracySeries(state),
    per_chapter: pcView,
    per_topic: state.per_topic || {},
    weakest,
    mistakes_count: Object.keys(state.mistakes || {}).length,
    flagged_count: Object.keys(state.flagged || {}).length,
    // gamification
    rank: G.rankFor(lvl.level),
    best_combo: state.best_combo || 0,
    best_survival: state.best_survival || 0,
    bosses_cleared: Object.keys(state.bosses_cleared || {}),
    achievements: G.achievementList(state),
    achievements_unlocked: Object.keys(state.achievements || {}).length,
    achievements_total: G.ACHIEVEMENTS.length,
    quests: G.todaysQuests(state, today),
  };
}

// ---------- human-readable mirror ----------
function writeStatsMd(state) {
  const lvl = levelFromXp(state.xp);
  const streak = computeStreak(state);
  const lines = [
    '# Adhyapak — Stats', '',
    `_Last updated: ${state.updated || '—'}_`, '',
    `- **XP:** ${state.xp}  (Level ${lvl.level}, ${lvl.xp_into}/${lvl.xp_needed} to next)`,
    `- **Streak:** ${streak} days (best ${state.best_streak || 0})`,
    `- **Lessons read:** ${state.totals.lessons_read}`,
    `- **Questions:** ${state.totals.questions_correct}/${state.totals.questions_attempted} correct`,
    `- **Time:** ${state.totals.minutes} min`, '',
    '## Per-chapter mastery', '',
    '| Chapter | Mastery | Views | Q correct |',
    '|---|---|---|---|',
    ...Object.entries(state.per_chapter).sort((a, b) => b[1].mastery - a[1].mastery)
      .map(([id, c]) => `| ${id} | ${Math.round(c.mastery * 100)}% | ${c.views} | ${c.q_correct}/${c.q_seen} |`),
    '',
  ];
  fs.writeFileSync(FILES.statsMd, lines.join('\n'));
}

module.exports = {
  loadProfile, updateProfile, loadState, loadSrs, record, dashboard, dueCards, levelFromXp,
  computeStreak, dayKey, FILES,
};
