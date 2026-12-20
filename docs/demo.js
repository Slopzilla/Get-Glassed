/* Get Glassed! Progress Lab — drives the simulated progress values. */
(() => {
  "use strict";

  const body = document.body;
  const cards = Array.from(document.querySelectorAll(".style-card"));
  const playButton = document.getElementById("playToggle");
  const playLabel = document.getElementById("playLabel");
  const speed = document.getElementById("speed");
  const speedOut = document.getElementById("speedOut");
  const accentButtons = Array.from(document.querySelectorAll(".swatch"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const RAMP_MS = 5200;
  const CYCLE_MS = 10400;
  const stagger = [0, 950, 1900, 2850, 3800];
  const rows = cards.map((card, index) => ({
    card,
    bar: card.querySelector(".bar"),
    value: card.querySelector("[data-value]"),
    status: card.querySelector("[data-status]"),
    offset: stagger[index],
    lastPercent: -1,
    lastState: ""
  }));

  let playing = !reduceMotion.matches;
  let elapsed = 0;
  let lastFrame = performance.now();

  function paintButton() {
    body.classList.toggle("is-paused", !playing);
    playButton.setAttribute("aria-pressed", String(!playing));
    playLabel.textContent = playing ? "Pause motion" : "Resume motion";
  }

  function setAccent(name) {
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

  function paint() {
    for (const row of rows) {
      const local = (elapsed + row.offset) % CYCLE_MS;
      const running = local < RAMP_MS;
      const percent = running ? 3 + (local / RAMP_MS) * 97 : 100;
      const rounded = Math.round(percent);
      const state = running ? "active" : "done";

      row.bar.style.setProperty("--p", percent.toFixed(2) + "%");

      if (rounded !== row.lastPercent) {
        row.lastPercent = rounded;
        row.value.textContent = String(rounded);
        row.bar.setAttribute("aria-valuenow", String(rounded));
      }

      if (state !== row.lastState) {
        row.lastState = state;
        row.bar.dataset.state = state;
        row.card.dataset.state = state;
        row.status.textContent = running ? "Running" : "Complete";
      }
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

  playButton.addEventListener("click", () => {
    playing = !playing;
    lastFrame = performance.now();
    paintButton();
  });

  speed.addEventListener("input", setSpeed);

  for (const button of accentButtons) {
    button.addEventListener("click", () => setAccent(button.dataset.pick));
  }

  document.addEventListener("visibilitychange", () => {
    lastFrame = performance.now();
  });

  setSpeed();
  setAccent(body.dataset.accent || "ruby");
  paintButton();
  paint();
  requestAnimationFrame(frame);
})();
