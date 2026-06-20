#!/usr/bin/env node
// Generates syllabus/manifest.json — the complete ordered chapter list across
// Foundations + Physics + Chemistry + Maths, with prereqs and status.
// Idempotent: preserves existing `status` values when regenerated.
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'syllabus', 'manifest.json');

// Compact chapter definitions. p = prereqs (chapter ids).
// id convention: <subjprefix>-<NN>-<slug>
const F = 'found', P = 'phy', C = 'chem', M = 'math';

const defs = {
  foundations: [
    ['arithmetic', 'Numbers & Arithmetic', []],
    ['fractions-decimals', 'Fractions & Decimals', ['found-01-arithmetic']],
    ['ratio-percent', 'Ratio, Proportion & Percentage', ['found-02-fractions-decimals']],
    ['exponents-roots', 'Exponents & Roots', ['found-01-arithmetic']],
    ['logarithms', 'Logarithms', ['found-04-exponents-roots']],
    ['basic-algebra', 'Basic Algebra (Expressions & Linear Equations)', ['found-02-fractions-decimals']],
    ['quadratics-intuition', 'Quadratics — Intuition', ['found-06-basic-algebra']],
    ['geometry-mensuration', 'Basic Geometry & Mensuration', ['found-03-ratio-percent']],
    ['intro-coordinate', 'Intro Coordinate Geometry', ['found-06-basic-algebra']],
    ['intro-trig', 'Intro Trigonometry', ['found-08-geometry-mensuration']],
  ],
  physics: [
    ['units-errors', 'Units, Dimensions & Errors', ['found-05-logarithms']],
    ['kinematics', 'Kinematics', ['found-09-intro-coordinate']],
    ['laws-of-motion', 'Laws of Motion & Friction', ['phy-02-kinematics']],
    ['work-energy-power', 'Work, Energy & Power', ['phy-03-laws-of-motion']],
    ['com-momentum-collisions', 'Centre of Mass, Momentum & Collisions', ['phy-04-work-energy-power']],
    ['rotation', 'Rotational Motion', ['phy-05-com-momentum-collisions']],
    ['gravitation', 'Gravitation', ['phy-04-work-energy-power']],
    ['elasticity', 'Mechanical Properties of Solids', ['phy-03-laws-of-motion']],
    ['fluids', 'Mechanical Properties of Fluids', ['phy-04-work-energy-power']],
    ['thermal-properties', 'Thermal Properties of Matter', ['phy-01-units-errors']],
    ['thermodynamics', 'Thermodynamics', ['phy-10-thermal-properties']],
    ['kinetic-theory', 'Kinetic Theory of Gases', ['phy-11-thermodynamics']],
    ['shm', 'Oscillations (SHM)', ['phy-04-work-energy-power']],
    ['waves', 'Waves', ['phy-13-shm']],
    ['electrostatics', 'Electrostatics', ['phy-04-work-energy-power']],
    ['capacitance', 'Capacitance', ['phy-15-electrostatics']],
    ['current-electricity', 'Current Electricity', ['phy-16-capacitance']],
    ['moving-charges-magnetism', 'Moving Charges & Magnetism', ['phy-17-current-electricity']],
    ['magnetism-matter', 'Magnetism & Matter', ['phy-18-moving-charges-magnetism']],
    ['emi', 'Electromagnetic Induction', ['phy-18-moving-charges-magnetism']],
    ['ac', 'Alternating Current', ['phy-20-emi', 'phy-13-shm']],
    ['em-waves', 'Electromagnetic Waves', ['phy-21-ac']],
    ['ray-optics', 'Ray Optics', ['phy-02-kinematics']],
    ['wave-optics', 'Wave Optics', ['phy-14-waves', 'phy-23-ray-optics']],
    ['dual-nature', 'Dual Nature of Radiation & Matter', ['phy-22-em-waves']],
    ['atoms', 'Atoms', ['phy-25-dual-nature']],
    ['nuclei', 'Nuclei', ['phy-26-atoms']],
    ['semiconductors', 'Semiconductor Electronics', ['phy-26-atoms']],
    ['practical-physics', 'Practical Physics & Experimental Skills', ['phy-01-units-errors']],
  ],
  chemistry: [
    ['mole-concept', 'Some Basic Concepts (Mole Concept)', ['found-03-ratio-percent']],
    ['states-of-matter', 'States of Matter: Gases & Liquids', ['chem-01-mole-concept']],
    ['atomic-structure', 'Atomic Structure', ['chem-01-mole-concept']],
    ['bonding', 'Chemical Bonding & Molecular Structure', ['chem-03-atomic-structure']],
    ['thermodynamics', 'Chemical Thermodynamics', ['chem-01-mole-concept']],
    ['equilibrium', 'Chemical Equilibrium', ['chem-05-thermodynamics']],
    ['ionic-equilibrium', 'Ionic Equilibrium', ['chem-06-equilibrium']],
    ['redox', 'Redox Reactions', ['chem-01-mole-concept']],
    ['electrochemistry', 'Electrochemistry', ['chem-08-redox', 'chem-05-thermodynamics']],
    ['kinetics', 'Chemical Kinetics', ['chem-06-equilibrium']],
    ['solid-state', 'Solid State', ['chem-04-bonding']],
    ['solutions', 'Solutions', ['chem-01-mole-concept']],
    ['surface-chemistry', 'Surface Chemistry', ['chem-02-states-of-matter']],
    ['periodicity', 'Classification of Elements & Periodicity', ['chem-03-atomic-structure']],
    ['hydrogen', 'Hydrogen', ['chem-14-periodicity']],
    ['s-block', 's-Block Elements', ['chem-14-periodicity']],
    ['p-block-13-14', 'p-Block Elements (Groups 13–14)', ['chem-14-periodicity']],
    ['p-block-15-18', 'p-Block Elements (Groups 15–18)', ['chem-17-p-block-13-14']],
    ['d-f-block', 'd- & f-Block Elements', ['chem-14-periodicity']],
    ['coordination', 'Coordination Compounds', ['chem-19-d-f-block', 'chem-04-bonding']],
    ['metallurgy', 'Isolation of Metals (Metallurgy)', ['chem-09-electrochemistry']],
    ['qualitative-analysis', 'Principles of Qualitative Analysis', ['chem-07-ionic-equilibrium']],
    ['environmental', 'Environmental Chemistry', ['chem-01-mole-concept']],
    ['goc', 'Basic Principles of Organic Chemistry (GOC)', ['chem-04-bonding']],
    ['hydrocarbons', 'Hydrocarbons', ['chem-24-goc']],
    ['haloalkanes-haloarenes', 'Haloalkanes & Haloarenes', ['chem-25-hydrocarbons']],
    ['alcohols-phenols-ethers', 'Alcohols, Phenols & Ethers', ['chem-26-haloalkanes-haloarenes']],
    ['aldehydes-ketones-acids', 'Aldehydes, Ketones & Carboxylic Acids', ['chem-27-alcohols-phenols-ethers']],
    ['amines', 'Amines', ['chem-28-aldehydes-ketones-acids']],
    ['biomolecules', 'Biomolecules', ['chem-28-aldehydes-ketones-acids']],
    ['polymers', 'Polymers', ['chem-25-hydrocarbons']],
    ['everyday-life', 'Chemistry in Everyday Life', ['chem-30-biomolecules']],
    ['practical-organic', 'Practical Organic Chemistry', ['chem-24-goc']],
  ],
  maths: [
    ['sets-relations-functions', 'Sets, Relations & Functions', ['found-06-basic-algebra']],
    ['complex-numbers', 'Complex Numbers', ['found-07-quadratics-intuition']],
    ['quadratic-equations', 'Quadratic Equations', ['found-07-quadratics-intuition']],
    ['sequences-series', 'Sequences & Series', ['found-04-exponents-roots']],
    ['permutations-combinations', 'Permutations & Combinations', ['found-01-arithmetic']],
    ['binomial', 'Binomial Theorem', ['math-05-permutations-combinations']],
    ['matrices-determinants', 'Matrices & Determinants', ['found-06-basic-algebra']],
    ['trigonometry', 'Trigonometry', ['found-10-intro-trig']],
    ['inverse-trig', 'Inverse Trigonometric Functions', ['math-08-trigonometry']],
    ['straight-lines', 'Straight Lines', ['found-09-intro-coordinate']],
    ['circles', 'Circles', ['math-10-straight-lines']],
    ['conics', 'Conic Sections', ['math-11-circles']],
    ['limits-continuity', 'Limits, Continuity & Differentiability', ['math-01-sets-relations-functions']],
    ['differentiation-aod', 'Differentiation & Applications', ['math-13-limits-continuity']],
    ['integrals', 'Integrals', ['math-14-differentiation-aod']],
    ['area-under-curves', 'Area Under Curves', ['math-15-integrals']],
    ['differential-equations', 'Differential Equations', ['math-15-integrals']],
    ['vectors', 'Vectors', ['found-10-intro-trig']],
    ['three-d-geometry', '3D Geometry', ['math-18-vectors']],
    ['probability', 'Probability', ['math-05-permutations-combinations']],
    ['statistics', 'Statistics', ['found-03-ratio-percent']],
    ['mathematical-reasoning', 'Mathematical Reasoning', ['math-01-sets-relations-functions']],
  ],
};

