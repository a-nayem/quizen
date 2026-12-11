# Data engine (`src/data/quiz.js`)

Single entry point for all question data.

- `LOADERS`: lazy `require` per segment id (11 segments). A segment file that throws on require is treated as empty, so a broken part file silently empties a segment. Always run `npm run questions:validate`.
- Segment files export an array (default export or `module.exports`). Questions get `segment` attached at load time.
- **Language filter:** Data Structures and Algorithms have one bank per language. A sprint for those segments filters by the chosen language. Questions without `language` show for all.
- **Sprint builder:** 15 questions with a 3/4/4/2/2 mix over easy, medium, hard, superhard, killer. Unseen questions rank first, previously missed ones come before correctly answered ones. Options are shuffled and `correctIndex` is remapped.
- **Practice quiz:** explicit refs (weak areas, history re-drill) filled from the segment.
- **`validateQuestion(q)`:** id, difficulty, question text, 4 non-empty options with no duplicates, correctIndex 0-3, explanation, language value, optionNotes length 4, kind value if present.
- **`verifyBanks()`:** loads every segment and reports counts per tier and language, errors, duplicate ids. Used by Settings "Check Now" and `npm run questions:validate`.
- **Dev seed (`devSeed.js`):** 4 placeholder questions per tier, shown only when a segment has no real questions AND the build is `__DEV__` or `EXPO_PUBLIC_DEV_SEED=1`. Never counted. Production builds without questions show an empty-bank alert.
- **Targets (`meta.js`):** `target` = one bank (500; Math 2000). `fullTarget(segment) = target x languages` for language segments. `TOTAL_TARGET` = 9,000. `perTierTarget` = target / 5.
- **Timer:** `QUESTION_SECONDS = 60` for every segment; `SEGMENT_SECONDS` can override per segment (empty). `secondsFor(segmentId)` is used by the quiz screen and the store clamp. The speed bonus threshold scales with the limit (10s at 30s, 20s at 60s).

## Adding or changing a segment
1. Add the entry to `SEGMENTS` in `src/data/meta.js` (id, name, icon, color token, topics, description, `hasLanguage`, `target`).
2. Add a loader in `quiz.js` and a stub file in `src/data/segments/`.
3. Add any new icon name and run `npm run icons`.
4. Add `vault/04-segments/<id>/data.js` and its entry in the `order` list in `vault/lib/spec.js`, then `node scripts/wire-segments.js`.
5. Update hard-coded counts: badge "Polymath" goal in `src/lib/badges.js`, README text.
6. `npm run test:engine`, `npm run questions:validate`, Android export.
