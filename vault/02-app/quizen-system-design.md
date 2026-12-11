# Quizen's own system design (and why there is no backend)

Product decision: Quizen is a fully **offline, local-first** app. This is deliberate, not a gap.

## Current architecture
```
Device only
  Expo app (React Native)
    UI (Expo Router screens)  ->  zustand stores  ->  AsyncStorage (profile, prefs, attempt log, bookmarks)
                              ->  question engine ->  bundled JSON banks (lazy loaded per segment)
    Secure store (PIN hash and salt)    Local auth (biometrics)
No server, no account, no analytics, no network permission use.
```
- Content ships in the bundle: 9,000 questions at roughly 2 KB each is about 18 MB of JSON, loaded lazily per segment. Question updates ship as app updates (runtimeVersion tied to appVersion, EAS Update optional later).
- State is per device. Data export is manual (History screen: CSV and JSON).
- Privacy follows from the design: nothing leaves the phone.

## Why no backend now
- Solo founder, free-tier budget: a backend adds hosting, auth, abuse and privacy obligations with no v1 user value.
- Offline use is a selling point for commute and exam-hall prep.
- Questions are static and curated, so there is nothing to serve dynamically.

## Optional future backend (not scheduled, design only)
Add only when a real need appears (sync across devices, leaderboards, remote question updates).
- **Remote content updates:** a versioned manifest (`manifest.json` with bank hashes) on object storage plus CDN. The app downloads changed banks, verifies a hash, swaps atomically, keeps the bundled banks as fallback. No custom server needed.
- **Accounts and sync:** a small API (for example Supabase or Cloudflare Workers with D1): auth via email or OAuth, one `progress` document per user (XP, level, attempt log), last-write-wins with per-field merge by timestamp. Local stays the source of truth; sync is background and optional.
- **Leaderboards:** weekly XP table with server-side score caps and rate limits; display names only.
- **Telemetry:** opt-in, anonymous, question-level stats (accuracy per question id) to find broken questions.
- **Security notes:** never trust client XP, cap per-request writes, keep the PIN local only, rate limit by device and account.
The System Design and Backend quiz segments are separate content banks (`04-segments/system-design`, `04-segments/backend`) and are unrelated to this app having no backend.
