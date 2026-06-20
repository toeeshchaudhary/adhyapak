#!/usr/bin/env node
// Generates scripts/examside-map.json: manifest chapter id -> [{exam, subject, slug}].
// PCM chapters pull from both jee-main and jee-advanced (same slug taxonomy).
// Foundations map only to jee-main where a basic analog exists.
'use strict';
const fs = require('fs');
const path = require('path');

// manifest-id -> { subject: examside-subject, slugs: [...], foundations?:bool }
const M = {
  // foundations (only a few have JEE analogs; rest get hand-authored practice)
  'found-05-logarithms': { s: 'mathematics', slugs: ['logarithm'], found: true },

  // physics
  'phy-01-units-errors': { s: 'physics', slugs: ['units-and-measurements'] },
  'phy-02-kinematics': { s: 'physics', slugs: ['motion-in-a-straight-line', 'motion-in-a-plane', 'circular-motion'] },
  'phy-03-laws-of-motion': { s: 'physics', slugs: ['laws-of-motion'] },
  'phy-04-work-energy-power': { s: 'physics', slugs: ['work-power-and-energy'] },
  'phy-05-com-momentum-collisions': { s: 'physics', slugs: ['center-of-mass'] },
  'phy-06-rotation': { s: 'physics', slugs: ['rotational-motion'] },
  'phy-07-gravitation': { s: 'physics', slugs: ['gravitation'] },
  'phy-08-elasticity': { s: 'physics', slugs: ['properties-of-matter'] },
  'phy-09-fluids': { s: 'physics', slugs: ['properties-of-matter'] },
  'phy-10-thermal-properties': { s: 'physics', slugs: ['heat-and-thermodynamics'] },
  'phy-11-thermodynamics': { s: 'physics', slugs: ['heat-and-thermodynamics'] },
  'phy-12-kinetic-theory': { s: 'physics', slugs: ['heat-and-thermodynamics'] },
  'phy-13-shm': { s: 'physics', slugs: ['simple-harmonic-motion'] },
  'phy-14-waves': { s: 'physics', slugs: ['waves'] },
  'phy-15-electrostatics': { s: 'physics', slugs: ['electrostatics'] },
  'phy-16-capacitance': { s: 'physics', slugs: ['capacitor'] },
  'phy-17-current-electricity': { s: 'physics', slugs: ['current-electricity'] },
  'phy-18-moving-charges-magnetism': { s: 'physics', slugs: ['magnetics'] },
  'phy-19-magnetism-matter': { s: 'physics', slugs: ['magnetic-properties-of-matter'] },
  'phy-20-emi': { s: 'physics', slugs: ['electromagnetic-induction'] },
  'phy-21-ac': { s: 'physics', slugs: ['alternating-current'] },
  'phy-22-em-waves': { s: 'physics', slugs: ['electromagnetic-waves'] },
  'phy-23-ray-optics': { s: 'physics', slugs: ['geometrical-optics'] },
  'phy-24-wave-optics': { s: 'physics', slugs: ['wave-optics'] },
  'phy-25-dual-nature': { s: 'physics', slugs: ['dual-nature-of-radiation'] },
  'phy-26-atoms': { s: 'physics', slugs: ['atoms-and-nuclei'] },
  'phy-27-nuclei': { s: 'physics', slugs: ['atoms-and-nuclei'] },
  'phy-28-semiconductors': { s: 'physics', slugs: ['electronic-devices'] },

  // chemistry
  'chem-01-mole-concept': { s: 'chemistry', slugs: ['some-basic-concepts-of-chemistry'] },
  'chem-02-states-of-matter': { s: 'chemistry', slugs: ['gaseous-state'] },
  'chem-03-atomic-structure': { s: 'chemistry', slugs: ['structure-of-atom'] },
  'chem-04-bonding': { s: 'chemistry', slugs: ['chemical-bonding-and-molecular-structure'] },
  'chem-05-thermodynamics': { s: 'chemistry', slugs: ['thermodynamics'] },
  'chem-06-equilibrium': { s: 'chemistry', slugs: ['chemical-equilibrium'] },
  'chem-07-ionic-equilibrium': { s: 'chemistry', slugs: ['ionic-equilibrium'] },
  'chem-08-redox': { s: 'chemistry', slugs: ['redox-reactions'] },
  'chem-09-electrochemistry': { s: 'chemistry', slugs: ['electrochemistry'] },
  'chem-10-kinetics': { s: 'chemistry', slugs: ['chemical-kinetics-and-nuclear-chemistry'] },
  'chem-11-solid-state': { s: 'chemistry', slugs: ['solid-state'] },
  'chem-12-solutions': { s: 'chemistry', slugs: ['solutions'] },
  'chem-13-surface-chemistry': { s: 'chemistry', slugs: ['surface-chemistry'] },
  'chem-14-periodicity': { s: 'chemistry', slugs: ['periodic-table-and-periodicity'] },
  'chem-15-hydrogen': { s: 'chemistry', slugs: ['hydrogen'] },
  'chem-16-s-block': { s: 'chemistry', slugs: ['s-block-elements'] },
  'chem-17-p-block-13-14': { s: 'chemistry', slugs: ['p-block-elements'] },
  'chem-18-p-block-15-18': { s: 'chemistry', slugs: ['p-block-elements'] },
  'chem-19-d-f-block': { s: 'chemistry', slugs: ['d-and-f-block-elements'] },
  'chem-20-coordination': { s: 'chemistry', slugs: ['coordination-compounds'] },
  'chem-21-metallurgy': { s: 'chemistry', slugs: ['isolation-of-elements'] },
  'chem-22-qualitative-analysis': { s: 'chemistry', slugs: ['salt-analysis'] },
  'chem-23-environmental': { s: 'chemistry', slugs: ['environmental-chemistry'] },
  'chem-24-goc': { s: 'chemistry', slugs: ['basics-of-organic-chemistry'] },
  'chem-25-hydrocarbons': { s: 'chemistry', slugs: ['hydrocarbons'] },
  'chem-26-haloalkanes-haloarenes': { s: 'chemistry', slugs: ['haloalkanes-and-haloarenes'] },
  'chem-27-alcohols-phenols-ethers': { s: 'chemistry', slugs: ['alcohols-phenols-and-ethers'] },
  'chem-28-aldehydes-ketones-acids': { s: 'chemistry', slugs: ['aldehydes-ketones-and-carboxylic-acids'] },
  'chem-29-amines': { s: 'chemistry', slugs: ['compounds-containing-nitrogen'] },
  'chem-30-biomolecules': { s: 'chemistry', slugs: ['biomolecules'] },
  'chem-31-polymers': { s: 'chemistry', slugs: ['polymers'] },
  'chem-32-everyday-life': { s: 'chemistry', slugs: ['chemistry-in-everyday-life'] },
  'chem-33-practical-organic': { s: 'chemistry', slugs: ['practical-organic-chemistry'] },

  // maths
  'math-01-sets-relations-functions': { s: 'mathematics', slugs: ['sets-and-relations', 'functions'] },
  'math-02-complex-numbers': { s: 'mathematics', slugs: ['complex-numbers'] },
  'math-03-quadratic-equations': { s: 'mathematics', slugs: ['quadratic-equation-and-inequalities'] },
  'math-04-sequences-series': { s: 'mathematics', slugs: ['sequences-and-series'] },
  'math-05-permutations-combinations': { s: 'mathematics', slugs: ['permutations-and-combinations'] },
  'math-06-binomial': { s: 'mathematics', slugs: ['binomial-theorem'] },
  'math-07-matrices-determinants': { s: 'mathematics', slugs: ['matrices-and-determinants'] },
  'math-08-trigonometry': { s: 'mathematics', slugs: ['trigonometric-ratio-and-identites', 'trigonometric-functions-and-equations', 'properties-of-triangle', 'height-and-distance'] },
  'math-09-inverse-trig': { s: 'mathematics', slugs: ['inverse-trigonometric-functions'] },
  'math-10-straight-lines': { s: 'mathematics', slugs: ['straight-lines-and-pair-of-straight-lines'] },
  'math-11-circles': { s: 'mathematics', slugs: ['circle'] },
  'math-12-conics': { s: 'mathematics', slugs: ['parabola', 'ellipse', 'hyperbola'] },
  'math-13-limits-continuity': { s: 'mathematics', slugs: ['limits-continuity-and-differentiability'] },
  'math-14-differentiation-aod': { s: 'mathematics', slugs: ['differentiation', 'application-of-derivatives'] },
  'math-15-integrals': { s: 'mathematics', slugs: ['indefinite-integrals', 'definite-integration'] },
  'math-16-area-under-curves': { s: 'mathematics', slugs: ['area-under-the-curves'] },
  'math-17-differential-equations': { s: 'mathematics', slugs: ['differential-equations'] },
  'math-18-vectors': { s: 'mathematics', slugs: ['vector-algebra'] },
  'math-19-three-d-geometry': { s: 'mathematics', slugs: ['3d-geometry'] },
  'math-20-probability': { s: 'mathematics', slugs: ['probability'] },
  'math-21-statistics': { s: 'mathematics', slugs: ['statistics'] },
  'math-22-mathematical-reasoning': { s: 'mathematics', slugs: ['mathematical-reasoning'] },
};

const out = {};
for (const [id, def] of Object.entries(M)) {
  const exams = def.found ? ['jee-main'] : ['jee-main', 'jee-advanced'];
  out[id] = [];
  for (const exam of exams) for (const slug of def.slugs) out[id].push({ exam, subject: def.s, slug });
}
const file = path.join(__dirname, 'examside-map.json');
fs.writeFileSync(file, JSON.stringify(out, null, 1) + '\n');
console.log(`wrote ${file}: ${Object.keys(out).length} chapters mapped`);
