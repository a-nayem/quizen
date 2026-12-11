# Release (Android)

Full guide: `RELEASE.md` in the repo root. Summary:
- `app.json`: package `com.quizen.app` (permanent once on Play, confirm before the first upload), versionCode 1, ProGuard and resource shrinking, blocked permissions, expo-build-properties, runtimeVersion by appVersion.
- `eas.json` profiles: `preview` (APK, includes dev seed), `production` (AAB), `production-apk` (release-mode APK), `production-local-keystore` (AAB with own keystore).
- `scripts/generate-keystore.sh` creates the upload keystore and `credentials.json` (both git-ignored).
- `.github/workflows/build-apk.yml`: manual workflow that builds an APK. It has never been run.
- The Claude sandbox cannot build APKs (no Android SDK, no access to Google, Maven or Expo hosts). Build with GitHub Actions or EAS from a normal machine.
- A production build contains no dev seed, so every segment needs real questions before release (or ship only filled segments and hide the rest).
- Before the Play Store: listing, screenshots and privacy policy later (not part of this vault).
