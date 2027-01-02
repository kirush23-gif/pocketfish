(() => {
  var THEMES = [
    { id: "coral", name: "Coral", bg: "#10161c", accent: "#ff7a59" },
    { id: "deep-ocean", name: "Deep Ocean", bg: "#0b1620", accent: "#2dd4bf" },
    { id: "midnight", name: "Midnight", bg: "#0a1225", accent: "#38bdf8" },
    { id: "emerald", name: "Emerald", bg: "#0b1712", accent: "#34d399" },
    { id: "violet", name: "Violet", bg: "#130e1e", accent: "#a78bfa" },
    { id: "ember", name: "Ember", bg: "#17120d", accent: "#fbbf24" },
    { id: "mono", name: "Mono", bg: "#121416", accent: "#e2e8f0" },
    { id: "aurora", name: "Aurora", bg: "#0b1024", accent: "#5eead4" },
    { id: "ruby", name: "Ruby", bg: "#1a0b10", accent: "#f43f5e" },
    { id: "onyx", name: "Onyx", bg: "#0c0c0e", accent: "#e2b93b" },
    { id: "synthwave", name: "Synthwave", bg: "#120820", accent: "#ff4fa3" },
    { id: "olive", name: "Olive", bg: "#12150c", accent: "#b5c76a" },
    { id: "cobalt", name: "Cobalt", bg: "#0b1230", accent: "#6d8bff" },
    { id: "dusk", name: "Dusk", bg: "#1a1022", accent: "#ff8c42" },
    { id: "frost", name: "Frost", bg: "#f3f6fa", accent: "#0284c7" },
    { id: "paper", name: "Paper", bg: "#f6f2ea", accent: "#0f766e" },
    { id: "sage", name: "Sage", bg: "#f1f6f0", accent: "#2e7d4f" },
    { id: "sakura", name: "Sakura", bg: "#fdf2f6", accent: "#c2255c" },
    { id: "lavender", name: "Lavender", bg: "#f5f2fc", accent: "#6d28d9" },
    { id: "sand", name: "Sand", bg: "#f8f1e3", accent: "#9a5b13" }
  ];
  var LEGACY = { default: "coral", sunset: "ember", nord: "deep-ocean", light: "frost" };
  var DEFAULT_THEME = "coral";
  function themeId(value) {
    if (THEMES.some((t) => t.id === value)) return value;
    return LEGACY[value] || DEFAULT_THEME;
  }
  function themeMeta(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }
  function themeTone(t) {
    const hex = String(t && t.bg || "").replace("#", "");
    if (hex.length !== 6) return "dark";
    const r = parseInt(hex.slice(0, 2), 16), g = parseInt(hex.slice(2, 4), 16), b = parseInt(hex.slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b > 140 ? "light" : "dark";
  }
  function normalizeAccent(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : "";
  }

  var manifest = chrome.runtime.getManifest();
  var version = manifest.version;
  var versionEl = document.getElementById("version");
  if (versionEl) versionEl.textContent = `PocketFish v${version}`;
  var verBadge = document.querySelector(".pop-ver");
  if (verBadge) verBadge.textContent = `v${version}`;
  document.title = `PocketFish v${version}`;

  var swatches = document.getElementById("swatches");
  var themeFilterEl = document.getElementById("themeFilter");
  var currentFilter = "all";
  var themeName = document.getElementById("themeName");
  var statusEl = document.getElementById("status");
  var detailEl = document.getElementById("detail");
  var restoreBtn = document.getElementById("restore");
  var moveCard = document.getElementById("moveCard");
  var bestEl = document.getElementById("best");
  var turnEl = document.getElementById("turn");
  var scoreEl = document.getElementById("score");

  var currentTheme = DEFAULT_THEME;

  swatches.innerHTML = THEMES.map((t) =>
    `<button class="pop-swatch" type="button" data-theme-pick="${t.id}" title="${t.name}" aria-label="${t.name}" style="background:${t.bg};--sw-accent:${t.accent}"></button>`
  ).join("");

  function applyThemeFilter() {
    swatches.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      const meta = THEMES.find((t) => t.id === btn.dataset.themePick);
      const tone = meta ? themeTone(meta) : "dark";
      btn.hidden = currentFilter !== "all" && tone !== currentFilter;
    });
    if (themeFilterEl) themeFilterEl.querySelectorAll("[data-theme-filter]").forEach((btn) => {
      const on = btn.dataset.themeFilter === currentFilter;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  if (themeFilterEl) themeFilterEl.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-theme-filter]") : null;
    if (!btn) return;
    const next = btn.dataset.themeFilter;
    if (!["all", "dark", "light"].includes(next)) return;
    currentFilter = next;
    applyThemeFilter();
  });
  applyThemeFilter();

  function applyTheme(value, persist) {
    const id = themeId(value);
    currentTheme = id;
    document.documentElement.dataset.theme = id;
    swatches.querySelectorAll("[data-theme-pick]").forEach((btn) => {
      const on = btn.dataset.themePick === id;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (themeName) themeName.textContent = themeMeta(id).name;
    if (persist) {
      try { chrome.storage.local.set({ theme: id }); } catch {}
    }
  }

  function applyAccent(value) {
    const accent = normalizeAccent(value);
    const root = document.documentElement.style;
    if (accent) {
      root.setProperty("--accent", accent);
      root.setProperty("--accent-2", accent);
      root.setProperty("--source", accent);
    } else {
      root.removeProperty("--accent");
      root.removeProperty("--accent-2");
      root.removeProperty("--source");
    }
  }

  swatches.addEventListener("click", (e) => {
    const btn = e.target && e.target.closest ? e.target.closest("[data-theme-pick]") : null;
    if (btn) applyTheme(btn.dataset.themePick, true);
  });

  try {
    chrome.storage.local.get({ theme: DEFAULT_THEME, customAccent: "" }).then((saved) => {
      applyTheme(saved.theme, false);
      applyAccent(saved.customAccent);
    }).catch(() => applyTheme(DEFAULT_THEME, false));
  } catch {
    applyTheme(DEFAULT_THEME, false);
  }

  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      if (changes.theme && changes.theme.newValue !== undefined) applyTheme(changes.theme.newValue, false);
      if (changes.customAccent && changes.customAccent.newValue !== undefined) applyAccent(changes.customAccent.newValue);
    });
  } catch {}

  async function refresh(show = false) {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab?.id === void 0) throw Error("No active tab");
      const result = await chrome.tabs.sendMessage(tab.id, { type: show ? "CV_RESTORE" : "CV_STATUS" });
      if (!result) throw Error("No content script response");
      statusEl.textContent = result.permitted ? (result.status || "Panel ready") : "No supported game page";
      const lines = [];
      if (result.path) lines.push(result.path);
      if (result.boardStatus) lines.push(result.boardStatus);
      const eng = result.engine;
      if (eng) {
        const nps = Math.max(0, Number(eng.nps) || 0);
        const knps = !nps ? "0 kN/s" : nps >= 1e5 ? Math.round(nps / 1e3) + " kN/s" : (nps / 1e3).toFixed(1) + " kN/s";
        const depth = eng.depth ? ` \xB7 d${eng.depth}${eng.targetDepth ? "/" + eng.targetDepth : ""}` : "";
        lines.push(`Engine: ${eng.state || "Idle"}${depth} \xB7 ${knps}`);
      }
      const panelLine = `Panel: ${result.panelVisible ? "visible" : "hidden"}${result.streamSafe ? " (Stream Safe)" : ""} \xB7 content v${result.version}`;
      lines.push(panelLine);
      detailEl.textContent = lines.join("\n");
      restoreBtn.hidden = !result.permitted;
      const hasMove = !!result.permitted && !!result.best && result.best !== "\u2014";
      moveCard.hidden = !hasMove;
      if (hasMove) {
        bestEl.textContent = result.best;
        turnEl.textContent = result.turn || "";
        scoreEl.textContent = result.score || "";
      }
    } catch {
      statusEl.textContent = "Not connected to this page";
      detailEl.textContent = "On chess.com or Lichess, refresh the game/analysis tab after updating the extension. This popup does not navigate you anywhere.";
      restoreBtn.hidden = true;
      moveCard.hidden = true;
    }
  }

  // ---- Popup language (follows the panel language setting; EN default) ----
  var POP_RU = {
    "Connection": "Подключение",
    "Best move": "Лучший ход",
    "Theme": "Тема",
    "Show panel on this page": "Показать панель на этой странице",
    "Names by Kirushash97 · Built by Kirushash97": "Имена: Kirushash97 · Код: Kirushash97",
    "Checking current page": "Проверка текущей страницы",
    "Panel ready": "Панель готова",
    "No supported game page": "Страница игры не поддерживается",
    "Not connected to this page": "Нет подключения к этой странице",
    "On chess.com or Lichess, refresh the game/analysis tab after updating the extension. This popup does not navigate you anywhere.": "На chess.com или Lichess обновите вкладку игры/анализа после обновления расширения. Это popup никуда не перенаправляет.",
    "White to move": "Белые ходят",
    "Black to move": "Чёрные ходят",
    "All": "Все",
    "Dark": "Тёмные",
    "Light": "Светлые"
  };
  var POP_SUBS = [
    [/(^|\n)Panel:/, "$1Панель:"],
    [/\bvisible\b/, "видна"],
    [/\bhidden\b/, "скрыта"],
    [/\(Stream Safe\)/, "(Безопасный стрим)"],
    [/· content v/, "· контент v"],
    [/(^|\n)Engine:/, "$1Движок:"],
    [/\bIdle\b/, "Ожидание"],
    [/\bStarting\b/, "Запуск"],
    [/\bSearching\b/, "Поиск"],
    [/\bReady\b/, "Готов"],
    [/\bError\b/, "Ошибка"]
  ];
  var popLang = "en";
  function popTr(s) {
    var key = String(s == null ? "" : s).replace(/\s+/g, " ").trim();
    if (POP_RU[key]) return POP_RU[key];
    var out = String(s);
    for (var i = 0; i < POP_SUBS.length; i++) out = out.replace(POP_SUBS[i][0], POP_SUBS[i][1]);
    return out;
  }
  function popNode(n) {
    var raw = n.nodeValue;
    if (!raw || !raw.trim() || n._ruDone === raw) return;
    var lead = (raw.match(/^\s*/) || [""])[0], trail = (raw.match(/\s*$/) || [""])[0];
    var core = raw.trim(), nv = popTr(core);
    if (nv !== core) { n._ruSrc = core; n._ruDone = lead + nv + trail; n.nodeValue = lead + nv + trail; }
    else n._ruDone = raw;
  }
  function popAll() {
    if (popLang !== "ru") return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(popNode);
  }
  try {
    chrome.storage.local.get(["lang"]).then((s) => {
      if (s && s.lang === "ru") {
        popLang = "ru";
        popAll();
        try { new MutationObserver(() => popAll()).observe(document.body, { childList: true, subtree: true, characterData: true }); } catch {}
      }
    }).catch(() => {});
  } catch {}

  restoreBtn.addEventListener("click", () => void refresh(true));
  void refresh();
})();
