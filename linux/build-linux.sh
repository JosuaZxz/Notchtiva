#!/usr/bin/env bash
set -euo pipefail

# Installs required Linux system libraries for Tauri v2 (WebKitGTK, GTK3, X11, PipeWire/D-Bus)
# and builds .deb + .AppImage packages for Notchtiva.
if command -v apt-get >/dev/null 2>&1; then
  sudo apt-get update
  sudo apt-get install -y \
    build-essential curl wget file \
    libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev \
    librsvg2-dev libssl-dev libdbus-1-dev libx11-dev libxext-dev \
    brightnessctl wl-clipboard
fi

npm install
npm run tauri build
echo "Build artifacts are under src-tauri/target/release/bundle/"
