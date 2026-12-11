# Quizen: Product Requirements Document

Version 1.0 | Target platform for v1: Android | iOS follows after Android is verified

---

## 1. Product Overview

Quizen is an offline, gamified mobile quiz app that helps people prepare for exams and tech job interviews. Users pick a segment, take a timed 15-question multiple-choice quiz, get instant explanations and earn XP as they level up.

**Core promise:** install once with internet, then take quizzes anytime with zero connectivity.

**Tagline for UI:** Prep hard. Think sharp. Level up.

---

## 2. Goals

- Deliver fast, focused practice sessions in tech and mindset topics
- Work 100% offline after install
- Keep users returning through XP, levels and streaks
- Provide crystal-clear readability in both dark and light modes (see Section 9)

## 3. Non-Goals for v1

- No written or free-text answers: quizzes are multiple choice only
- No accounts, cloud sync or backend
- No leaderboards or multiplayer
- No iOS build yet

---

## 4. Tech Stack

- **Framework:** React Native (Expo recommended)
- **Styling:** Tailwind CSS via NativeWind
- **Storage:** all questions bundled in the app as JS modules; progress, XP and settings stored locally (MMKV or AsyncStorage); passcode hash in secure storage
- **Image picker:** for profile photo, saved to local app storage
- **Navigation:** React Navigation (stack plus bottom tabs)
- **Platform order:** Android first, then iOS from the same codebase

---

## 5. Content Structure

### 5.1 The nine segments

| # | Segment | Language choice | Questions |
|---|---------|-----------------|-----------|
| 1 | Data Structures | Java / C / Python | 500 |
| 2 | Algorithms | Java / C / Python | 500 |
| 3 | Database | none | 500 |
| 4 | AI and ML | none | 500 |
| 5 | Negotiation | none | 500 |
| 6 | Self-control | none | 500 |
| 7 | Philosophy | none | 500 |
| 8 | Psychology | none | 500 |
| 9 | Math | none | 2000 |

Math covers: linear algebra, multi-dimensional algebra, calculus, trigonometry (sine, cosine, tangent and related identities) and more. Math is the flagship segment and gets a distinct visual treatment on the home screen.

### 5.2 Difficulty tiers

Every standard segment holds 500 questions split evenly:

- Easy: 100
- Medium: 100
- Hard: 100
- Super Hard: 100
- Killer: 100

Math holds 2000 questions split evenly: 400 per tier.

### 5.3 Question format

All questions are multiple choice. Each question object:

```js
{
  id: "ds-java-e-001",
  segment: "data-structures",
  language: "java",          // only for Data Structures and Algorithms
  difficulty: "easy",        // easy | medium | hard | superhard | killer
  question: "Which data structure uses LIFO ordering?",
  code: null,                // optional code snippet to display
  options: ["Queue", "Stack", "Heap", "Graph"],
  correctIndex: 1,
  explanation: "A stack removes the most recently added element first (Last In First Out)."
}
```

### 5.4 Modular data architecture

- One file per segment, each exporting only that segment's questions, for example `dataStructures.js`, `algorithms.js`, `database.js`, `aiMl.js`, `negotiation.js`, `selfControl.js`, `philosophy.js`, `psychology.js`, `math.js`
- Data Structures and Algorithms are split further per language (see open question 1 in Section 14)
- One master file, `quiz.js` (the quiz engine), imports all segment files. When the user taps Start Quiz, it pulls the right segment (and language), selects 15 questions, shuffles them and returns the session
- Existing `data.js` questions get migrated into this schema

---

## 6. Core Feature Requirements

### 6.1 Quiz session

- 15 questions per session
- 30 seconds per question with a visible countdown ring or bar
- Timer expiry counts as a wrong answer and reveals the answer
- Difficulty mix per session (default): 3 easy, 4 medium, 4 hard, 2 super hard, 2 killer
- No question repeats within a session; the engine avoids recently seen questions across sessions where possible
- Options are shuffled on each display
- Cannot go back to previous questions
- Pause is not allowed during a question; leaving mid-quiz asks for confirmation and forfeits the session

### 6.2 Answer feedback

- **Correct answer:** green highlight, XP gain animation, short explanation
- **Wrong answer or timeout:** selected option highlighted red, correct option highlighted green, explanation panel slides up covering why the correct answer is right and why the chosen one was wrong
- A Next button advances (no auto-advance after wrong answers so the user can read)

### 6.3 Language selection (Data Structures and Algorithms only)

- After tapping a segment card then Start Journey, show a modern immersive modal or bottom sheet
- Three large selectable cards: **Java**, **C**, **Python**, each with its logo and accent color
- Selected card glows and scales slightly; a Start Quiz button becomes active only after a selection
- Last-used language is remembered as the default

### 6.4 Results screen

- Score out of 15, accuracy percentage, XP earned, time stats
- Breakdown by difficulty
- Review list of every question with the correct answer and explanation
- Actions: Retry segment, Back to home

### 6.5 Gamification

- **XP per correct answer by difficulty (initial values, tunable):** easy 10, medium 20, hard 35, super hard 50, killer 80
- Bonus XP for fast answers (under 10 seconds) and for a perfect 15/15 session
- **Levels:** XP thresholds that grow progressively; level shown on profile and home header
- Per-segment progress: questions mastered, accuracy, best score
- Daily streak counter based on completing at least one quiz per day
- Level-up celebration screen

### 6.6 Profile and settings

- Profile photo upload (from gallery or camera), stored locally
- Editable display name
- Optional passcode lock: off by default, toggled in profile settings; when on, the app asks for it at launch; supports changing and disabling it
- Theme setting: Dark, Light or System
- Reset progress option with confirmation
- Sound and haptics toggles

