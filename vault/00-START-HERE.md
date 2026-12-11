# Quizen vault - start here

This folder is the full brief for anyone (human or coding agent) who needs to understand Quizen and finish its question banks.

## What Quizen is
An offline, gamified mobile quiz app for exam and tech-interview prep. No account, no server, no network use. Every question is bundled in the app.
The player runs 15-question sprints per segment, earns XP, keeps streaks, reviews mistakes and watches mastery stats. Everything is stored on the device.

The twist that decides how every question is written: **the game is not writing code. The player audits reasoning.**
Each question is a short case (an AI-written solution, a design, a claim) that the player reviews, like auditing an AI so it can debug its own work.
Questions follow five beats: context, confusion, limits, possibilities, your call. See `03-questions/FORMAT.md`.

## Status
- App: complete (screens, engine, XP, security, themes, release config). Engine tests pass.
- Questions: 0 of 9,000 written. All earlier question files were lost, so every cell starts from zero.
- APK: not built yet. The sandbox used so far cannot build Android; use GitHub Actions or EAS (`02-app/release.md`).

## Segments (11, 9,000 questions)
| Segment | App id | Prefix | Questions | Notes |
|---|---|---|---|---|
| Data Structures | data-structures | ds | 1,500 | three language banks: Java, C, Python (500 each) |
| Algorithms | algorithms | algo | 1,500 | three language banks: Java, C, Python (500 each) |
| Database | database | db | 500 | |
| System Design | system-design | sysd | 500 | new segment |
| Backend | backend | be | 500 | new segment |
| AI & Machine Learning | ai-ml | aiml | 500 | |
| Negotiation | negotiation | neg | 500 | |
| Self-Control | self-control | self | 500 | |
| Philosophy | philosophy | phil | 500 | |
| Psychology | psychology | psy | 500 | |
| Mathematics | math | math | 2,000 | flagship, 400 per tier |

Every 500-question bank is 100 per tier: easy, medium, hard, superhard, killer.
Every 100-question cell is split 34 technical, 33 theoretical, 33 scenario.
Time per question: 60 seconds in every segment.

## Reading order
1. `03-questions/FORMAT.md` - the format and style rules (most important)
2. `03-questions/SCHEMA.md` - the JSON fields
3. `03-questions/EXAMPLES.md` - gold examples
4. `04-segments/<segment>/README.md` and `data.js` - what is specific to your segment (topics, tier guidance, code rules)
5. `03-questions/WORKFLOW.md` and `QUALITY-CHECKLIST.md` - how to work and how to verify
6. `03-questions/TASKS.md` - the 90 cells to write, with progress
7. `01-product/` and `02-app/` - only if you need to understand the product or touch the app

## Folder map
```
AGENTS.md                      entry point for coding agents
vault/
  00-START-HERE.md             this file
  01-product/                  PRD, emblem PRD, old build status
  02-app/                      architecture, data engine, XP and security, design system, release, system design and backend decision
  03-questions/                FORMAT, SCHEMA, EXAMPLES, WORKFLOW, QUALITY-CHECKLIST, TASKS (generated)
  04-segments/<id>/            data.js (machine-readable spec) + README.md (human summary)
  lib/                         spec loader and cell checker used by the scripts
scripts/
  check-cell.js                validate one cell
  vault-status.js              progress report, regenerates TASKS.md
  wire-segments.js             wires part files into the app
  validate-questions.js        runs the app's own validator over every bank
src/data/segments/parts/       the question part files go here
```

## The loop in one paragraph
Pick a cell from TASKS.md, read the segment spec, plan 100 slots (topic, kind, angle), write the JSON file, run `node scripts/check-cell.js <cell>` until it prints OK,
run `node scripts/wire-segments.js`, run `npm run test:engine` and `npm run questions:validate`, update TASKS.md with `node scripts/vault-status.js --write`, commit.
