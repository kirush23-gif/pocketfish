# Changelog

All notable changes to **PocketFish** are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

## [4.5.0] — 2027-01-02

### Added
- **Automatic post-game deep review (autoразбор партии)**: when a game ends (checkmate, draw or resignation detected), PocketFish now opens the Games tab and runs a full sequential engine pass over **every ply** — no manual click needed. A live progress bar (`x/y moves`) is shown while the review runs and the result is saved into the local game record.
- **Complete move-quality report** for every game: counts of **Brilliant moves**, **Great moves**, **Best**, **Excellent/Good**, **Book**, **Inaccuracies**, **Mistakes**, **Blunders** and **Checkmates**, with a coloured badge + tooltip on every move in the move list.
- **Accuracy for both sides**: the review header shows your accuracy and the opponent's accuracy, plus average CPL for both sides; your moves keep the classic accuracy/CPL stats.
- **Move-derived opening detection**: the opening is now identified from the actual played moves against the built-in opening tree (deepest matching line) and shown as **Name (ECO)** in the card and detail header (e.g. *Italian Game (C50)*), including the number of book plies. Legacy records are upgraded automatically when re-analysed.
- **Re-analyze button** in every saved game detail: re-runs the deep engine pass on demand (also repairs/upgrades older records).
- Dedicated fixed-strength `review` engine mode (depth 12, ~0.65 s per position) so the post-game pass is fast and never touches live-analysis state, arrows or the current position.
- New RU translations for every review label, chip, tooltip, progress state and action.

### Changed
- Games cards now show an **ECO chip**, a **Brilliant** count and a compact `done/total` progress pill while a review is running.
- Game detail layout: accuracy hero (you vs opponent), a 10-chip move-quality breakdown, expanded six-cell stats grid, evaluation graph, badged move list and a actions row (Re-analyze + Open original).
- Review move records now store the full before/after FEN, making re-analysis robust for custom/from-position games.
- Opening detection is SAN-sequence and UCI aware (castling/disambiguation safe) instead of prefix string matching.

### Tests
- New **v4.6 auto-review suite** (27 checks): scripted 6-ply Italian game verifying automatic review completion, 12-position sequential analysis, Italian/C50 detection, brilliant/book/blunder/inaccuracy counts, both-side accuracy/CPL, per-move badge order/tooltips, progress/done banners and list-card ECO/count rendering.
- History v4.3 suite expanded to 28 checks covering auto-open, stored FENs, review completion and the new detail sections.
- RU suite updated (54 + 51 checks) for the new accuracy hero, 10 quality chips, expanded stats labels and RU/EN/RU snapshot stability.

## [4.4.1] — 2027-01-02

### Changed
- **Theme order is now grouped by tone**: all 14 dark themes come first (Coral, Deep Ocean, Midnight, Emerald, Violet, Ember, Mono, Aurora, Ruby, Onyx, Synthwave, Olive, Cobalt, Dusk), followed by all 6 light themes (Frost, Paper, Sage, Sakura, Lavender, Sand) — no more dark → light → dark jumps. Applied consistently to the panel Style tab, the extension popup, the UI preview and the popup swatches.
- **Theme type filter chips**: compact **All / Dark / Light** pills in the panel Style tab (Все / Тёмные / Светлые in RU), the extension popup and the UI preview. Filtering only hides themes of the other tone; the selected theme, accent and prediction arrow stay unchanged.

### Tests
- Themes/Prediction suite now verifies dark-first ordering, the All/Dark/Light filter in panel and popup (14 dark / 6 light), RU filter labels, and preview filter markup.

## [4.4.0] — 2027-01-02

### Added
- **8 new themes, 20 total** (14 dark + 6 light):
  - **Sakura** — light blush pink with a deep rose accent.
  - **Lavender** — light lilac with a violet accent.
  - **Sand** — warm light desert palette with an amber-brown accent.
  - **Onyx** — near-black with a gold accent.
  - **Synthwave** — dark indigo with hot pink and cyan accents.
  - **Olive** — dark olive with a soft lime accent.
  - **Cobalt** — royal blue with a periwinkle accent.
  - **Dusk** — dark plum with a sunset-orange accent.
- Every new theme has a full palette (panel, popup, UI preview), a theme card and preview pill, a popup swatch, and EN/RU names: **Сакура**, **Лаванда**, **Песок**, **Оникс**, **Синтвейв**, **Олива**, **Кобальт**, **Сумерки**.
- Popup theme picker now uses a compact 10×2 grid so all 20 swatches stay inside the 320 px popup; the dashed prediction arrow automatically follows every new accent (and custom accent).

