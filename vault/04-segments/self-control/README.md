# Self-Control (`self-control`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 500 questions: one bank of 500 questions, no `language` field.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 5 cells to write. File pattern: `src/data/segments/parts/self-<tier>-<chunk>.json`.
- Wired into the app by `src/data/segments/selfControl.js` (generated).

## Kinds in this segment
- **technical**: Numbers decide: a schedule, a streak log, a study-time allocation, a spaced repetition interval table, a procrastination discount example.
- **theoretical**: Concepts and evidence: habit loop, implementation intentions, delayed gratification research and its replication status, motivation vs discipline, ego depletion debate.
- **scenario**: A concrete situation: exam week, interview prep plan, phone distraction, burnout, broken streak, group study, late-night coding. The player judges the best approach.

## Code rule
- technical questions: `optional`
- Technical questions are the measurable ones: habit-tracking numbers, streak and relapse math, time-block arithmetic, spaced-repetition schedules, discounting examples. Put numbers in `code` (lang "text") when it helps; otherwise null. Verify arithmetic with python3.

## Tier guidance
- **easy**: One principle, one clear mistake (relying on willpower, no cue, huge goal).
- **medium**: Two ideas interact: environment design plus timing, streak plus recovery.
- **hard**: A real trade-off: intensity vs sustainability, strict rules vs flexibility, accountability vs autonomy.
- **superhard**: Subtle effects: planning fallacy, goal gradient, abstinence violation effect, replication caveats.
- **killer**: Several plans look sensible; only the stated limits (time, energy, deadline, history) pick one.

## Content notes
- Separate strong evidence from weak: ego depletion, marshmallow test, 21-day habit claim, learning styles and power posing are contested or debunked. A question may test knowing that, but never state a contested claim as settled.
- No medical or mental-health diagnosis or treatment advice. Burnout and stress questions stay at the level of planning and recovery habits.

## Topics (22) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **Habit Loop: Cue, Craving, Response, Reward**: Atomic Habits; cue design; friction; two-minute rule
- **Implementation Intentions & If-Then Plans**: when-where-how plans; trigger selection; plan failure modes
- **Temptation Bundling & Commitment Devices**: pre-commitment; site blockers; accountability stakes
- **Delayed Gratification & Temporal Discounting**: marshmallow replication; hyperbolic discounting; future self continuity
- **Willpower, Ego Depletion & Motivation**: replication crisis; motivation vs discipline; energy and decision fatigue
- **Deep Work & Focus**: Cal Newport; attention residue; focus blocks; shallow work
- **Distraction Control & Environment Design**: phone out of sight; notification audit; workspace rules
- **Procrastination Mechanics**: emotion regulation view; task aversion; starting rituals; just five minutes
- **Planning Fallacy & Realistic Scheduling**: reference class; buffers; Hofstadter law; estimation habits
- **Goal Setting & Progress Tracking**: process vs outcome goals; goal gradient; measurement traps; weekly review
- **Streaks, Relapse & Recovery**: never miss twice; abstinence violation effect; what-the-hell effect; restart protocol
- **Sleep, Energy & Recovery Habits**: sleep and learning; caffeine timing; breaks; ultradian rhythm claims and their evidence
- **Effective Study Methods**: spaced repetition; active recall; interleaving; illusion of competence
- **Pomodoro, Time Boxing & Task Batching**: interval length trade-offs; context switching cost; time blocking
- **Digital Minimalism & Phone Habits**: infinite scroll; variable rewards; app limits; screen-time rules
- **Perfectionism, Self-Criticism & Self-Compassion**: perfectionism vs excellence; fear of starting; self-compassion research
- **Identity-based Habits & Tiny Habits**: identity votes; BJ Fogg; habit stacking
- **Social Accountability & Study Groups**: accountability partners; public commitment limits; social loafing
- **Interview and Exam Prep Routines**: daily problem cadence; mock interviews; taper before exam; weak-area drills
- **Stress, Pressure & Performance**: Yerkes-Dodson caveats; pre-performance routines; breathing and cognitive reappraisal
- **Burnout Prevention & Sustainable Pace**: load management; recovery days; warning patterns at a planning level
- **Money, Food & Impulse Basics**: pre-commitment for spending; friction for impulse buys; visibility of cost

## Sources for patterns
- Atomic Habits (Clear)
- Deep Work (Newport)
- Tiny Habits (Fogg)
- Mischel studies and replications
- Duckworth and Gollwitzer research summaries
- Reddit r/getdisciplined r/productivity r/GetStudying r/cscareerquestions

## Avoid
- medical advice
- stating contested findings as settled
- shaming tone
- hustle culture glorification

## Cells
`self-easy-1`, `self-medium-1`, `self-hard-1`, `self-superhard-1`, `self-killer-1`
