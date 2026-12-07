<p align="center">
  <img src="docs/assets/notchtiva-logo.png" alt="Notchtiva logo" width="116" />
</p>

<h1 align="center">Notchtiva</h1>

<p align="center">
  Top-edge Dynamic Island &amp; Optical Liquid Glass overlay for <strong>Windows 11/10</strong> and <strong>Linux (X11 &amp; Wayland)</strong>.<br/>
  Built from scratch with Rust, Tauri v2, React, and WebGL2.
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.0"><img src="https://img.shields.io/badge/release-v0.5.0-F2A93B?style=flat-square&labelColor=0B0B0D" alt="Release v0.5.0" /></a>
  <a href="https://github.com/JosuaZxz/Notchtiva/actions/workflows/release.yml"><img src="https://github.com/JosuaZxz/Notchtiva/actions/workflows/release.yml/badge.svg" alt="Build Status" /></a>
  <img src="https://img.shields.io/badge/platform-Windows%2011%2F10%20%7C%20Linux-1C1C1F?style=flat-square&labelColor=0B0B0D" alt="Windows 11/10 and Linux" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Source--Available-EFEDE8?style=flat-square&labelColor=0B0B0D" alt="Source-Available License" /></a>
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/latest"><strong>Download Windows Installer</strong></a>
  &nbsp;&middot;&nbsp;
  <a href="#preview-gallery">Preview Gallery</a>
  &nbsp;&middot;&nbsp;
  <a href="#features">Features</a>
  &nbsp;&middot;&nbsp;
  <a href="#controls--shortcuts">Controls &amp; Shortcuts</a>
  &nbsp;&middot;&nbsp;
  <a href="#build-from-source">Build</a>
  &nbsp;&middot;&nbsp;
  <a href="#license--copyright">License</a>
</p>

<p align="center">
  <img src="docs/screenshots/notchtiva-music.png" alt="Notchtiva music player with split synced lyrics and live album mesh" width="700" />
</p>

---

## Overview

Notchtiva sits at the top edge of your screen as either a floating **Capsule** pill or a flush top-bezel **Notch**, without stealing focus, interrupting fullscreen windows, or appearing in `Alt+Tab` or the taskbar.

- **Non-intrusive Win32 layer:** Stays topmost (`WS_EX_TOOLWINDOW` + `WS_EX_NOACTIVATE`) with zero titlebar outline or hover flicker.
- **Click-to-lock ergonomics:** Hover the pill to expand temporarily and move away to auto-fold, or click anywhere on the island to lock it open while clicks outside the card pass straight through to underlying apps.
- **Native system backends:** Live playback, audio volume, mic mute, clipboard monitoring, and telemetry run natively in Rust on both Windows (`SMTC`, `WASAPI`, `GDI/DWM`) and Linux (`MPRIS2`, `PipeWire/PulseAudio`, `X11/Wayland`).

---

## Preview Gallery

> **Tip:** Scroll horizontally or swipe across the gallery strip below to browse all 10 panels, idle pill modes, optical Liquid Glass, and Settings without scrolling down the page.

<table>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-modes.png" alt="Collapsed idle modes: Sensor, Mascot, Clock" width="320" /><br/>
      <strong>Idle&nbsp;Pill&nbsp;Modes</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sensor,&nbsp;Mascot,&nbsp;Clock&nbsp;&amp;&nbsp;Minimal&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-nav-dock.png" alt="Bottom hover dock navigation strip" width="320" /><br/>
      <strong>Hover&nbsp;Dock&nbsp;&amp;&nbsp;Navigation</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10&nbsp;utility&nbsp;pages&nbsp;+&nbsp;Settings&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-glass-widgets.png" alt="Optical Liquid Glass widgets and Pomodoro timer" width="320" /><br/>
      <strong>Liquid&nbsp;Glass&nbsp;&amp;&nbsp;Pomodoro</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Snell&nbsp;refraction&nbsp;+&nbsp;4&#8209;round&nbsp;focus&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-prayer.png" alt="Prayer times and interactive solar arc" width="320" /><br/>
      <strong>Prayer&nbsp;Times&nbsp;&amp;&nbsp;Sun&nbsp;Arc</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Offline&nbsp;Subuh&nbsp;to&nbsp;Isya&nbsp;solar&nbsp;arc&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-water.png" alt="Daily hydration tracker" width="320" /><br/>
      <strong>Hydration&nbsp;Tracker</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Hourly&nbsp;intake&nbsp;bars&nbsp;&amp;&nbsp;alerts&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-web-math.png" alt="Web drawer with quick currency and math evaluator" width="320" /><br/>
      <strong>Web&nbsp;Drawer&nbsp;&amp;&nbsp;Quick&nbsp;FX</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Live&nbsp;math,&nbsp;currency&nbsp;&amp;&nbsp;pinned&nbsp;sites&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-reminders.png" alt="Quick reminders and alerts panel" width="320" /><br/>
      <strong>Reminders&nbsp;&amp;&nbsp;Alerts</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Quick&nbsp;timers&nbsp;with&nbsp;snooze&nbsp;&amp;&nbsp;done&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-shelf.png" alt="Drag-and-drop file shelf with QR phone transfer" width="320" /><br/>
      <strong>File&nbsp;Shelf&nbsp;&amp;&nbsp;Phone&nbsp;Drop</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Drop&nbsp;tray&nbsp;+&nbsp;local&nbsp;Wi&#8209;Fi&nbsp;QR&nbsp;share&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-clipboard.png" alt="Clipboard history with filter pills and pins" width="320" /><br/>
      <strong>Clipboard&nbsp;History</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Search,&nbsp;pins&nbsp;&amp;&nbsp;image&nbsp;previews&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-controls.png" alt="System volume, brightness, Wi-Fi and Bluetooth quick controls" width="320" /><br/>
      <strong>Quick&nbsp;Controls</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Volume,&nbsp;brightness,&nbsp;Wi&#8209;Fi,&nbsp;Bluetooth&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-launcher.png" alt="Capture tools and app launcher" width="320" /><br/>
      <strong>Launcher&nbsp;&amp;&nbsp;Capture</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Screenshot,&nbsp;snip,&nbsp;color&nbsp;&amp;&nbsp;apps&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-calls.png" alt="Microphone status and speaker check" width="320" /><br/>
      <strong>Calls&nbsp;&amp;&nbsp;Mic&nbsp;Mute</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Live&nbsp;call&nbsp;timer&nbsp;&amp;&nbsp;global&nbsp;mute&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-agents.png" alt="Local coding agents watcher and PC Remote Deck" width="320" /><br/>
      <strong>AI&nbsp;Agents&nbsp;&amp;&nbsp;PC&nbsp;Deck</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;CLI&nbsp;agent&nbsp;status&nbsp;+&nbsp;phone&nbsp;remote&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-settings.png" alt="Notchtiva v0.5.0 standalone settings window" width="320" /><br/>
      <strong>Settings&nbsp;Window</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Presets,&nbsp;glass,&nbsp;page&nbsp;order&nbsp;&amp;&nbsp;startup&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
  </tr>
</table>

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
1. Download **`Notchtiva_0.5.0_x64-setup.exe`** and `SHA256SUMS.txt` from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.0) page.
2. *(Optional)* Verify checksum in PowerShell:
   ```powershell
   Get-FileHash .\Notchtiva_0.5.0_x64-setup.exe -Algorithm SHA256
   ```
3. Run the UAC-free installer (installs per-user into `%LOCALAPPDATA%\Notchtiva` with no administrator prompt required).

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
