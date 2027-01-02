(() => {
  const THEMES = [
    { id: "coral",      name: "Coral",      bg: "#10161c", accent: "#ff7a59", dest: "#fbbf24" },
    { id: "deep-ocean", name: "Deep Ocean", bg: "#0b1620", accent: "#2dd4bf", dest: "#fb7185" },
    { id: "midnight",   name: "Midnight",   bg: "#0a1225", accent: "#38bdf8", dest: "#fb7185" },
    { id: "emerald",    name: "Emerald",    bg: "#0b1712", accent: "#34d399", dest: "#fb7185" },
    { id: "violet",     name: "Violet",     bg: "#130e1e", accent: "#a78bfa", dest: "#fb7185" },
    { id: "ember",      name: "Ember",      bg: "#17120d", accent: "#fbbf24", dest: "#fb7185" },
    { id: "mono",       name: "Mono",       bg: "#121416", accent: "#e2e8f0", dest: "#fb7185" },
    { id: "aurora",     name: "Aurora",     bg: "#0b1024", accent: "#5eead4", dest: "#fb7185" },
    { id: "ruby",       name: "Ruby",       bg: "#1a0b10", accent: "#f43f5e", dest: "#fbbf24" },
    { id: "onyx",       name: "Onyx",       bg: "#0c0c0e", accent: "#e2b93b", dest: "#fb7185" },
    { id: "synthwave",  name: "Synthwave",  bg: "#120820", accent: "#ff4fa3", dest: "#22d3ee" },
    { id: "olive",      name: "Olive",      bg: "#12150c", accent: "#b5c76a", dest: "#fb7185" },
    { id: "cobalt",     name: "Cobalt",     bg: "#0b1230", accent: "#6d8bff", dest: "#fbbf24" },
    { id: "dusk",       name: "Dusk",       bg: "#1a1022", accent: "#ff8c42", dest: "#38bdf8" },
    { id: "frost",      name: "Frost",      bg: "#f3f6fa", accent: "#0284c7", dest: "#e11d48" },
    { id: "paper",      name: "Paper",      bg: "#f6f2ea", accent: "#0f766e", dest: "#e11d48" },
    { id: "sage",       name: "Sage",       bg: "#f1f6f0", accent: "#2e7d4f", dest: "#b91c1c" },
    { id: "sakura",     name: "Sakura",     bg: "#fdf2f6", accent: "#c2255c", dest: "#1d4ed8" },
    { id: "lavender",   name: "Lavender",   bg: "#f5f2fc", accent: "#6d28d9", dest: "#be123c" },
    { id: "sand",       name: "Sand",       bg: "#f8f1e3", accent: "#9a5b13", dest: "#b91c1c" },
  ];
  const byId = (id) => THEMES.find((t) => t.id === id) || THEMES[0];
  function themeTone(t) {
    const hex = String(t && t.bg || "").replace("#", "");
    if (hex.length !== 6) return "dark";
    const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b > 140 ? "light" : "dark";
  }

  const panel = document.getElementById("panel");
  const popup = document.getElementById("popup");
  const themeEls = [panel, popup];
  const themeBar = document.getElementById("themeBar");
  const themeGrid = document.getElementById("themeGrid");
  const popSwatches = document.getElementById("popSwatches");
  const styleThemeName = document.getElementById("styleThemeName");
  const popThemeName = document.getElementById("popThemeName");
  const accentInput = document.getElementById("accent-color");
  const accentReset = document.getElementById("accent-reset");
  const checkSvg = '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5.2 4.1 7.3 8 3"/></svg>';

  // Top quick theme pills
  themeBar.innerHTML = THEMES.map((t) =>
    `<button class="theme-pill" type="button" data-theme-pick="${t.id}"><i style="background:linear-gradient(135deg,${t.bg} 54%,${t.accent} 55%)"></i>${t.name}</button>`
  ).join("");

  // Style tab theme cards
  themeGrid.innerHTML = THEMES.map((t) => `
    <button class="theme-card" type="button" data-theme-pick="${t.id}" aria-pressed="false" title="${t.name}">
      <span class="tc-swatch" style="background:${t.bg}"><i style="background:${t.accent}"></i><b style="background:${t.dest}"></b></span>
      <span class="tc-name">${t.name}<span class="tc-check">${checkSvg}</span></span>
    </button>`).join("");

  // Popup theme swatches
  popSwatches.innerHTML = THEMES.map((t) =>
    `<button class="pop-swatch" type="button" data-theme-pick="${t.id}" title="${t.name}" aria-label="${t.name}" style="background:${t.bg};--sw-accent:${t.accent}"></button>`
  ).join("");

  // Theme tone filter (All / Dark / Light) shared by the Style tab and popup preview.
  const themeFilters = [...document.querySelectorAll("[data-theme-filter]")];
  let currentFilter = "all";
  function applyThemeFilter(next) {
    if (next) currentFilter = next;
    [themeGrid, popSwatches].forEach((root) => {
      root.querySelectorAll("[data-theme-pick]").forEach((b) => {
        const t = byId(b.dataset.themePick);
        b.hidden = currentFilter !== "all" && themeTone(t) !== currentFilter;
      });
    });
    themeFilters.forEach((b) => {
      const on = b.dataset.themeFilter === currentFilter;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  applyThemeFilter();

  const DEFAULT_THEME = "coral";
  let currentTheme = DEFAULT_THEME;
  let accentOverridden = false;

  function applyTheme(id) {
    const t = byId(id);
    currentTheme = t.id;
    themeEls.forEach((el) => { el.dataset.theme = t.id; });
    document.querySelectorAll("[data-theme-pick]").forEach((b) => {
      const on = b.dataset.themePick === t.id;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    styleThemeName.textContent = t.name;
    popThemeName.textContent = t.name;
    if (!accentOverridden) {
      accentInput.value = t.accent;
    }
  }

  function showTab(name) {
    document.querySelectorAll("[data-tab-btn]").forEach((b) => {
      const on = b.dataset.tabBtn === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll("[data-tab-panel]").forEach((p) => {
      p.hidden = p.dataset.tabPanel !== name;
    });
  }

  // Mode presets: picking a mode applies its sound preset only; the theme/accent stay user-owned.
  const MODE_PRESETS = {
    rookie:    { label: "Rookie",    sound: true,  description: "Beginner strength · loose, forgiving moves", skill: 0,  depth: 6,  time: 1,   hash: 64 },
    casual:    { label: "Casual",    sound: true,  description: "Gentle guidance · occasional weaker move · easy pace", skill: 3, depth: 8, time: 1.5, hash: 64 },
    club:      { label: "Club",      sound: true,  description: "Club strength · practical forcing moves · human touch", skill: 9, depth: 12, time: 2.5, hash: 64 },
    blitz:     { label: "Blitz",     sound: true,  description: "Quick practical moves for bullet and blitz", skill: 10, depth: 9, time: 0.7, hash: 64 },
    chaos:     { label: "Chaos",     sound: true,  description: "Maximum variety · unpredictable human-like choices", skill: 13, depth: 14, time: 3.5, hash: 64 },
    tactician: { label: "Tactician", sound: true,  description: "Sharp tactical calculation · checks, captures and threats", skill: 15, depth: 16, time: 4, hash: 64 },
    berserker: { label: "Berserker", sound: true,  description: "Aggressive forcing play · sound sacrifices and attacks", skill: 16, depth: 17, time: 5, hash: 64 },
    gambiteer: { label: "Gambiteer", sound: true,  description: "Traps, sound sacrifices and gambit weapons", skill: 20, depth: 18, time: 5, hash: 64 },
    defender:  { label: "Defender",  sound: true,  description: "Solid low-risk choices · keeps the position tight", skill: 18, depth: 20, time: 6, hash: 64 },
    stealth:   { label: "Stealth",   sound: false, description: "Human-like play · anti-detection · varied moves", skill: 20, depth: 22, time: 5, hash: 64 },
    endgame:   { label: "Endgame",   sound: true,  description: "Precise deep calculation for endgame conversion", skill: 20, depth: 24, time: 12, hash: 128 },
    expert:    { label: "Expert",    sound: true,  description: "Full NNUE model · deep, precise best-move play", skill: 20, depth: 24, time: 10, hash: 128 },
    master:    { label: "Master",    sound: true,  description: "Master-level depth and long calculation for critical positions", skill: 20, depth: 34, time: 18, hash: 128 },
    ultra:     { label: "Ultra",     sound: true,  description: "Maximum engine power · full NNUE · depth 40 · 30s · 128MB hash", skill: 20, depth: 40, time: 30, hash: 128 },
  };
  const FOCUS_LABELS = {
    balanced: "Balanced", tactics: "Tactics", calculation: "Calculation", "king-safety": "King Safety",
    initiative: "Initiative", endgame: "Endgame", openings: "Openings",
  };
  let currentMode = "expert";
  let currentFocus = "balanced";
  function updateModeHint() {
    const p = MODE_PRESETS[currentMode];
    const hint = document.getElementById("mode-hint");
    if (!p || !hint) return;
    hint.textContent = `${p.description}. Skill ${p.skill}/20 · depth ≤ ${p.depth} · ${p.time}s · ${p.hash}MB hash · ${FOCUS_LABELS[currentFocus]} focus.`;
  }
  function pickRadio(group, target) {
    document.querySelectorAll(`[data-${group}]`).forEach((b) => {
      const on = b === target;
      b.classList.toggle("active", on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
  }
  function applyMode(id) {
    const preset = MODE_PRESETS[id];
    if (!preset) return;
    currentMode = id;
    const cards = document.querySelectorAll("[data-mode]");
    pickRadio("mode", [...cards].find((b) => b.dataset.mode === id));
    const label = document.getElementById("modeLabel");
    if (label) label.textContent = preset.label;
    // Mode switches never change the user's theme/accent.
    const soundBtn = document.getElementById("btn-sound");
    if (soundBtn) {
      soundBtn.classList.toggle("on", preset.sound);
      soundBtn.setAttribute("aria-pressed", preset.sound ? "true" : "false");
    }
    updateModeHint();
  }
  function applyFocus(id) {
    if (!FOCUS_LABELS[id]) return;
    currentFocus = id;
    pickRadio("focus", [...document.querySelectorAll("[data-focus]")].find((b) => b.dataset.focus === id));
    const label = document.getElementById("focusLabel");
    if (label) label.textContent = FOCUS_LABELS[id];
    updateModeHint();
  }

  document.addEventListener("click", (e) => {
    const modeCard = e.target.closest("[data-mode]");
    if (modeCard) { applyMode(modeCard.dataset.mode); return; }
    const focusCard = e.target.closest("[data-focus]");
    if (focusCard) { applyFocus(focusCard.dataset.focus); return; }
    const filterBtn = e.target.closest("[data-theme-filter]");
    if (filterBtn) { applyThemeFilter(filterBtn.dataset.themeFilter); return; }
    const pick = e.target.closest("[data-theme-pick]");
    if (pick) { applyTheme(pick.dataset.themePick); return; }
    const tab = e.target.closest("[data-tab-btn]");
    if (tab) { showTab(tab.dataset.tabBtn); return; }
    const toggle = e.target.closest(".quick-btn.toggle");
    if (toggle) {
      const on = toggle.classList.toggle("on");
      toggle.setAttribute("aria-pressed", on ? "true" : "false");
      return;
    }
    if (e.target.closest("#btnStreamIcon")) {
      e.target.closest("#btnStreamIcon").classList.toggle("armed");
      return;
    }
    if (e.target.closest("#collapse")) {
      const btn = e.target.closest("#collapse");
      const main = panel.querySelector(".pf-main");
      const collapsed = !panel.classList.contains("collapsed");
      panel.classList.toggle("collapsed", collapsed);
      main.hidden = collapsed;
      btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }
  });

  // Custom accent override (same behaviour as the extension)
  accentInput.addEventListener("input", () => {
    const v = accentInput.value;
    accentOverridden = true;
    themeEls.forEach((el) => {
      el.style.setProperty("--accent", v);
      el.style.setProperty("--accent-2", v);
      el.style.setProperty("--source", v);
    });
    accentReset.hidden = false;
  });
  accentReset.addEventListener("click", () => {
    accentOverridden = false;
    themeEls.forEach((el) => {
      el.style.removeProperty("--accent");
      el.style.removeProperty("--accent-2");
      el.style.removeProperty("--source");
    });
    accentReset.hidden = true;
    accentInput.value = byId(currentTheme).accent;
  });

  // Arrow settings preview (same controls as the extension Board tab)
  const arrowAlts = document.getElementById("arrow-alts");
  const arrowCount = document.getElementById("arrow-count");
  function syncArrowPreview() {
    const off = arrowAlts ? !arrowAlts.checked : false;
    if (!arrowCount) return;
    arrowCount.querySelectorAll("[data-arrow-count]").forEach((b) => { b.disabled = off; });
  }
  if (arrowAlts) arrowAlts.addEventListener("change", syncArrowPreview);
  if (arrowCount) arrowCount.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-arrow-count]");
    if (!btn || btn.disabled) return;
    arrowCount.querySelectorAll("[data-arrow-count]").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  });
  syncArrowPreview();

  // Initial state: Coral, Play tab, unless URL asks otherwise (?theme=...&tab=...)
  const params = new URLSearchParams(location.search);
  applyTheme(params.get("theme") || DEFAULT_THEME);
  showTab(params.get("tab") || "play");
  updateModeHint();
})();
