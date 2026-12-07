# DESIGN.md — Notchtiva

> Design Read: Desktop overlay utility and interactive floating pill for Windows 11 and Linux, dial ENERGY 2 / RHYTHM 2 / MOTION 3.

## Identity & Purpose
- **Product:** Notchtiva
- **Role:** Always-available top-edge Dynamic Island & Notch hub for media, quick controls, clipboard history, drag-and-drop file shelf + LAN phone transfer, call/mic mute, widgets, game strip, AI agent activity, and mobile web deck.
- **Form Factors:**
  - `notch`: Hangs flush from `y = 0` with outward quadratic bezel flares (`10px` flare radius).
  - `island`: Floats `6px` below the top screen edge with uniform pill/card corner radii (`18px` collapsed -> `34px` expanded).

## Visual System & Antislop Commitments
- **Core Neutrals:**
  - Obsidian ink surface: `#0B0B0D`
  - Graphite secondary surface: `#1C1C1F`
  - Bone primary text: `#EFEDE8` (contrast > 17:1 on Obsidian)
  - Ash secondary text: `#B8B5AD` (contrast > 9:1 on Obsidian)
- **Deliberate Accent:**
  - Signal Amber `#F2A93B` (fallback accent when no album art is active, plus dynamic HSL album-tint extraction for Now Playing).
- **Surface Themes:**
  - `obsidian`, `graphite`, `liquid-glass` (frosted translucent shell, R-10 capped strictly to the island shell + optional floating settings window), `rose`, `lavender`, `peach`, `sakura`.
- **Typography (R-06):**
  - UI Sans: `"Segoe UI Variable Text", "Inter", "Ubuntu Sans", system-ui, sans-serif` (native desktop sharpness).
  - Telemetry / Timers Mono: `"Cascadia Mono", "JetBrains Mono", ui-monospace, monospace` with `font-variant-numeric: tabular-nums` so numbers never jitter.
- **Motion & Physics (MOTION 3, R-19):**
  - Damped spring solver (`mass = 1`):
    - Expand: `stiffness = 223.8, damping = 23.94`
    - Collapse / resize: `stiffness = 195.0, damping = 27.93`
    - Content crossfade: `stiffness = 815.7, damping = 57.12`
  - Respects `prefers-reduced-motion` and user-selectable Motion presets (`Fluid`, `Balanced`, `Battery saver`).
- **Accessibility & Resilience (R-25, R-26, R-27, R-32, R-38):**
  - Every tab supports empty, loading, and error/unsupported OS states with explicit next actions.
  - Full keyboard operation (`Tab`, `Enter`/`Space`, `ArrowLeft`/`ArrowRight` across tabs, `Escape` to collapse/close) with visible `:focus-visible` indicator.
  - Mobile-responsive LAN pages (`/shelf` & `/deck`) reflow cleanly to narrow phone viewports with `>= 44px` tap targets.
