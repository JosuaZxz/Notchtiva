<p align="center">
  <img src="docs/assets/notchtiva-logo.png" alt="Notchtiva logo" width="116" />
</p>

<h1 align="center">Notchtiva</h1>

<p align="center">
  Top-edge Dynamic Island &amp; Optical Liquid Glass overlay for <strong>Windows 11/10</strong> and <strong>Linux (X11 &amp; Wayland)</strong>.<br/>
  Built from scratch with Rust, Tauri v2, React, and WebGL2.
</p>

<p align="center">
  <a href="https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.4"><img src="https://img.shields.io/badge/release-v0.5.4-F2A93B?style=flat-square&labelColor=0B0B0D" alt="Release v0.5.4" /></a>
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
  <sub>Swipe or scroll horizontally across the preview below to switch slides (01 &ndash; 17)</sub>
</p>

<table>
  <tr>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-music.png" alt="01 Music and Synced Lyrics" width="640" /><br/>
      <strong>01 / 17 &middot; Music + Split Synced Lyrics</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-clock.png" alt="02 Idle Mode Optical Clock" width="640" /><br/>
      <strong>02 / 17 &middot; Idle Mode: Optical Clock Lens</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-capsule.png" alt="03 Idle Mode Status Capsule" width="640" /><br/>
      <strong>03 / 17 &middot; Idle Mode: Status Capsule</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-eyes.png" alt="04 Idle Mode Mascot Eyes" width="640" /><br/>
      <strong>04 / 17 &middot; Idle Mode: Mascot Eyes</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-idle-minimal.png" alt="05 Idle Mode Minimal Capsule" width="640" /><br/>
      <strong>05 / 17 &middot; Idle Mode: Minimal Capsule</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-glass-widgets.png" alt="06 Today Focus Pomodoro and Telemetry" width="640" /><br/>
      <strong>06 / 17 &middot; Today &amp; Focus (Pomodoro, Telemetry &amp; Weather)</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-prayer.png" alt="07 Prayer Times and Solar Arc" width="640" /><br/>
      <strong>07 / 17 &middot; Prayer Times &amp; Solar Arc</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-water.png" alt="08 Hydration Tracker" width="640" /><br/>
      <strong>08 / 17 &middot; Hydration Tracker</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-web-math.png" alt="09 Calc Live FX Quick Note and Web Popups" width="640" /><br/>
      <strong>09 / 17 &middot; Calc &amp; Live FX, Quick Note &amp; Web Popups</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-reminders.png" alt="10 Reminders and Alerts" width="640" /><br/>
      <strong>10 / 17 &middot; Reminders &amp; Alerts</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-shelf.png" alt="11 File Shelf and Send to Phone" width="640" /><br/>
      <strong>11 / 17 &middot; File Shelf &amp; Send to Phone</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-clipboard.png" alt="12 Clipboard Vault" width="640" /><br/>
      <strong>12 / 17 &middot; Clipboard Vault</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-controls.png" alt="13 Quick Controls and Keep Awake" width="640" /><br/>
      <strong>13 / 17 &middot; Quick Controls &amp; Keep Awake</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-launcher.png" alt="14 Launcher Snip and Color Picker" width="640" /><br/>
      <strong>14 / 17 &middot; Launcher, Snip &amp; Color Picker</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-calls.png" alt="15 Calls and Global Mic Mute" width="640" /><br/>
      <strong>15 / 17 &middot; Calls &amp; Global Mic Mute</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-agents.png" alt="16 AI Agents and PC Remote Deck" width="640" /><br/>
      <strong>16 / 17 &middot; AI Agents &amp; PC Remote Deck</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
    <td align="center" valign="top">
      <img src="docs/screenshots/notchtiva-settings.png" alt="17 Settings Window" width="640" /><br/>
      <strong>17 / 17 &middot; Settings Window</strong><br/>
      <sub>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9675;&nbsp;&nbsp;&#9679;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</sub>
    </td>
  </tr>
</table>

---

## Overview

Notchtiva sits at the top edge of your screen as either a floating **Capsule** pill or a flush top-bezel **Notch**, without stealing focus, interrupting fullscreen windows, or appearing in `Alt+Tab` or the taskbar.

- **Non-intrusive Win32 layer:** Stays topmost (`WS_EX_TOOLWINDOW` + `WS_EX_NOACTIVATE`) without stealing app or game focus, zero titlebar outline, zero `explorer.exe` DLL hooks, and no `Alt+Tab` or taskbar clutter.
- **Bespoke frameless setup (`Notchtiva-Setup-0.5.4.exe`):** Per-user UAC-free installer with a living top-edge notch preview, traffic-light window controls, starting style picker, progress rendered inside the notch, and built-in uninstaller.
- **Click-to-lock ergonomics:** Hover the pill to expand temporarily and move away to auto-fold, or click anywhere on the island to lock it open while clicks outside the card pass straight through to underlying apps.
- **Native system backends & low footprint:** Live playback, audio volume, mic mute, `Keep Awake`, clipboard history, and telemetry run in Rust on Windows (`SMTC` event listeners, `WASAPI`, `GDI/DWM`, `SetThreadExecutionState`) and Linux (`MPRIS2`, `PipeWire/PulseAudio`, `X11/Wayland`). Ships with `~15.8 MB` core process memory and zero telemetry servers.

---

## Features

