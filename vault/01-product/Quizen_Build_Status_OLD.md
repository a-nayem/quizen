# Quizen - Build Status

## What the zip contains

**Screens (Expo Router, matched to the Stitch designs, dark and light)**
- Welcome, Register, Setup (step 2 of 2: avatar, goal tracks, language, timeline)
- Lock (PIN keypad, biometrics, lockout, reset vault, switch account) and PIN create/change/disable
- Home (streak and level hero, flagship Math card, 8 segment cards)
- Segment detail (topics, difficulty distribution, language bottom sheet, launch sprint)
- Quiz (15 MCQs, 30s timer ring, code blocks, answer feedback, explanation drawer, quit modal)
- Results (score ring, XP breakdown, difficulty breakdown, review list, level-up modal, retry)
- Stats (period tabs, KPIs, weekly chart, trend, mastery, strengths and focus, practice weak areas)
- History (search, filters, flagged, attempt ledger, re-drill, bookmark, CSV/JSON export)
- Profile (photo, name edit, level, 8 computed badges, share)
- Settings (theme, high contrast, passcode, biometrics, sound, haptics, bank check, reset)

**Engine and data layer**
- `src/data/quiz.js`: single entry point. Lazy-loads the 9 segment files, language filter, 3/4/4/2/2 tier mix, unseen-first ranking, option shuffle, validation, `verifyBanks`.
- `src/data/segments/*.js`: 9 empty stubs with the schema documented in each header.
- `src/data/devSeed.js`: placeholder questions so the app is playable (dev builds only).
- XP system (tier XP, speed bonus, completion, perfect, streak multiplier, levels).
- Security: salted SHA-256 PIN, lockout, biometrics, 2 minute background re-lock.
- Persistent stores (zustand + AsyncStorage), fully offline.
- Theming: dark, light, high contrast. Final overlap-fixed emblem as logo.

**Tooling**
- `npm run icons`, `assets`, `questions:validate`, `test:engine`; README.md.

**Verified:** Android bundle exports, engine tests 10/10, screens checked against the designs.

## What is left to add

**Required (yours)**
1. The 9 question files: 500 per segment (100 per tier), Math 2000 (400 per tier), 6000 total.
2. Language tags (java, c, python) on Data Structures and Algorithms questions.
3. Run `npm run questions:validate` until it shows 0 errors.

**Not built yet**
1. Sound effects: the toggle is saved but no audio plays.
2. Real device testing: only the bundle and web preview were checked, no phone or emulator run.
3. Release work: EAS build config, signing, Play Store listing, store screenshots.
4. iOS pass (planned for later).
5. Real "Check for updates" source: Settings "Check Now" only verifies local banks.
6. Terms, Privacy and Support links: they open placeholder alerts.

**Open decision**
- PRD ambiguity: are the 500 per segment total across languages or per language bank?
