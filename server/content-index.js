'use strict';
// Content index: walks content/, reads each chapter's meta.yml + markdown + questions.
// Plain-text only. A tiny YAML subset parser avoids a dependency.
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

// --- minimal YAML (subset): scalars, inline [a, b], and block "- item" lists ---
function parseYaml(text) {
  const out = {};
  let key = null;
  for (let raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    const listItem = raw.match(/^\s*-\s+(.*)$/);
    if (listItem && key) { (out[key] = out[key] || []).push(unquote(listItem[1])); continue; }
    const m = raw.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!m) continue;
    key = m[1];
    const val = m[2].trim();
    if (val === '') { out[key] = []; continue; } // expect a block list to follow
    if (val.startsWith('[') && val.endsWith(']')) {
      out[key] = val.slice(1, -1).split(',').map(s => unquote(s.trim())).filter(Boolean);
    } else { out[key] = coerce(unquote(val)); key = null; }
  }
  return out;
}
function unquote(s) { return s.replace(/^['"]|['"]$/g, ''); }
function coerce(s) { if (s === 'true') return true; if (s === 'false') return false; if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s); return s; }

function readIf(p) { try { return fs.readFileSync(p, 'utf8'); } catch (_) { return null; } }
function readJSONIf(p) { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch (_) { return null; } }

function extractLinks(md) {
  const set = new Set();
  const re = /\[\[([a-z0-9\-]+)\]\]/g; let m;
  while ((m = re.exec(md))) set.add(m[1]);
  return [...set];
}

function loadManifest() {
  return readJSONIf(path.join(ROOT, 'syllabus', 'manifest.json')) || { chapters: [] };
}

// Returns metadata for one chapter id (from manifest + on-disk meta/content presence).
function chapterInfo(id) {
  const man = loadManifest();
  const ch = (man.chapters || []).find(c => c.id === id);
  if (!ch) return null;
  const dir = path.join(ROOT, ch.dir);
  const metaText = readIf(path.join(dir, 'meta.yml'));
  const meta = metaText ? parseYaml(metaText) : {};
  const lesson = readIf(path.join(dir, 'lesson.md'));
  return {
    ...ch,
    meta,
    has_lesson: !!lesson,
    has_formulas: fs.existsSync(path.join(dir, 'formulas.md')),
    has_questions: fs.existsSync(path.join(dir, 'questions.json')),
    links: lesson ? extractLinks(lesson) : (meta.links || []),
  };
}

function chapterContent(id) {
  const man = loadManifest();
  const ch = (man.chapters || []).find(c => c.id === id);
  if (!ch) return null;
  const dir = path.join(ROOT, ch.dir);
  const metaText = readIf(path.join(dir, 'meta.yml'));
  const lesson = readIf(path.join(dir, 'lesson.md'));
  return {
    id, title: ch.title, subject: ch.subject, status: ch.status, prereqs: ch.prereqs || [],
    meta: metaText ? parseYaml(metaText) : {},
    lesson: lesson || `# ${ch.title}\n\n_This chapter has not been written yet._\n\nStatus: **${ch.status}**.`,
    formulas: readIf(path.join(dir, 'formulas.md')) || '',
    questions: readJSONIf(path.join(dir, 'questions.json')) || [],
    links: lesson ? extractLinks(lesson) : [],
  };
}

module.exports = { loadManifest, chapterInfo, chapterContent, parseYaml, extractLinks };