const prefix = { foundations: F, physics: P, chemistry: C, maths: M };
const classOf = { foundations: 'foundation', physics: '11-12', chemistry: '11-12', maths: '11-12' };

function pad(n) { return String(n).padStart(2, '0'); }

const chapters = [];
for (const [subject, list] of Object.entries(defs)) {
  list.forEach(([slug, title, prereqs], i) => {
    chapters.push({
      id: `${prefix[subject]}-${pad(i + 1)}-${slug}`,
      subject,
      title,
      class: classOf[subject],
      order: i + 1,
      prereqs,
      status: 'planned', // planned | drafted | reviewed | taught
      dir: `content/${subject}/${pad(i + 1)}-${slug}`,
    });
  });
}

// Preserve existing statuses on regenerate.
if (fs.existsSync(OUT)) {
  try {
    const prev = JSON.parse(fs.readFileSync(OUT, 'utf8'));
    const byId = Object.fromEntries((prev.chapters || []).map(c => [c.id, c]));
    for (const c of chapters) if (byId[c.id]) c.status = byId[c.id].status;
  } catch (_) {}
}

const manifest = {
  meta: {
    project: 'adhyapak',
    target: 'JEE 2027',
    generated_from: ['jee-advanced-2026', 'jee-main-2026', 'ncert-class-11-12'],
    counts: {
      total: chapters.length,
      foundations: defs.foundations.length,
      physics: defs.physics.length,
      chemistry: defs.chemistry.length,
      maths: defs.maths.length,
    },
  },
  statuses: ['planned', 'drafted', 'reviewed', 'taught'],
  chapters,
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(manifest, null, 2) + '\n');
console.log(`Wrote ${OUT}`);
console.log(`Total chapters: ${chapters.length}`, manifest.meta.counts);
