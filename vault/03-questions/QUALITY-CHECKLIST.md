# Quality checklist (what the checker cannot see)

Before marking a cell done, sample at least 10 questions across the cell and answer these for each. If a question fails any item, rewrite it.

## Correctness
- [ ] The marked answer is right. I re-derived it, ran the code, redid the arithmetic or checked a primary source.
- [ ] No other option is also right under the stated limits. Reread the limits paragraph as a hostile reviewer would.
- [ ] Every wrong option is wrong for a stated reason that `optionNotes` explains.
- [ ] Behavior claims name the language, version or engine when they depend on it.
- [ ] Contested findings (soft segments) are marked as contested or avoided.

## Format
- [ ] Five distinct beats. The confusion is a real observation, not a restatement of the context.
- [ ] The limits paragraph holds the facts needed to decide.
- [ ] The possibilities paragraph names two or three real positions.
- [ ] The last sentence asks for the player's call.
- [ ] It reads in under 20 seconds, so the player can decide within 60 with the options.

## Quality
- [ ] The wrong options are tempting, not silly. A competent person might pick each.
- [ ] The question tests reasoning, not trivia or memorized syntax.
- [ ] The framing varies from the previous few questions.
- [ ] The tier fits: easy has one flaw, killer needs multi-step reasoning with several defensible surface readings.
- [ ] The question is original. No copied statement, editorial or thread text.
- [ ] No em dash, en dash, emoji or Oxford comma.

## Cell level
- [ ] Topics are spread. No three questions in a row on the same topic.
- [ ] No near-duplicates: two questions never differ only by a changed number or variable name.
- [ ] The correct option position is not predictable (not always the longest, not patterned).
- [ ] `node scripts/check-cell.js <cell>` prints OK and `npm run questions:validate` shows 0 errors.

## Red flags that usually mean rewrite
- The correct option is the only one with a concrete reason.
- The question needs an external fact the text does not give.
- The scenario has two defensible answers and only taste separates them.
- The answer depends on a library version the question never states.
- A "technical" question whose code plays no role in the answer.

## Machine-written filler (the audit rejects it)
- Wrong options like "This fixes one signal while ignoring the other" are meaningless. Each wrong option names a specific mistake about THIS question.
- A sentence of generic review language pasted into many questions is boilerplate. Cut it.
- Two options that mean the same thing make two right answers. Rewrite one.
- Numbers must be possible (never "23 of 20 students").
- Do not write a script that fills a template with different numbers or topic names. One question is one idea.
