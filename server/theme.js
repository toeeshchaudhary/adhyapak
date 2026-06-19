'use strict';
// Wallpaper-adaptive palette from pywal (~/.cache/wal/colors.json).
// Maps pywal output → adhyapak's semantic CSS vars. Falls back to dark defaults.
const fs = require('fs');
const os = require('os');
const path = require('path');

const WAL = path.join(os.homedir(), '.cache', 'wal', 'colors.json');

// Academic-white defaults (the web app no longer applies the pywal-derived
// theme — see web/app.js applyTheme — but keep these light for any consumer).
const FALLBACK = {
  bg: '#faf9f5', 'bg-alt': '#f2f0ea', panel: '#ffffff', overlay: '#e8e4db', line: '#d9d4ca',
  fg: '#22201c', muted: '#6e6a61', dim: '#9c968b', accent: '#9a7518',
};

function hexToRgb(h) { h = (h || '').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function rgbToHex(r) { return '#' + r.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function mix(a, b, t) { const A = hexToRgb(a), B = hexToRgb(b); return rgbToHex(A.map((v, i) => v + (B[i] - v) * t)); }
function lum(h) { const [r, g, b] = hexToRgb(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; }
function sat(h) { const [r, g, b] = hexToRgb(h).map(v => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); const l = (mx + mn) / 2; if (mx === mn) return 0; const d = mx - mn; return l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); }

function buildTheme() {
  let wal;
  try { wal = JSON.parse(fs.readFileSync(WAL, 'utf8')); } catch (_) { return { ...FALLBACK, source: 'fallback' }; }
  const bg = wal.special.background, fg = wal.special.foreground;
  const C = wal.colors || {};
  const palette = [1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14].map(i => C['color' + i]).filter(Boolean);
  // accent = most saturated wallpaper color; if the wallpaper is monochrome, a lifted gray
  let accent = palette.slice().sort((a, b) => (sat(b) * 0.7 + lum(b) * 0.3) - (sat(a) * 0.7 + lum(a) * 0.3))[0] || FALLBACK.accent;
  if (sat(accent) < 0.12) accent = mix(fg, bg, 0.25); // grayscale wallpaper → bright gray accent
  return {
    bg,
    'bg-alt': mix(bg, fg, 0.045),
    panel: mix(bg, fg, 0.075),
    overlay: mix(bg, fg, 0.14),
    line: mix(bg, fg, 0.22),
    fg,
    muted: mix(fg, bg, 0.38),
    dim: mix(fg, bg, 0.58),
    accent,
    source: 'pywal',
  };
}

module.exports = { buildTheme };
