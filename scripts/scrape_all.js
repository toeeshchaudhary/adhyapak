#!/usr/bin/env node
// Scrape PYQs for every chapter in examside-map.json (skips those already done unless --force).
// Polite: small delay between chapters. Run in background.
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'examside-map.json'), 'utf8'));
const ci = require('../server/content-index');
const force = process.argv.includes('--force');
const ids = Object.keys(map);
let ok = 0, fail = 0, skip = 0;
(async () => {
  for (const id of ids) {
    const ch = ci.loadManifest().chapters.find(c => c.id === id);
    const qfile = ch && path.join(ROOT, ch.dir, 'questions.json');
    if (!force && qfile && fs.existsSync(qfile)) { skip++; console.log(`skip ${id} (exists)`); continue; }
    try {
      const out = execFileSync('node', ['scripts/scrape_examside.js', 'map', id], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
      console.log(out.trim().split('\n').pop());
      ok++;
    } catch (e) { fail++; console.error(`FAIL ${id}: ${String(e.message).slice(0, 80)}`); }
    await new Promise(r => setTimeout(r, 800));
  }
  console.log(`\nDONE. scraped ${ok}, skipped ${skip}, failed ${fail} of ${ids.length}`);
})();