| Module | Implementation Details |
| --- | --- |
| **Bezel Notch, Normal Notch &amp; Capsule** | Switch between pure black flush **Bezel Notch** (concave shoulder ears, camera/mic indicator only when idle), themed **Normal Notch** (retains themes and Liquid Glass while collapsed), and floating **Capsule**. |
| **Optical Liquid Glass** | Real-time WebGL2 fragment shader computing squircle SDF geometry, Snell refraction (`IOR 1.44`), Vogel disk blur, subtle chromatic rim dispersion, Fresnel highlights, and adaptive text contrast over live desktop captures (`WDA_EXCLUDEFROMCAPTURE` + Win32 GDI). |
| **Media &amp; Synced Lyrics** | Album artwork with deduplicated hash cache, color-matched animated shader mesh, 6-bar stereo waveform, **14 progress bar styles** (`Wave`, `Pixels`, `Comet`, `Ribbon`, `Aurora`, `EQ`, `Beads`, `Vinyl`, `Laser`, `Stairs`, `Orbit`, and more), volume slider, and LRCLIB synced lyrics drawer (`524px` split view) with `100ms` clock, intro hold, and configurable lyric sync offset (`+1.50s` default inside Settings &gt; Music &amp; Lyrics). |
| **Prayer, Focus &amp; Water** | Offline solar calculation (`Kemenag`, `MWL`, `ISNA`) across 5 daily prayers (`Subuh`, `Dzuhur`, `Ashar`, `Maghrib`, `Isya`) with interactive sun arc and optional music auto-pause, 4-round Pomodoro timer, and daily water tracker with soft audio alert chimes. |
| **Calc &amp; Live FX, Notes &amp; Web Popups** | Live FX calculator (12 currencies + 6h cache), `k`/`rb`/`jt` shorthands, tax/percent math (`250k + 11%`), timezone converter (`14:00 utc to wib`), persistent `Quick Note` scratchpad, and native `Web Popups` windows that never break on iframe-blocked sites. |
| **Controls, Snip &amp; Keep Awake** | Volume/brightness sliders, real Win32 `Keep Awake` display lock (`AWAKE` badge), `Ctrl+Alt+M` mic mute, `Snip Screen`, `Game Bar`, and a 2-second delayed `Pick Color` eyedropper with RGB swatch history. |
| **Clipboard &amp; Quick Vault** | Live clipboard capture supporting text, links, images, and file drops with pin/search filters and real thumbnail previews. |
| **File Shelf &amp; Phone Deck** | Drag-and-drop file tray and encrypted-token local Wi-Fi server with QR pairing so phones on the same network can upload/download files or control media and volume. |
| **Customization &amp; Settings** | Redesigned floating-sidebar Settings window with traffic-light controls. Reorder or hide any utility tab, pick `Fluid` / `Balanced` / `Battery saver` spring motion, switch `Crystal` / `Frosted` / `Smoked` glass finishes, and select from **18 surface themes**. |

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

<p align="center">
  <img src="docs/screenshots/notchtiva-custom-installer.png" alt="Notchtiva v0.5.4 custom frameless installer" width="600" />
</p>

**Option 1: Custom Frameless Installer (Recommended, UAC-Free)**
1. Download **`Notchtiva-Setup-0.5.4.exe`** and `SHA256SUMS.txt` from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.4) page.
2. *(Optional)* Verify checksum in PowerShell:
   ```powershell
   Get-FileHash .\Notchtiva-Setup-0.5.4.exe -Algorithm SHA256
   ```
3. Run the installer (installs per-user into `%LOCALAPPDATA%\Notchtiva` with zero admin UAC prompt, live notch style picker, and built-in uninstaller).

**Option 2: Classic NSIS Installer or Scoop Bucket**
Download `Notchtiva_0.5.4_x64-setup.exe` from [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.4), or install via Scoop:
```powershell
scoop bucket add notchtiva https://github.com/JosuaZxz/Notchtiva
scoop install notchtiva
```

### Linux (`Ubuntu / Debian` &amp; `AppImage`)
Download prebuilt `x86_64` packages from the [Releases](https://github.com/JosuaZxz/Notchtiva/releases/tag/v0.5.4) page:
```bash
# Debian / Ubuntu
sudo apt install ./Notchtiva_0.5.4_amd64.deb

# Portable AppImage
chmod +x Notchtiva_0.5.4_amd64.AppImage
./Notchtiva_0.5.4_amd64.AppImage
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
To build the custom frameless setup executable (`Notchtiva-Setup-0.5.4.exe`):
```powershell
powershell -ExecutionPolicy Bypass -File scripts/build-custom-installer.ps1 -BuildApp
```

---

## License &amp; Copyright

**Notchtiva Source-Available License** — Copyright &copy; 2026 **JosuaZxz**. All rights reserved.

This repository is published publicly so anyone can read the source code, inspect network and OS behavior, and verify safety before running official builds. **This software is NOT open-source.**

- **Permitted:** Reading and auditing source files; downloading official releases or compiling unmodified code from `https://github.com/JosuaZxz/Notchtiva` for personal, non-commercial use; opening pull requests back to this repository.
- **Prohibited without prior written permission:** Copying, extracting, reusing, porting, or adapting any file, function, module, WebGL/GLSL shader, spring curve, SVG icon, stylesheet, or visual asset into another project (commercial, open-source, educational, or personal); redistributing, mirroring, repacking, or selling Notchtiva or modified builds; removing copyright or license notices.

See [`LICENSE`](LICENSE) for full terms.

> **Independent Project:** Notchtiva is written from scratch and is not affiliated with, endorsed by, or sponsored by Apple Inc. or Microsoft Corporation. Third-party trademarks remain the property of their respective owners.