### Changed
- **Hero move typography rolled back to the original look**: `.move-num` again uses the compact first-version rule `font-size:52px; font-weight:800; letter-spacing:-2px; color:var(--accent); line-height:1; min-height:56px` — no padding, no extra line-height, no gradient/clip. The move sits flush left in the hero and stays in the active theme accent; tight `line-height:1` may crop descenders, as in the early versions.

### Tests
- Themes/Prediction suite expanded to check 20 theme cards, all 8 new themes (selection, persistence, accent variable, hero accent, legend dash, dashed prediction arrow), the rolled-back 52 px flush-left hero typography, preview coverage, RU names, and 20 popup swatches in two rows. Popup checks every one of the 20 theme swatches and its CSS accent.

## [4.3.1] — 2027-01-02

### Added
- **Two new themes**: **Ruby** (dark wine with rose-red accent) and **Sage** (light botanical green). Both are available in the panel Style tab, the extension popup and the UI preview, with EN/RU names (**Рубин**, **Шалфей**).

### Fixed
- **Prediction/hint color now stays in the active theme** instead of turning cyan after the first move. The dashed opponent prediction arrow, hero move gradient, and legend dash all use the theme accent (and respect a custom accent). On the opponent's turn the hero suggestion and single dashed prediction arrow remain in the same theme color as on the player's turn; the dashed line still distinguishes a prediction.
- Updated prediction tooltip/action strings in EN and RU to describe the theme-colored dashed arrow instead of a cyan one.

### Tests
- New Themes/Prediction suite: 12 theme cards, Ruby/Sage selection and persistence, accent-driven dashed prediction arrow on both turns, hero/legend color, custom accent + reset, RU theme names, and popup theme coverage.
- Lichess/Chessground suite updated to expect the theme-accent dashed prediction arrow on both turns.

## [4.3.0] — 2027-01-01

### Added
- **Game history and local review library** in a new **Games** tab: completed chess.com/Lichess games are saved automatically to `chrome.storage.local` (up to 100 games).
- Each saved game includes site/game ID, URL, dates, player color, result, opening label, SAN/UCI moves, generated PGN, summary (accuracy, average CPL, mistakes, blunders, move counts) and per-move engine data.
- Review detail view with summary tiles, evaluation graph, classified move list and a link back to the original game.
- JSON **Export / Import** for moving the local library between browser profiles; **Clear** removes all saved games.
- **Per-mode mistake rate**: every one of the 14 modes has its own default error percentage. A compact **Mistake rate** slider with −/+ buttons appears under the mode grid, adjusts the selected mode from **0% to 100%**, persists per mode, and intentionally selects a weaker engine line or legal non-best move when triggered.
- EN/RU translations for the new Games tab, history actions and mistake-rate control.

### Changed
- Move finalization now updates both the live Session card and the persistent game-review record from the same engine evaluation.
- Every observed single move is stored in the current game record; moves with engine evaluations also receive CPL, win%-based accuracy and a classification.
- The old hidden Rookie/Casual `weakChance` path was replaced by the explicit per-mode mistake-rate layer so the slider is the single source of truth for intentional weaker moves.
- The tab bar now uses five compact equal-width columns with shorter Russian labels; the scroll area reserves a stable scrollbar gutter.
- Panel text updates now go through the translation-aware setter and the Continuation plan list is rebuilt only when its content changes, removing the RU flicker/layout jump caused by repeated English rewrites and re-translation.

### Fixed
- **Hero move typography** (`#best` / `.move-num`) restored to the v4.1.0 metrics: `margin:4px 0 2px`, `padding:4px 12px 10px 16px`, `line-height:1.12`, and the `box-decoration-break: clone` rules removed. The cyan move color for the opponent's turn (`linear-gradient(100deg,#4dd0e1,#26c6da)`) and the 58 px move font size are kept.

### Tests
- New headless Game History suite: game identity, move recording, evaluation finalization, result/PGN/summary, list/detail rendering, graph and back navigation — **17/17 checks**.
- New Mistake-rate suite: mode defaults, per-mode slider persistence, forced weaker-line selection, note, mode switching and 0% bypass — **16/16 checks**.
- Existing v4.1 feature suite **51/51** and Lichess/Chessground suite **55/55** remain green.

## [4.2.1] — 2026-12-31

### Fixed
- **Real Lichess/Chessground board parsing**: current Chessground renders `<piece class="white pawn">` without a `square-*` class and positions pieces with `transform: translate(xpx, ypx)`. PocketFish now derives the square from that transform and board orientation, fixing the live bullet/game page state `Unreadable or moving pieces`.
- Board-status diagnostics now include the number of parsed pieces when a Chessground/chess.com board is temporarily unreadable.

### Tests
- Lichess mock board now mirrors the real Chessground DOM (transform-positioned pieces, no piece-level square classes).

## [4.2.0] — 2026-12-31

