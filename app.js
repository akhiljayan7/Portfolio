(() => {
const { STOPS, CV_SECTIONS } = window.AKHIL_EXPRESS_DATA;

const EMAIL_ADDRESS = "akhiltj03@gmail.com";

const dom = {
  boardingGate: document.getElementById("boarding-gate"),
  startRideBtn: document.getElementById("start-ride-btn"),
  journeyTrack: document.getElementById("journey-track"),
  progressFill: document.getElementById("scroll-progress-fill"),
  routeStopNum: document.getElementById("route-stop-num"),
  routeStopName: document.getElementById("route-stop-name"),
  stationBtns: Array.from(document.querySelectorAll(".station-dot")),
  ledTextPrimary: document.getElementById("led-text-primary"),
  ledTextClone: document.getElementById("led-text-clone"),
  windowSceneStage: document.getElementById("window-scene-stage"),
  seatShadowCast: document.getElementById("seat-shadow-cast"),
  placardBadge: document.getElementById("placard-badge"),
  placardDates: document.getElementById("placard-dates"),
  placardTitle: document.getElementById("placard-title"),
  placardSummary: document.getElementById("placard-summary"),
  inspectStopBtn: document.getElementById("inspect-stop-btn"),
  prevStopBtn: document.getElementById("prev-stop-btn"),
  nextStopBtn: document.getElementById("next-stop-btn"),
  soundToggleBtn: document.getElementById("sound-toggle-btn"),
  mobileSoundBtn: document.getElementById("mobile-sound-btn"),
  copyEmailBtn: document.getElementById("copy-email-btn"),
  mobileEmailBtn: document.getElementById("mobile-email-btn"),
  cvOpenTrigger: document.getElementById("cv-open-trigger"),
  mobileCvBtn: document.getElementById("mobile-cv-btn"),
  cvDialog: document.getElementById("cv-dialog"),
  cvCloseBtn: document.getElementById("cv-close-btn"),
  cvDialogBody: document.getElementById("cv-dialog-body"),
  cvTabs: Array.from(document.querySelectorAll(".cv-tab")),
  tooltip: document.getElementById("pixel-tooltip")
};

let activeStopIndex = -1;
let audioEngine = null;
let audioPlaying = false;
let rafPending = false;

/* =========================================================
   SYNTHESIZED AMBIENT COMMUTER RAIL AUDIO (Web Audio API)
   ========================================================= */
function createTrainAudio() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  const master = ctx.createGain();
  master.gain.value = 0.0;
  master.connect(ctx.destination);

  // Subtle low-pass filtered rail hum
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 175;

  const humGain = ctx.createGain();
  humGain.gain.value = 0.16;

  noise.connect(filter);
  filter.connect(humGain);
  humGain.connect(master);
  noise.start();

  // Gentle rhythmic rail-joint pulse
  const lfoOsc = ctx.createOscillator();
  lfoOsc.type = "sine";
  lfoOsc.frequency.value = 1.65;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 45;
  lfoOsc.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfoOsc.start();

  return {
    ctx,
    master,
    setPlaying(on) {
      if (ctx.state === "suspended" && on) {
        ctx.resume();
      }
      master.gain.setTargetAtTime(on ? 0.35 : 0.0, ctx.currentTime, 0.18);
    },
    chime() {
      if (!audioPlaying) return;
      const now = ctx.currentTime;
      [659.25, 880].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, now + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.11 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.11);
        osc.stop(now + idx * 0.11 + 0.38);
      });
    }
  };
}

function setSoundState(on) {
  audioPlaying = on;
  if (on && !audioEngine) {
    audioEngine = createTrainAudio();
  }
  if (audioEngine) {
    audioEngine.setPlaying(on);
  }
  dom.soundToggleBtn.setAttribute("aria-pressed", String(on));
  dom.soundToggleBtn.dataset.tooltip = on ? "Pause audio" : "Play ambient train audio";
  dom.mobileSoundBtn.setAttribute("aria-pressed", String(on));
}

/* =========================================================
   SCROLL PROGRESS & SCENE RENDERING
   ========================================================= */
function applyStop(index, localProgress) {
  const stop = STOPS[index];
  if (!stop) return;

  if (index !== activeStopIndex) {
    activeStopIndex = index;
    dom.journeyTrack.dataset.stop = String(index);

    // Update CSS sky variables
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty("--sky-top", stop.sky.top);
    rootStyle.setProperty("--sky-high", stop.sky.high);
    rootStyle.setProperty("--sky-mid", stop.sky.mid);
    rootStyle.setProperty("--sky-low", stop.sky.low);
    rootStyle.setProperty("--sky-bottom", stop.sky.bottom);

    // Route Map state
    dom.routeStopNum.textContent = String(index + 1);
    dom.routeStopName.textContent = stop.stationName;
    dom.stationBtns.forEach((btn, idx) => {
      const isCurrent = idx === index;
      btn.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // LED Ticker text
    dom.ledTextPrimary.textContent = stop.ticker;
    dom.ledTextClone.textContent = stop.ticker;

    // Placard text
    dom.placardBadge.textContent = stop.badge;
    dom.placardDates.textContent = stop.dates;
    dom.placardTitle.textContent = stop.title;
    dom.placardSummary.textContent = stop.summary;
    dom.seatShadowCast.style.background = stop.seatShadow;

    if (audioEngine) {
      audioEngine.chime();
    }
  }

  // Update parallax + diorama SVG continuously with localProgress
  document.documentElement.style.setProperty(
    "--parallax-offset",
    `${(-(index + localProgress) * 180).toFixed(1)}px`
  );
  dom.windowSceneStage.innerHTML = stop.sceneSvg(localProgress);
}

function updateFromScroll() {
  rafPending = false;
  const maxScroll = Math.max(1, dom.journeyTrack.scrollHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));

  dom.progressFill.style.width = `${(progress * 100).toFixed(1)}%`;

  const scaled = progress * (STOPS.length - 0.001);
  const index = Math.min(STOPS.length - 1, Math.floor(scaled));
  const localProgress = scaled - index;

  applyStop(index, localProgress);
}

function scheduleScrollUpdate() {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(updateFromScroll);
  }
}

