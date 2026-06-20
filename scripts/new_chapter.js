#!/usr/bin/env node
// Scaffolds a chapter folder from the manifest entry, following the lesson rubric.
// Usage: node scripts/new_chapter.js <manifest-id>
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const ci = require('../server/content-index');

const id = process.argv[2];
if (!id) { console.error('usage: new_chapter.js <manifest-id>'); process.exit(1); }
const ch = ci.loadManifest().chapters.find(c => c.id === id);
if (!ch) { console.error('unknown id', id); process.exit(1); }
const dir = path.join(ROOT, ch.dir);
fs.mkdirSync(dir, { recursive: true });

const prereqLinks = (ch.prereqs || []).map(p => `[[${p}]]`).join(', ') || '_none_';

const lesson = `# ${ch.title}

> _Hook: why does this matter? One vivid sentence + a real example._

**Prerequisites:** ${prereqLinks}

## The big idea

_Intuition first. What is this chapter really about, in plain words?_

## Build-up

_Concept by concept. Introduce each new idea from what the learner already knows._
_Use $inline$ and $$display$$ LaTeX. Link concepts with [[chapter-id]]._

## Worked examples

**Example 1.** _statement_

_solution, fully stepped._

## Common traps

- _JEE-specific gotcha._

## Checkpoints

<details class="check"><summary>Checkpoint 1 — _question_</summary>

_answer + one line of why._

</details>
`;

const formulas = `# ${ch.title} — Formula Sheet

| # | Formula | When to use |
|---|---------|-------------|
| 1 | $ $ |  |
`;

const meta = `title: "${ch.title}"
subject: ${ch.subject}
prereqs: [${(ch.prereqs || []).map(p => `"${p}"`).join(', ')}]
links: []
est_minutes: 45
difficulty: medium
`;

function writeIfAbsent(p, c) { if (fs.existsSync(p)) { console.log('skip (exists):', path.relative(ROOT, p)); return; } fs.writeFileSync(p, c); console.log('wrote:', path.relative(ROOT, p)); }
writeIfAbsent(path.join(dir, 'lesson.md'), lesson);
writeIfAbsent(path.join(dir, 'formulas.md'), formulas);
writeIfAbsent(path.join(dir, 'meta.yml'), meta);
console.log(`\nScaffolded ${id}. Next: author lesson.md, then\n  node scripts/scrape_examside.js map ${id}\n  (then set status to 'taught' in syllabus/manifest.json)`);
