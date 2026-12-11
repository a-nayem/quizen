# Negotiation (`negotiation`)

Machine-readable spec: `data.js` (the checker reads it). This page is the human summary.

## Size
- 500 questions: one bank of 500 questions, no `language` field.
- 100 per tier (easy, medium, hard, superhard, killer).
- Cell = 100 questions: 34 technical, 33 theoretical, 33 scenario.
- Time per question: 60 seconds.
- 5 cells to write. File pattern: `src/data/segments/parts/neg-<tier>-<chunk>.json`.
- Wired into the app by `src/data/segments/negotiation.js` (generated).

## Kinds in this segment
- **technical**: Numbers decide: compare offers, compute a ZOPA or expected value, check whether a concession pattern leaves value on the table, evaluate total compensation over a vesting schedule.
- **theoretical**: Concepts and why they work: BATNA, anchoring effects, interests vs positions, framing, fairness norms, what the research supports.
- **scenario**: A concrete negotiation: salary offer, competing deadline, difficult manager, freelance rate, vendor contract, team conflict. The player judges the best move.

## Code rule
- technical questions: `optional`
- Technical questions are the quantitative ones: reservation points, ZOPA arithmetic, offer and counteroffer tables, equity and total compensation math, concession schedules, payoff matrices. Put the table or numbers in `code` (file "offer.txt", lang "text") when it helps; otherwise null. Verify arithmetic with python3.

## Tier guidance
- **easy**: One principle, one clear mistake (accepting the first number, revealing the BATNA).
- **medium**: Two ideas interact: anchoring plus deadline, interests plus a multi-issue package.
- **hard**: A real trade-off: aggressive anchor vs relationship, certainty vs upside, speed vs information.
- **superhard**: Subtle dynamics: information leakage, commitment traps, hidden constraints on the other side, tactical empathy limits.
- **killer**: Several moves look wise; only the stated leverage, timeline and relationship stakes pick one.

## Content notes
- Ground claims in well-supported frameworks (Getting to Yes, Never Split the Difference, Harvard PON, Malhotra and Bazerman). Do not present pop-psychology folklore as research.
- Salary and legal topics: no jurisdiction-specific legal advice; say "in many markets" when needed.
- Keep scenarios realistic for engineers and students: offers, equity, internships, freelance, promotions, team and vendor deals.

## Topics (23) with pattern inspiration
Use the topic key exactly. Inspiration is for patterns only, never copy text.

- **BATNA & Reservation Point**: Getting to Yes; improving your BATNA before talking; walk-away discipline
- **ZOPA & Value Creation**: bargaining zone arithmetic; expanding the pie; hidden interests
- **Anchoring & First Offers**: who should anchor first; precise numbers; counter-anchoring; range offers
- **Counteroffers & Concession Patterns**: reciprocity; shrinking concessions; tit-for-tat; premature splitting of the difference
- **Framing, Reframing & Loss Aversion**: gain vs loss frames; framing the ask; reframing a no
- **Interests vs Positions**: asking why; creative packages; non-monetary terms
- **Active Listening & Tactical Empathy**: mirroring; labeling emotions; silence; Never Split the Difference
- **Calibrated Questions & Information Gathering**: how and what questions; avoiding why; testing constraints
- **Salary & Offer Negotiation**: patrick mckenzie style salary negotiation; recruiter dynamics; negotiating by email; when to disclose current pay
- **Equity & Total Compensation**: vesting cliffs; strike price and dilution; refreshers; signing bonus vs base
- **Multiple Offers, Deadlines & Exploding Offers**: using a competing offer honestly; asking for time; deadline pressure
- **Information Asymmetry & Bluffing**: what to reveal; verification; bluff risk; credible commitments
- **Power, Leverage & Dependence**: sources of power; alternatives; time pressure; coalitions
- **Emotions, Pressure Tactics & Hardball**: good cop bad cop; nibbling; false deadlines; staying calm
- **Multi-issue Deals & Logrolling**: trading across issues; package offers; prioritization
- **Fairness, Principled Negotiation & Objective Criteria**: market benchmarks; precedent; independent standards
- **Ethics, Deception & Trust**: lies vs omissions; reputation; repeated games
- **Team, Manager & Stakeholder Negotiation**: scope and deadlines; saying no with options; resourcing asks
- **Freelance, Contracts & Vendor Deals**: rate setting; scope creep; payment terms; termination clauses
- **Promotions, Raises & Role Changes**: evidence packets; timing; internal vs external leverage
- **Impasse, Mediation & Repairing Relationships**: breaking deadlocks; third parties; post-deal relationship
- **Cross-cultural & Remote Negotiation**: high-context cultures; written vs live; video call dynamics
- **Game Theory Basics for Negotiators**: prisoner dilemma; ultimatum game; Nash bargaining intuition; repeated games

## Sources for patterns
- Getting to Yes (Fisher, Ury, Patton)
- Never Split the Difference (Voss)
- Negotiation Genius (Malhotra, Bazerman)
- Harvard Program on Negotiation articles
- Patrick McKenzie salary negotiation essay
- Reddit r/cscareerquestions r/negotiation r/personalfinance salary threads
- levels.fyi compensation notes

## Avoid
- manipulative tactics presented as admirable
- guaranteed-outcome claims
- pop-psychology folklore as research

## Cells
`neg-easy-1`, `neg-medium-1`, `neg-hard-1`, `neg-superhard-1`, `neg-killer-1`
