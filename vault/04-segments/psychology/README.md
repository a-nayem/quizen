# Psychology (`psychology`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 500 questions: one bank of 500 questions, no `language` field.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 5 cells to write. File pattern: `src/data/segments/parts/psy-<tier>-<chunk>.json`.
- Wired into the app by `src/data/segments/psychology.js` (generated).

## Kinds in this segment
- **technical**: Numbers decide: interpret a study table, spot a base-rate error, compute an expected value under loss aversion, judge whether a result survives sampling or multiple testing.
- **theoretical**: Concepts and evidence: cognitive biases, memory systems, motivation theories, social influence studies and their replication status, research methods.
- **scenario**: A concrete situation: interview panel bias, team under pressure, learning plan, persuasion attempt, decision under uncertainty, a manager reading a study.

## Code rule
- technical questions: `optional`
- Technical questions are the quantitative ones: base rates and Bayes, effect sizes, p-values and sampling, A/B result tables, prospect-theory value arithmetic, memory retention numbers. Put the numbers or table in `code` (file "study.txt", lang "text") when it helps; otherwise null. Verify arithmetic with python3.

## Tier guidance
- **easy**: One concept, one clear misreading (confusing correlation and causation, naming the wrong bias).
- **medium**: Two ideas interact: anchoring plus availability, motivation plus feedback timing.
- **hard**: A real trade-off: system 1 speed vs accuracy, conformity vs dissent, intrinsic vs extrinsic motivation.
- **superhard**: Subtle effects: replication status, base-rate neglect inside a clean story, Simpson paradox, selection effects.
- **killer**: Several explanations are defensible; only the stated design, sample and limits decide.

## Content notes
- Mark replication status honestly. Ego depletion, power posing, learning styles, stereotype threat size and many priming effects are contested or failed to replicate; a question can test knowing that but never state them as settled.
- No diagnosis or treatment advice. Keep clinical topics at the level of well-known concepts (stress, memory, motivation), not disorders.
- Use well-established findings (Asch, Milgram with ethics caveats, Kahneman and Tversky, Ebbinghaus, Cialdini) and cite the concept, not made-up statistics.

## Topics (24) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **Cognitive Biases in Judgment**: confirmation bias; anchoring; availability; hindsight; survivorship bias
- **Heuristics & Dual-Process Thinking**: System 1 and System 2; representativeness; substitution; Thinking Fast and Slow
- **Prospect Theory, Loss Aversion & Framing**: value function; endowment effect; sunk cost; gain vs loss frames
- **Memory: Encoding, Storage & Retrieval**: Ebbinghaus forgetting curve; levels of processing; testing effect; false memory
- **Learning & Conditioning**: classical vs operant; reinforcement schedules; extinction; spacing
- **Attention & Cognitive Load**: working memory limits; multitasking costs; inattentional blindness; split attention
- **Motivation Theories**: self-determination theory; expectancy; goal setting; overjustification effect
- **Emotion, Stress & Performance**: appraisal; arousal and performance; coping at a planning level; affect heuristic
- **Social Influence & Conformity**: Asch; Milgram and ethics; obedience; compliance techniques
- **Persuasion & Influence Principles**: Cialdini principles; foot in the door; scarcity; reciprocity
- **Group Dynamics & Groupthink**: groupthink; social loafing; risky shift; diffusion of responsibility
- **Decision Making under Pressure & Uncertainty**: time pressure; overconfidence; pre-mortem; checklists
- **Attribution & Social Perception**: fundamental attribution error; halo effect; self-serving bias; first impressions
- **Personality & Individual Differences**: Big Five; limits of MBTI; trait stability; situation vs trait
- **Self-efficacy, Imposter Feelings & Mindset**: Bandura; growth mindset replication; calibration of confidence
- **Hiring & Interview Psychology**: structured vs unstructured interviews; similarity bias; halo effect; contrast effect
- **Team Psychology & Psychological Safety**: Edmondson; feedback culture; conflict types; status effects
- **Research Methods & Statistics Literacy**: correlation vs causation; sampling; p-values; effect size; confounds
- **Replication Crisis & Evidence Quality**: p-hacking; publication bias; Many Labs; what replicated and what did not
- **Behavioral Economics & Nudges**: defaults; choice architecture; present bias; mental accounting
- **Learning, Expertise & Deliberate Practice**: chunking; deliberate practice claims and limits; transfer; plateaus
- **Sleep, Fatigue & Cognition**: sleep and memory consolidation; fatigue and error rates; circadian effects
- **Communication & Nonverbal Cues**: listening; nonverbal myths; feedback delivery; framing messages
- **Cognitive Dissonance & Belief Change**: Festinger; justification of effort; backfire effect evidence; updating beliefs

## Sources for patterns
- Thinking, Fast and Slow (Kahneman)
- Influence (Cialdini)
- APA and OpenStax Psychology 2e
- Many Labs replication projects
- Crash Course Psychology
- Reddit r/psychology r/AskPsychology r/cognitivescience (for common misconceptions)

## Avoid
- diagnosis or treatment advice
- replication-failed findings stated as fact
- invented statistics

## Cells
`psy-easy-1`, `psy-medium-1`, `psy-hard-1`, `psy-superhard-1`, `psy-killer-1`