function jumpToStop(index) {
  const clamped = Math.max(0, Math.min(STOPS.length - 1, index));
  const maxScroll = Math.max(1, dom.journeyTrack.scrollHeight - window.innerHeight);
  const targetY = (clamped / (STOPS.length - 1)) * maxScroll;
  window.scrollTo({
    top: targetY,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
  });
}

/* =========================================================
   CV MODAL (<dialog>) & CLIPBOARD FEEDBACK
   ========================================================= */
function renderCvTab(tabKey) {
  const html = CV_SECTIONS[tabKey] || CV_SECTIONS.overview;
  dom.cvDialogBody.innerHTML = html;
  dom.cvTabs.forEach((tab) => {
    const active = tab.dataset.tab === tabKey;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

function openCvModal(tabKey = "overview") {
  renderCvTab(tabKey);
  if (!dom.cvDialog.open) {
    dom.cvDialog.showModal();
  }
}

async function copyEmail(sourceEl) {
  try {
    await navigator.clipboard.writeText(EMAIL_ADDRESS);
    showTooltip("Copied: akhiltj03@gmail.com", sourceEl);
  } catch {
    window.location.href = `mailto:${EMAIL_ADDRESS}`;
  }
}

/* =========================================================
   CUSTOM PIXEL TOOLTIP
   ========================================================= */
let tooltipTimer = null;

function showTooltip(text, targetEl) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  dom.tooltip.textContent = text;
  dom.tooltip.style.left = `${rect.left + rect.width / 2}px`;
  dom.tooltip.style.top = `${Math.max(24, rect.top)}px`;
  dom.tooltip.classList.add("is-visible");
  clearTimeout(tooltipTimer);
  tooltipTimer = setTimeout(() => {
    dom.tooltip.classList.remove("is-visible");
  }, 1800);
}

function wireTooltips() {
  document.querySelectorAll(".interactive-control[data-tooltip]").forEach((el) => {
    el.addEventListener("mouseenter", () => showTooltip(el.dataset.tooltip, el));
    el.addEventListener("focus", () => showTooltip(el.dataset.tooltip, el));
    el.addEventListener("mouseleave", () => dom.tooltip.classList.remove("is-visible"));
    el.addEventListener("blur", () => dom.tooltip.classList.remove("is-visible"));
  });
}

/* =========================================================
   EVENT WIRING
   ========================================================= */
function init() {
  // Boarding gate dismiss
  dom.startRideBtn.addEventListener("click", () => {
    dom.boardingGate.classList.add("is-hidden");
    setSoundState(true);
  });

  // Scroll listener
  window.addEventListener("scroll", scheduleScrollUpdate, { passive: true });
  window.addEventListener("resize", scheduleScrollUpdate, { passive: true });

  // Jump-to-stop buttons (Route map & overhead posters)
  document.querySelectorAll("[data-stop-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.stopJump);
      jumpToStop(idx);
    });
  });

  dom.prevStopBtn.addEventListener("click", () => jumpToStop(activeStopIndex - 1));
  dom.nextStopBtn.addEventListener("click", () => jumpToStop(activeStopIndex + 1));

  // Keyboard step navigation (when dialog & boarding gate are closed)
  window.addEventListener("keydown", (e) => {
    if (!dom.boardingGate.classList.contains("is-hidden") || dom.cvDialog.open) return;
    if (e.key === "ArrowRight" || e.key === "j") {
      jumpToStop(activeStopIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "k") {
      jumpToStop(activeStopIndex - 1);
    }
  });

  // Sound toggle
  dom.soundToggleBtn.addEventListener("click", () => setSoundState(!audioPlaying));
  dom.mobileSoundBtn.addEventListener("click", () => setSoundState(!audioPlaying));

  // Copy email
  dom.copyEmailBtn.addEventListener("click", () => copyEmail(dom.copyEmailBtn));
  dom.mobileEmailBtn.addEventListener("click", () => copyEmail(dom.mobileEmailBtn));

  // Open CV Dialog triggers
  dom.cvOpenTrigger.addEventListener("click", () => openCvModal("overview"));
  dom.mobileCvBtn.addEventListener("click", () => openCvModal("overview"));
  dom.inspectStopBtn.addEventListener("click", () => {
    const current = STOPS[Math.max(0, activeStopIndex)];
    openCvModal(current ? current.cvTab : "overview");
  });

  document.querySelectorAll("[data-open-cv]").forEach((el) => {
    el.addEventListener("click", () => openCvModal(el.dataset.openCv));
  });

  dom.cvTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderCvTab(tab.dataset.tab));
  });

  dom.cvCloseBtn.addEventListener("click", () => dom.cvDialog.close());
  dom.cvDialog.addEventListener("click", (e) => {
    if (e.target === dom.cvDialog) {
      dom.cvDialog.close();
    }
  });

  wireTooltips();
  wireProfilePhoto();
  updateFromScroll();
}

function wireProfilePhoto() {
  const img = document.getElementById("profile-photo");
  const fallback = document.getElementById("portrait-fallback");
  if (!img || !fallback) return;

  const showPhoto = () => {
    if (img.naturalWidth > 0) {
      img.hidden = false;
      fallback.style.display = "none";
    }
  };

  if (img.complete) {
    showPhoto();
  } else {
    img.addEventListener("load", showPhoto);
  }
}

init();
})();
