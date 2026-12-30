# Changelog

All notable changes to **PocketFish** are documented here.
Format loosely follows [Keep a Changelog](https://keepachangelog.com/).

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
