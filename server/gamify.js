'use strict';
// Gamification: ranks, achievements, daily quests, combo multiplier. Pure functions.

// ---------- ranks (flavour titles by level) ----------
const RANKS = [
  [1, 'Novice'], [3, 'Apprentice'], [5, 'Student'], [8, 'Scholar'],
  [12, 'Adept'], [16, 'Expert'], [21, 'Master'], [27, 'Grandmaster'], [34, 'Sage'], [42, 'Legend'],
];
function rankFor(level) {
  let r = RANKS[0][1];
  for (const [lv, name] of RANKS) if (level >= lv) r = name;
  const next = RANKS.find(([lv]) => lv > level);
  return { title: r, next: next ? next[1] : null, next_at: next ? next[0] : null };
}

// ---------- combo multiplier ----------
function comboMult(combo) {
  if (combo >= 10) return 3;
  if (combo >= 6) return 2;
  if (combo >= 4) return 1.5;
  if (combo >= 2) return 1.2;
  return 1;
}

// ---------- achievements ----------
// test(state, ctx) -> boolean.  ctx = { streak, level, hour }
// tier: 1 bronze · 2 silver · 3 gold · 4 platinum(secret/epic)
const SUBJ_TOTAL = { phy: 29, chem: 33, math: 22, found: 10 };
const qAtt = s => s.totals.questions_attempted || 0;
const qAcc = s => qAtt(s) ? s.totals.questions_correct / qAtt(s) : 0;
const mastered = (s, pre) => Object.entries(s.per_chapter || {}).filter(([id, c]) => c.mastery >= 0.7 && (!pre || id.startsWith(pre + '-'))).length;
const bossCount = s => Object.keys(s.bosses_cleared || {}).length;
const activeDays = s => Object.keys(s.per_day || {}).filter(d => (s.per_day[d].xp || 0) > 0);
const dow = d => new Date(d + 'T00:00:00Z').getUTCDay(); // 0 Sun .. 6 Sat
function hasGapReturn(s, gap) {
  const days = activeDays(s).sort();
  for (let i = 1; i < days.length; i++) {
    const diff = Math.round((new Date(days[i]) - new Date(days[i - 1])) / 86400000);
    if (diff > gap) return true;
  }
  return false;
}

