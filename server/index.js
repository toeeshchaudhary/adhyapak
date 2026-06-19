'use strict';
// Adhyapak local server — Node stdlib only. Serves the web app + a small JSON API.
// No database: everything is markdown + JSON under content/ , syllabus/ , progress/.
const http = require('http');
const fs = require('fs');
const path = require('path');
const store = require('./progress-store');
const content = require('./content-index');
const theme = require('./theme');
const cards = require('../scripts/cards');

const ROOT = path.resolve(__dirname, '..');
const WEB = path.join(ROOT, 'web');
const PORT = process.env.PORT || 8000;

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };

function send(res, code, body, type = 'application/json') {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}
function sendFile(res, file) {
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, { error: 'not found' });
    send(res, 200, data, MIME[path.extname(file)] || 'application/octet-stream');
  });
}

function todayPlan() {
  const man = content.loadManifest();
  const dash = store.dashboard(man);
  const srs = store.loadSrs();
  const due = store.dueCards(srs).slice(0, 20);
  // next chapters: in manifest order, taught & not yet mastered, else next planned w/ prereqs satisfied
  const taughtUnmastered = man.chapters.filter(c => c.status === 'taught' && (dash.per_chapter[c.id] || {}).mastery < 0.7);
  const isTaught = id => { const c = man.chapters.find(x => x.id === id); return c && c.status === 'taught'; };
  const nextNew = man.chapters.find(c => c.status === 'taught' && !dash.per_chapter[c.id] && (c.prereqs || []).every(isTaught));
  const lessons = [];
  if (nextNew) lessons.push({ id: nextNew.id, title: nextNew.title, kind: 'new' });
  // weakest taught chapters first (retention-aware), so revision targets your shakiest ground
  (dash.weakest || []).slice(0, 3).forEach(w => lessons.push({ id: w.id, title: w.title, kind: 'continue', mastery: Math.round(w.mastery * 100) }));
  return { lessons, reviews_due: due.length, due_cards: due, mistakes_count: dash.mistakes_count, goal_pct: dash.goal_pct, daily_goal_xp: dash.daily_goal_xp, today_xp: dash.today_xp };
}

// Resolve a {qid: chapter} map to full question objects (grouped chapter loads).
function resolveQuestions(map, cap = 80) {
  const byChapter = {};
  for (const [qid, ch] of Object.entries(map || {})) (byChapter[ch] = byChapter[ch] || []).push(qid);
  const out = [];
  for (const [ch, qids] of Object.entries(byChapter)) {
    const c = content.chapterContent(ch); if (!c) continue;
    const idx = new Map((c.questions || []).map(q => [q.id, q]));
    for (const qid of qids) { const q = idx.get(qid); if (q) out.push({ ...q, chapter: ch, chapterTitle: c.title }); if (out.length >= cap) return out; }
  }
  return out;
}
function searchLessons(q, cap = 30) {
  const man = content.loadManifest();
  const needle = q.toLowerCase();
  const out = [];
  for (const ch of man.chapters) {
    const c = content.chapterContent(ch.id);
    const hay = (c.lesson || '');
    const i = hay.toLowerCase().indexOf(needle);
    if (i >= 0) { const s = Math.max(0, i - 50); out.push({ id: ch.id, title: ch.title, subject: ch.subject, snippet: hay.slice(s, i + needle.length + 80).replace(/\n/g, ' ').trim() }); }
    else if (ch.title.toLowerCase().includes(needle)) out.push({ id: ch.id, title: ch.title, subject: ch.subject, snippet: '' });
    if (out.length >= cap) break;
  }
  return out;
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, `http://localhost:${PORT}`);
  const p = decodeURIComponent(u.pathname);

  // ---- API ----
  if (p.startsWith('/api/')) {
    if (req.method === 'POST' && (p === '/api/event' || p === '/api/settings')) {
      let body = '';
      req.on('data', c => (body += c));
      req.on('end', () => {
        let obj; try { obj = JSON.parse(body || '{}'); } catch (_) { return send(res, 400, { error: 'bad json' }); }
        try {
          if (p === '/api/settings') return send(res, 200, store.updateProfile(obj));
          send(res, 200, store.record(obj));
        } catch (e) { send(res, 500, { error: String(e) }); }
      });
      return;
    }
    if (p === '/api/dashboard') return send(res, 200, store.dashboard(content.loadManifest()));
    if (p === '/api/theme') return send(res, 200, theme.buildTheme());
    if (p === '/api/profile') return send(res, 200, store.loadProfile());
    if (p === '/api/manifest') return send(res, 200, content.loadManifest());
    if (p === '/api/today') return send(res, 200, todayPlan());
    if (p === '/api/graph') return sendFile(res, path.join(ROOT, 'graph', 'concepts.json'));
    if (p === '/api/chapters') {
      const man = content.loadManifest();
      return send(res, 200, { chapters: man.chapters.map(c => content.chapterInfo(c.id)) });
    }
    if (p === '/api/mistakes') return send(res, 200, { questions: resolveQuestions(store.loadState().mistakes) });
    if (p === '/api/flagged') return send(res, 200, { questions: resolveQuestions(store.loadState().flagged) });
    if (p === '/api/search') { const q = (u.searchParams.get('q') || '').trim(); return send(res, 200, { results: q.length >= 2 ? searchLessons(q) : [] }); }
    if (p === '/api/cards/due') { const n = parseInt(u.searchParams.get('n') || '20', 10); const due = cards.dueCards(0); return send(res, 200, { due: due.length, cards: due.slice(0, n) }); }
    const cm = p.match(/^\/api\/chapter\/([a-z0-9\-]+)$/);
    if (cm) { const c = content.chapterContent(cm[1]); return c ? send(res, 200, c) : send(res, 404, { error: 'no chapter' }); }
    return send(res, 404, { error: 'unknown api' });
  }

  // ---- static ----
  let file = p === '/' ? path.join(WEB, 'index.html') : path.join(WEB, p);
  if (!path.resolve(file).startsWith(WEB)) return send(res, 403, { error: 'forbidden' });
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return sendFile(res, path.join(WEB, 'index.html')); // SPA fallback
    sendFile(res, file);
  });
});

server.listen(PORT, () => {
  console.log(`\n  adhyapak  →  http://localhost:${PORT}\n`);
  const man = content.loadManifest();
  console.log(`  ${man.chapters.length} chapters in manifest. Press Ctrl+C to stop.\n`);
});
