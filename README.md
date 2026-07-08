# अध्यापक · adhyapak

> A from-scratch, gamified JEE-2027 tutor that lives in plain text — a course you can read in nvim, not a locked-in app.

adhyapak teaches Physics, Chemistry and Maths from *addition and subtraction* all the way to JEE-Advanced depth — with real previous-year questions, spaced repetition, a concept map, and a lot of motivating stats. Everything is plain text: lessons are Markdown (with LaTeX + `[[wikilinks]]`) and your progress is JSON mirrored to readable Markdown. There is no database and no binary files — if the app ever broke, `content/` is still a complete course you can read in nvim or Obsidian.

```bash
cd ~/Documents/adhyapak
npm install          # one time (marked, katex, cytoscape, uplot)
./bin/adhyapak       # starts the server + opens your browser
# or:  npm start     # then open http://localhost:8000 yourself
```

Keyboard shortcuts:

| Key | View |
|---|---|
| `d` | Dashboard |
| `t` | Today |
| `l` | Learn |
| `q` | Drill |
| `m` | Concept map |
| `c` | Syllabus |
| `/` | Search |

## What's inside

| View | What it does |
|---|---|
| Dashboard | XP, level, streak, daily-goal ring, accuracy chart, activity heatmap, % syllabus taught/mastered, days-to-exam. |
| Today | Your daily session — next lesson + spaced-repetition reviews due. |
| Learn | All chapters by subject; opens the lesson reader (KaTeX math, worked examples, checkpoints, prereq + linked-concept sidebar). |
| Drill | Previous-year questions per chapter (MCQ + numerical), instant solutions; every attempt feeds accuracy + SRS. |
| Concept Map | Interactive graph of all 94 chapters; edges = prerequisites/links, colour = your mastery. Click a node → its lesson. |
| Syllabus | Both JEE syllabi as live checklists so nothing is missed. |

## Layout

```
content/{foundations,physics,chemistry,maths}/<NN-slug>/
    lesson.md      formulas.md      questions.json (+ questions.md)      meta.yml
syllabus/   manifest.json (94 chapters)   coverage   jee-*-2026.md
graph/      concepts.json (built from prereqs + [[links]])
progress/   state.json  srs.json  profile.json  log.jsonl  STATS.md   ← your data
server/     index.js (local server)  progress-store.js (SRS+XP+stats)  content-index.js
web/        index.html  app.js  style.css  vendor/
scripts/    scrape_examside.js  scrape_all.js  new_chapter.js  build_graph.js  gen_*.js
source/     the syllabus PDFs + NCERT books + extracted text
```

## Adding a chapter

```bash
node scripts/new_chapter.js phy-03-laws-of-motion     # scaffold lesson/formulas/meta
#  …author lesson.md to the rubric (hook → build-up → examples → traps → checkpoints)…
node scripts/scrape_examside.js map phy-03-laws-of-motion   # attach real PYQs
node scripts/build_graph.js                            # refresh the concept map
#  then set "status":"taught" for that chapter in syllabus/manifest.json
```

The dashboard's % syllabus taught updates automatically from the manifest, so you can always see how much of the course exists.

## How PYQs are sourced

`scripts/scrape_examside.js` reads ExamSide's per-chapter data (SvelteKit `__data.json`, devalue format), merges JEE Main + JEE Advanced, and normalises each question to `{question, options, answer, solution, year, exam, difficulty}` — LaTeX preserved. The manifest→ExamSide mapping lives in `scripts/examside-map.json`. `scripts/scrape_all.js` does every mapped chapter in one polite pass.

## Gamification

The motivation engine — points, levels, streaks, and spaced repetition tuned to keep you coming back.

| Mechanic | How it works |
|---|---|
| XP | lesson +20, checkpoint +8, correct question +12 (small XP even when wrong, so you keep going), mastery bonus +100. |
| Level | curve `100·(L−1)^1.6`. |
| Streak | consecutive days hitting your daily XP goal (default 150 — edit `progress/profile.json`). |
| Mastery | per chapter, blends lesson views + checkpoint + quiz accuracy; ≥70% counts as "mastered." |
| Spaced repetition | SM-2 per question; due cards surface in *Today*. |

## Status

- Engine, web app, scraper, concept map, stats — all working.
- Gold-standard chapters written: Foundations · Arithmetic, Physics · Kinematics, Chemistry · Mole Concept, Maths · Sets/Relations/Functions.
- Remaining 90 chapters: scaffolded in the manifest, PYQs being scraped; lessons authored chapter-by-chapter (see *Adding a chapter*).

See `i3-integration-ideas.txt` for wiring a streak/level module into your polybar/eww + an `$mod+Shift+a` launch keybind (not applied — notes only).

Built by [toeesh](https://github.com/toeeshchaudhary) · MIT licensed
