<p align="center">
  <img src="docs/assets/notchtiva-logo.png" alt="Notchtiva logo" width="116" />
</p>

<h1 align="center">Notchtiva</h1>

<p align="center">
  Top-edge Dynamic Island &amp; Optical Liquid Glass overlay for <strong>Windows 11/10</strong> and <strong>Linux (X11 &amp; Wayland)</strong>.<br/>
  Built from scratch with Rust, Tauri v2, React, and WebGL2.
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.1"><img src="https://img.shields.io/badge/release-v0.5.1-F2A93B?style=flat-square&labelColor=0B0B0D" alt="Release v0.5.1" /></a>
  <a href="https://github.com/JosuaZxz/Notchtiva/actions/workflows/release.yml"><img src="https://github.com/JosuaZxz/Notchtiva/actions/workflows/release.yml/badge.svg" alt="Build Status" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%2011%2F10%20%7C%20Linux-1C1C1F?style=flat-square&labelColor=0B0B0D" alt="Windows 11/10 and Linux" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Source--Available-EFEDE8?style=flat-square&labelColor=0B0B0D" alt="Source-Available License" /></a>
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/latest"><strong>Download Windows Installer</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#features">Features</a>
  &nbsp;&middot;&nbsp;
  <a href="#controls--shortcuts">Controls &amp; Shortcuts</a>
  &nbsp;&middot;&nbsp;
  <a href="#installation">Installation</a>
  &nbsp;&middot;&nbsp;
  <a href="#license--copyright">License</a>
</p>

<p align="center">
  <sub>Swipe or scroll horizontally across the preview below to switch slides (01 &ndash; 15)</sub>
</p>

<table>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-music.png" alt="01 Music + Split Synced Lyrics" width="640" /><br/>
      <strong>01 / 15 &middot; Music + Split Synced Lyrics</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-modes.png" alt="02 Idle Pill Modes: Sensor, Mascot, Clock" width="640" /><br/>
      <strong>02 / 15 &middot; Idle Pill Modes (Sensor, Mascot, Clock &amp; Minimal)</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-nav-dock.png" alt="03 Hover Dock and Navigation" width="640" /><br/>
      <strong>03 / 15 &middot; Hover Dock &amp; Navigation</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-glass-widgets.png" alt="04 Optical Liquid Glass and Pomodoro" width="640" /><br/>
      <strong>04 / 15 &middot; Optical Liquid Glass &amp; Pomodoro</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-prayer.png" alt="05 Prayer Times and Solar Arc" width="640" /><br/>
      <strong>05 / 15 &middot; Prayer Times &amp; Solar Arc</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-water.png" alt="06 Hydration Tracker" width="640" /><br/>
      <strong>06 / 15 &middot; Hydration Tracker</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-web-math.png" alt="07 Web Drawer and Quick FX" width="640" /><br/>
      <strong>07 / 15 &middot; Web Drawer &amp; Quick FX</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-reminders.png" alt="08 Reminders and Alerts" width="640" /><br/>
      <strong>08 / 15 &middot; Reminders &amp; Alerts</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-shelf.png" alt="09 File Shelf and Phone Drop" width="640" /><br/>
      <strong>09 / 15 &middot; File Shelf &amp; Phone Drop</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-clipboard.png" alt="10 Clipboard History" width="640" /><br/>
      <strong>10 / 15 &middot; Clipboard History</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-controls.png" alt="11 Quick Controls" width="640" /><br/>
      <strong>11 / 15 &middot; Quick Controls &amp; Game Strip</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-launcher.png" alt="12 Launcher and Capture" width="640" /><br/>
      <strong>12 / 15 &middot; Launcher &amp; Capture Tools</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-calls.png" alt="13 Calls and Global Mic Mute" width="640" /><br/>
      <strong>13 / 15 &middot; Calls &amp; Global Mic Mute</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-agents.png" alt="14 AI Agents and PC Remote Deck" width="640" /><br/>
      <strong>14 / 15 &middot; AI Agents &amp; PC Remote Deck</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-settings.png" alt="15 Settings Window" width="640" /><br/>
      <strong>15 / 15 &middot; Settings Window (v0.5.1)</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
  </tr>
