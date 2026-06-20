#!/usr/bin/env node
/* ExamSide PYQ scraper.
 * ExamSide is a SvelteKit app; each leaf-chapter route exposes a `__data.json`
 * in devalue (flattened-array) format containing the full question set.
 *
 * Usage:
 *   node scripts/scrape_examside.js list <exam> <subject>
 *       e.g. list jee-main mathematics      → prints chapter slugs + question counts
 *   node scripts/scrape_examside.js chapter <exam> <subject> <slug> <manifest-id> [--append]
 *       e.g. chapter jee-main mathematics functions math-01-sets-relations-functions
 *       → writes content/<subject>/<dir>/questions.json (+ questions.md mirror)
 *   node scripts/scrape_examside.js map <manifest-id>
 *       → scrape every (exam,subject,slug) mapped to manifest-id in examside-map.json
 */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ci = require('../server/content-index');

const UA = 'Mozilla/5.0 (X11; Linux x86_64; rv:128.0) Gecko/20100101 Firefox/128.0';
const BASE = 'https://questions.examside.com/past-years';

// ---- devalue resolver ----
function resolve(flat) {
  const cache = new Array(flat.length);
  function val(i) {
    if (i === -1) return undefined; if (i === -2) return NaN;
    if (cache[i] !== undefined) return cache[i];
    const v = flat[i];
    if (v === null || typeof v !== 'object') return (cache[i] = v);
    if (Array.isArray(v)) { const a = []; cache[i] = a; for (const e of v) a.push(val(e)); return a; }
    const o = {}; cache[i] = o; for (const k of Object.keys(v)) o[k] = val(v[k]); return o;
  }
  return val(0);
}
async function fetchData(routePath) {
  const url = `${BASE}/${routePath}/__data.json`;
  const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'application/json' } });
  if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
  const j = await r.json();
  return j.nodes.filter(n => n && n.type === 'data').map(n => resolve(n.data));
}

// ---- find arrays of question objects anywhere in the resolved tree ----
function findQuestions(nodes) {
  const byId = new Map();
  const visit = x => {
    if (x == null || typeof x !== 'object') return;
    if (Array.isArray(x)) {
      if (x.length && x[0] && typeof x[0] === 'object' && 'question' in x[0] && 'question_id' in x[0]) {
        for (const q of x) if (q && q.question_id && !byId.has(q.question_id)) byId.set(q.question_id, q);
        return;
      }
      x.forEach(visit);
    } else Object.values(x).forEach(visit);
  };
  nodes.forEach(visit);
  return [...byId.values()];
}
// ---- find the taxonomy chapter list (objects with subject+key inside `.chapters` arrays) ----
function findChapters(nodes, subject) {
  const out = new Map();
  const visit = x => {
    if (x == null || typeof x !== 'object') return;
    if (Array.isArray(x)) {
      if (x.length && x[0] && x[0].key && 'subject' in x[0]) {
        for (const c of x) if (c && c.key && (!subject || c.subject === subject)) out.set(c.key, { slug: c.key, name: c.name || c.key, subject: c.subject, group: c.chapterGroup });
      }
      return x.forEach(visit);
    }
    Object.values(x).forEach(visit);
  };
  nodes.forEach(visit);
  return [...out.values()];
}

// ---- HTML (+ $LaTeX$) → lightweight markdown ----
function htmlToMd(html) {
  if (!html) return '';
  let s = html;
  s = s.replace(/<\/(p|div|li|h[1-6])>/gi, '\n\n').replace(/<br\s*\/?>/gi, '\n');
  s = s.replace(/<li[^>]*>/gi, '- ').replace(/<\/?(ol|ul)[^>]*>/gi, '\n');
  s = s.replace(/<img[^>]*src="([^"]+)"[^>]*>/gi, '![]($1)');
  s = s.replace(/<sup>(.*?)<\/sup>/gi, '^{$1}').replace(/<sub>(.*?)<\/sub>/gi, '_{$1}');
  s = s.replace(/<b>|<strong>/gi, '**').replace(/<\/b>|<\/strong>/gi, '**');
  s = s.replace(/<[^>]+>/g, '');
  s = s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