const ACHIEVEMENTS = [
  // questions volume
  { id: 'first-blood', cat: 'Questions', tier: 1, name: 'First Blood', desc: 'Answer your first question', icon: '🩸', test: s => qAtt(s) >= 1 },
  { id: 'century', cat: 'Questions', tier: 2, name: 'Century', desc: 'Attempt 100 questions', icon: '💯', test: s => qAtt(s) >= 100 },
  { id: 'five-hundred', cat: 'Questions', tier: 2, name: '500 Club', desc: 'Attempt 500 questions', icon: '🎖️', test: s => qAtt(s) >= 500 },
  { id: 'thousand-cuts', cat: 'Questions', tier: 3, name: 'Thousand Cuts', desc: 'Attempt 1,000 questions', icon: '⚔️', test: s => qAtt(s) >= 1000 },
  { id: 'question-machine', cat: 'Questions', tier: 3, name: 'Question Machine', desc: 'Attempt 2,500 questions', icon: '🤖', test: s => qAtt(s) >= 2500 },
  { id: 'pyq-devourer', cat: 'Questions', tier: 4, name: 'PYQ Devourer', desc: 'Attempt 5,000 questions', icon: '🦈', test: s => qAtt(s) >= 5000 },
  // accuracy
  { id: 'sharpshooter', cat: 'Accuracy', tier: 2, name: 'Sharpshooter', desc: '80%+ accuracy over 50+ questions', icon: '🎯', test: s => qAtt(s) >= 50 && qAcc(s) >= 0.8 },
  { id: 'deadeye', cat: 'Accuracy', tier: 3, name: 'Deadeye', desc: '90%+ accuracy over 200+ questions', icon: '🦅', test: s => qAtt(s) >= 200 && qAcc(s) >= 0.9 },
  // lessons
  { id: 'first-lesson', cat: 'Lessons', tier: 1, name: 'First Steps', desc: 'Read your first lesson', icon: '📖', test: s => s.totals.lessons_read >= 1 },
  { id: 'scholar', cat: 'Lessons', tier: 2, name: 'Scholar', desc: 'Read 10 lessons', icon: '🎓', test: s => s.totals.lessons_read >= 10 },
  { id: 'polymath', cat: 'Lessons', tier: 3, name: 'Polymath', desc: 'Read 50 lessons', icon: '🧠', test: s => s.totals.lessons_read >= 50 },
  { id: 'omniscient', cat: 'Lessons', tier: 4, name: 'Omniscient', desc: 'Read all 94 lessons', icon: '🔮', test: s => s.totals.lessons_read >= 94 },
  // mastery
  { id: 'chapter-slayer', cat: 'Mastery', tier: 1, name: 'Chapter Slayer', desc: 'Master a chapter (70%+)', icon: '🗡️', test: s => mastered(s) >= 1 },
  { id: 'decimator', cat: 'Mastery', tier: 2, name: 'Decimator', desc: 'Master 10 chapters', icon: '🏅', test: s => mastered(s) >= 10 },
  { id: 'conqueror', cat: 'Mastery', tier: 3, name: 'Conqueror', desc: 'Master 30 chapters', icon: '🏆', test: s => mastered(s) >= 30 },
  { id: 'completionist', cat: 'Mastery', tier: 4, name: 'Completionist', desc: 'Master all 94 chapters', icon: '💠', test: s => mastered(s) >= 94 },
  { id: 'grounded', cat: 'Mastery', tier: 2, name: 'Grounded', desc: 'Master all Foundations', icon: '🧱', test: s => mastered(s, 'found') >= SUBJ_TOTAL.found },
  { id: 'physicist', cat: 'Mastery', tier: 3, name: 'Physicist', desc: 'Master all of Physics', icon: '🪐', test: s => mastered(s, 'phy') >= SUBJ_TOTAL.phy },
  { id: 'chemist', cat: 'Mastery', tier: 3, name: 'Chemist', desc: 'Master all of Chemistry', icon: '⚗️', test: s => mastered(s, 'chem') >= SUBJ_TOTAL.chem },
  { id: 'mathematician', cat: 'Mastery', tier: 3, name: 'Mathematician', desc: 'Master all of Maths', icon: '📐', test: s => mastered(s, 'math') >= SUBJ_TOTAL.math },
  // streaks
  { id: 'streak-3', cat: 'Discipline', tier: 1, name: 'On Fire', desc: '3-day streak', icon: '🔥', test: (s, c) => c.streak >= 3 },
  { id: 'streak-7', cat: 'Discipline', tier: 2, name: 'Unstoppable', desc: '7-day streak', icon: '⚡', test: (s, c) => c.streak >= 7 },
  { id: 'streak-30', cat: 'Discipline', tier: 3, name: 'Iron Will', desc: '30-day streak', icon: '🛡️', test: (s, c) => c.streak >= 30 },
  { id: 'streak-100', cat: 'Discipline', tier: 4, name: 'Centurion', desc: '100-day streak', icon: '🏛️', test: (s, c) => c.streak >= 100 },
  { id: 'dedicated', cat: 'Discipline', tier: 2, name: 'Dedicated', desc: 'Study on 20 different days', icon: '📅', test: s => activeDays(s).length >= 20 },
  // combat
  { id: 'combo-10', cat: 'Combat', tier: 2, name: 'Chain Reaction', desc: 'Hit a 10-answer combo', icon: '🔗', test: s => (s.best_combo || 0) >= 10 },
  { id: 'combo-25', cat: 'Combat', tier: 3, name: 'Unbroken', desc: 'Hit a 25-answer combo', icon: '⛓️', test: s => (s.best_combo || 0) >= 25 },
  { id: 'survivor', cat: 'Combat', tier: 2, name: 'Survivor', desc: 'Survive 20 in a row', icon: '💀', test: s => (s.best_survival || 0) >= 20 },
  { id: 'death-defier', cat: 'Combat', tier: 3, name: 'Death Defier', desc: 'Survive 50 in a row', icon: '☠️', test: s => (s.best_survival || 0) >= 50 },
  { id: 'giant-slayer', cat: 'Combat', tier: 1, name: 'Giant Slayer', desc: 'Beat your first boss', icon: '👹', test: s => bossCount(s) >= 1 },
  { id: 'warlord', cat: 'Combat', tier: 2, name: 'Warlord', desc: 'Beat 10 bosses', icon: '🐉', test: s => bossCount(s) >= 10 },
  { id: 'dragonlord', cat: 'Combat', tier: 4, name: 'Dragonlord', desc: 'Beat 30 bosses', icon: '🐲', test: s => bossCount(s) >= 30 },
  { id: 'flawless', cat: 'Combat', tier: 3, name: 'Flawless', desc: 'Perfect score on a Mock Test', icon: '💎', test: s => (s.perfect_mocks || 0) >= 1 },
  { id: 'mock-ace', cat: 'Combat', tier: 2, name: 'Mock Ace', desc: '90%+ on a Mock Test', icon: '🎖️', test: s => (s.best_mock_pct || 0) >= 90 },
  // levels
  { id: 'level-10', cat: 'Rank', tier: 2, name: 'Double Digits', desc: 'Reach level 10', icon: '🌟', test: (s, c) => c.level >= 10 },
  { id: 'level-21', cat: 'Rank', tier: 3, name: 'Mastery', desc: 'Reach level 21 (Master)', icon: '👑', test: (s, c) => c.level >= 21 },
  { id: 'level-34', cat: 'Rank', tier: 4, name: 'Sage', desc: 'Reach level 34 (Sage)', icon: '🧙', test: (s, c) => c.level >= 34 },
  { id: 'level-42', cat: 'Rank', tier: 4, name: 'Living Legend', desc: 'Reach level 42 (Legend)', icon: '🦄', test: (s, c) => c.level >= 42 },
  // secret / habit
  { id: 'night-owl', cat: 'Secret', tier: 2, name: 'Night Owl', desc: 'Study between 12am–4am', icon: '🦉', test: (s, c) => c.hour >= 0 && c.hour < 4 },
  { id: 'early-bird', cat: 'Secret', tier: 2, name: 'Early Bird', desc: 'Study between 4am–7am', icon: '🐦', test: (s, c) => c.hour >= 4 && c.hour < 7 },
  { id: 'weekend-warrior', cat: 'Secret', tier: 2, name: 'Weekend Warrior', desc: 'Study on a Saturday and a Sunday', icon: '🗓️', test: s => { const d = activeDays(s).map(dow); return d.includes(6) && d.includes(0); } },
  { id: 'comeback-kid', cat: 'Secret', tier: 3, name: 'Comeback Kid', desc: 'Return after a 3+ day break', icon: '🔙', test: s => hasGapReturn(s, 3) },
];

