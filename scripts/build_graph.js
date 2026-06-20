#!/usr/bin/env node
// Builds graph/concepts.json (nodes + edges) from the manifest prereqs and each
// chapter's meta.yml `links` / lesson [[wikilinks]]. Drives the Concept Map view.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ci = require('../server/content-index');

const man = ci.loadManifest();
const ids = new Set(man.chapters.map(c => c.id));
const nodes = man.chapters.map(c => ({ id: c.id, label: c.title, subject: c.subject, status: c.status, order: c.order }));
const edges = [];
const seen = new Set();
function add(source, target, type) {
  if (!ids.has(source) || !ids.has(target) || source === target) return;
  const k = `${source}->${target}:${type}`;
  if (seen.has(k)) return; seen.add(k);
  edges.push({ source, target, type });
}
for (const c of man.chapters) {
  (c.prereqs || []).forEach(p => add(p, c.id, 'prereq'));
  const info = ci.chapterInfo(c.id);
  (info.links || []).forEach(l => add(c.id, l, 'link'));
  ((info.meta && info.meta.links) || []).forEach(l => add(c.id, l, 'link'));
}
const out = { meta: { nodes: nodes.length, edges: edges.length }, nodes, edges };
fs.mkdirSync(path.join(ROOT, 'graph'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'graph', 'concepts.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`graph: ${nodes.length} nodes, ${edges.length} edges`);