function normalize(q, lang = 'en') {
  const body = (q.question && (q.question[lang] || q.question.en)) || {};
  const rawOpts = body.options || [];
  const opts = rawOpts.map(o => htmlToMd(typeof o === 'string' ? o : (o.content || o.en?.content || '')));
  const ids = rawOpts.map(o => (o && o.identifier) || null);
  const isMcq = q.type === 'mcq' || opts.length > 0;
  let answer;
  if (isMcq) {
    const co = body.correct_options || [];
    const first = co[0];
    if (typeof first === 'number') answer = first;
    else { const i = ids.indexOf(first); answer = i >= 0 ? i : 0; }
  } else answer = (body.answer != null ? String(body.answer) : '');
  return {
    id: q.question_id,
    exam: (q.exam || '').toUpperCase().replace('-', ' '),
    year: q.year,
    paper: q.paperTitle || '',
    difficulty: q.difficulty || '',
    topic: q.topic || q.chapter || '',   // sub-topic, for the climb + mind-map
    type: isMcq ? 'mcq' : 'numerical',
    marks: q.marks, neg: q.negMarks,
    question: htmlToMd(body.content),
    options: opts,
    answer,
    solution: htmlToMd(body.explanation),
  };
}

function writeQuestions(manifestId, questions, append) {
  const ch = ci.loadManifest().chapters.find(c => c.id === manifestId);
  if (!ch) throw new Error(`unknown manifest id: ${manifestId}`);
  const dir = path.join(ROOT, ch.dir);
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, 'questions.json');
  let existing = [];
  if (append && fs.existsSync(file)) existing = JSON.parse(fs.readFileSync(file, 'utf8'));
  const byId = new Map(existing.map(q => [q.id, q]));
  for (const q of questions) byId.set(q.id, q);
  const all = [...byId.values()].sort((a, b) => (b.year || 0) - (a.year || 0));
  fs.writeFileSync(file, JSON.stringify(all, null, 1) + '\n');
  // human-readable mirror
  const md = [`# ${ch.title} — Previous-Year Questions`, '', `_${all.length} questions · scraped from ExamSide_`, ''];
  all.forEach((q, i) => {
    md.push(`### Q${i + 1}. (${q.exam} ${q.year || ''} · ${q.difficulty})`, '', q.question, '');
    if (q.type === 'mcq') q.options.forEach((o, j) => md.push(`${'ABCD'[j]}. ${o}`));
    md.push('', `**Answer:** ${q.type === 'mcq' ? 'ABCD'[q.answer] : q.answer}`, '');
    if (q.solution) md.push('<details><summary>Solution</summary>', '', q.solution, '', '</details>', '');
    md.push('---', '');
  });
  fs.writeFileSync(path.join(dir, 'questions.md'), md.join('\n'));
  return all.length;
}

async function main() {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'list') {
    const [exam, subject] = args;
    const nodes = await fetchData(`${exam.split('-')[0]}/${exam}/${subject}`);
    const chapters = findChapters(nodes, subject);
    console.log(`${chapters.length} chapters under ${exam}/${subject}:`);
    chapters.sort((a, b) => (a.group || '').localeCompare(b.group || '')).forEach(c => console.log(`  [${c.group || '-'}] ${c.slug}`));
  } else if (cmd === 'chapter') {
    const [exam, subject, slug, manifestId, flag] = args;
    const group = exam.split('-')[0];
    const nodes = await fetchData(`${group}/${exam}/${subject}/${slug}`);
    const qs = findQuestions(nodes).map(q => normalize(q));
    const n = writeQuestions(manifestId, qs, flag === '--append');
    console.log(`${slug}: scraped ${qs.length} → ${manifestId} (total ${n})`);
  } else if (cmd === 'map') {
    const [manifestId] = args;
    const mapFile = path.join(__dirname, 'examside-map.json');
    const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
    const entries = map[manifestId] || [];
    if (!entries.length) { console.log(`no examside-map entry for ${manifestId}`); return; }
    let all = [];
    for (const e of entries) {
      const group = e.exam.split('-')[0];
      try {
        const nodes = await fetchData(`${group}/${e.exam}/${e.subject}/${e.slug}`);
        const qs = findQuestions(nodes).map(q => normalize(q));
        all = all.concat(qs);
        console.log(`  ${e.exam}/${e.subject}/${e.slug}: ${qs.length}`);
      } catch (err) { console.warn(`  ! ${e.slug}: ${err.message}`); }
    }
    const n = writeQuestions(manifestId, all, false);
    console.log(`${manifestId}: total ${n} questions`);
  } else {
    console.log('usage: list <exam> <subject> | chapter <exam> <subject> <slug> <manifest-id> [--append] | map <manifest-id>');
  }
}
main().catch(e => { console.error(e); process.exit(1); });
