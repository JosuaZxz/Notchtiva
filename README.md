<p align="center">
  <img src="docs/assets/notchtiva-logo.png" alt="Notchtiva logo" width="112" />
</p>

<h1 align="center">Notchtiva</h1>

<p align="center">
  Top-edge Dynamic Island &amp; Liquid Glass desktop overlay for <strong>Windows 11/10</strong> and <strong>Linux (X11 &amp; Wayland)</strong>.<br/>
  Built from scratch with Rust, Tauri v2, React, and WebGL2.
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/latest">Download Windows Installer</a>
  &nbsp;&middot;&nbsp;
  <a href="#features">Features</a>
  &nbsp;&middot;&nbsp;
  <a href="#controls--shortcuts">Controls &amp; Shortcuts</a>
  &nbsp;&middot;&nbsp;
  <a href="#build-from-source">Build</a>
  &nbsp;&middot;&nbsp;
  <a href="LICENSE">Source-Available License</a>
</p>

<p align="center">
  <img src="docs/screenshots/notchtiva-music.png" alt="Notchtiva music player with split synced lyrics" width="720" />
</p>

---

## Overview

Notchtiva anchors cleanly at the top edge of your screen as either a floating **Capsule** pill or a bezel-attached **Notch** without stealing window focus or interrupting fullscreen apps. Move your cursor over the pill to inspect live controls and leave to auto-fold, or click anywhere on the island to lock it open while you work underneath.

- **Non-intrusive Win32 layer:** Stays topmost (`WS_EX_TOOLWINDOW` + `WS_EX_NOACTIVATE`) without stealing focus, flickering on hover, or appearing in `Alt+Tab` / the Windows taskbar.
- **Pass-through outside the card:** Clicks outside the active island bounds pass straight through to the desktop and underlying apps even when the island is locked open.
- **No black-box background:** Uses hardware-accelerated transparency, DWM composition, and click-to-lock ergonomics.

<p align="center">
  <img src="docs/screenshots/notchtiva-glass-widgets.png" alt="Notchtiva optical Liquid Glass surface and productivity widgets" width="520" />
</p>

## Features

| Module | What it does |
| --- | --- |
| **Capsule & Top Notch** | Switch between floating **Capsule** (`18px` to `34px` spring morph) and flush **Notch** with `10px` outward bezel flares. Idle states include `Sensor`, `Clock`, animated `Mascot`, and `Minimal`. |
| **Optical Liquid Glass Shader** | Custom WebGL2 fragment shader computing squircle SDF geometry, Snell refraction (`IOR 1.44`), Vogel disk blur, subtle chromatic rim dispersion, Fresnel highlights, and adaptive contrast over live desktop captures (`WDA_EXCLUDEFROMCAPTURE` + Win32 GDI). |
| **Media & Split Synced Lyrics** | Live album art, color-matched animated shader mesh, 6-bar stereo waveform, 6 progress bar styles (`Wave`, `Pixels`, `Comet`, `Shape`, `Simple`, `Hearts`), volume control, and LRCLIB synced lyrics drawer (`524px` split view) with click-to-seek over **Windows SMTC** and **Linux MPRIS2**. |
| **Prayer, Focus & Hydration** | Offline solar calculation for 5 daily prayer times (`Subuh`, `Dzuhur`, `Ashar`, `Maghrib`, `Isya`) with interactive sun arc and optional music auto-pause, 4-round Pomodoro timer, and daily water tracker. |
| **System & Clipboard Deck** | Global microphone mute (`Ctrl+Alt+M`) with live call timer, Wi-Fi/Bluetooth/brightness quick controls, optional Game Strip telemetry, clipboard history with pin/search/image previews, and quick math & currency evaluator (`100 usd to idr=`). |
| **File Shelf & Wi-Fi Phone Deck** | Drag-and-drop file staging tray plus local LAN server with QR pairing to exchange files or control media and volume from a phone browser on the same Wi-Fi network. |
| **Customization & Page Order** | Reorder or hide tabs, choose `Fluid` / `Balanced` / `Battery saver` motion, tune `Crystal` / `Frosted` / `Smoked` glass finishes, and pick from 7 surface themes inside **Settings**. |