### 6.7 Offline behavior

- The app needs internet only for installation
- No network calls at runtime; all data is bundled or stored locally
- Question data and assets must not be fetched lazily from a server

---

## 7. Screens

1. **Splash and onboarding:** brand intro, set name and optional photo
2. **Passcode screen:** only if enabled
3. **Home:** header with avatar, name, level and XP bar plus streak; grid of nine segment cards (Math card larger and featured); each card shows icon, segment name and progress
4. **Segment detail:** description, progress per difficulty tier, Start Journey button
5. **Language picker modal:** for Data Structures and Algorithms
6. **Quiz screen:** question counter (for example 7/15), countdown timer, XP indicator, question text, optional code block, four option buttons
7. **Answer feedback state:** explanation panel inside the quiz screen
8. **Results screen**
9. **Profile and stats screen:** avatar, name, level, total XP, streak, per-segment stats
10. **Settings screen:** theme, passcode, sound, haptics, reset

---

## 8. Navigation

Bottom tabs: **Home**, **Stats**, **Profile**. The quiz flow runs as a full-screen stack that hides the tabs.

---

## 9. UI and Design Requirements (CRITICAL)

### 9.1 Text readability rule: non-negotiable

**No text may ever be dark on a dark background, faded or low-contrast. Every piece of text must be clearly readable in both themes.**

- In dark mode all text is light-colored
- In light mode all text is dark-colored on a light surface
- Text color always matches its mode and its surface; no hardcoded text colors that ignore the theme
- Minimum contrast ratio of 4.5:1 for body text and 7:1 for primary text such as questions and options (WCAG AA minimum, AAA target for primary text)
- Text opacity never drops below 85 percent; secondary text uses a distinct readable color, not reduced opacity
- Disabled states are shown by styling (outline, icon) while the text stays readable
- Text placed over images or gradients gets a solid or scrim backing so it stays legible

### 9.2 Color tokens

**Dark mode**

| Token | Value |
|-------|-------|
| Background | #0B1020 |
| Surface | #151B30 |
| Surface raised | #1E2640 |
| Primary text | #F5F7FF |
| Secondary text | #C9D1EE |
| Accent | #6C8CFF |
| Success | #4ADE80 |
| Error | #FF6B6B |
| Warning | #FBBF24 |

**Light mode**

| Token | Value |
|-------|-------|
| Background | #FFFFFF |
| Surface | #F3F5FB |
| Surface raised | #E8ECF8 |
| Primary text | #0B1020 |
| Secondary text | #38425F |
| Accent | #3B5BDB |
| Success | #15803D |
| Error | #C92A2A |
| Warning | #B45309 |

Feedback colors (success and error) must always be paired with an icon or label so meaning never depends on color alone.

### 9.3 Visual style

- Modern, immersive and slightly futuristic: soft glows, rounded cards (16 to 24 px radius), subtle gradients on segment cards
- Each segment has its own accent color and icon
- Timer ring changes from accent to warning to error as time runs out, with large readable numerals
- Smooth micro-animations for option selection, XP gain and level-up
- Large touch targets (minimum 48 px) for all options and buttons
- Typography: a clean sans-serif (Inter or similar), question text at least 18 sp, option text at least 16 sp

### 9.4 Theming implementation

- Tailwind (NativeWind) dark mode driven by the user setting or system
- All colors defined once as theme tokens; screens use semantic classes (for example `text-primary`, `bg-surface`), never raw color values

---

## 10. Data and Storage

Stored locally:

- Profile: name, photo path, level, total XP
- Settings: theme, passcode hash, sound and haptics
- Progress: per-segment stats, per-question seen history, best scores, streak data

Passcode is stored hashed in secure storage, never in plain text.

---

## 11. Performance and Quality

- App cold start under 3 seconds on a mid-range Android device
- Quiz generation under 200 ms (load segment files lazily by segment to keep memory low given roughly 6000 questions)
- Smooth 60 fps animations
- Works in airplane mode with no errors or empty states
- Supports Android 8.0 (API 26) and above

---

## 12. Content Pipeline

- Schema validation script that checks every question: unique id, exactly four options, valid correctIndex, non-empty explanation, valid difficulty
- Count check per segment and tier against the targets in Section 5
- Duplicate detection across files

---

## 13. Release Plan

1. **Phase 1:** project setup, theme system, navigation, profile
2. **Phase 2:** quiz engine, timer, feedback, results
3. **Phase 3:** content migration and expansion of segment files
4. **Phase 4:** gamification (XP, levels, streaks), passcode, polish
5. **Phase 5:** Android testing and release build
6. **Phase 6:** iOS build from the same codebase

---

## 14. Open Questions and Flags

1. **Language paths:** for Data Structures and Algorithms, should each language have its own 500 questions (1500 per segment, 3000 for both) or should the 500 be shared and tagged? This document assumes separate per-language banks. The total changes accordingly.
2. **Question total:** eight segments at 500 plus Math at 2000 equals 6000 questions, not 4500. With per-language banks for the two coding segments it grows to 8000.
3. **Session difficulty mix:** the 3/4/4/2/2 mix is a default; the alternative is letting the user pick a difficulty tier before the quiz.
4. **XP values and level curve** are initial proposals and should be tuned after playtesting.

---

## 15. Instructions for Stitch (UI Generation)

Generate a mobile UI for Android using the screens in Section 7, the color tokens in Section 9.2 and the readability rules in Section 9.1. Produce both a dark and a light version of every screen. Prioritize the Home grid, the Language picker modal, the Quiz screen with timer and the Answer feedback state. Every text element must be high-contrast against its background in both themes.
