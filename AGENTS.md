# AGENTS.md - Quizen

Quizen is an offline gamified quiz app (React Native, Expo SDK 57, Android first) for exam and tech-interview prep.
The code is finished. What is missing is the question content: 9,000 questions across 11 segments.

**Your job if you are a coding agent asked to write questions:** read `vault/00-START-HERE.md`, then follow `vault/03-questions/WORKFLOW.md`.
Everything you need is inside `vault/`. Do not change app code unless the task says so.

Hard rules (details in the vault):
- One task = one cell = 100 questions = one file `src/data/segments/parts/<cell>.json`. Cell names are listed in `vault/03-questions/TASKS.md`.
- Every question follows the five-beat reasoning format in `vault/03-questions/FORMAT.md`. The player audits reasoning, never writes code.
- A cell is done only when `node scripts/check-cell.js <cell>` prints OK. Then run `node scripts/wire-segments.js` and `node scripts/vault-status.js --write`.
- Verify every factual, numeric and code claim by running it. A wrong answer key is worse than a missing question.
- Writing style: no em dashes or en dashes (use a plain hyphen), no Oxford comma, no emojis.
- Never copy problem statements, editorials or discussion text from LeetCode, Reddit or any site. Use them only as pattern inspiration.
- Never commit `node_modules`, keystores or `credentials.json`.