<p align="center">
  <img src="docs/screenshots/notchtiva-settings.png" alt="Notchtiva v0.5.0 settings dialog" width="560" />
</p>

## Controls & Shortcuts

### Hover & Click-to-Lock
- **Hover pill** &rarr; expands automatically; moving the cursor away folds it back after `380ms`.
- **Hover + click non-button area** (or **click collapsed pill directly**) &rarr; opens and locks the island open so moving the cursor away does not fold it.
- **Click non-button area while locked** &rarr; unlocks so moving outside auto-folds it again. Clicking buttons, sliders, tabs, inputs, or the bottom navigation dots executes those controls normally without changing lock state.

### Global Hotkeys

| Shortcut | Action |
| --- | --- |
| `Ctrl+Alt+N` | Expand or collapse Notchtiva |
| `Ctrl+Alt+M` | Toggle system microphone mute |
| `Ctrl+Alt+P` | Play / Pause active media session |
| `Ctrl+Alt+H` | Hide / Restore the overlay pill |

---

## Installation (Windows 10/11)

1. Download **`Notchtiva_0.5.0_x64-setup.exe`** and `SHA256SUMS.txt` from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases) page.
2. *(Optional)* Verify file integrity in PowerShell:
   ```powershell
   Get-FileHash .\Notchtiva_0.5.0_x64-setup.exe -Algorithm SHA256
   ```
3. Run the UAC-free installer (installs per-user under `%LOCALAPPDATA%\Notchtiva` without requiring admin rights).

### Windows SmartScreen Notice
Community releases built without an EV/CA Authenticode certificate trigger a **Windows Protected Your PC (SmartScreen)** prompt on first launch because Windows SmartScreen checks certificate reputation rather than code contents. Full source code is published in this repository so you can inspect every Rust and TypeScript file before clicking **More info &rarr; Run anyway**, or compile directly from source yourself.

Signing scripts ([`scripts/sign-windows.ps1`](scripts/sign-windows.ps1)), Microsoft Store packaging ([`scripts/build-msix.ps1`](scripts/build-msix.ps1), [`packaging/msix/AppxManifest.xml`](packaging/msix/AppxManifest.xml)), and Win32 app manifest ([`src-tauri/notchtiva.exe.manifest`](src-tauri/notchtiva.exe.manifest)) are included for signed distribution via Azure Trusted Signing or MSIX.

## Build from Source

### Prerequisites
- Node.js 20+
- Rust stable toolchain (`rustup`)
- Windows 10/11 WebView2 & MSVC Build Tools (on Linux: see dependencies in [`linux/build-linux.sh`](linux/build-linux.sh))

### Commands
```bash
npm install
npm run build
npm run tauri build -- --bundles nsis
```

For quick per-user build + install on Windows:
```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-local.ps1 -Build
```

---

## License & Copyright

**Notchtiva Source-Available License** — Copyright &copy; 2026 **JosuaZxz**. All rights reserved.

The source code in this repository is published publicly so users can inspect how Notchtiva works, verify privacy, and audit system behavior before running official builds. **This software is NOT open-source.**

- **Permitted:** Reading and auditing the source code; downloading official releases or building unmodified source from `https://github.com/JosuaZxz/Notchtiva` for personal, non-commercial use; submitting pull requests back to this repository.
- **Prohibited without prior written permission:** Copying, extracting, reusing, porting, or adapting any file, function, module, WebGL/GLSL shader, spring curve, SVG icon, stylesheet, or asset into any other project (commercial, open-source, educational, or personal); redistributing, mirroring, repacking, or selling Notchtiva or modified builds; removing copyright or license notices.

Read the full terms in [`LICENSE`](LICENSE).

> **Independent Project:** Notchtiva is written from scratch and is not affiliated with, endorsed by, or sponsored by Apple Inc. or Microsoft Corporation. Third-party trademarks remain the property of their respective owners.
