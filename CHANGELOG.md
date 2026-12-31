# Changelog

All notable changes to **PocketFish** are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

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
