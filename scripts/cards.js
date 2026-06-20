#!/usr/bin/env node
// Flashcard engine — auto-builds a deck from every chapter's formula sheet + lesson
// checkpoints, schedules with the existing SM-2 store. Shared by the web app, the CLI,
// and the desktop eww widget.
//   node scripts/cards.js due [n]          → JSON of n due cards (default 1)
//   node scripts/cards.js grade <id> <q>   → record a grade (q: 0 again,3 hard,4 good,5 easy)
//   node scripts/cards.js count            → deck size + due count
'use strict';
const ci = require('../server/content-index');
const store = require('../server/progress-store');

function cellsOf(row) {
  const parts = row.split('|').map(s => s.trim());
  return parts.slice(1, parts.length - 1).map(s => s.trim()); // drop the empty ends
}
function buildPool() {
  const man = ci.loadManifest();
  const out = [];
  for (const ch of man.chapters) {
    const c = ci.chapterContent(ch.id);
    // 1) formula-sheet rows → recall cards (front = the cue, back = the formula)
    if (c.formulas) {
      let r = 0;
      for (const line of c.formulas.split('\n')) {
        if (!line.trim().startsWith('|')) continue;
        const cells = cellsOf(line);
        if (cells.length < 2) continue;
        if (cells.every(x => /^-+$/.test(x))) continue;                 // separator
        if (/^#$/.test(cells[0]) || /^formula$/i.test(cells[1] || '')) continue; // header
        const formula = cells.find(x => x.includes('$')) || cells[1];
        if (!formula || /^formula$/i.test(formula)) continue;
        const desc = cells.filter(x => x !== formula && !/^\d+$/.test(x)).sort((a, b) => b.length - a.length)[0] || '';
        const cue = desc && !/^when to use$/i.test(desc) ? desc : `a key formula from ${ch.title}`;
        out.push({ id: `fc:${ch.id}:f${r++}`, chapter: ch.id, chapterTitle: ch.title, kind: 'formula',
          front: `Recall the formula for: ${cue}`, back: formula });
      }
    }
  }
  return out;
}

function dueCards(n) {
  const pool = buildPool();
  const srs = store.loadSrs();
  const today = store.dayKey();
  const due = pool.filter(card => { const s = srs.cards[card.id]; return !s || !s.due || s.due <= today; });
  // new cards first-ish, then shuffle deterministically-enough by id
  due.sort((a, b) => (srs.cards[a.id] ? 1 : 0) - (srs.cards[b.id] ? 1 : 0));
  return n ? due.slice(0, n) : due;
}

if (require.main === module) {
  const [cmd, ...args] = process.argv.slice(2);
  if (cmd === 'due') {
    process.stdout.write(JSON.stringify(dueCards(parseInt(args[0] || '1', 10))));
  } else if (cmd === 'grade') {
    const card = buildPool().find(c => c.id === args[0]);
    store.record({ type: 'flashcard', id: args[0], quality: parseInt(args[1], 10), chapter: card ? card.chapter : undefined });
    process.stdout.write('ok');
  } else if (cmd === 'count') {
    const pool = buildPool();
    console.log(`deck: ${pool.length} cards · due: ${dueCards(0).length}`);
  } else {
    console.log('usage: due [n] | grade <id> <quality 0-5> | count');
  }
}

module.exports = { buildPool, dueCards };