</table>

---

## Overview

Notchtiva sits at the top edge of your screen as either a floating **Capsule** pill or a flush top-bezel **Notch**, without stealing focus, interrupting fullscreen windows, or appearing in `Alt+Tab` or the taskbar.

- **Non-intrusive Win32 layer:** Stays topmost (`WS_EX_TOOLWINDOW` + `WS_EX_NOACTIVATE`) without stealing app or game focus, zero titlebar outline, zero `explorer.exe` DLL hooks, and no `Alt+Tab` or taskbar clutter.
- **Click-to-lock ergonomics:** Hover the pill to expand temporarily and move away to auto-fold, or click anywhere on the island to lock it open while clicks outside the card pass straight through to underlying apps.
- **Native system backends & low footprint:** Live playback, audio volume, mic mute, clipboard history, and telemetry run in Rust on Windows (`SMTC` event listeners, `WASAPI`, `GDI/DWM`) and Linux (`MPRIS2`, `PipeWire/PulseAudio`, `X11/Wayland`). Ships as a `2.01 MiB` Windows setup with `~15.8 MB` core process memory and zero telemetry servers.

---

## Features

| Module | Implementation Details |
| --- | --- |
| **Capsule &amp; Top Notch** | Switch between floating **Capsule** (`18px` to `34px` spring morph) and flush **Notch** (`10px` bezel flares). Choose `Sensor`, `Clock`, animated `Mascot`, or `Minimal` idle style. |
| **Optical Liquid Glass** | Real-time WebGL2 fragment shader computing squircle SDF geometry, Snell refraction (`IOR 1.44`), Vogel disk blur, subtle chromatic rim dispersion, Fresnel highlights, and adaptive text contrast over live desktop captures (`WDA_EXCLUDEFROMCAPTURE` + Win32 GDI). |
| **Media &amp; Synced Lyrics** | Album artwork, color-matched animated shader mesh, 6-bar stereo waveform, 6 progress bar styles (`Wave`, `Pixels`, `Comet`, `Shape`, `Simple`, `Hearts`), volume slider, and LRCLIB synced lyrics drawer (`524px` split view) with click-to-seek over **Windows SMTC** and **Linux MPRIS2**. |
| **Prayer, Focus &amp; Water** | Offline solar calculation (`Kemenag`, `MWL`, `ISNA`) across 5 daily prayers (`Subuh`, `Dzuhur`, `Ashar`, `Maghrib`, `Isya`) with interactive sun arc and optional music auto-pause, 4-round Pomodoro timer, and daily water tracker. |
| **Clipboard &amp; Quick FX** | Live clipboard capture supporting text, links, images, and file drops with pin/search filters, plus inline math &amp; currency calculator (`100 usd to idr=`). |
| **File Shelf &amp; Phone Deck** | Drag-and-drop file tray and encrypted-token local Wi-Fi server with QR pairing so phones on the same network can upload/download files or control media and volume. |
| **Customization** | Reorder or hide any utility tab, pick `Fluid` / `Balanced` / `Battery saver` spring motion, switch `Crystal` / `Frosted` / `Smoked` glass finishes, and select from 7 surface themes. |

---

## Controls &amp; Shortcuts

### Hover &amp; Click-to-Lock
- **Hover pill** &rarr; expands automatically; moving the cursor away auto-folds after `380ms`.
- **Click collapsed pill** (or click any non-control background area while hovered open) &rarr; locks the island open so cursor exit does not collapse it.
- **Click non-control area while locked** &rarr; unlocks so cursor exit collapses it again. Clicking buttons, sliders, tabs, inputs, or the bottom navigation dots runs those controls normally without toggling lock state.

