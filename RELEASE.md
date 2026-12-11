# Quizen - Release Guide (Android)

Play Store listing work comes later. This covers building and signing.

## What is configured

- `app.json`: package `com.quizen.app`, `versionCode` 1, version 1.0.0, ProGuard and resource shrinking on, target and compile SDK 36, unneeded permissions blocked (storage, microphone, overlay), backups off.
- `eas.json` profiles:

| Profile | Output | Use |
|---|---|---|
| `preview` | APK | Install on your phone to test. Includes the dev seed questions. |
| `production` | AAB | Play Store upload. Auto-increments versionCode. No dev seed. |
| `production-apk` | APK | Release-mode APK for testing the real release build on a device. |
| `production-local-keystore` | AAB | Same as production but signed with your own keystore from `credentials.json`. |

- `scripts/generate-keystore.sh`: creates the upload keystore and `credentials.json`. Both are git-ignored.

## Before the first build

1. **Confirm the package name.** `com.quizen.app` becomes permanent once the app is on Google Play. Change `android.package` (and `ios.bundleIdentifier`) in `app.json` now if you want another one.
2. Fill the question banks (see `vault/`, 11 segments, 9000 questions). A production build has no dev seed, so empty segments show an "empty bank" alert.
3. `npm install --legacy-peer-deps`

## Signing - pick one

**Option A: EAS managed credentials (recommended)**

```
npm i -g eas-cli
eas login
eas init
npm run build:aab
```

On the first build EAS asks to generate a keystore. Say yes. EAS stores it. Download a backup with `eas credentials -p android` > Download. Use Play App Signing when you create the app in Play Console: Google holds the app signing key and your EAS key is only the upload key.

**Option B: your own keystore**

```
npm run keystore
npm run build:aab:local-keystore
```

The script writes `.signing/quizen-upload.jks`, `.signing/PASSWORDS.txt` and `credentials.json`. Back up the whole `.signing` folder to a password manager and an offline copy. Never commit it. If you lose it you must ask Google to reset the upload key.

## Test a release build

```
npm run build:apk            # preview APK (dev seed on)
npm run build:apk:release    # real release config, no seed
```

Download the APK from the EAS link and install it. Check: passcode and biometrics, photo picker, CSV export, quiz timer, backgrounding mid-quiz, light and dark mode, back button on every screen.

## Release to Play (when the listing is ready)

1. Bump `version` in `app.json` for user-visible releases. `production` auto-increments `versionCode`.
2. `npm run build:aab`
3. First upload must be manual: Play Console > Internal testing > upload the .aab.
4. Later uploads: create a Google service account key in Play Console, save it as `play-service-account.json` (git-ignored), add it to `submit.production.android.serviceAccountKeyPath` in `eas.json`, then `npm run submit:android`.

## Notes

- Verified here: `expo prebuild` produces a valid Android project from this config and the JS bundle exports. A native APK/AAB was not built in this environment because it has no Android SDK. Run the EAS build on your side.
- The manifest still carries the standard Expo `INTERNET` permission. The app makes no network calls. Add `"android.permission.INTERNET"` to `blockedPermissions` in `app.json` if you want it stripped (release builds do not need it).
- Play requires a privacy policy URL for the listing. The in-app policy is offline only, so you will need to host the same text on a public page later.
- iOS: `eas.json` is Android only for now.
