/* Get Glassed! Progress Lab v2.2.10 — drives the single Animated / Static showcase.
   Visible Animated uses the internal facet mode (persisted cut-prism); visible
   Static uses off. Fill width is exact: 0% -> 99% over the active ramp, then a
   held 100%. Animated optical motion exists only between 1% and 99%; at 100%
   and in Static the gemstone fill is completely static. */
(() => {
  "use strict";

  const RAMP_MS = 5200;
  const CYCLE_MS = 10400;

  const body = document.body;
  const stage = document.querySelector(".stage");
  const bar = document.querySelector(".bar");
  const valueOut = stage.querySelector("[data-value]");
  const statusOut = stage.querySelector("[data-status]");
  const noteOut = document.getElementById("stateNote");
  const stageKicker = document.getElementById("stageKicker");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const effectFact = stage.querySelector("[data-effect-fact]");
  const motionFact = stage.querySelector("[data-motion-fact]");
  const playButton = document.getElementById("playToggle");
  const playLabel = document.getElementById("playLabel");
  const replayButton = document.getElementById("replayBtn");
  const speed = document.getElementById("speed");
  const speedOut = document.getElementById("speedOut");
  const modeButtons = Array.from(document.querySelectorAll(".mode-btn"));
  const accentButtons = Array.from(document.querySelectorAll(".swatch"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const MODES = {
    facet: {
      kicker: "Optical effect · live",
      title: "Animated",
      desc: "Animated uses crystal-cut light facets that sweep the fill while it climbs. At 100% the motion stops and the full gemstone stays crisp and opaque.",
      aria: "Animated simulated progress",
      effectFact: "Animated · crystal-cut optical sweep",
      motionFact: "Live crystal facets while the fill climbs from 1% to 99%",
      notes: {
        idle: "Ready · a crystal glint meets the empty track",
        active: "Crystal-cut facets sweep while the fill climbs",
        done: "Complete · static, crisp and opaque gemstone"
      }
    },
    off: {
      kicker: "Static style · no effect layers",
      title: "Static",
      desc: "The clean accent gemstone fill in the Static style, with no optical motion. It stays plain and still at every percentage, including 100%.",
      aria: "Static simulated progress",
      effectFact: "Static · clean motionless gemstone fill",
      motionFact: "None · zero animation layers at any percentage",
      notes: {
        idle: "Static style · clean gemstone fill, no motion",
        active: "Static style · clean gemstone fill, no motion",
        done: "Complete · static, crisp and opaque gemstone"
      }
    }
  };

  let mode = "facet";
  let playing = !reduceMotion.matches;
  let elapsed = 0;
  let lastFrame = performance.now();
  let lastPercent = -1;
  let lastState = "";

  function paintButton() {
    body.classList.toggle("is-paused", !playing);
    playButton.setAttribute("aria-pressed", String(!playing));
    playLabel.textContent = playing ? "Pause motion" : "Resume motion";
  }

  function setAccent(name) {
    if (!accentButtons.some((button) => button.dataset.pick === name)) return;
    body.dataset.accent = name;
    for (const button of accentButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.pick === name));
    }
  }

  function setSpeed() {
    const rate = Number(speed.value);
    body.style.setProperty("--tempo", String(1 / rate));
    speedOut.textContent = rate.toFixed(2) + "\u00d7";
    speed.setAttribute("aria-valuetext", rate.toFixed(2) + " times speed");
  }

  function setMode(next) {
    if (!MODES[next]) return;
    mode = next;
    body.dataset.mode = mode;
    stage.dataset.mode = mode;
    bar.dataset.mode = mode;
    for (const button of modeButtons) {
      button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    }
    const copy = MODES[mode];
    stageKicker.textContent = copy.kicker;
    stageTitle.textContent = copy.title;
    stageDesc.textContent = copy.desc;
    bar.setAttribute("aria-label", copy.aria);
    effectFact.textContent = copy.effectFact;
    motionFact.textContent = copy.motionFact;
    noteOut.textContent = copy.notes[lastState] || copy.notes.idle;
  }

  function paint() {
    const local = elapsed % CYCLE_MS;
    const running = local < RAMP_MS;
    const percent = running ? (local / RAMP_MS) * 99 : 100;
    const rounded = Math.round(percent);
    const state = running ? (rounded === 0 ? "idle" : "active") : "done";

    bar.style.setProperty("--p", percent.toFixed(2) + "%");

    if (rounded !== lastPercent) {
      lastPercent = rounded;
      valueOut.textContent = String(rounded);
      bar.setAttribute("aria-valuenow", String(rounded));
    }

    if (state !== lastState) {
      lastState = state;
      bar.dataset.state = state;
      stage.dataset.state = state;
      statusOut.textContent = running ? "Running" : "Complete";
      noteOut.textContent = MODES[mode].notes[state];
    }
  }

  function frame(now) {
    const delta = Math.min(Math.max(now - lastFrame, 0), 64);
    lastFrame = now;
    if (playing) {
      elapsed += delta * Number(speed.value);
      paint();
    }
    requestAnimationFrame(frame);
  }

  function restart() {
    elapsed = 0;
    lastFrame = performance.now();
    lastPercent = -1;
    lastState = "";
    if (!playing) {
      playing = true;
      paintButton();
    }
    paint();
  }

  playButton.addEventListener("click", () => {
    playing = !playing;
    lastFrame = performance.now();
    paintButton();
  });

  replayButton.addEventListener("click", restart);
  speed.addEventListener("input", setSpeed);

  for (const button of modeButtons) {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  }

  for (const button of accentButtons) {
    button.addEventListener("click", () => setAccent(button.dataset.pick));
  }

  document.addEventListener("visibilitychange", () => {
    lastFrame = performance.now();
  });

  setSpeed();
  setAccent(body.dataset.accent || "ruby");
  setMode(body.dataset.mode || "facet");
  paintButton();
  paint();
  requestAnimationFrame(frame);
})();
