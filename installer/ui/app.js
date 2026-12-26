(() => {
  "use strict";

  const tauri = window.__TAURI__ || null;
  const isTauri = Boolean(tauri && tauri.core && tauri.core.invoke);

  const STYLE_LABELS = {
    "bezel-notch": "Bezel Notch",
    "normal-notch": "Normal Notch",
    "liquid-glass": "Liquid Glass",
    "capsule": "Capsule",
  };

  const STYLE_ORDER = ["bezel-notch", "normal-notch", "liquid-glass", "capsule"];
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    screen: "welcome",
    busy: false,
    version: "0.5.4",
    installDir: "",
    defaultStyle: "bezel-notch",
    notchMode: "idle",
    createDesktopShortcut: true,
    startWithWindows: false,
    launchAfterClose: true,
    deleteUserData: false,
    uninstallMode: false,
    existingVersion: null,
    payloadMb: 6.09,
    installedExePath: "",
    shownPct: 0,
    targetPct: 0,
    pctRaf: 0,
    gazeCurX: 0,
    gazeCurY: 0,
    gazeTgtX: 0,
    gazeTgtY: 0,
    gazeRaf: 0,
    blinkTimer: 0,
    screenTransitionTimer: 0,
  };

  const el = (id) => document.getElementById(id);
  const stage = el("setupStage");

  const views = {
    loading: el("viewLoading"),
    welcome: el("viewWelcome"),
    customize: el("viewCustomize"),
    progress: el("viewProgress"),
    ready: el("viewReady"),
    uninstall: el("viewUninstall"),
    uninstalled: el("viewUninstalled"),
  };

  function stripQuotes(str) {
    return String(str || "").trim().replace(/^"+|"+$/g, "").trim();
  }

  function showError(message) {
    el("errorText").textContent = String(message || "Something went wrong. Please try again.");
    el("errorBanner").hidden = false;
  }

  function clearError() {
    el("errorBanner").hidden = true;
    el("errorText").textContent = "";
  }

  function setNotchMode(mode) {
    state.notchMode = mode;
    stage.dataset.notch = mode;
    el("livingNotch").setAttribute("aria-expanded", String(mode === "music"));
  }

  function updateActiveStylePill(styleId) {
    const pill = el("styleActivePill");
    if (!pill) return;
    const idx = Math.max(0, STYLE_ORDER.indexOf(styleId));
    pill.style.transform = `translateX(calc(${idx * 100}% + ${idx * 9}px))`;
  }

  function setScreen(name, instant = false) {
    if (state.screenTransitionTimer) {
      window.clearTimeout(state.screenTransitionTimer);
      state.screenTransitionTimer = 0;
    }
    const prevKey = state.screen;
    const prevNode = views[prevKey];
    const nextNode = views[name];

    const activateNext = () => {
      state.screen = name;
      stage.dataset.screen = name;
      Object.entries(views).forEach(([key, node]) => {
        const show = key === name;
        node.hidden = !show;
        node.classList.remove("is-exiting");
        node.classList.toggle("is-active", show);
      });
      if (name === "progress") {
        setNotchMode("progress");
      } else if (state.notchMode === "progress") {
        setNotchMode("idle");
      }
      if (name === "customize") {
        updateActiveStylePill(state.defaultStyle);
      }
    };

    if (instant || prefersReduced || !prevNode || prevNode === nextNode || prevNode.hidden) {
      activateNext();
      return;
    }

    prevNode.classList.remove("is-active");
    prevNode.classList.add("is-exiting");
    state.screenTransitionTimer = window.setTimeout(() => {
      state.screenTransitionTimer = 0;
      prevNode.classList.remove("is-exiting");
      activateNext();
    }, 145);
  }

  function setStylePreset(styleId) {
    if (!STYLE_LABELS[styleId]) return;
    state.defaultStyle = styleId;
    stage.dataset.style = styleId;
    document.querySelectorAll("[data-style-choice]").forEach((btn) => {
      const selected = btn.dataset.styleChoice === styleId;
      btn.classList.toggle("is-selected", selected);
      btn.setAttribute("aria-checked", String(selected));
    });
    updateActiveStylePill(styleId);
  }

  function setSwitch(btnId, value) {
    const btn = el(btnId);
    btn.classList.toggle("is-on", value);
    btn.setAttribute("aria-checked", String(value));
  }

  function renderProgressPct(pctVal) {
    const rounded = Math.round(pctVal);
    el("notchPct").textContent = `${rounded}%`;
    el("notchRailFill").style.width = `${pctVal.toFixed(1)}%`;
    el("progressRail").setAttribute("aria-valuenow", String(rounded));
    const fill = el("timelineFill");
    if (fill) {
      fill.style.width = `${Math.max(0, Math.min(100, pctVal)).toFixed(1)}%`;
    }
  }

  function tickProgressPct() {
    const diff = state.targetPct - state.shownPct;
    if (Math.abs(diff) < 0.25 || prefersReduced) {
      state.shownPct = state.targetPct;
      renderProgressPct(state.shownPct);
      state.pctRaf = 0;
      return;
    }
    state.shownPct += diff * 0.2;
    renderProgressPct(state.shownPct);
    state.pctRaf = window.requestAnimationFrame(tickProgressPct);
  }

  function applyProgress({ pct, stage: stageLabel, detail }, instant = false) {
    const clamped = Math.max(0, Math.min(100, Number(pct || 0)));
    state.targetPct = clamped;
    if (instant || prefersReduced || clamped === 0) {
      if (state.pctRaf) window.cancelAnimationFrame(state.pctRaf);
      state.pctRaf = 0;
      state.shownPct = clamped;
      renderProgressPct(clamped);
    } else if (!state.pctRaf) {
      state.pctRaf = window.requestAnimationFrame(tickProgressPct);
    }
    if (stageLabel) el("notchStage").textContent = stageLabel;
    if (detail) el("progressDetail").textContent = detail;

    el("stageList").querySelectorAll(".tl-step").forEach((item) => {
      const th = Number(item.dataset.threshold || 0);
      item.classList.toggle("is-done", clamped >= th + 12 || clamped === 100);
      item.classList.toggle("is-active", clamped >= th && clamped < th + 12 && clamped < 100);
    });
  }

  function tickGaze() {
    const dx = state.gazeTgtX - state.gazeCurX;
    const dy = state.gazeTgtY - state.gazeCurY;
    if (Math.abs(dx) < 0.04 && Math.abs(dy) < 0.04) {
      state.gazeCurX = state.gazeTgtX;
      state.gazeCurY = state.gazeTgtY;
      state.gazeRaf = 0;
    } else {
      state.gazeCurX += dx * 0.14;
      state.gazeCurY += dy * 0.14;
      state.gazeRaf = window.requestAnimationFrame(tickGaze);
    }
    const notch = el("livingNotch");
    notch.style.setProperty("--gaze-x", `${state.gazeCurX.toFixed(2)}px`);
    notch.style.setProperty("--gaze-y", `${state.gazeCurY.toFixed(2)}px`);
  }

  function initSubtleLifeMotion() {
    if (prefersReduced) return;
    stage.addEventListener("pointermove", (e) => {
      if (state.notchMode !== "idle") return;
      const r = el("livingNotch").getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
      state.gazeTgtX = nx * 4.5;
      state.gazeTgtY = ny * 2.2;
      if (!state.gazeRaf) state.gazeRaf = window.requestAnimationFrame(tickGaze);
    });
    stage.addEventListener("pointerleave", () => {
      state.gazeTgtX = 0;
      state.gazeTgtY = 0;
      if (!state.gazeRaf) state.gazeRaf = window.requestAnimationFrame(tickGaze);
    });

    const scheduleBlink = () => {
      const wait = 3400 + Math.random() * 2400;
      state.blinkTimer = window.setTimeout(() => {
        if (state.notchMode === "idle" && state.defaultStyle !== "bezel-notch" && !document.hidden) {
          const notch = el("livingNotch");
          notch.classList.add("is-blinking");
          window.setTimeout(() => notch.classList.remove("is-blinking"), 115);
        }
        scheduleBlink();
      }, wait);
    };
    scheduleBlink();
  }

  function configureUninstallTimeline() {
    el("progressTitle").textContent = "Removing Notchtiva";
    const labels = ["Stop", "Shortcuts", "Files", "Clean"];
    el("stageList").querySelectorAll(".tl-label").forEach((span, idx) => {
      if (labels[idx]) span.textContent = labels[idx];
    });
  }

  function applyInfo(info) {
    state.version = info.version || state.version;
    state.installDir = stripQuotes(info.defaultDir || state.installDir);
    state.existingVersion = info.existingVersion ? stripQuotes(info.existingVersion) : null;
    state.uninstallMode = Boolean(info.uninstallMode);
    if (typeof info.payloadMb === "number") state.payloadMb = info.payloadMb;

    el("versionStamp").textContent = `v${state.version}`;
    el("metaSize").textContent = `${state.payloadMb.toFixed(1)} MB`;
    el("installDirInput").value = state.installDir;

    if (state.existingVersion && !state.uninstallMode) {
      el("welcomeTitle").textContent = "Update Notchtiva";
      el("btnQuickInstall").textContent = "Update Notchtiva";
      el("btnStartInstall").textContent = "Update Notchtiva";
      el("existingNoticeText").textContent =
        `v${state.existingVersion} detected, saved preferences stay intact`;
      el("existingNotice").hidden = false;
    }

    if (state.uninstallMode) {
      setScreen("uninstall", true);
    } else {
      setScreen("welcome", true);
    }
  }

  function simulateProgress(steps, doneFn) {
    let i = 0;
    const tick = () => {
      if (i >= steps.length) {
        doneFn();
        return;
      }
      applyProgress(steps[i]);
      i += 1;
      window.setTimeout(tick, 320);
    };
    tick();
  }

  async function startInstall() {
    if (state.busy) return;
    clearError();
    const chosenDir = stripQuotes(el("installDirInput").value || state.installDir);
    if (!chosenDir) {
      showError("Please choose an install folder before continuing.");
      return;
    }
    state.installDir = chosenDir;
    state.busy = true;
    setScreen("progress");
    applyProgress({ pct: 4, stage: "Preparing environment", detail: chosenDir });

    if (!isTauri) {
      simulateProgress(
        [
          { pct: 12, stage: "Preparing environment", detail: "Checking running instance..." },
          { pct: 38, stage: "Extracting Notchtiva", detail: "2.3 MB written" },
          { pct: 68, stage: "Extracting Notchtiva", detail: "4.4 MB written" },
          { pct: 86, stage: "Creating shortcuts", detail: "Registering Start Menu entry..." },
          { pct: 95, stage: "Saving style", detail: `${STYLE_LABELS[state.defaultStyle]}` },
          { pct: 100, stage: "Installed", detail: `${chosenDir}\\notchtiva.exe` },
        ],
        () => {
          state.busy = false;
          showReadyScreen(`${chosenDir}\\notchtiva.exe`);
        }
      );
      return;
    }

    try {
      const exePath = await tauri.core.invoke("run_install", {
        options: {
          installDir: state.installDir,
          createDesktopShortcut: state.createDesktopShortcut,
          startWithWindows: state.startWithWindows,
          defaultStyle: state.defaultStyle,
        },
      });
      state.busy = false;
      showReadyScreen(exePath);
    } catch (err) {
      state.busy = false;
      setScreen("customize");
      showError(err);
    }
  }

  function showReadyScreen(exePath) {
    state.installedExePath = stripQuotes(exePath || `${state.installDir}\\notchtiva.exe`);
    el("readyDesc").textContent =
      `Starting with ${STYLE_LABELS[state.defaultStyle]}. Switch styles anytime in Settings.`;
    el("readyPath").textContent = state.installedExePath;
    el("readyPath").title = state.installedExePath;
    el("btnFinish").textContent = state.launchAfterClose ? "Launch Notchtiva" : "Close";
    setScreen("ready");
  }

  async function startUninstall() {
    if (state.busy) return;
    clearError();
    state.busy = true;
    configureUninstallTimeline();
    setScreen("progress");
    applyProgress({ pct: 10, stage: "Stopping Notchtiva", detail: "Closing active overlay..." });

    if (!isTauri) {
      simulateProgress(
        [
          { pct: 25, stage: "Stopping Notchtiva", detail: "Overlay closed" },
          { pct: 54, stage: "Removing shortcuts", detail: "Cleaning Start Menu & Desktop..." },
          { pct: 82, stage: "Removing app files", detail: state.installDir },
          { pct: 100, stage: "Removed", detail: "Notchtiva has been uninstalled." },
        ],
        () => {
          state.busy = false;
          setScreen("uninstalled");
        }
      );
      return;
    }

    try {
      await tauri.core.invoke("run_uninstall", { deleteUserData: state.deleteUserData });
      state.busy = false;
      setScreen("uninstalled");
    } catch (err) {
      state.busy = false;
      setScreen("uninstall");
      showError(err);
    }
  }

  async function closeSetup() {
    if (state.busy) return;
    if (isTauri) {
      try {
        await tauri.core.invoke("close_setup");
      } catch {
        window.close();
      }
    } else {
      window.close();
    }
  }

  async function minimizeSetup() {
    if (isTauri && tauri.window && tauri.window.getCurrentWindow) {
      try {
        await tauri.window.getCurrentWindow().minimize();
      } catch {
        /* ignore if unavailable */
      }
    }
  }

  async function browseFolder() {
    clearError();
    if (!isTauri) {
      showError("Folder picker is available when running Notchtiva Setup on Windows.");
      return;
    }
    try {
      const picked = await tauri.core.invoke("pick_install_dir", {
        current: stripQuotes(el("installDirInput").value || state.installDir),
      });
      if (picked) {
        const clean = stripQuotes(picked);
        state.installDir = clean;
        el("installDirInput").value = clean;
      }
    } catch (err) {
      showError(err);
    }
  }

  function bindWindowDrag() {
    document.querySelectorAll("[data-drag-region]").forEach((bar) => {
      bar.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        if (e.target.closest("button, input, label, .setup-traffic-lights, .living-notch")) return;
        if (isTauri && tauri.window && tauri.window.getCurrentWindow) {
          tauri.window.getCurrentWindow().startDragging().catch(() => {});
        }
      });
    });
  }

  function bindEvents() {
    bindWindowDrag();

    const tlGroup = document.querySelector(".setup-traffic-lights");
    if (tlGroup) {
      tlGroup.addEventListener("mousedown", (e) => e.stopPropagation());
      tlGroup.addEventListener("pointerdown", (e) => e.stopPropagation());
    }

    el("btnMinimize").addEventListener("click", (e) => {
      e.stopPropagation();
      minimizeSetup();
    });
    el("btnClose").addEventListener("click", (e) => {
      e.stopPropagation();
      closeSetup();
    });
    el("btnDismissError").addEventListener("click", clearError);

    el("livingNotch").addEventListener("click", () => {
      if (state.screen === "progress" || state.busy) return;
      setNotchMode(state.notchMode === "music" ? "idle" : "music");
    });

    el("btnOpenCustomize").addEventListener("click", () => {
      clearError();
      setScreen("customize");
    });
    el("btnPathCustomize").addEventListener("click", () => {
      clearError();
      setScreen("customize");
    });
    el("btnBackWelcome").addEventListener("click", () => {
      clearError();
      setScreen("welcome");
    });

    el("btnQuickInstall").addEventListener("click", startInstall);
    el("btnStartInstall").addEventListener("click", startInstall);
    el("btnBrowse").addEventListener("click", browseFolder);

    document.querySelectorAll("[data-style-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setStylePreset(btn.dataset.styleChoice);
        if (state.notchMode === "progress") setNotchMode("idle");
      });
    });

    el("swDesktop").addEventListener("click", () => {
      state.createDesktopShortcut = !state.createDesktopShortcut;
      setSwitch("swDesktop", state.createDesktopShortcut);
    });
    el("swAutostart").addEventListener("click", () => {
      state.startWithWindows = !state.startWithWindows;
      setSwitch("swAutostart", state.startWithWindows);
    });
    el("swLaunchNow").addEventListener("click", () => {
      state.launchAfterClose = !state.launchAfterClose;
      setSwitch("swLaunchNow", state.launchAfterClose);
      el("btnFinish").textContent = state.launchAfterClose ? "Launch Notchtiva" : "Close";
    });
    el("swDeleteData").addEventListener("click", () => {
      state.deleteUserData = !state.deleteUserData;
      setSwitch("swDeleteData", state.deleteUserData);
    });

    el("btnFinish").addEventListener("click", async () => {
      if (isTauri && state.launchAfterClose) {
        try {
          await tauri.core.invoke("launch_and_exit", { installDir: state.installDir });
          return;
        } catch (err) {
          showError(err);
          return;
        }
      }
      closeSetup();
    });

    el("btnCancelUninstall").addEventListener("click", closeSetup);
    el("btnConfirmUninstall").addEventListener("click", startUninstall);
    el("btnCloseDone").addEventListener("click", closeSetup);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !state.busy) closeSetup();
    });
  }

  async function init() {
    bindEvents();
    initSubtleLifeMotion();
    setStylePreset("bezel-notch");
    setNotchMode("idle");

    if (isTauri && tauri.event && tauri.event.listen) {
      try {
        await tauri.event.listen("setup://progress", (event) => {
          if (event && event.payload) applyProgress(event.payload);
        });
      } catch {
        /* ignore event registration issues */
      }
    }

    if (isTauri) {
      setScreen("loading");
      try {
        const info = await tauri.core.invoke("get_setup_info");
        applyInfo(info);
      } catch (err) {
        setScreen("welcome");
        showError(err);
      }
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const screenParam = params.get("screen");
    applyInfo({
      version: "0.5.4",
      defaultDir: "C:\\Users\\Demo\\AppData\\Local\\Notchtiva",
      existingVersion: params.get("update") === "1" ? "0.5.4" : null,
      uninstallMode: screenParam === "uninstall" || screenParam === "uninstalled",
      payloadMb: 6.09,
    });

    if (params.get("style")) setStylePreset(params.get("style"));
    if (params.get("notch") === "music") setNotchMode("music");

    if (screenParam === "customize") {
      setScreen("customize", true);
    } else if (screenParam === "progress") {
      setScreen("progress", true);
      applyProgress({ pct: 64, stage: "Extracting Notchtiva", detail: "3.9 MB written" }, true);
    } else if (screenParam === "ready") {
      showReadyScreen("C:\\Users\\Demo\\AppData\\Local\\Notchtiva\\notchtiva.exe");
    } else if (screenParam === "uninstalled") {
      setScreen("uninstalled", true);
    } else if (screenParam === "error") {
      setScreen("customize", true);
      showError("Could not create folder: access denied.");
    }
  }

  init();
})();
