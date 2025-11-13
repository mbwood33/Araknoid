# Changelog

All notable changes to this project are documented here. Version numbers reflect progress per prompt.

## v0.0.2 – README and Changelog

Date: 2025-11-12

- Added `README.md` with setup (Node/npm install paths, Vite usage), gameplay, project structure, and release instructions.
- Added `CHANGELOG.md` with versioned entries per prompt.

## v0.0.1 – Initial Playable Prototype

Date: 2025-11-12

- Project scaffold with Phaser 3 + TypeScript + Vite (`package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`).
- Game bootstrapping and scaling (`src/main.ts`).
- Scenes: `BootScene`, `PreloadScene` (procedural textures), `PlayScene`.
- Paddle + ball with controllable reflection (“english”), speed clamp, and shallow-angle nudge.
- Bricks grid and collision, level advance on clear.
- HUD with score, lives, level.