### Global Hotkeys

| Shortcut | Action |
| --- | --- |
| `Ctrl+Alt+N` | Expand or collapse Notchtiva |
| `Ctrl+Alt+M` | Toggle system microphone mute |
| `Ctrl+Alt+P` | Play / Pause active media session |
| `Ctrl+Alt+H` | Hide / Restore the overlay pill |

---

## Installation

### Windows 10 / 11

**Option 1: Direct UAC-Free Installer (`2.01 MiB`)**
1. Download **`Notchtiva_0.5.1_x64-setup.exe`** and `SHA256SUMS.txt` from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.1) page.
2. *(Optional)* Verify checksum in PowerShell:
   ```powershell
   Get-FileHash .\Notchtiva_0.5.1_x64-setup.exe -Algorithm SHA256
   ```
3. Run the installer (installs per-user into `%LOCALAPPDATA%\Notchtiva` with no administrator UAC prompt required).

**Option 2: Install via Scoop Bucket**
```powershell
scoop bucket add notchtiva https://github.com/JosuaZxz/Notchtiva
scoop install notchtiva
```

### Linux (`Ubuntu / Debian` &amp; `AppImage`)
Download prebuilt `x86_64` packages from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.1) page:
```bash
# Debian / Ubuntu
sudo apt install ./Notchtiva_0.5.1_amd64.deb

# Portable AppImage
chmod +x Notchtiva_0.5.1_amd64.AppImage
./Notchtiva_0.5.1_amd64.AppImage
```

#### Windows SmartScreen Notice
Community releases built without an EV/CA Authenticode certificate trigger a **Windows Protected Your PC (SmartScreen)** warning on first run because SmartScreen checks certificate reputation rather than file contents. Every source file is visible in this repository so you can inspect the Rust and TypeScript implementation before clicking **More info &rarr; Run anyway**, or compile locally yourself.

Signing automation ([`scripts/sign-windows.ps1`](scripts/sign-windows.ps1)), Microsoft Store MSIX packaging ([`scripts/build-msix.ps1`](scripts/build-msix.ps1), [`packaging/msix/AppxManifest.xml`](packaging/msix/AppxManifest.xml)), and Win32 manifest ([`src-tauri/notchtiva.exe.manifest`](src-tauri/notchtiva.exe.manifest)) are included for Authenticode / Azure Trusted Signing.

### Build from Source
- **Prerequisites:** Node.js 20+, Rust stable toolchain (`rustup`), Windows 10/11 WebView2 &amp; MSVC Build Tools (or Linux system libraries listed in [`linux/build-linux.sh`](linux/build-linux.sh)).
```bash
npm install
npm run build
npm run tauri build -- --bundles nsis
```
For local Windows per-user build + install:
```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-local.ps1 -Build
```

---

## License &amp; Copyright

**Notchtiva Source-Available License** — Copyright &copy; 2026 **JosuaZxz**. All rights reserved.

This repository is published publicly so anyone can read the source code, inspect network and OS behavior, and verify safety before running official builds. **This software is NOT open-source.**

- **Permitted:** Reading and auditing source files; downloading official releases or compiling unmodified code from `https://github.com/JosuaZxz/Notchtiva` for personal, non-commercial use; opening pull requests back to this repository.
- **Prohibited without prior written permission:** Copying, extracting, reusing, porting, or adapting any file, function, module, WebGL/GLSL shader, spring curve, SVG icon, stylesheet, or visual asset into another project (commercial, open-source, educational, or personal); redistributing, mirroring, repacking, or selling Notchtiva or modified builds; removing copyright or license notices.

See [`LICENSE`](LICENSE) for full terms.

> **Independent Project:** Notchtiva is written from scratch and is not affiliated with, endorsed by, or sponsored by Apple Inc. or Microsoft Corporation. Third-party trademarks remain the property of their respective owners.
