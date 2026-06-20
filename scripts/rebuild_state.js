#!/usr/bin/env node
// Recovery tool: rebuild progress/state.json + srs.json by replaying the append-only
// event log (progress/log.jsonl, the source of truth). The log is left untouched.
// Usage: node scripts/rebuild_state.js
'use strict';
const fs = require('fs');
const store = require('../server/progress-store');
const F = store.FILES;

if (!fs.existsSync(F.log)) { console.error('no log.jsonl to rebuild from'); process.exit(1); }
const events = fs.readFileSync(F.log, 'utf8').split('\n').filter(Boolean).map(l => { try { return JSON.parse(l); } catch (_) { return null; } }).filter(Boolean);
console.log(`replaying ${events.length} events…`);

// back up then clear derived state (log stays)
for (const f of [F.state, F.srs]) if (fs.existsSync(f)) fs.copyFileSync(f, f + '.prerebuild');
for (const f of [F.state, F.srs]) try { fs.unlinkSync(f); } catch (_) {}

for (const ev of events) { ev._replay = true; try { store.record(ev); } catch (e) { console.warn('skip event:', e.message); } }

const s = JSON.parse(fs.readFileSync(F.state, 'utf8'));
console.log(`rebuilt: xp=${s.xp}, questions=${s.totals.questions_attempted}, lessons=${s.totals.lessons_read}, mistakes=${Object.keys(s.mistakes || {}).length}`);
console.log('done. (backups: *.prerebuild)');
