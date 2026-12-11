# Question format and style (applies to ALL 11 segments)

The game is NOT writing code. The player audits reasoning, the way you review code an AI wrote and decide why it should be debugged or defended one way and not another.
This applies to every segment, including Negotiation, Philosophy, Psychology and Math: the player always audits a claim, a plan, a solution or an argument.

Every question is a 4-option multiple choice. The QUESTION TEXT has exactly **five beats**, written as exactly five paragraphs separated by one blank line (`\n\n`):

1. **Context** - the situation: an AI-written solution, a design, a plan, a claim or an argument under review.
2. **Confusion** - the observation that does not add up (passes small tests but fails big ones, theory says A and the evidence says B, the plan looks fine but keeps failing).
3. **Limits** - the hard constraints that bound the answer (sizes, numbers, time, ordering, runtime, deadline, budget, premises).
4. **Possibilities** - two or three competing explanations or fixes, each argued by a different reviewer in one sentence.
5. **Your call** - one closing sentence asking the player which position they would defend. Vary the wording. It always ends with a question mark.

Each paragraph is 1-2 sentences. Total length 60-120 words (the checker allows 50-140). The player has 60 seconds, so shorter is better.
Plain prose only: no labels such as "Context:", no bullet lists, no markdown headings. Code goes in the `code` field, never in the question text.

## Options
Four options. Each is a position a reviewer could take, with its own reasoning, 8-30 words (checker: 5-45). Not bare answers like "O(n)" or "Yes".
Exactly one is the soundest judgment. The wrong ones must be tempting: each is a real mistake a good engineer, student or AI would make
(symptom fix, ignored limit, right idea wrong tool, confuses two concepts, over-engineering, folklore). Never silly, never "all of the above", never "none of the above".
Do not give the answer away by length or position. Spread `correctIndex` across 0-3 (max 40 per slot in a cell).

## Three kinds
Split of every 100-question cell: **34 technical, 33 theoretical, 33 scenario**. The `kind` field is required. The segment `data.js` says what each kind means in that domain.
- **technical**: concrete material (a snippet, query, config, table, numbers, a worked computation) plus a concrete behavior. Needs a `code` block in segments where `code.technical` is "required".
- **theoretical**: invariants, proofs, why something holds, definitions that matter, research findings and their status. `code` is null (or a tiny fragment).
- **scenario**: a realistic situation (incident, review, interview, negotiation, exam week, design debate) judged against real limits. `code` is optional, include a short one in about half where it fits.

## Tiers
- **easy**: one concept, one clear flaw. The right reasoning is learnable in one sentence. Wrong options are still tempting.
- **medium**: two concepts interact.
- **hard**: a real trade-off under constraints. More than one fix is defensible but one fits the limits best.
- **superhard**: subtle invariant breaks, worst-case traps, runtime traps, boundary conditions.
- **killer**: several positions are defensible on the surface and only a precise reading of the limits decides. Multi-step reasoning. Still exactly one best answer.
Segment-specific tier guidance is in each `data.js` (`tierGuide`).

## Variety rules
- Spread the topics: every topic key in the segment `data.js` is used in each cell, none dominates (the checker enforces both).
- No two questions test the same idea the same way. Change the structure, the symptom and the limits.
- Vary the framing: an AI assistant, a junior, a colleague, an interview answer, a library, a spec, a monitoring alert, a forum post. Do not open every question with "An AI wrote".
- Different chunks of the same tier (Math has four) must not repeat ideas: read existing chunks of that tier before writing the next.

## Style rules (hard)
- No em dashes or en dashes anywhere. Use a plain hyphen with no spaces, or rewrite.
- No Oxford comma ("a, b and c", never "a, b, and c").
- No emojis. No exclamation marks in questions.
- Plain, direct sentences. No filler such as "it is important to note".
- Write everything ORIGINAL. LeetCode, NeetCode, Reddit, textbooks and papers are pattern inspiration only. Never copy a problem statement, test case, editorial, thread text or quote beyond a short attribution.
- Facts and attributions must be correct. Mark contested findings as contested. If you are not sure, do not use it.

## Explanation, option notes, takeaway
- `explanation`: 2-4 sentences. Why the correct position holds and what the limits forced. Backticks for inline code.
- `optionNotes`: exactly 4 entries. The entry at `correctIndex` is `""`. Every other entry says in 4+ words why that option fails.
- `takeaway`: one line the player can remember.
- `title`: 3-7 words, specific, no question mark, unique in the bank. It appears in the history list.
