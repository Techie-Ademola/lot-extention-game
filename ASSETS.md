# Stealth Hunter — art & audio assets

The game currently uses **procedural Canvas 2D** drawings for operatives, guards, and the boss. The redesign spec calls for **exported 3D cartoon sprite sheets** (idle / walk / shoot / hit / victory / death, four directions for walk).

## Operative portraits (briefing carousel)

- **Source folder:** `webview/assets/operatives/image/` — PNG cutouts (transparent). **Do not remove or rename** files referenced in `CHARACTERS[].portraitFile` inside `game.js`.
- **Eight operatives** (Ember, Azure, Jade, Violet, Surge, Onyx, Kaiser, Arc) each map to **one** of those PNGs. VS Code resolves URLs via `{{OPERATIVES_ROOT_URI}}` → `window.__operativeImagesRoot` (folder `assets/operatives`). Browser play uses `assets/operatives/<portraitFile>` relative to the page.
- To swap art: replace a PNG in `image/` **keeping the same filename**, or add a new file and update the matching `portraitFile` path in `game.js`.

## Where to put files

Create:

- `webview/assets/sprites/operatives/` — one folder per operative (`ember`, `azure`, `jade`, `violet`) with JSON atlas + PNG sheets.
- `webview/assets/sprites/guards/` — guard variants.
- `webview/assets/sprites/boss/` — boss sheet.

## Wiring in code

`game.js` can load atlases in `finishBoot()` (or a small `assets.js`) and branch `drawPlayer` / `drawGuardBody` / `drawBoss` to blit frames when `Image` objects are ready; until then, the procedural renderer remains the fallback.

## Trademarks

Use your own icons or licensed marks for tech tags in UI; short text labels (JS, TS, React, etc.) in-game are decorative references only.

## Audio

Replace Web Audio beeps with `Audio` elements or a small howler-style loader pointing at `webview/assets/audio/` (BGM loop + SFX pack). Respect the Settings mute / SFX slider.