### Added
- **Lichess support (MVP)**: content script and engine allowlist for `lichess.org` / `www.lichess.org`; live game routes (`/play`, `/game/<id>`, root game URLs) and `/analysis`.
- **Chessground board adapter**: reads `<piece class="white pawn square-a2">` pieces, `square-a2` coordinates and `.cg-wrap.orientation-black`; mid-game/reload positions are seeded from Lichess's embedded `application/json` page data and URL FEN when available.
- **Variant guard**: non-standard Lichess variants (Chess960, Crazyhouse, Atomic, Horde, King of the Hill, Three-Check, Racing Kings, etc.) show a **Standard chess only** notice and do not start engine analysis.
- Lichess mock-board test suite covering standard analysis, flipped live play, variant blocking and RU notice output.

### Changed
- **Predicted-reply semantics reworked**: on your turn the dashed cyan arrow previews the opponent's reply from `PV[1]` together with your main/alternative arrows; on the opponent's turn the board shows **one** cyan dashed prediction of their move (raw rank-1 `PV[0]`), with no Alt 2/3 arrows and no `PV[1]` arrow predicting your next move.
- The hero/popup now use prediction semantics on the opponent's turn: the big move and score follow the predicted opponent line, the hero move turns cyan, and the action text says it is a prediction rather than an instruction to move the opponent's piece.
- UI/README/popup wording is now neutral across **chess.com / Lichess**.

### Fixed
- Hero move typography (`Qg4`, `g`, `Q`, etc.) no longer clips descenders/tails: increased line-height and bottom padding with `box-decoration-break: clone`.

### Notes
- Engine: **Stockfish** (GPLv3); chess logic: **chess.js** (BSD-2-Clause). Third-party notices are retained in the source bundles.

## [4.1.0] — 2026-12-31

### Added
- **Engine status** row in the hero under the eval bar: live phase (`Idle` / `Starting` / `Searching` / `Ready` / `Error`), current/target depth and `kN/s`; the tooltip adds backend, target depth, seldepth, nodes, time and hash. The popup shows a compact `Engine: State · dX/Y · kN/s` line, translated in RU.
- **Predicted opponent reply arrow**: dashed cyan arrow (`#4dd0e1`) drawn from a valid `PV[1]`, on by default, with its own **Reply** toggle in **Board**. It is independent of the 1/2/3 arrow count and alternatives, appears in profiles/overlay presets and in the legend, and hides with the master Arrow toggle or Stream Safe.
- **Session statistics** card (collapsible **Session** category in **Play**): win%-based accuracy, average centipawn loss, mistakes, blunders and W / D / L. Player moves are the bottom side of the board; moves without a prior engine evaluation are excluded. Persists across reloads for the same game URL; resets automatically on a new game / start position and via **Reset**. Results are read from the site DOM and board state (checkmate / stalemate / draws).
- Full EN / RU translations for all new labels, hints, engine states and popup detail lines.

### Changed
- Hero layout keeps the 58 px move typography and now hosts the engine status row beneath the eval bar.
- Opening book / game-over / error states keep the engine status row in sync (`Ready` with no depth while in book, `Error` on engine failure, recovery on the next search).

### Notes
- Engine: **Stockfish** (GPLv3); chess logic: **chess.js** (BSD-2-Clause). Third-party notices are retained in the source bundles.

## [4.0.0] — 2026-12-30

First versioned public snapshot (previous 3.x iterations were squashed into the initial import).

### Added
- **14 play modes** with recommended rating ranges (100–3200), from Rookie to **Ultra** (max engine power: full NNUE, depth 40, 30 s, 128 MB hash).
- **EN / RU interface language** switch in **Style → Language**; applies instantly and is persisted; popup follows the same setting.
- **Collapsible categories** across all tabs, with chevron, keyboard support and remembered state.
- **Three-arrow system**: main move in the accent colour plus up to two ranked alternatives, 1/2/3 count selector, Show-alternatives toggle, and Classic / Thin / Bold / Dashed / Neon styles.
- **Custom accent colour**, **10 themes**, and **profiles** that save/restore the full setup.
- **Stream Safe** mode (`Shift+S`) that hides panel, highlights and arrows.
- **`ui-preview/`** static design preview of the panel and popup.
- **CHANGELOG** and **`.gitattributes`** for binary engine/media assets.

### Changed
- Hero move typography: larger `58 px` face with extra line-height and padding so descenders/tails are never clipped.
- Arrow canvas is DPR-aware, scale-proportional and signature-cached (no redundant redraws).
- Opening book shows a single arrow and starts no engine requests while in book.

### Removed
- Bundled third-party **voice/meme WAV clips** and the clip player; all sound cues are now synthesized in real time with WebAudio (move / best / error).

### Notes
- Engine: **Stockfish** (GPLv3); chess logic: **chess.js** (BSD-2-Clause). Third-party notices are retained in the source bundles.
