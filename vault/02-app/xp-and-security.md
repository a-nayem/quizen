# XP, levels and security

## XP (`src/lib/xp.js`)
- Tier XP per correct answer: easy 10, medium 20, hard 35, superhard 50, killer 80.
- Speed bonus +5 when a correct answer comes in under 10s at a 30s limit (scaled: 20s at the 60s limit).
- Completion bonus +10 per sprint, perfect sprint (15/15) +50.
- Streak multiplier applies to the sprint XP.
- Level n to n+1 costs `400 x (n + 1)` XP. Titles: Initiate, Apprentice, Operator, Specialist, Engineer, Cyber Architect, Systems Master, Quizen Legend.

## Security (`src/lib/security.js`)
- PIN stored as a salted SHA-256 hash (expo-crypto) in secure storage. 5 wrong tries lock the pad for 30s, doubling each time.
- Biometric unlock (expo-local-authentication). The app re-locks after 2 minutes in the background.
- Reset vault wipes local data. Everything stays on the device.

## Badges (`src/lib/badges.js`)
Eight computed badges (for example Polymath: answer in every one of the 11 segments).
