# PocketFish — Chess Vision Assistant

**Version 4.5.0** · Manifest V3 · Chrome / Edge · [chess.com](https://www.chess.com) · [Lichess](https://lichess.org)

PocketFish is an in-page chess assistant for chess.com and Lichess. It reads the live board, runs a local Stockfish engine, draws the best move and alternative arrows directly on the board, shows move-quality badges, opening-book moves, coaching hints, and a compact 320 px panel.

> PocketFish — ассистент для chess.com и Lichess: читает доску, локально запускает Stockfish, рисует стрелки лучшего хода и альтернатив, подсвечивает качество ходов, показывает дебютные подсказки и компактную панель 320 px.

---

## ✨ Features / Возможности

- **Up to 3 arrows** — the main move in the accent colour, plus up to two ranked alternatives (`Alt 2`, `Alt 3`). Toggle alternatives and pick 1/2/3 arrows.
- **Predicted reply arrow** — dashed arrow in the active theme accent (follows the theme and custom accent), on by default, with its own **Reply** toggle in **Board** (also saved in profiles). On your turn it previews the opponent's expected answer from the engine line (`PV[1]`); on the opponent's turn it becomes a single prediction of their move (the raw best line's `PV[0]`). It is not counted in the 1/2/3 arrow limit, is skipped when the line has no valid move, and opponent turns never show Alt 2/3 or a `PV[1]` that would predict your next move.
- **chess.com + Lichess** — works on chess.com game/analysis pages and on Lichess live game (`/play`, `/game/<id>`, root game URLs) plus `/analysis`. Lichess support reads the Chessground board and orientation, seeds mid-game positions from the page's embedded JSON, and supports standard chess only; non-standard variants show a **Standard chess only** notice and keep the engine off.
- **5 arrow styles** — Classic, Thin, Bold, Dashed, Neon; proportional scaling, DPR-crisp canvas, drawn on the opponent's turn too.
- **Engine status row** — live state (`Idle` / `Starting` / `Searching` / `Ready` / `Error`), depth and `kN/s` in the hero under the eval bar; hover for backend, target depth, seldepth, nodes, time and hash. The popup shows a compact `Engine: State · dX/Y · kN/s` line too.
- **Session statistics** — collapsible **Session** card in **Play**: win%-based accuracy, average centipawn loss, mistakes, blunders and W / D / L. It counts only your moves (bottom side of the board) that had an engine evaluation before and after; persists across reloads for the same game URL and resets automatically on a new game / start position, or manually via **Reset**.
- **Automatic post-game analysis (autoразбор)** — the moment a game finishes, PocketFish opens the **Games** tab and runs a full engine pass over every ply: it counts **brilliant moves, great/best/book moves, inaccuracies, mistakes, blunders and checkmates**, computes accuracy **and average CPL for both sides**, detects the **opening name + ECO from the actual moves** (deepest match in the built-in opening tree), draws the evaluation graph and badges every move. A progress bar tracks the review and a **Re-analyze** button re-runs it on demand.
- **Game history & local review** — the **Games** tab automatically saves completed chess.com/Lichess games in this browser: result, detected opening (name/ECO), SAN move list, per-move accuracy/CPL/classification, the deep-review report, evaluation graph, summary tiles and generated PGN. Games can be opened for review and exported/imported as JSON; no account or server upload.
- **Авторазбор после партии (RU)** — после окончания игры PocketFish сам открывает вкладку **«Игры»** и анализирует каждый ход: считает **бриллианты, отличные/лучшие/книжные ходы, неточности, ошибки и зевки**, показывает точность и средний CPL **за обе стороны**, определяет **дебют и ECO по реальным ходам** (например, «Итальянская партия (C50)»), строит график оценки и подписывает каждый ход. Идёт индикатор прогресса, а кнопка **«Разобрать заново»** запускает анализ повторно.
- **Square highlights & move badges** — best / great / brilliant / mistake / blunder / checkmate markers.
- **Opening book + Auto openings** — single book arrow, zero engine requests while in book; Auto picks a suggested opening for White/Black.
- **14 play modes** with recommended rating ranges, engine strength, depth/time and play style (see table below).
- **Per-mode mistake rate** — every mode has its own default percentage; use the compact **Mistake rate** slider with −/+ buttons under the mode grid to tune the selected mode from 0% (engine best) to 100% (intentional weaker moves). Overrides are saved per mode.
- **Study focus** — Balanced, Tactics, Calculation, King Safety, Initiative, Endgame, Openings.
- **Auto-Move & Human mode** — natural timing, curved mouse path, drag-speed profiles.
- **Sound** — lightweight synthesized move / best / error cues generated with WebAudio (master **Sound** toggle and volume via profiles).
- **Stream Safe** (`Shift+S`) — instantly hides the panel, highlights and arrows.
- **20 themes + custom accent** — 14 dark (Coral, Deep Ocean, Midnight, Emerald, Violet, Ember, Mono, Aurora, Ruby, Onyx, Synthwave, Olive, Cobalt, Dusk) followed by 6 light (Frost, Paper, Sage, Sakura, Lavender, Sand), with **All / Dark / Light** filter chips in the panel, the popup and the UI preview, plus **profiles** (save/apply full setups), **collapsible categories**, and **EN / RU interface language**. All themes work in the panel, the popup and the UI preview.
- **Popup** with connection status, brief engine status, best move and theme picker.

---

## 🎚️ Modes & rating ranges / Режимы и диапазоны рейтинга

Rating ranges are recommended player-rating bands for each mode (approximate).

| Mode | Rating | Style | Skill / Depth / Time |
|---|---|---|---|
| **Rookie** | 100–400 | Weak & forgiving | 0 · d6 · 1 s |
| **Casual** | 400–650 | Relaxed learner | 3 · d8 · 1.5 s |
| **Club** | 650–900 | Practical & human | 9 · d12 · 2.5 s |
| **Blitz** | 900–1150 | Fast replies | 10 · d9 · 0.7 s |
| **Chaos** | 1150–1400 | Wild & varied | 13 · d14 · 3.5 s |
| **Tactician** | 1400–1650 | Sharp lines | 15 · d16 · 4 s |
| **Berserker** | 1650–1900 | Aggressive sacrifices | 16 · d17 · 5 s |
| **Gambiteer** | 1900–2100 | Traps & gambits | 20 · d18 · 5 s |
| **Defender** | 2100–2300 | Solid & safe | 18 · d20 · 6 s |
| **Stealth** | 2300–2500 | Human-like & quiet | 20 · d22 · 5 s |
| **Endgame** | 2500–2700 | Deep conversion | 20 · d24 · 12 s |
| **Expert** | 2700–2900 | Full-strength all-rounder | 20 · d26 · 10 s |
| **Master** | 2900–3050 | Deep calculation | 20 · d34 · 18 s |
| **Ultra** | 3050–3200 | Maximum engine power | 20 · d40 · 30 s |

---

## 📦 Install (unpacked) / Установка (распакованное расширение)

1. Download / clone this repository.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer mode** / **Режим разработчика**.
4. Click **Load unpacked** / **Загрузить распакованное** and select the folder containing `manifest.json`.
5. Open or refresh a game/analysis page on [chess.com](https://www.chess.com) or [Lichess](https://lichess.org).

After updating files, press **Update / Обновить** on the extension card and refresh the chess.com/Lichess tab.

---

## 🚀 Quick start / Быстрый старт

- The panel appears on supported chess.com and Lichess game/analysis pages. Drag the header to move it; double-click the header to reset position.
- **Analyze** (or press `A`) runs the engine; **Space** toggles Auto-analyze.
- The **Arrow** quick button shows/hides arrows; fine-tune count, alternatives and style in **Board**.
- Pick a **Mode** and **Focus** on the **Play** tab; choose theme, accent and language on the **Style** tab.
- Click any category header to collapse/expand it — the state is remembered.
- **Shift+S** toggles Stream Safe.

---

## 🌐 Language / Язык

Open **Style → Language** and choose **EN** or **RU**. The interface switches instantly and the choice is saved. The popup follows the same setting. Mode, theme and opening names stay in their original form.

---

## 🔊 Sounds / Звуки

All cues are synthesized in real time with the WebAudio API — there are no audio files. The master **Sound** quick button toggles them; volume is stored in settings/profiles.

---

## 🗂️ Project structure / Структура

```
manifest.json        Extension manifest (MV3)
content.js           Injected panel, board tracking, arrows, badges, modes, i18n
bridge.js            MAIN-world bridge to the chess.com page (Lichess reads Chessground/embedded JSON directly)
background.js        Service worker / offscreen engine hosting
engine-host.js       Stockfish session, depth/time/hash settings
engine/              Stockfish builds (lite + full NNUE WASM)
data/                Local data (e.g. witty positions)
popup.html / popup.js  Toolbar popup
icon.png             Extension icon
ui-preview/          Static HTML/CSS/JS design preview of the panel & popup
```

---

## 🔒 Privacy / Приватность

All analysis runs **locally in your browser** with the bundled Stockfish WASM engine. Settings are stored in `chrome.storage.local`. The extension only runs on supported `chess.com` and `lichess.org` pages and does not send your games or positions to any third-party server.

---

## ⚖️ Credits & legal / Авторы и права

- **Built and coded by Kirushash97** · **Names by Kirushash97**.
- Heavily inspired by **BadChess**.
- Chess engine: **Stockfish** (GPLv3); chess logic: **chess.js** (BSD-2-Clause).
- Not affiliated with or endorsed by chess.com or Lichess.

> Third-party components keep their original licenses and notices.

---

**Designed by AI**
