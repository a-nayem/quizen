#!/usr/bin/env bash
# Reproducible Quizen APK build for Linux (Omarchy).
# Usage:  scripts/build-apk.sh            build release APK and copy it to ~/quizen-builds
#         scripts/build-apk.sh --install  also install it on the connected phone
#         scripts/build-apk.sh --clean    wipe android/ and rebuild from scratch
#         scripts/build-apk.sh --skip-tests
set -euo pipefail
cd "$(dirname "$0")/.."

INSTALL=0; CLEAN=0; TESTS=1
for a in "$@"; do
  case "$a" in
    --install) INSTALL=1 ;;
    --clean) CLEAN=1 ;;
    --skip-tests) TESTS=0 ;;
    *) echo "unknown option $a"; exit 2 ;;
  esac
done

export ANDROID_HOME="${ANDROID_HOME:-$HOME/Android/Sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$PATH:$ANDROID_HOME/platform-tools"
export EXPO_NO_TELEMETRY=1
OUT="$HOME/quizen-builds"; mkdir -p "$OUT"

[ -d "$ANDROID_HOME" ] || { echo "Android SDK not found at $ANDROID_HOME. Set ANDROID_HOME."; exit 1; }
command -v java >/dev/null || { echo "java not found. Install JDK 17."; exit 1; }
JV=$(java -version 2>&1 | head -1 | sed -E 's/.*"([0-9]+).*/\1/')
[ "$JV" = "17" ] || echo "warning: JDK $JV found, JDK 17 is recommended"

echo "== 1/5 dependencies"
[ -d node_modules ] || npm install
echo "== 2/5 checks"
if [ "$TESTS" = 1 ]; then npm run test:engine --silent; npm run questions:validate --silent | tail -2; fi
echo "== 3/5 native project"
[ "$CLEAN" = 1 ] && rm -rf android
[ -d android ] || npx expo prebuild --platform android
echo "sdk.dir=$ANDROID_HOME" > android/local.properties
# size: arm64 only (nearly all phones since 2017; use ABIS=arm64-v8a,armeabi-v7a for older ones), minify and shrink
ABIS="${ABIS:-arm64-v8a}"
setprop() { grep -q "^$1=" android/gradle.properties && sed -i "s#^$1=.*#$1=$2#" android/gradle.properties || echo "$1=$2" >> android/gradle.properties; }
setprop reactNativeArchitectures "$ABIS"
setprop android.enableMinifyInReleaseBuild true
setprop android.enableShrinkResourcesInReleaseBuild true
grep -q "org.gradle.jvmargs" android/gradle.properties || echo "org.gradle.jvmargs=-Xmx4g" >> android/gradle.properties
echo "== 4/5 gradle release build"
( cd android && ./gradlew assembleRelease )
echo "== 5/5 collect"
APK=android/app/build/outputs/apk/release/app-release.apk
[ -f "$APK" ] || { echo "APK not produced"; exit 1; }
VER=$(node -p "require('./app.json').expo.version" 2>/dev/null || echo 0)
DEST="$OUT/quizen-v${VER}-$(date +%Y%m%d-%H%M).apk"
cp "$APK" "$DEST"; cp "$APK" "$OUT/quizen-latest.apk"
echo "APK: $DEST ($(du -h "$DEST" | cut -f1))"
if [ "$INSTALL" = 1 ]; then
  adb get-state >/dev/null 2>&1 || { echo "no phone connected (adb devices)"; exit 1; }
  adb install -r "$DEST" && echo "installed"
fi
