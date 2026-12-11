# Philosophy (`philosophy`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 500 questions: one bank of 500 questions, no `language` field.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 5 cells to write. File pattern: `src/data/segments/parts/phil-<tier>-<chunk>.json`.
- Wired into the app by `src/data/segments/philosophy.js` (generated).

## Kinds in this segment
- **technical**: Form decides: test validity and soundness of an argument, a truth table, a syllogism, a probability update, an expected-utility comparison.
- **theoretical**: Positions and why they hold or fail: Stoic control, Gettier cases, consequentialism vs deontology, free will, personal identity, falsifiability.
- **scenario**: A concrete dilemma or debate: an engineering ethics choice, an AI-generated argument to audit, a team disagreement about evidence, a trolley-style design decision.

## Code rule
- technical questions: `optional`
- Technical questions are the formal ones: logical form, validity checks, truth tables, syllogism and propositional or predicate logic, Bayesian updates, decision-theory payoff tables. Put the formal argument or table in `code` (file "argument.txt", lang "text") when it helps; otherwise null. Verify truth tables and probabilities with python3.

## Tier guidance
- **easy**: One concept, one clear error (affirming the consequent, confusing validity and truth).
- **medium**: Two ideas interact: a fallacy hidden inside a valid-looking form, a premise doing double work.
- **hard**: A real tension between frameworks: duties vs outcomes, certainty vs action, autonomy vs harm.
- **superhard**: Subtle moves: equivocation, underdetermination, begging the question in a long chain, decision-theory paradoxes.
- **killer**: Several positions are defensible; only a precise reading of the stated premises decides.

## Content notes
- Present each position fairly. The "correct" option is the best reasoning given the stated premises, never a personal political or religious opinion.
- No contested political or religious conclusions as answers. Questions test reasoning quality, not belief.
- Attribute ideas correctly (Epictetus, Marcus Aurelius, Seneca, Kant, Mill, Popper, Kuhn, Gettier, Parfit, Rawls). Verify attributions.

## Topics (24) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **Stoicism: Dichotomy of Control**: Epictetus Enchiridion; Meditations; Seneca letters; control vs influence in engineering work
- **Stoic Practice & Misreadings**: negative visualization; virtue as the only good; Stoicism vs suppression
- **Epistemology: Knowledge & Justification**: justified true belief; Gettier cases; reliabilism; evidence vs certainty
- **Skepticism & Certainty**: Descartes; Pyrrhonism; Moorean replies; fallibilism
- **Empiricism, Rationalism & Method**: Hume; Kant synthesis; induction problem
- **Philosophy of Science**: falsifiability; Kuhn paradigms; underdetermination; Occam razor
- **Formal Logic: Validity & Soundness**: truth tables; modus ponens and tollens; affirming the consequent
- **Predicate Logic & Quantifiers**: all vs some; negating quantifiers; syllogism forms
- **Informal Fallacies & Argument Audit**: straw man; equivocation; begging the question; survivorship bias
- **Consequentialism & Utilitarianism**: Mill; act vs rule; repugnant conclusion at a high level
- **Deontology & Duty**: Kant categorical imperative; rights; means vs ends
- **Virtue Ethics**: Aristotle mean; character and habit; practical wisdom
- **Applied & Engineering Ethics**: whistleblowing; privacy; AI safety trade-offs; dual use; responsibility for generated code
- **Metaphysics: Identity & Causation**: Ship of Theseus; Hume on causation; persistence
- **Free Will & Determinism**: compatibilism; moral responsibility; consequence argument
- **Philosophy of Mind & AI**: Chinese room; qualia; functionalism; Turing test critique
- **Existentialism & Absurdism**: Sartre; Camus; Frankl; meaning without guarantees
- **Political & Social Philosophy**: Rawls veil of ignorance; social contract; harm principle; justice as fairness
- **Decision Theory & Paradoxes**: Newcomb; Pascal wager; expected utility; sleeping beauty at a high level
- **Language, Meaning & Definitions**: Wittgenstein; vagueness and sorites; verbal disputes
- **Thought Experiments & Their Limits**: trolley; experience machine; veil of ignorance; what they can and cannot show
- **Mental Models for Clear Reasoning**: first principles; inversion; steelmanning; map vs territory
- **Bayesian & Probabilistic Reasoning**: base rates; updating on evidence; prior sensitivity
- **Eastern Thought & Practical Philosophy**: Buddhist non-attachment; Taoist wu wei; Confucian roles; comparisons with Stoicism

## Sources for patterns
- Stanford Encyclopedia of Philosophy
- Internet Encyclopedia of Philosophy
- primary texts (Meditations, Enchiridion, Nicomachean Ethics, Groundwork)
- Crash Course Philosophy
- Reddit r/askphilosophy r/Stoicism r/philosophy (for common misreadings)

## Avoid
- partisan or religious conclusions
- misattributed quotes
- jargon without context
- trolley problems with no new twist

## Cells
`phil-easy-1`, `phil-medium-1`, `phil-hard-1`, `phil-superhard-1`, `phil-killer-1`
