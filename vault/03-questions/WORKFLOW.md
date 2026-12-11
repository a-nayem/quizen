# Workflow: writing one cell

One cell = 100 questions = `src/data/segments/parts/<cell>.json`. Cell names are in TASKS.md, for example `ds-java-easy-1`, `db-killer-1`, `math-hard-3`.

## Steps
1. **Pick** the next unchecked cell in `TASKS.md`. Work one cell at a time, finish it before starting another.
2. **Read** FORMAT.md, SCHEMA.md and EXAMPLES.md once per session, then the segment's `vault/04-segments/<id>/data.js` (topics, tier guide, kind guide, code rule, content notes).
   For Math chunks 2-4 and any cell where earlier cells of the same segment exist, skim the titles already used (`node -e` over the part files) so you do not repeat ideas.
3. **Plan** 100 slots before writing: topic, kind, one-line angle. Quotas: 34 technical, 33 theoretical, 33 scenario; every topic key used; no topic above the cap the checker prints; correct answers spread over positions 0-3.
   Use the inspiration list per topic for patterns only. A short web look-up for a pattern is fine, do not spend long on it.
4. **Write** the file in pieces if your tool limits output: write 25 questions at a time into scratch files, then merge into the single JSON array of 100 (ids continuous). The final file must be one array of exactly 100.
5. **Verify claims** by running things: code in the sandbox (java, gcc with -fsanitize=address,undefined, python3, node, sqlite3), arithmetic and symbolic math with python (numpy, sympy), SQL on sqlite or Postgres. Do not trust memory for behavior or numbers.
   Write the verification as one batched script per cell, keep it out of the repo.
6. **Check:** `node scripts/check-cell.js <cell>` until it prints `OK`. Fix every listed problem. The check includes an anti-template audit (`vault/lib/audit.js`): a cell fails if questions repeat, share copy-pasted phrases, reuse generic options or have two options that say the same thing. These are production questions, written one by one. Never generate them from templates, loops or string fill-ins.
7. **Wire:** `node scripts/wire-segments.js` then `npm run test:engine` and `npm run questions:validate` (must show 0 errors).
8. **Record:** `node scripts/vault-status.js --write` to refresh TASKS.md. Commit the part file and TASKS.md together: `git add src/data/segments parts vault/03-questions/TASKS.md && git commit -m "questions: <cell>"`.
9. Move to the next cell.

## Rules of engagement
- Never write a question you did not verify. Drop it and write another.
- Never copy source text. Re-frame patterns as original audit narratives.
- Do not edit another cell's file unless fixing a failing check there.
- Do not change `src/` code, `vault/lib`, specs or scripts to make a check pass. If a rule is wrong, stop and report it in the commit message or a note in `vault/03-questions/NOTES.md`.
- Keep the 60 second limit in mind: a player must read the question, the code and four options and decide in one minute. Cut anything that does not help the decision.

## Order of work
Suggested priority (highest player value first): Data Structures and Algorithms Java, then Database, System Design, Backend, AI & ML, then Math, then Data Structures and Algorithms C and Python, then Negotiation, Self-Control, Philosophy, Psychology.
Within a segment do tiers in the order easy, medium, hard, superhard, killer.
Any order works for the app: it lazy-loads whatever parts exist.

## Commands
```
node scripts/check-cell.js ds-java-easy-1     validate a cell
node scripts/vault-status.js                  progress table, lists failing cells
node scripts/vault-status.js --write          also regenerates 03-questions/TASKS.md
node scripts/wire-segments.js                 point every segment file at the existing parts
npm run test:engine                           engine tests
npm run questions:validate                    app-side validation of all banks
```
