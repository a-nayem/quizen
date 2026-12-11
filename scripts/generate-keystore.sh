#!/usr/bin/env bash
# Generates the Android UPLOAD keystore and a credentials.json for local EAS builds.
# Usage: bash scripts/generate-keystore.sh
# Output: .signing/quizen-upload.jks, .signing/PASSWORDS.txt, credentials.json (all git-ignored)
# BACK UP the .signing folder somewhere safe (password manager + offline copy). Losing it means
# you must ask Google to reset the upload key.
set -euo pipefail
cd "$(dirname "$0")/.."
command -v keytool >/dev/null || { echo "keytool not found. Install a JDK 17+."; exit 1; }
mkdir -p .signing
KS=.signing/quizen-upload.jks
[ -e "$KS" ] && { echo "$KS already exists. Refusing to overwrite."; exit 1; }
ALIAS=quizen-upload
STOREPASS=$(openssl rand -hex 16)
KEYPASS=$STOREPASS
keytool -genkeypair -v -storetype PKCS12 -keystore "$KS" -alias "$ALIAS" \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -storepass "$STOREPASS" -keypass "$KEYPASS" \
  -dname "CN=Quizen, OU=Mobile, O=Quizen, C=BD"
cat > credentials.json <<EOF
{
  "android": {
    "keystore": {
      "keystorePath": "$KS",
      "keystorePassword": "$STOREPASS",
      "keyAlias": "$ALIAS",
      "keyPassword": "$KEYPASS"
    }
  }
}
EOF
printf 'keystore: %s\nalias: %s\nstore password: %s\nkey password: %s\n' "$KS" "$ALIAS" "$STOREPASS" "$KEYPASS" > .signing/PASSWORDS.txt
chmod 600 .signing/PASSWORDS.txt credentials.json "$KS"
echo; echo "Done. SHA-256 fingerprint:"
keytool -list -v -keystore "$KS" -alias "$ALIAS" -storepass "$STOREPASS" | grep -E "SHA256|SHA1"
echo; echo "Passwords saved to .signing/PASSWORDS.txt. Back up .signing/ now."
