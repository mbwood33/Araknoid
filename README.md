# Araknoid (Phaser 3 + TypeScript)

Araknoid is a modern Arkanoid-style brick breaker built with Phaser 3, TypeScript, and Vite. It focuses on snappy paddle control, predictable reflections with controllable "english", and a clean, scalable virtual resolution (640×360).

## Features

- Phaser 3 + TypeScript + Vite dev workflow
- Letterboxed scaling to any window size (virtual 640×360)
- Paddle + ball with controllable spin and speed clamping
- Bricks grid with collision and level advance on clear
- Minimal HUD: score, lives, level
- Procedurally generated placeholder art (no external assets required yet)

## Prerequisites

- Node.js 18+ (npm is included with Node)
- Git (optional, for cloning/pushing to GitHub)

You do not need to install Vite globally; it’s included as a dev dependency and run via npm scripts.

### Install Node.js and npm

Pick one option below; npm comes with Node.

- Windows (winget):
  - `winget install OpenJS.NodeJS.LTS`
- Windows (Chocolatey):
  - `choco install nodejs-lts`
- macOS (Homebrew):
  - `brew install node`
- Any OS (nvm recommended):
  - Install nvm, then install Node LTS:
    - `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash`
    - restart your shell, then `nvm install --lts`

Verify:

- `node -v` should be 18.x or newer
- `npm -v` should print a version

## Getting Started

Clone and install dependencies:

```bash
# clone your repo (example)
git clone https://github.com/<you>/araknoid.git
cd araknoid

# install deps
npm install
```

Run the dev server:

```bash
npm run dev
```

- Opens on `http://localhost:5173` by default.
- The game auto-scales to your window.

Build for production and preview:

```bash
npm run build
npm run preview  # serves dist/ on port 4173
```

## Gameplay

- Move: `A`/`D` or Left/Right Arrow keys
- Mouse: move pointer to steer paddle (with smoothing)
- Launch ball: `Space`
- Lose a life if the ball falls below the screen
- Clear all bricks to advance to the next level
- HUD shows score, lives, current level

## Project Structure

```
src/
  core/
    config.ts        # virtual resolution, physics, paddle config
  scenes/
    BootScene.ts     # boot → Preload
    PreloadScene.ts  # procedural textures, then → Play
    PlayScene.ts     # gameplay loop: paddle/ball/bricks/HUD
index.html           # app shell, mounts Phaser canvas
package.json         # scripts: dev, build, preview
vite.config.ts       # Vite build/dev settings
```

Key files for quick navigation:

- `src/main.ts` – game entry and scaling config
- `src/core/config.ts` – gameplay constants (virtual size, speeds)
- `src/scenes/PlayScene.ts` – paddle, ball, collisions, bricks, HUD

## Scripts

- `npm run dev` – start Vite dev server
- `npm run build` – build to `dist/`
- `npm run preview` – preview the production build

## Development Notes

- The high-level plan lives in `000 Araknoid development plan.txt`.
- Textures are generated at runtime in `PreloadScene` to avoid asset setup.
- Paddle reflection "english" and speed control live in `PlayScene`.

## Releasing and Pushing to GitHub

Typical workflow:

```bash
git add -A
git commit -m "feat: initial playable prototype"
git push origin main

# optional version tag matching CHANGELOG
git tag v0.0.1
git push origin v0.0.1
```

For subsequent changes, increment the version in `CHANGELOG.md` (e.g., `v0.0.2`), commit, and push a matching tag if desired.

## Changelog

See `CHANGELOG.md` for versions and changes per prompt.

## License

No license yet specified. If you plan to open source, consider adding an MIT license.