const TIERS = { 1: { name: 'Bronze', color: '#b5835a' }, 2: { name: 'Silver', color: '#b9b9c4' }, 3: { name: 'Gold', color: '#e0c373' }, 4: { name: 'Platinum', color: '#7fd0c8' } };

function evalAchievements(state, ctx) {
  const unlocked = [];
  for (const a of ACHIEVEMENTS) { try { if (a.test(state, ctx)) unlocked.push(a.id); } catch (_) {} }
  return unlocked;
}
function achievementList(state) {
  const got = state.achievements || {};
  return ACHIEVEMENTS.map(a => ({ id: a.id, name: a.name, desc: a.desc, icon: a.icon, cat: a.cat, tier: a.tier, tier_name: TIERS[a.tier].name, color: TIERS[a.tier].color, unlocked: !!got[a.id], on: got[a.id] || null }));
}

// ---------- daily quests ----------
// metric(day) -> number.  day = {xp, lessons, questions, correct, best_combo}
const QUEST_POOL = [
  { id: 'ans15', label: 'Answer 15 questions', target: 15, reward: 60, metric: d => d.questions || 0 },
  { id: 'ans30', label: 'Answer 30 questions', target: 30, reward: 120, metric: d => d.questions || 0 },
  { id: 'correct10', label: 'Get 10 answers correct', target: 10, reward: 70, metric: d => d.correct || 0 },
  { id: 'lesson1', label: 'Read a lesson', target: 1, reward: 40, metric: d => d.lessons || 0 },
  { id: 'lesson2', label: 'Read 2 lessons', target: 2, reward: 80, metric: d => d.lessons || 0 },
  { id: 'xp200', label: 'Earn 200 XP', target: 200, reward: 50, metric: d => d.xp || 0 },
  { id: 'combo5', label: 'Hit a 5-combo in a quiz', target: 5, reward: 60, metric: d => d.best_combo || 0 },
];
function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function pickQuests(dateKey, n = 3) {
  // deterministic for the day: shuffle pool by a date-seeded order, take n
  const idx = QUEST_POOL.map((q, i) => ({ i, k: hashStr(dateKey + ':' + q.id) }))
    .sort((a, b) => a.k - b.k).slice(0, n).map(o => o.i);
  return idx.map(i => QUEST_POOL[i]);
}
function todaysQuests(state, dateKey) {
  const day = state.per_day[dateKey] || {};
  const awarded = state.quest_awarded || {};
  return pickQuests(dateKey).map(q => {
    const prog = Math.min(q.target, q.metric(day));
    const done = prog >= q.target;
    return { id: q.id, label: q.label, target: q.target, reward: q.reward, progress: prog, done, claimed: !!awarded[dateKey + ':' + q.id] };
  });
}

module.exports = { RANKS, rankFor, comboMult, ACHIEVEMENTS, evalAchievements, achievementList, QUEST_POOL, pickQuests, todaysQuests };
