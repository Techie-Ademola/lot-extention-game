# lot-games — Stealth Hunter (game overview)

**lot-games** is a VS Code / Cursor extension that runs a small **top-down action game** inside an editor webview (or in the browser via the local play server). The in-game mode is called **Stealth Hunter**.

---

## What you’re doing

You play as a **developer operative** on a **dark neon-floor** map with **brick walls** and **destructible crates** as cover. Your job is to **collect every “stack tag”** on the level — pill-shaped pickups labeled like real tech (**JS, TS, React, Vue, CSS, HTML, Node, Py**).

- **Win:** pick up **all 8 tags**.
- **Lose** if any of these happen:
  - **Integrity reaches 0** (multiple hostile hits; brief invulnerability after each hit).
  - A **boss** touches you (they chase you; bosses **drop in** from above before engaging).

There is **no instant game-over** just for stepping into a vision cone; cones show where enemies *can* see you, with **color shifts** for suspicious / alert states. Danger comes from **gunfire** and **boss contact**. **Heat** tints the screen edges as it climbs.

### Flow & meta (redesign layer)

- **Main menu → Briefing → Deploy.** **Esc** pauses (resume, restart, settings, main menu).
- **Difficulty** (Settings): **Rookie** (fewer / softer guards), **Agent** (default), **Phantom** (extra guard, faster bullets, reduced HUD hints on the tag panel).
- **Local leaderboard** (top runs), **achievements** (e.g. First Blood, Ghost, Full Stack), **career tags/heat** on the pilot profile card.
- **3D sprite sheets** are not bundled; see `ASSETS.md` for a drop-in path when you have exported atlases.

---

## Controls

| Input | Action |
|--------|--------|
| **WASD** or **arrow keys** | Move (smooth, momentum-based) |
| **Space** | Shoot (cooldown applies) |
| **Enter** | Deploy from briefing, or resume from pause |
| **Esc** | Pause / unpause (in-mission) |

---

## Combat and progression

- **You:** fire **yellow** rounds toward your facing direction (from last movement).
- **Enemies:** fire **orange** rounds when they have line of sight and cooldown allows.
- **Guards** patrol paths, have **vision wedges**, and take **damage** from your shots; at **0 HP** they stop fighting.
- **Heat** counts how many times **you** have fired. As heat rises, **sector bosses** spawn (large pursuers with health bars). More shooting tends to pull in **more** pressure — so there’s a tradeoff between clearing guards and raising heat.
- **Py tag:** collecting **Py** **upgrades your gun** to **Mk II** (faster fire rate, **twin parallel shots**, more damage per hit).

---

## Pilot profile and operatives

On **first launch**, the game asks for a **call sign** (2–20 characters). That creates a **local profile** stored in the browser/extension storage (`localStorage` key `lotGames_v1_profile`): **runs**, **wins**, and **created** timestamp.

Before each mission you choose one of **four operatives** (different **body / hood / accent / gun** colors):

- **Ember** — warm red / orange tones  
- **Azure** — cool blue tones  
- **Jade** — green / teal tones  
- **Violet** — purple tones  

Your call sign appears in the **HUD**; the briefing can show **career runs / wins**.

---

## Optional “multiplayer” (squad ghosts)

True **shared-world** multiplayer (one simulation, same guards for everyone) would need a **dedicated game server**. What’s included instead is **optional presence sync**:

1. Run **`npm run mp-relay`** (WebSocket relay, default **port 8765**).
2. In the briefing, open **Online squad**, set the relay URL and a **shared room code**, then **Connect**.
3. Other players in the same room appear as **dashed “ghost” operatives** with names; positions and cosmetic shot flashes sync.

**Important:** each client still runs **its own guards, bosses, and tags**. Ghosts are for **seeing friends**, not a single shared level.

---

## How to play it

| Where | How |
|--------|-----|
| **Editor** | Install the extension → command **Start lot-games** (or sidebar) → webview opens. |
| **Browser (dev)** | From the repo: `npm install` → `npm run play` → open the printed `http://127.0.0.1:…/play.html`. |
| **Relay (optional)** | Second terminal: `npm run mp-relay` → connect from the briefing UI. |

---

## Tech stack (high level)

- **Canvas 2D** game loop in `webview/game.js`
- **HTML/CSS** shell in `webview/index.html`, `webview/style.css`
- Extension host loads the webview from `src/extension.ts`
- **Multiplayer relay:** `scripts/mp-relay.mjs` (uses the **`ws`** package)

---

## Summary one-liner

**lot-games / Stealth Hunter** is a **desk-break stealth shooter**: collect **dev stack tags**, **shoot** patroling guards and **bosses**, **dodge return fire**, manage **heat**, grab **Py** to **upgrade**, with a **local pilot profile**, **four skins**, and **optional relay-based squad ghosts** for developers playing side by side.
