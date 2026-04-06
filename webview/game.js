/**
 * lot-games — Stealth Hunter: profile, skins, hostile fire, optional multiplayer relay.
 */

(function () {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const heatEl = document.getElementById("heat-val");
  const gunEl = document.getElementById("gun-tier");
  const overlay = document.getElementById("overlay");
  const overlayTitle = document.getElementById("overlay-title");
  const overlayReason = document.getElementById("overlay-reason");
  const finalLine = document.getElementById("final-line");
  const finalScoreEl = document.getElementById("final-score");
  const btnRestart = document.getElementById("btn-restart");
  const btnEndMenu = document.getElementById("btn-end-menu");
  const btnLeaderboard = document.getElementById("btn-leaderboard");
  const startModal = document.getElementById("start-modal");
  const btnStartGame = document.getElementById("btn-start-game");
  const deploySplashModal = document.getElementById("deploy-splash-modal");
  const deploySplashImg = document.getElementById("deploy-splash-img");
  const deploySplashName = document.getElementById("deploy-splash-name");
  const deploySplashRole = document.getElementById("deploy-splash-role");
  const deploySplashPortraitWrap = document.getElementById("deploy-splash-portrait-wrap");
  const btnDeploySplashEnter = document.getElementById("btn-deploy-splash-enter");
  const btnDeploySplashBack = document.getElementById("btn-deploy-splash-back");
  const btnBriefingBack = document.getElementById("btn-briefing-back");
  const profileModal = document.getElementById("profile-modal");
  const pilotNameInput = document.getElementById("pilot-name-input");
  const btnSaveProfile = document.getElementById("btn-save-profile");
  const pilotChip = document.getElementById("pilot-chip");
  const operShowcaseCanvas = document.getElementById("oper-showcase-canvas");
  const operShowcaseCtx = operShowcaseCanvas && operShowcaseCanvas.getContext ? operShowcaseCanvas.getContext("2d") : null;
  const btnOperPrev = document.getElementById("btn-oper-prev");
  const btnOperNext = document.getElementById("btn-oper-next");
  const operShowcaseName = document.getElementById("oper-showcase-name");
  const operShowcaseLore = document.getElementById("oper-showcase-lore");
  const operShowcaseStats = document.getElementById("oper-showcase-stats");
  const operCarouselGlow = document.getElementById("oper-carousel-glow");
  const operCarouselDots = document.getElementById("oper-carousel-dots");
  const mpUrlInput = document.getElementById("mp-url");
  const mpRoomInput = document.getElementById("mp-room");
  const btnMpConnect = document.getElementById("btn-mp-connect");
  const btnMpDisconnect = document.getElementById("btn-mp-disconnect");
  const mpStatus = document.getElementById("mp-status");
  const mpLobbyModal = document.getElementById("mp-lobby-modal");
  const mpUrlLobby = document.getElementById("mp-url-lobby");
  const mpRoomLobby = document.getElementById("mp-room-lobby");
  const btnMpConnectLobby = document.getElementById("btn-mp-connect-lobby");
  const btnMpDisconnectLobby = document.getElementById("btn-mp-disconnect-lobby");
  const mpStatusLobby = document.getElementById("mp-status-lobby");
  const btnMpLobbyClose = document.getElementById("btn-mp-lobby-close");
  const mpLobbyCloudPanel = document.getElementById("mp-lobby-cloud-panel");
  const mpLobbyCloudHint = document.getElementById("mp-lobby-cloud-hint");
  const mpLobbyCloudList = document.getElementById("mp-lobby-cloud-list");
  const mpLobbyCloudStatus = document.getElementById("mp-lobby-cloud-status");
  const btnMpLobbyRefreshCloud = document.getElementById("btn-mp-lobby-refresh-cloud");
  const btnMpCreateCloudLobby = document.getElementById("btn-mp-create-cloud-lobby");
  const btnMpStopCloudLobby = document.getElementById("btn-mp-stop-cloud-lobby");
  const mpDuelPanel = document.getElementById("mp-duel-panel");
  const btnMpDuelCreate = document.getElementById("btn-mp-duel-create");
  const mpDuelList = document.getElementById("mp-duel-list");
  const mpDuelStatus = document.getElementById("mp-duel-status");
  const mpDuelWaiting = document.getElementById("mp-duel-waiting");
  const mpDuelHistory = document.getElementById("mp-duel-history");
  const mpDuelListLoading = document.getElementById("mp-duel-list-loading");
  const mpDuelEmpty = document.getElementById("mp-duel-empty");
  const mpPaywallPanel = document.getElementById("mp-paywall-panel");
  const mpPaywallPending = document.getElementById("mp-paywall-pending");
  const mpPaywallAmount = document.getElementById("mp-paywall-amount");
  const mpPaywallNote = document.getElementById("mp-paywall-note");
  const mpPaywallReceipt = document.getElementById("mp-paywall-receipt");
  const mpPaywallMsg = document.getElementById("mp-paywall-msg");
  const btnMpPaywallSubmit = document.getElementById("btn-mp-paywall-submit");
  const mpPaywallSetup = document.getElementById("mp-paywall-setup");
  const mpLobbyLead = document.getElementById("mp-lobby-lead");
  const tagDeckGrid = document.getElementById("tag-deck-grid");
  const tagDeckCountEl = document.getElementById("tag-deck-count");
  const tagDeckPanel = document.querySelector(".tag-deck-panel");
  const loadingScreen = document.getElementById("loading-screen");
  const loadingBarFill = document.getElementById("loading-bar-fill");
  const mainMenu = document.getElementById("main-menu");
  const gameShell = document.getElementById("game-shell");
  const pageRoot = document.getElementById("page-root");
  const btnMenuPlay = document.getElementById("btn-menu-play");
  const btnMenuProfile = document.getElementById("btn-menu-profile");
  const btnMenuSquad = document.getElementById("btn-menu-squad");
  const btnMenuSettings = document.getElementById("btn-menu-settings");
  const btnMenuCredits = document.getElementById("btn-menu-credits");
  const btnMenuMultiplayer = document.getElementById("btn-menu-multiplayer");
  const ingameHud = document.getElementById("ingame-hud");
  const ingameHudFoot = document.getElementById("ingame-hud-foot");

  function setIngameHudChromeHidden(hidden) {
    ingameHud?.classList.toggle("hidden", hidden);
    ingameHudFoot?.classList.toggle("hidden", hidden);
    const a = hidden ? "true" : "false";
    ingameHud?.setAttribute("aria-hidden", a);
    ingameHudFoot?.setAttribute("aria-hidden", a);
  }
  const hudPortrait = document.getElementById("hud-portrait");
  const hudCallsign = document.getElementById("hud-callsign");
  const hudHpFill = document.getElementById("hud-hp-fill");
  const hudTagsRow = document.getElementById("hud-tags-row");
  const hudTagsCount = document.getElementById("hud-tags-count");
  const hudHeatFill = document.getElementById("hud-heat-fill");
  const hudHeatNum = document.getElementById("hud-heat-num");
  const hudCooldownRing = document.getElementById("hud-cooldown-ring");
  const hudGunLabel = document.getElementById("hud-gun-label");
  const heatVignette = document.getElementById("heat-vignette");
  const minimapEl = document.getElementById("minimap");
  const minimapCtx = minimapEl && minimapEl.getContext ? minimapEl.getContext("2d") : null;
  const pauseModal = document.getElementById("pause-modal");
  const ideWorkModal = document.getElementById("ide-work-modal");
  const btnIdeWorkResume = document.getElementById("btn-ide-work-resume");
  const btnIdeWorkQuit = document.getElementById("btn-ide-work-quit");
  const btnPauseResume = document.getElementById("btn-pause-resume");
  const btnPauseRestart = document.getElementById("btn-pause-restart");
  const btnPauseSettings = document.getElementById("btn-pause-settings");
  const btnPauseMenu = document.getElementById("btn-pause-menu");
  const settingsModal = document.getElementById("settings-modal");
  const settingDifficulty = document.getElementById("setting-difficulty");
  const settingSfx = document.getElementById("setting-sfx");
  const settingMute = document.getElementById("setting-mute");
  const settingMusic = document.getElementById("setting-music");
  const btnSettingsClose = document.getElementById("btn-settings-close");
  const profileViewModal = document.getElementById("profile-view-modal");
  const profileViewBody = document.getElementById("profile-view-body");
  const btnProfileViewClose = document.getElementById("btn-profile-view-close");
  const squadModal = document.getElementById("squad-modal");
  const btnSquadClose = document.getElementById("btn-squad-close");
  const creditsModal = document.getElementById("credits-modal");
  const btnCreditsClose = document.getElementById("btn-credits-close");
  const leaderboardModal = document.getElementById("leaderboard-modal");
  const leaderboardList = document.getElementById("leaderboard-list");
  const btnLeaderboardClose = document.getElementById("btn-leaderboard-close");
  const achievementToast = document.getElementById("achievement-toast");
  const missionStamp = document.getElementById("mission-stamp");
  const confettiCanvas = document.getElementById("confetti-canvas");
  const portraitCtx = hudPortrait && hudPortrait.getContext ? hudPortrait.getContext("2d") : null;
  const app = document.getElementById("app");

  /** PostMessage bridge when the game runs inside the VS Code webview panel. */
  let vscodeWebviewApi = null;
  try {
    if (typeof acquireVsCodeApi === "function") {
      vscodeWebviewApi = acquireVsCodeApi();
    }
  } catch {
    vscodeWebviewApi = null;
  }

  function postToExtension(payload) {
    if (vscodeWebviewApi) {
      vscodeWebviewApi.postMessage(payload);
    }
  }

  const cloudCfg =
    typeof window !== "undefined" && window.__LOTGAMES_SUPABASE__
      ? window.__LOTGAMES_SUPABASE__
      : { url: "", anonKey: "", multiplayerRelayUrl: "" };
  const installClientId =
    typeof window !== "undefined" && window.__LOTGAMES_INSTALL_ID__ !== undefined && window.__LOTGAMES_INSTALL_ID__ !== null
      ? String(window.__LOTGAMES_INSTALL_ID__)
      : "browser";

  let mpCloudPollTimer = null;
  let mpBattleLobbyPollTimer = null;
  let mpCloudHeartbeatTimer = null;
  /** @type {{ id: string, secret: string } | null} */
  let mpHostedLobby = null;

  const DUEL_MAX_HP = 18;
  let duelMode = false;
  let duelIsHost = false;
  /** @type {{ id: string, secret: string } | null} */
  let duelBattleMeta = null;
  let duelPendingStart = false;
  let duelOpponentHpDisplay = DUEL_MAX_HP;
  let duelBattleHeartbeatTimer = null;
  let duelEndLock = false;
  /** @type {number} Host's chosen duel map index (0–2); sent in duel_start. */
  let duelSelectedBattlefield = 0;
  /** @type {number} Active duel layout during play. */
  let duelActiveBattlefield = 0;

  let mpEntitlementUnlocked = false;
  let mpEntitlementPending = false;

  let suppressCloudPush = false;
  let pilotCloudPushTimer = null;

  const VIEW_W = canvas.width;
  const VIEW_H = canvas.height;

  const PLAYER_R = 10;
  const PLAYER_MAX_SPEED = 168;
  const VEL_SMOOTH = 14;
  const FRICTION_OFF = 9;
  const PICKUP_R = 11;
  const GUARD_R = 11;
  const BULLET_R = 3;
  const BOSS_BASE_R = 22;

  /** @type {{ label: string, bg: string, fg: string, gunUpgrade?: boolean }[]} */
  const TECH_PICKUPS = [
    { label: "JS", bg: "#f7df1e", fg: "#1a1a1a" },
    { label: "TS", bg: "#3178c6", fg: "#ffffff" },
    { label: "React", bg: "#20232a", fg: "#61dafb" },
    { label: "Vue", bg: "#35495e", fg: "#42b883" },
    { label: "CSS", bg: "#264de4", fg: "#ffffff" },
    { label: "HTML", bg: "#e34f26", fg: "#ffffff" },
    { label: "Node", bg: "#303030", fg: "#3c873a" },
    { label: "Py", bg: "#3776ab", fg: "#ffd43b", gunUpgrade: true },
  ];

  const PROFILE_KEY = "lotGames_v1_profile";
  const SETTINGS_KEY = "lotGames_v1_settings";
  const LEADER_KEY = "lotGames_v1_leaderboard";
  const ACH_KEY = "lotGames_v1_achievements";
  /** Local-only multiplayer unlock (receipt stored in browser; no cloud). */
  const MP_LOCAL_UNLOCK_KEY = "lotGames_v1_mp_local";

  /**
   * @type {{
   *   id: string,
   *   name: string,
   *   body: string,
   *   hood: string,
   *   accent: string,
   *   gun: string,
   *   note: string,
   *   lore: string,
   *   statSpeed: number,
   *   statFire: number,
   *   statStealth: number,
   *   portraitFile: string,
   * }[]}
   */
  const CHARACTERS = [
    {
      id: "f2og4",
      name: "Junior",
      body: "#2a2438",
      hood: "#14101c",
      accent: "#ff6b9d",
      gun: "#3a3048",
      note: "Fresh deploy",
      lore: "New blood on the roster — ships first, asks questions in retro.",
      statSpeed: 0.84,
      statFire: 0.8,
      statStealth: 0.7,
      portraitFile: "image/F2Og4-removebg-preview (1).png",
    },
    {
      id: "jlna",
      name: "Ademola",
      body: "#1e3040",
      hood: "#0e1820",
      accent: "#5cf0ff",
      gun: "#2a4050",
      note: "Live wire",
      lore: "Static in the headset and caffeine in the veins — always online.",
      statSpeed: 0.9,
      statFire: 0.72,
      statStealth: 0.66,
      portraitFile: "image/jLN8a-removebg-preview.png",
    },
    {
      id: "dpoxy",
      name: "Oladele John",
      body: "#283228",
      hood: "#121a12",
      accent: "#9bff70",
      gun: "#343f34",
      note: "Edge runner",
      lore: "Routes traffic like a boss — nothing hits origin twice.",
      statSpeed: 0.76,
      statFire: 0.74,
      statStealth: 0.88,
      portraitFile: "image/Dpoxy-removebg-preview.png",
    },
    {
      id: "d6pex",
      name: "Lot Daniel",
      body: "#302828",
      hood: "#181010",
      accent: "#ffb84d",
      gun: "#403030",
      note: "Grid breaker",
      lore: "Six sides to every problem — finds the one that compiles.",
      statSpeed: 0.82,
      statFire: 0.88,
      statStealth: 0.6,
      portraitFile: "image/D6p7W-removebg-preview.png",
    },
    {
      id: "ember",
      name: "Ember",
      body: "#5c2828",
      hood: "#2a1010",
      accent: "#ff8f6b",
      gun: "#4a3535",
      note: "Fiery build engineer",
      lore: "Ships hotfixes before the coffee cools. Hoodie always up when CI is red.",
      statSpeed: 0.85,
      statFire: 0.95,
      statStealth: 0.55,
      portraitFile: "image/9d85d55873bd0aa4173025971836ca37-removebg-preview.png",
    },
    {
      id: "azure",
      name: "Azure",
      body: "#1a3a5c",
      hood: "#0c1f33",
      accent: "#5ec8ff",
      gun: "#2c4a62",
      note: "Cool-headed systems dev",
      lore: "Traces latency like meditation. Sneakers quiet on every floor tile.",
      statSpeed: 0.75,
      statFire: 0.7,
      statStealth: 0.95,
      portraitFile: "image/b0cd92f1722fa1f46db701c57d609de1-removebg-preview.png",
    },
    {
      id: "jade",
      name: "Jade",
      body: "#1a4f38",
      hood: "#0c261c",
      accent: "#5ef5c8",
      gun: "#2d5240",
      note: "Laid-back full-stack",
      lore: "Commits with lo-fi in the ears. Green energy, greener diffs.",
      statSpeed: 0.9,
      statFire: 0.75,
      statStealth: 0.8,
      portraitFile: "image/cbbbdb2f64d7c5d5faa8ecf54fc97609-removebg-preview.png",
    },
    {
      id: "violet",
      name: "Violet",
      body: "#3a2858",
      hood: "#160c28",
      accent: "#c9a0ff",
      gun: "#4a3a62",
      note: "Mysterious security-minded dev",
      lore: "Half the face, all the threat models. Trench coat hides a dozen side projects.",
      statSpeed: 0.65,
      statFire: 0.85,
      statStealth: 1,
      portraitFile: "image/ea8c5b7e96500b54fb56b0f425a7898d-removebg-preview.png",
    },
    {
      id: "surge",
      name: "Surge",
      body: "#1a3050",
      hood: "#0c1a30",
      accent: "#7edbff",
      gun: "#2a4a68",
      note: "Lightning tactician",
      lore: "Suit hums at 60fps — gloves charged, objectives grounded.",
      statSpeed: 0.88,
      statFire: 0.82,
      statStealth: 0.58,
      portraitFile: "image/45fd4029ac4095379fa3f54441aa1f79-removebg-preview.png",
    },
    {
      id: "onyx",
      name: "Onyx",
      body: "#1c1c24",
      hood: "#0e0e14",
      accent: "#9ae86a",
      gun: "#2a2a34",
      note: "Neon-edge infiltrator",
      lore: "Quiet boots, loud tattoos — ships when the build is matte black.",
      statSpeed: 0.78,
      statFire: 0.72,
      statStealth: 0.92,
      portraitFile: "image/fafb4b33e06be763b7e0816190212c3c-removebg-preview.png",
    },
    {
      id: "kaiser",
      name: "Kaiser",
      body: "#4a2020",
      hood: "#240e0e",
      accent: "#f0c040",
      gun: "#3a2820",
      note: "Gold-thread brawler",
      lore: "Every deploy is a boss phase — lions on the shoulders, zero fear of rollback.",
      statSpeed: 0.7,
      statFire: 0.98,
      statStealth: 0.45,
      portraitFile: "image/bc3128d382ccff73ad91435cb40d268b-removebg-preview.png",
    },
    {
      id: "arc",
      name: "Arc",
      body: "#3a3818",
      hood: "#222010",
      accent: "#ffe850",
      gun: "#484428",
      note: "High-voltage prodigy",
      lore: "Yellow jumpsuit energy — young, fast, and always parallelizing.",
      statSpeed: 0.92,
      statFire: 0.78,
      statStealth: 0.62,
      portraitFile: "image/52de31b78f4a5314249200b711d2e23c-removebg-preview.png",
    },
    {
      id: "rift",
      name: "Rift",
      body: "#2a2848",
      hood: "#14122a",
      accent: "#b8a0ff",
      gun: "#3a3858",
      note: "Dimensional debugger",
      lore: "Steps through stack traces like portals — nothing stays uncaught.",
      statSpeed: 0.83,
      statFire: 0.76,
      statStealth: 0.88,
      portraitFile: "image/0bcb0b6b8afc6fcd83628041ed18196d-removebg-preview.png",
    },
    {
      id: "flux",
      name: "Flux",
      body: "#1f3d42",
      hood: "#0e2226",
      accent: "#5ee0d0",
      gun: "#2a5058",
      note: "Pipeline runner",
      lore: "CI/CD in the veins — green builds only, red is personal.",
      statSpeed: 0.86,
      statFire: 0.7,
      statStealth: 0.72,
      portraitFile: "image/1ba86166b2f5a1d24780313db0696afa-removebg-preview.png",
    },
    {
      id: "nova",
      name: "Nova",
      body: "#422a20",
      hood: "#261610",
      accent: "#ff9a6b",
      gun: "#503828",
      note: "Hotfix specialist",
      lore: "Deploys brightest when production is darkest.",
      statSpeed: 0.8,
      statFire: 0.9,
      statStealth: 0.52,
      portraitFile: "image/363ef5a3c496e9f0dc8bce84097d2d44-removebg-preview.png",
    },
    {
      id: "sync",
      name: "Sync",
      body: "#243a50",
      hood: "#122030",
      accent: "#88c8ff",
      gun: "#304a62",
      note: "State reconciler",
      lore: "Two tabs, one truth — eventual consistency is for databases, not humans.",
      statSpeed: 0.74,
      statFire: 0.68,
      statStealth: 0.9,
      portraitFile: "image/3ec84939ddc1f440af6346e434c8d415-removebg-preview.png",
    },
    {
      id: "byte",
      name: "Byte",
      body: "#303028",
      hood: "#1a1a16",
      accent: "#c8ff6e",
      gun: "#404038",
      note: "Low-level optimist",
      lore: "Counts cycles so you do not have to.",
      statSpeed: 0.91,
      statFire: 0.65,
      statStealth: 0.68,
      portraitFile: "image/76ceb0899f85fd79287174fb0fc7e59f-removebg-preview.png",
    },
    {
      id: "cache",
      name: "Cache",
      body: "#2a3540",
      hood: "#161c22",
      accent: "#ffb870",
      gun: "#384450",
      note: "Edge strategist",
      lore: "Invalidates doubt — serves answers before you ask.",
      statSpeed: 0.72,
      statFire: 0.74,
      statStealth: 0.85,
      portraitFile: "image/ecbc7707a72ecadf9dbf4297249441c7-removebg-preview.png",
    },
    {
      id: "shard",
      name: "Shard",
      body: "#382a45",
      hood: "#1c1524",
      accent: "#e070ff",
      gun: "#483558",
      note: "Distributed mind",
      lore: "One piece of many — still ships on Friday.",
      statSpeed: 0.77,
      statFire: 0.8,
      statStealth: 0.78,
      portraitFile: "image/ef2905ad3b82eed3f7896f64e2e89967-removebg-preview.png",
    },
  ];

  /** @type {Record<string, HTMLImageElement | null>} */
  const operativePortraitById = {};
  /** @type {Record<string, boolean>} */
  const operativePortraitLoadOk = {};

  function resolveOperativeImageUrl(relativePath) {
    const root = typeof window !== "undefined" ? window.__operativeImagesRoot : "";
    if (typeof root === "string" && root.length > 0 && root.indexOf("{{") === -1) {
      const sep = root.endsWith("/") ? "" : "/";
      const enc = relativePath
        .replace(/^\//, "")
        .split("/")
        .map((seg) => encodeURIComponent(seg))
        .join("/");
      return root + sep + enc;
    }
    try {
      const enc = relativePath
        .replace(/^\//, "")
        .split("/")
        .map((seg) => encodeURIComponent(seg))
        .join("/");
      return new URL(enc, new URL("assets/operatives/", document.baseURI)).href;
    } catch {
      return "";
    }
  }

  function preloadAllOperativePortraits() {
    for (let i = 0; i < CHARACTERS.length; i++) {
      const c = CHARACTERS[i];
      const rel = c.portraitFile;
      if (!rel || operativePortraitById[c.id] !== undefined) {
        continue;
      }
      const url = resolveOperativeImageUrl(rel);
      operativePortraitById[c.id] = null;
      operativePortraitLoadOk[c.id] = false;
      if (!url) {
        continue;
      }
      const img = new Image();
      const id = c.id;
      img.onload = () => {
        operativePortraitById[id] = img;
        operativePortraitLoadOk[id] = true;
      };
      img.onerror = () => {
        operativePortraitById[id] = null;
        operativePortraitLoadOk[id] = false;
      };
      img.src = url;
    }
  }

  function getOperativePortraitForSkin(skin) {
    if (!skin || !skin.portraitFile) {
      return null;
    }
    return operativePortraitLoadOk[skin.id] ? operativePortraitById[skin.id] : null;
  }

  /** @type {{ x: number, y: number, w: number, h: number, kind: "brick" | "crate", hp?: number, maxHp?: number }[]} */
  let obstacles = [];

  /**
   * @type {{
   *   x: number, y: number, label: string, bg: string, fg: string,
   *   collected?: boolean, gunUpgrade?: boolean,
   * }[]}
   */
  let pickups = [];

  /**
   * @type {{
   *   x: number, y: number, angle: number,
   *   path: { x: number; y: number }[],
   *   wp: number,
   *   speed: number,
   *   baseSpeed: number,
   *   visionR: number,
   *   visionHalf: number,
   *   hp: number,
   *   shootCd: number,
   *   state: "patrol" | "suspicious" | "alert",
   *   susT: number,
   *   inX: number,
   *   inY: number,
   *   pingT: number,
   *   alertLossT: number,
   * }[]}
   */
  let guards = [];

  /** @type {{ x: number, y: number, vx: number, vy: number, dmg: number, life: number, fromPlayer: boolean }[]} */
  let bullets = [];

  /**
   * @type {{
   *   x: number,
   *   y: number,
   *   r: number,
   *   hp: number,
   *   maxHp: number,
   *   speed: number,
   *   shootCd: number,
   *   windup: number,
   *   burstLeft: number,
   *   phase: number,
   *   landY?: number,
   * }[]}
   */
  let bosses = [];

  let playerMaxHp = 3;
  let playerHp = 3;
  let hurtInvulT = 0;
  let screenShake = 0;
  let paused = false;
  let missionStartedAt = 0;
  /** @type {{ x: number, y: number, t: number }[]} */
  let scorchMarks = [];
  /** @type {{ x: number, y: number, vx: number, vy: number, life: number, col: string }[]} */
  let particles = [];
  let camOffX = 0;
  let camOffY = 0;
  let hudFlashT = 0;
  let lastShotX = 0;
  let lastShotY = 0;
  let bossWarnFlash = 0;

  let px = 0;
  let py = 0;
  let vx = 0;
  let vy = 0;
  let faceAngle = 0;
  /** Drives top-down leg stride (GIF-like walk without canvas GIF limits). */
  let playerWalkPhase = 0;

  let playing = false;
  let lootGot = 0;
  let lootTotal = 0;
  let lastTs = 0;

  let shotsFired = 0;
  let nextBossAtShot = 7;
  let fireCooldown = 0;
  let gunUpgraded = false;
  let muzzleFlash = 0;
  let firedThisRun = 0;
  let guardsKilled = 0;

  /** @type {{ name: string, characterId: string, runs: number, wins: number, createdAt: string, totalTags?: number, totalHeat?: number, lastCloudPushOkAt?: string }} */
  let profile = {
    name: "",
    characterId: "f2og4",
    runs: 0,
    wins: 0,
    createdAt: "",
    totalTags: 0,
    totalHeat: 0,
    lastCloudPushOkAt: "",
  };

  /** @type {{ difficulty: string, sfx: number, mute: boolean, music: boolean, battlefield: number }} */
  let settings = {
    difficulty: "agent",
    sfx: 70,
    mute: false,
    music: true,
    battlefield: 0,
  };

  let ideWorkModalOpen = false;
  let ideWorkResumeUnpause = false;
  let idePauseRestore = false;

  /** @type {Set<string>} */
  let achievementsUnlocked = new Set();

  /** @type {{ pad: { o: OscillatorNode; g: GainNode }[]; master: GainNode; intervalId: ReturnType<typeof setInterval>; ac: AudioContext } | null} */
  let musicOscNodes = null;

  let operCarouselIndex = 0;
  let operCarouselInited = false;

  let mpSocket = null;
  let mpClientId = "";
  let mpCurrentRoom = "";
  /** @type {Map<string, { x: number, y: number, a: number, skin: string, name: string, seen: number }>} */
  const remotePeers = new Map();
  let mpSendAcc = 0;
  /** @type {{ x: number, y: number, a: number, t: number }[]} */
  let remoteShots = [];

  const keys = new Set();

  const audio = {
    ctx: null,
    ensure() {
      if (this.ctx) {
        return this.ctx;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) {
        return null;
      }
      this.ctx = new AC();
      return this.ctx;
    },
    beep(freq, duration, vol = 0.05) {
      const c = this.ensure();
      if (!c || settings.mute) {
        return;
      }
      if (c.state === "suspended") {
        c.resume();
      }
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      g.gain.value = vol * (settings.sfx / 100);
      o.connect(g);
      g.connect(c.destination);
      o.start();
      o.stop(c.currentTime + duration);
    },
  };

  function playPickupSound() {
    audio.beep(720, 0.05, 0.05);
    setTimeout(() => audio.beep(980, 0.045, 0.04), 50);
  }

  function playShootSound() {
    audio.beep(180, 0.03, 0.04);
    setTimeout(() => audio.beep(90, 0.04, 0.03), 25);
  }

  function playUpgradeSound() {
    audio.beep(440, 0.06, 0.06);
    setTimeout(() => audio.beep(660, 0.08, 0.055), 70);
    setTimeout(() => audio.beep(880, 0.1, 0.05), 150);
  }

  function playFailSound() {
    audio.beep(120, 0.12, 0.065);
    setTimeout(() => audio.beep(75, 0.16, 0.05), 100);
  }

  function playWinSound() {
    audio.beep(523, 0.08, 0.05);
    setTimeout(() => audio.beep(659, 0.08, 0.05), 90);
    setTimeout(() => audio.beep(784, 0.12, 0.055), 180);
  }

  function playEnemyShootSound() {
    audio.beep(320, 0.035, 0.035);
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        profile = {
          name: String(p.name || "").trim().slice(0, 20),
          characterId: String(p.characterId || "f2og4"),
          runs: Number(p.runs) || 0,
          wins: Number(p.wins) || 0,
          createdAt: String(p.createdAt || ""),
          totalTags: Number(p.totalTags) || 0,
          totalHeat: Number(p.totalHeat) || 0,
          lastCloudPushOkAt: String(p.lastCloudPushOkAt || ""),
        };
      }
    } catch {
      /* ignore */
    }
    if (!CHARACTERS.some((c) => c.id === profile.characterId)) {
      profile.characterId = CHARACTERS[0].id;
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
    } catch {
      /* ignore */
    }
    if (!suppressCloudPush) {
      schedulePilotSupabasePush();
    }
  }

  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        settings.difficulty = ["rookie", "agent", "phantom"].includes(s.difficulty) ? s.difficulty : "agent";
        settings.sfx = clamp(Number(s.sfx) || 70, 0, 100);
        settings.mute = !!s.mute;
        settings.music = typeof s.music === "boolean" ? s.music : true;
        settings.battlefield = clamp(Number(s.battlefield) || 0, 0, 2);
      }
    } catch {
      /* ignore */
    }
    if (settingDifficulty) {
      settingDifficulty.value = settings.difficulty;
    }
    if (settingSfx) {
      settingSfx.value = String(settings.sfx);
    }
    if (settingMute) {
      settingMute.checked = settings.mute;
    }
    if (settingMusic) {
      settingMusic.checked = settings.music;
    }
    syncBattlefieldRadios();
  }

  function syncBattlefieldRadios() {
    const bf = clamp(Number(settings.battlefield) || 0, 0, 2);
    document.querySelectorAll('input[name="battlefield"]').forEach((el) => {
      if (el instanceof HTMLInputElement) {
        el.checked = Number(el.value) === bf;
      }
    });
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      /* ignore */
    }
    if (!suppressCloudPush) {
      schedulePilotSupabasePush();
    }
  }

  function loadAchievements() {
    try {
      const raw = localStorage.getItem(ACH_KEY);
      if (raw) {
        const a = JSON.parse(raw);
        if (Array.isArray(a)) {
          achievementsUnlocked = new Set(a.map(String));
        }
      }
    } catch {
      /* ignore */
    }
  }

  function saveAchievements() {
    try {
      localStorage.setItem(ACH_KEY, JSON.stringify([...achievementsUnlocked]));
    } catch {
      /* ignore */
    }
    if (!suppressCloudPush) {
      schedulePilotSupabasePush();
    }
  }

  function sfxVol() {
    if (settings.mute) {
      return 0;
    }
    return (settings.sfx / 100) * 0.08;
  }

  /**
   * @returns {{
   *   guardMul: number,
   *   enemyBulletSpeed: number,
   *   visionGapDeg: number,
   *   phantomHud: boolean,
   * }}
   */
  function getDifficultyMods() {
    const d = settings.difficulty;
    if (d === "rookie") {
      return { guardMul: 0.72, enemyBulletSpeed: 0.82, visionGapDeg: 6, phantomHud: false };
    }
    if (d === "phantom") {
      return { guardMul: 1.18, enemyBulletSpeed: 1.12, visionGapDeg: -4, phantomHud: true };
    }
    return { guardMul: 1, enemyBulletSpeed: 1, visionGapDeg: 0, phantomHud: false };
  }

  function isSolidObstacle(o) {
    if (o.kind === "brick") {
      return true;
    }
    if (o.kind === "crate") {
      return o.hp == null || o.hp > 0;
    }
    return true;
  }

  function getSkin() {
    return CHARACTERS.find((c) => c.id === profile.characterId) || CHARACTERS[0];
  }

  function syncPilotChip() {
    if (pilotChip) {
      pilotChip.textContent = profile.name ? profile.name : "—";
    }
    if (hudCallsign) {
      hudCallsign.textContent = profile.name ? profile.name : "—";
    }
  }

  function refreshBriefingStats() {
    const el = document.getElementById("profile-stats");
    if (!el) {
      return;
    }
    if (!profile.runs) {
      el.textContent = "";
      return;
    }
    el.textContent = `Career · ${profile.runs} run${profile.runs === 1 ? "" : "s"} · ${profile.wins} win${profile.wins === 1 ? "" : "s"}`;
  }

  function showProfileGate() {
    overlay?.classList.add("hidden");
    pauseModal?.classList.add("hidden");
    if (!profile.name) {
      profileModal?.classList.remove("hidden");
      startModal?.classList.add("hidden");
      mainMenu?.classList.add("hidden");
      gameShell?.classList.add("hidden");
      if (pilotNameInput) {
        pilotNameInput.value = "";
        pilotNameInput.focus();
      }
    } else {
      profileModal?.classList.add("hidden");
      showMainMenu();
    }
  }

  function randomClientId() {
    return `p_${Math.random().toString(36).slice(2, 10)}`;
  }

  function mpFormActive() {
    const lobbyOpen = mpLobbyModal && !mpLobbyModal.classList.contains("hidden");
    return {
      urlEl: lobbyOpen && mpUrlLobby ? mpUrlLobby : mpUrlInput,
      roomEl: lobbyOpen && mpRoomLobby ? mpRoomLobby : mpRoomInput,
    };
  }

  function syncMpLobbyFromBriefing() {
    if (mpUrlLobby && mpUrlInput) {
      mpUrlLobby.value = mpUrlInput.value;
    }
    if (mpRoomLobby && mpRoomInput) {
      mpRoomLobby.value = mpRoomInput.value;
    }
  }

  function syncMpBriefingFromLobby() {
    if (mpUrlInput && mpUrlLobby) {
      mpUrlInput.value = mpUrlLobby.value;
    }
    if (mpRoomInput && mpRoomLobby) {
      mpRoomInput.value = mpRoomLobby.value;
    }
  }

  function cloudSupabaseConfigured() {
    const u = String(cloudCfg.url || "").trim();
    const k = String(cloudCfg.anonKey || "").trim();
    return u.startsWith("https://") && k.length >= 20;
  }

  function readLocalMultiplayerUnlockState() {
    try {
      const raw = localStorage.getItem(MP_LOCAL_UNLOCK_KEY);
      if (!raw) {
        return { unlocked: false, pendingSubmission: false };
      }
      const o = JSON.parse(raw);
      return {
        unlocked: !!o.unlocked,
        pendingSubmission: !!o.pendingSubmission,
      };
    } catch {
      return { unlocked: false, pendingSubmission: false };
    }
  }

  function getMultiplayerRelayUrl() {
    const r = String(cloudCfg.multiplayerRelayUrl || "").trim();
    if (/^wss?:\/\//i.test(r)) {
      return r;
    }
    return "ws://127.0.0.1:8765";
  }

  function syncLobbyRelayField() {
    if (mpUrlLobby) {
      mpUrlLobby.value = getMultiplayerRelayUrl();
    }
  }

  function duelMapLabel(idx) {
    const labels = ["Split lane", "Crossfire", "Flank"];
    return labels[clamp(Number(idx) || 0, 0, 2)] || "Arena";
  }

  function lobbyBattleStatusMeta(status, guestName) {
    const g = guestName != null && String(guestName).trim().length > 0;
    if (String(status) === "matched" || g) {
      return { text: "In progress", busy: true };
    }
    return { text: "Waiting", busy: false };
  }

  function syncMpCloudUiVisibility() {
    if (!mpLobbyCloudPanel) {
      return;
    }
    mpLobbyCloudPanel.classList.add("hidden");
  }

  function syncMpLobbyLeadText() {
    if (!mpLobbyLead) {
      return;
    }
    if (!mpEntitlementUnlocked) {
      mpLobbyLead.innerHTML =
        "Pay via <strong>Opay</strong> and submit your receipt below. Your receipt is stored on this device only — multiplayer unlocks here after you submit (verify payment separately if needed).";
    } else {
      mpLobbyLead.innerHTML =
        "Pick a <strong>map</strong> and tap <strong>Create battle</strong> — you get a <strong>room code</strong>. Your opponent uses the <strong>same relay URL</strong> and pastes that code under <strong>Briefing → Connect</strong>, then <strong>Connect</strong>.";
    }
  }

  function syncPaywallFormInteractive(enabled) {
    const on = !!enabled;
    if (mpPaywallAmount) {
      mpPaywallAmount.disabled = !on;
    }
    if (mpPaywallNote) {
      mpPaywallNote.disabled = !on;
    }
    if (mpPaywallReceipt) {
      mpPaywallReceipt.disabled = !on;
    }
    if (btnMpPaywallSubmit) {
      btnMpPaywallSubmit.disabled = !on;
    }
  }

  function applyMultiplayerEntitlementUi() {
    syncMpLobbyLeadText();
    const paywallCard = mpPaywallPanel?.querySelector(".mp-paywall-card");
    mpPaywallSetup?.classList.add("hidden");
    if (paywallCard) {
      paywallCard.classList.remove("mp-paywall-card--needs-setup");
    }

    if (mpEntitlementUnlocked) {
      mpPaywallPanel?.classList.add("hidden");
      mpDuelPanel?.classList.remove("hidden");
      mpPaywallPending?.classList.add("hidden");
      syncPaywallFormInteractive(false);
    } else {
      mpPaywallPanel?.classList.remove("hidden");
      mpDuelPanel?.classList.add("hidden");
      syncPaywallFormInteractive(true);
      if (mpPaywallPending) {
        mpPaywallPending.classList.toggle("hidden", !mpEntitlementPending);
      }
    }
  }

  async function refreshMultiplayerEntitlement() {
    const local = readLocalMultiplayerUnlockState();
    mpEntitlementUnlocked = local.unlocked;
    mpEntitlementPending = local.pendingSubmission;
    applyMultiplayerEntitlementUi();
  }

  function multiplayerMatchesUnlocked() {
    return mpEntitlementUnlocked;
  }

  /** @param {File} file */
  function guessReceiptMime(file) {
    const fromType = (file.type || "").toLowerCase();
    if (fromType) {
      return fromType;
    }
    const n = (file.name || "").toLowerCase();
    if (n.endsWith(".jpg") || n.endsWith(".jpeg")) {
      return "image/jpeg";
    }
    if (n.endsWith(".png")) {
      return "image/png";
    }
    if (n.endsWith(".webp")) {
      return "image/webp";
    }
    if (n.endsWith(".pdf")) {
      return "application/pdf";
    }
    return "";
  }

  async function submitMultiplayerUnlockProof() {
    if (!mpPaywallAmount || !mpPaywallReceipt || !mpPaywallMsg) {
      return;
    }
    const amt = Number(mpPaywallAmount.value);
    if (!Number.isFinite(amt) || amt <= 0) {
      mpPaywallMsg.textContent = "Enter the amount you paid (NGN).";
      return;
    }
    const file = mpPaywallReceipt.files && mpPaywallReceipt.files[0];
    if (!file) {
      mpPaywallMsg.textContent = "Choose a receipt image or PDF.";
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      mpPaywallMsg.textContent = "File is too large — use a smaller image or PDF.";
      return;
    }
    const allowed = new Set([
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/jpg",
      "application/pdf",
    ]);
    const mime = guessReceiptMime(file);
    if (!allowed.has(mime)) {
      mpPaywallMsg.textContent = "Use JPG, PNG, WebP, or PDF.";
      return;
    }
    if (btnMpPaywallSubmit) {
      btnMpPaywallSubmit.disabled = true;
    }
    mpPaywallMsg.textContent = "Uploading…";
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const dataUrl = String(reader.result || "");
        const comma = dataUrl.indexOf(",");
        let base64 = comma >= 0 ? dataUrl.slice(comma + 1) : dataUrl;
        if (base64.length > 1_800_000) {
          base64 = base64.slice(0, 1_800_000);
        }
        const note = mpPaywallNote ? mpPaywallNote.value.trim().slice(0, 200) : "";
        const payload = {
          v: 1,
          unlocked: true,
          pendingSubmission: false,
          submittedAt: new Date().toISOString(),
          installId: installClientId,
          displayName: (profile.name || "Pilot").slice(0, 48),
          amount: amt,
          payerNote: note,
          receiptMime: mime,
          receiptBase64: base64,
        };
        try {
          localStorage.setItem(MP_LOCAL_UNLOCK_KEY, JSON.stringify(payload));
        } catch {
          mpPaywallMsg.textContent = "Storage full — try a smaller receipt image.";
          return;
        }
        mpPaywallMsg.textContent =
          "Receipt saved on this device — multiplayer is unlocked here. Keep your Opay proof for your records.";
        if (mpPaywallReceipt) {
          mpPaywallReceipt.value = "";
        }
        await refreshMultiplayerEntitlement();
      } catch {
        mpPaywallMsg.textContent = "Could not save receipt — try again.";
      } finally {
        if (btnMpPaywallSubmit) {
          btnMpPaywallSubmit.disabled = false;
        }
      }
    };
    reader.onerror = () => {
      mpPaywallMsg.textContent = "Could not read the file.";
      if (btnMpPaywallSubmit) {
        btnMpPaywallSubmit.disabled = false;
      }
    };
    reader.readAsDataURL(file);
  }

  function mpCloudHeaders(base) {
    const k = String(cloudCfg.anonKey || "").trim();
    return {
      apikey: k,
      Authorization: `Bearer ${k}`,
      ...base,
    };
  }

  async function supabaseRest(path, options) {
    if (!cloudSupabaseConfigured()) {
      throw new Error("Supabase not configured");
    }
    const baseUrl = String(cloudCfg.url || "").trim().replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/rest/v1/${path}`, {
      ...options,
      headers: mpCloudHeaders(options.headers || {}),
    });
    return res;
  }

  async function supabaseRpc(fnName, payload) {
    if (!cloudSupabaseConfigured()) {
      throw new Error("Supabase not configured");
    }
    const baseUrl = String(cloudCfg.url || "").trim().replace(/\/$/, "");
    return fetch(`${baseUrl}/rest/v1/rpc/${fnName}`, {
      method: "POST",
      headers: mpCloudHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
  }

  function unwrapRpcPayload(data, rpcName) {
    if (data == null) {
      return null;
    }
    if (typeof data === "object" && !Array.isArray(data) && rpcName in data) {
      return data[rpcName];
    }
    return data;
  }

  function schedulePilotSupabasePush() {
    if (suppressCloudPush || !cloudSupabaseConfigured() || installClientId === "browser") {
      return;
    }
    if (pilotCloudPushTimer) {
      clearTimeout(pilotCloudPushTimer);
    }
    pilotCloudPushTimer = setTimeout(() => {
      pilotCloudPushTimer = null;
      void syncPilotToSupabase();
    }, 900);
  }

  async function syncPilotToSupabase() {
    if (!cloudSupabaseConfigured() || installClientId === "browser") {
      return;
    }
    if (!profile.name || profile.name.length < 2) {
      return;
    }
    const runs = Math.max(0, Math.floor(profile.runs || 0));
    let wins = Math.max(0, Math.floor(profile.wins || 0));
    if (wins > runs) {
      wins = runs;
    }
    try {
      const res = await supabaseRpc("lot_games_sync_pilot", {
        _install_id: installClientId,
        _display_name: profile.name,
        _character_id: profile.characterId || null,
        _runs: runs,
        _wins: wins,
        _total_tags: Math.max(0, Math.floor(profile.totalTags || 0)),
        _total_heat: Math.max(0, Math.floor(profile.totalHeat || 0)),
        _achievements: [...achievementsUnlocked],
        _settings: {
          difficulty: settings.difficulty,
          sfx: settings.sfx,
          mute: settings.mute,
          music: settings.music,
          battlefield: settings.battlefield,
        },
      });
      if (!res.ok) {
        return;
      }
      try {
        await res.text();
      } catch {
        /* ignore */
      }
      suppressCloudPush = true;
      try {
        profile.lastCloudPushOkAt = new Date().toISOString();
        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      } finally {
        suppressCloudPush = false;
      }
    } catch {
      /* ignore */
    }
  }

  async function pullPilotFromSupabase() {
    if (!cloudSupabaseConfigured() || installClientId === "browser") {
      return;
    }
    try {
      const res = await supabaseRpc("lot_games_get_pilot", { _install_id: installClientId });
      if (!res.ok) {
        return;
      }
      const raw = await res.json();
      const row = unwrapRpcPayload(raw, "lot_games_get_pilot");
      if (row == null || typeof row !== "object" || Array.isArray(row)) {
        return;
      }

      const remoteAt = row.updated_at ? Date.parse(String(row.updated_at)) : 0;
      const localAt = profile.lastCloudPushOkAt ? Date.parse(profile.lastCloudPushOkAt) : 0;
      if (profile.lastCloudPushOkAt && localAt > remoteAt) {
        return;
      }

      suppressCloudPush = true;
      try {
        if (row.display_name) {
          profile.name = String(row.display_name).trim().slice(0, 20);
        }
        const cid = row.character_id ? String(row.character_id) : "";
        if (cid && CHARACTERS.some((c) => c.id === cid)) {
          profile.characterId = cid;
        }
        profile.runs = Number(row.runs) || 0;
        profile.wins = Math.min(Number(row.wins) || 0, profile.runs);
        profile.totalTags = Number(row.total_tags) || 0;
        profile.totalHeat = Number(row.total_heat) || 0;
        if (!profile.createdAt && row.created_at) {
          profile.createdAt = String(row.created_at);
        }
        profile.lastCloudPushOkAt = String(row.updated_at || new Date().toISOString());

        const ach = row.achievements;
        if (Array.isArray(ach)) {
          achievementsUnlocked = new Set(ach.map(String));
          saveAchievements();
        }

        if (row.settings && typeof row.settings === "object") {
          const s = row.settings;
          if (["rookie", "agent", "phantom"].includes(String(s.difficulty))) {
            settings.difficulty = String(s.difficulty);
          }
          settings.sfx = clamp(Number(s.sfx) || settings.sfx, 0, 100);
          settings.mute = !!s.mute;
          settings.music = typeof s.music === "boolean" ? s.music : settings.music;
          settings.battlefield = clamp(Number(s.battlefield) || settings.battlefield, 0, 2);
          try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
          } catch {
            /* ignore */
          }
        }

        localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
      } finally {
        suppressCloudPush = false;
      }
    } catch {
      /* ignore */
    }
  }

  function stopMpCloudPoll() {
    if (mpCloudPollTimer) {
      clearInterval(mpCloudPollTimer);
      mpCloudPollTimer = null;
    }
  }

  function stopMpCloudHeartbeat() {
    if (mpCloudHeartbeatTimer) {
      clearInterval(mpCloudHeartbeatTimer);
      mpCloudHeartbeatTimer = null;
    }
  }

  async function refreshMpCloudLobbyList() {
    if (!mpLobbyCloudList || !cloudSupabaseConfigured()) {
      return;
    }
    try {
      const res = await supabaseRest(
        "lot_games_lobbies?select=id,room_code,relay_url,host_display_name,created_at&status=eq.open&order=created_at.desc",
        { method: "GET" }
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const rows = await res.json();
      renderMpCloudLobbyList(Array.isArray(rows) ? rows : []);
    } catch {
      if (mpLobbyCloudStatus) {
        mpLobbyCloudStatus.textContent =
          "Could not load lobbies — apply the Supabase migration and check Settings → lotgames keys.";
        mpLobbyCloudStatus.style.color = "";
      }
    }
  }

  function renderMpCloudLobbyList(rows) {
    if (!mpLobbyCloudList) {
      return;
    }
    mpLobbyCloudList.innerHTML = "";
    if (rows.length === 0) {
      const empty = document.createElement("p");
      empty.className = "mp-lobby-cloud-empty";
      empty.textContent = "No open lobbies right now.";
      mpLobbyCloudList.appendChild(empty);
      if (mpLobbyCloudStatus) {
        mpLobbyCloudStatus.textContent = "";
      }
      return;
    }
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const relay = String(row.relay_url || "").trim();
      const room = String(row.room_code || "").trim();
      const host = String(row.host_display_name || "Pilot").slice(0, 40);
      if (!relay || !room) {
        continue;
      }
      const el = document.createElement("div");
      el.className = "mp-lobby-cloud-row";
      el.setAttribute("role", "listitem");
      el.innerHTML =
        '<div class="mp-lobby-cloud-row__meta"><span class="mp-lobby-cloud-row__host"></span><span class="mp-lobby-cloud-row__room"></span></div><button type="button" class="btn-secondary mp-lobby-cloud-row__join">Join</button>';
      const hostEl = el.querySelector(".mp-lobby-cloud-row__host");
      const roomEl = el.querySelector(".mp-lobby-cloud-row__room");
      if (hostEl) {
        hostEl.textContent = host;
      }
      if (roomEl) {
        roomEl.textContent = `Room ${room}`;
      }
      const btn = el.querySelector(".mp-lobby-cloud-row__join");
      if (btn) {
        btn.addEventListener("click", () => {
          playUiClick();
          if (mpUrlLobby) {
            mpUrlLobby.value = relay;
          }
          if (mpRoomLobby) {
            mpRoomLobby.value = room;
          }
          syncMpBriefingFromLobby();
          connectMp();
        });
      }
      mpLobbyCloudList.appendChild(el);
    }
    if (mpLobbyCloudStatus) {
      mpLobbyCloudStatus.textContent = `${rows.length} open lobby${rows.length === 1 ? "" : "ies"}`;
      mpLobbyCloudStatus.style.color = "var(--vscode-testing-iconPassed, #73c991)";
    }
  }

  function generateRoomCode() {
    const a = Math.random().toString(36).slice(2, 8);
    const b = Math.random().toString(36).slice(2, 4);
    return (a + b).toUpperCase().replace(/[^A-Z0-9]/g, "X").slice(0, 8);
  }

  async function createMpCloudLobby() {
    if (!cloudSupabaseConfigured()) {
      return;
    }
    let relay = mpUrlLobby ? mpUrlLobby.value.trim() : "";
    if (!/^wss?:\/\//i.test(relay)) {
      relay = "ws://127.0.0.1:8765";
      if (mpUrlLobby) {
        mpUrlLobby.value = relay;
      }
    }
    const room = generateRoomCode();
    const name = (profile.name || "Agent").slice(0, 48);
    if (mpRoomLobby) {
      mpRoomLobby.value = room;
    }
    syncMpBriefingFromLobby();
    try {
      const res = await supabaseRest("lot_games_lobbies", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify([
          {
            room_code: room,
            relay_url: relay,
            host_display_name: name,
            host_install_id: installClientId,
            expires_at: new Date(Date.now() + 20 * 60 * 1000).toISOString(),
            status: "open",
          },
        ]),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const row = Array.isArray(data) ? data[0] : data;
      if (!row || !row.id || !row.host_secret) {
        throw new Error("Bad row");
      }
      mpHostedLobby = { id: String(row.id), secret: String(row.host_secret) };
      if (btnMpStopCloudLobby) {
        btnMpStopCloudLobby.disabled = false;
      }
      if (mpLobbyCloudStatus) {
        mpLobbyCloudStatus.textContent = `Advertising room ${room} — other installs get an IDE notification.`;
        mpLobbyCloudStatus.style.color = "var(--vscode-testing-iconPassed, #73c991)";
      }
      startMpCloudHeartbeat();
      void refreshMpCloudLobbyList();
    } catch {
      if (mpLobbyCloudStatus) {
        mpLobbyCloudStatus.textContent = "Could not create lobby — run the SQL migration in Supabase.";
        mpLobbyCloudStatus.style.color = "";
      }
    }
  }

  async function stopMpCloudAdvertising() {
    stopMpCloudHeartbeat();
    if (mpHostedLobby && cloudSupabaseConfigured()) {
      try {
        await supabaseRpc("lot_games_lobby_close", {
          _lobby_id: mpHostedLobby.id,
          _secret: mpHostedLobby.secret,
        });
      } catch {
        /* ignore */
      }
    }
    mpHostedLobby = null;
    if (btnMpStopCloudLobby) {
      btnMpStopCloudLobby.disabled = true;
    }
    if (mpLobbyCloudStatus) {
      mpLobbyCloudStatus.textContent = "Stopped advertising.";
      mpLobbyCloudStatus.style.color = "";
    }
    void refreshMpCloudLobbyList();
  }

  function startMpCloudHeartbeat() {
    stopMpCloudHeartbeat();
    if (!mpHostedLobby) {
      return;
    }
    const tick = async () => {
      if (!mpHostedLobby || !cloudSupabaseConfigured()) {
        return;
      }
      try {
        const res = await supabaseRpc("lot_games_lobby_heartbeat", {
          _lobby_id: mpHostedLobby.id,
          _secret: mpHostedLobby.secret,
        });
        if (!res.ok) {
          stopMpCloudHeartbeat();
          mpHostedLobby = null;
          if (btnMpStopCloudLobby) {
            btnMpStopCloudLobby.disabled = true;
          }
        }
      } catch {
        /* ignore */
      }
    };
    void tick();
    mpCloudHeartbeatTimer = setInterval(() => void tick(), 45000);
  }

  function stopMpBattleLobbyPoll() {
    if (mpBattleLobbyPollTimer) {
      clearInterval(mpBattleLobbyPollTimer);
      mpBattleLobbyPollTimer = null;
    }
  }

  async function onMpLobbyModalOpen() {
    syncMpCloudUiVisibility();
    syncLobbyRelayField();
    stopMpBattleLobbyPoll();
    if (mpPaywallMsg) {
      mpPaywallMsg.textContent = "";
    }
    await refreshMultiplayerEntitlement();
    if (!multiplayerMatchesUnlocked()) {
      return;
    }
    void refreshDuelBattlesList();
    void renderDuelHistoryPanel();
    stopMpCloudPoll();
    if (mpHostedLobby) {
      startMpCloudHeartbeat();
      if (btnMpStopCloudLobby) {
        btnMpStopCloudLobby.disabled = false;
      }
    }
  }

  function onMpLobbyModalClose() {
    stopMpCloudPoll();
    stopMpBattleLobbyPoll();
  }

  function stopDuelBattleHeartbeat() {
    if (duelBattleHeartbeatTimer) {
      clearInterval(duelBattleHeartbeatTimer);
      duelBattleHeartbeatTimer = null;
    }
  }

  function startDuelBattleHeartbeat() {
    stopDuelBattleHeartbeat();
    if (!duelBattleMeta || !cloudSupabaseConfigured()) {
      return;
    }
    const tick = async () => {
      try {
        await supabaseRpc("lot_games_battle_host_heartbeat", {
          _battle_id: duelBattleMeta.id,
          _secret: duelBattleMeta.secret,
        });
      } catch {
        /* ignore */
      }
    };
    void tick();
    duelBattleHeartbeatTimer = setInterval(() => void tick(), 35000);
  }

  async function refreshDuelBattlesList() {
    if (!mpDuelList) {
      return;
    }
    if (!cloudSupabaseConfigured()) {
      if (mpDuelListLoading) {
        mpDuelListLoading.classList.add("hidden");
      }
      mpDuelList.innerHTML = "";
      const hint = document.createElement("div");
      hint.className = "mp-battle-card mp-battle-card--hint";
      hint.setAttribute("role", "listitem");
      hint.innerHTML = `<div class="mp-battle-card__main"><div class="mp-battle-card__text"><span class="mp-battle-card__name">Play with a friend</span><span class="mp-battle-card__sub">Host: Create battle and share the room code. Guest: Briefing → same relay URL, paste room, Connect.</span></div></div>`;
      mpDuelList.appendChild(hint);
      if (mpDuelEmpty) {
        mpDuelEmpty.classList.add("hidden");
      }
      return;
    }
    if (mpDuelListLoading) {
      mpDuelListLoading.classList.remove("hidden");
    }
    try {
      const res = await supabaseRpc("lot_games_list_lobby_battles", {
        _install_id: installClientId,
        _limit: 40,
      });
      if (!res.ok) {
        throw new Error(String(res.status));
      }
      const raw = await res.json();
      const list = unwrapRpcPayload(raw, "lot_games_list_lobby_battles");
      mpDuelList.innerHTML = "";
      const empty = !Array.isArray(list) || list.length === 0;
      if (mpDuelEmpty) {
        mpDuelEmpty.classList.toggle("hidden", !empty);
      }
      if (empty) {
        return;
      }
      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        const host = String(b.host_display_name || "Pilot");
        const guest = b.guest_display_name != null ? String(b.guest_display_name) : "";
        const st = lobbyBattleStatusMeta(b.status, guest);
        const joinable = !!b.joinable;
        const youHost = !!b.you_are_host;
        const mapName = duelMapLabel(b.battlefield_idx);

        const row = document.createElement("div");
        row.className = "mp-battle-card";
        row.setAttribute("role", "listitem");
        row.innerHTML = `
          <div class="mp-battle-card__main">
            <span class="mp-battle-card__avatar" aria-hidden="true"></span>
            <div class="mp-battle-card__text">
              <span class="mp-battle-card__name"></span>
              <span class="mp-battle-card__sub"></span>
            </div>
          </div>
          <span class="mp-battle-card__status"></span>
          <button type="button" class="btn-secondary mp-battle-card__join">Join</button>`;

        const nameEl = row.querySelector(".mp-battle-card__name");
        const subEl = row.querySelector(".mp-battle-card__sub");
        const statusEl = row.querySelector(".mp-battle-card__status");
        const joinBtn = row.querySelector(".mp-battle-card__join");

        if (nameEl) {
          nameEl.textContent = youHost ? `${host} (you)` : host;
        }
        if (subEl) {
          subEl.textContent = st.busy && guest ? `${mapName} · vs ${guest}` : `${mapName} · 1v1`;
        }
        if (statusEl) {
          statusEl.textContent = st.text;
          statusEl.classList.toggle("mp-battle-card__status--busy", st.busy);
          statusEl.classList.toggle("mp-battle-card__status--wait", !st.busy);
        }
        if (joinBtn) {
          if (joinable) {
            joinBtn.disabled = false;
            joinBtn.textContent = "Join";
            joinBtn.addEventListener("click", () => {
              playUiClick();
              void joinDuelBattleFlow(String(b.id));
            });
          } else {
            joinBtn.disabled = true;
            joinBtn.textContent = youHost ? "Hosting" : st.busy ? "Full" : "—";
          }
        }
        mpDuelList.appendChild(row);
      }
    } catch {
      if (mpDuelStatus) {
        mpDuelStatus.textContent =
          "Could not load battles — apply migration 20260406180000_lot_games_lobby_snapshot.sql in Supabase.";
      }
    } finally {
      if (mpDuelListLoading) {
        mpDuelListLoading.classList.add("hidden");
      }
    }
  }

  function generateDuelRoomCode() {
    const a = Math.random().toString(36).slice(2, 8);
    return `DUEL-${(a + Math.random().toString(36).slice(2, 4)).toUpperCase().replace(/[^A-Z0-9]/g, "X").slice(0, 10)}`;
  }

  async function createDuelBattleFlow() {
    if (!multiplayerMatchesUnlocked()) {
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Multiplayer is locked — complete Opay payment and submit your receipt.";
      }
      playUiClick();
      return;
    }
    duelSelectedBattlefield = readDuelBattlefieldFromUI();
    syncLobbyRelayField();
    const wsRoom = generateDuelRoomCode();
    try {
      let row = null;
      if (cloudSupabaseConfigured()) {
        const relay = getMultiplayerRelayUrl();
        const res = await supabaseRpc("lot_games_create_battle", {
          _relay_url: relay,
          _host_install_id: installClientId,
          _host_display_name: (profile.name || "Pilot").slice(0, 48),
          _ws_room: wsRoom,
          _battlefield_idx: readDuelBattlefieldFromUI(),
        });
        if (res.ok) {
          const raw = await res.json();
          row = unwrapRpcPayload(raw, "lot_games_create_battle");
        }
      }
      duelIsHost = true;
      if (row && row.ws_room && row.id && row.host_secret) {
        duelBattleMeta = { id: String(row.id), secret: String(row.host_secret) };
        if (mpRoomLobby) {
          mpRoomLobby.value = String(row.ws_room);
        }
        startDuelBattleHeartbeat();
      } else {
        duelBattleMeta = null;
        stopDuelBattleHeartbeat();
        if (mpRoomLobby) {
          mpRoomLobby.value = wsRoom;
        }
      }
      duelPendingStart = true;
      duelMode = false;
      syncMpBriefingFromLobby();
      if (mpDuelWaiting) {
        mpDuelWaiting.textContent = row
          ? "Battle posted — waiting for the first pilot to join from the list…"
          : `Room code: ${wsRoom} — send this to your opponent. They use the same relay URL + this room under Briefing → Connect.`;
        mpDuelWaiting.classList.remove("hidden");
      }
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Connecting…";
      }
      connectMp({ preserveDuel: true });
      void refreshDuelBattlesList();
    } catch {
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Could not create battle.";
      }
    }
  }

  async function joinDuelBattleFlow(battleId) {
    if (!multiplayerMatchesUnlocked()) {
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Multiplayer is locked — complete Opay payment and submit your receipt.";
      }
      return;
    }
    if (!cloudSupabaseConfigured()) {
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Join from the list needs cloud matchmaking — use Briefing with the host’s room code instead.";
      }
      return;
    }
    try {
      const res = await supabaseRpc("lot_games_join_battle", {
        _battle_id: battleId,
        _guest_install_id: installClientId,
        _guest_display_name: (profile.name || "Pilot").slice(0, 48),
      });
      if (!res.ok) {
        throw new Error("join rpc");
      }
      const raw = await res.json();
      const row = unwrapRpcPayload(raw, "lot_games_join_battle");
      if (!row || !row.ws_room) {
        if (mpDuelStatus) {
          mpDuelStatus.textContent = "Battle full or expired.";
        }
        void refreshDuelBattlesList();
        return;
      }
      duelIsHost = false;
      duelBattleMeta = null;
      duelPendingStart = true;
      duelMode = false;
      stopDuelBattleHeartbeat();
      if (mpUrlLobby) {
        let r = String(row.relay_url || "").trim();
        if (!/^wss?:\/\//i.test(r)) {
          r = getMultiplayerRelayUrl();
        }
        mpUrlLobby.value = r;
      }
      if (mpRoomLobby) {
        mpRoomLobby.value = String(row.ws_room);
      }
      syncMpBriefingFromLobby();
      if (mpDuelWaiting) {
        mpDuelWaiting.textContent = "You're in — connecting to host…";
        mpDuelWaiting.classList.remove("hidden");
      }
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Matched.";
      }
      connectMp({ preserveDuel: true });
      void refreshDuelBattlesList();
    } catch {
      if (mpDuelStatus) {
        mpDuelStatus.textContent = "Could not join battle.";
      }
    }
  }

  async function recordDuelToSupabase(won, durationSec, opponentName, opponentInstall) {
    if (!cloudSupabaseConfigured() || installClientId === "browser") {
      return;
    }
    const wId = won ? installClientId : opponentInstall || "unknown";
    const lId = won ? opponentInstall || "unknown" : installClientId;
    const wName = won ? profile.name || "Pilot" : opponentName || "Opponent";
    const lName = won ? opponentName || "Opponent" : profile.name || "Pilot";
    try {
      await supabaseRpc("lot_games_record_duel", {
        _winner_install_id: wId,
        _loser_install_id: lId,
        _winner_name: wName,
        _loser_name: lName,
        _duration_sec: durationSec,
      });
    } catch {
      /* ignore */
    }
  }

  async function markBattleDoneSupabase(winnerInstallId) {
    if (!duelIsHost || !duelBattleMeta || !cloudSupabaseConfigured()) {
      return;
    }
    try {
      await supabaseRpc("lot_games_battle_mark_done", {
        _battle_id: duelBattleMeta.id,
        _secret: duelBattleMeta.secret,
        _winner_install_id: winnerInstallId || "",
      });
    } catch {
      /* ignore */
    }
  }

  async function renderDuelHistoryPanel() {
    if (!mpDuelHistory) {
      return;
    }
    mpDuelHistory.innerHTML = "";
    if (cloudSupabaseConfigured() && installClientId !== "browser") {
      try {
        const res = await supabaseRpc("lot_games_my_duel_history", {
          _install_id: installClientId,
          _limit: 15,
        });
        if (res.ok) {
          const raw = await res.json();
          const list = unwrapRpcPayload(raw, "lot_games_my_duel_history");
          if (Array.isArray(list) && list.length) {
            for (let i = 0; i < list.length; i++) {
              const h = list[i];
              const li = document.createElement("li");
              const won = !!h.won;
              li.textContent = `${won ? "W" : "L"} vs ${String(h.opponent_name || "?")} · ${Number(h.duration_sec || 0).toFixed(1)}s`;
              mpDuelHistory.appendChild(li);
            }
            return;
          }
        }
      } catch {
        /* local only */
      }
    }
    const li = document.createElement("li");
    li.textContent = "Play a duel to see history here.";
    mpDuelHistory.appendChild(li);
  }

  function setMpStatus(text, ok) {
    const col = ok ? "var(--vscode-testing-iconPassed, #73c991)" : "";
    if (mpStatus) {
      mpStatus.textContent = text;
      mpStatus.style.color = col;
    }
    if (mpStatusLobby) {
      mpStatusLobby.textContent = text;
      mpStatusLobby.style.color = col;
    }
  }

  function setMpConnectDisabled(disabled) {
    if (btnMpConnect) {
      btnMpConnect.disabled = disabled;
    }
    if (btnMpConnectLobby) {
      btnMpConnectLobby.disabled = disabled;
    }
  }

  function setMpDisconnectDisabled(disabled) {
    if (btnMpDisconnect) {
      btnMpDisconnect.disabled = disabled;
    }
    if (btnMpDisconnectLobby) {
      btnMpDisconnectLobby.disabled = disabled;
    }
  }

  function disconnectMp(opts) {
    const preserveDuel = !!(opts && opts.preserveDuel);
    if (!preserveDuel) {
      stopDuelBattleHeartbeat();
      duelPendingStart = false;
      duelBattleMeta = null;
      duelIsHost = false;
      duelMode = false;
      duelEndLock = false;
      if (mpDuelWaiting) {
        mpDuelWaiting.classList.add("hidden");
      }
    }
    if (mpSocket) {
      try {
        mpSocket.close();
      } catch {
        /* ignore */
      }
      mpSocket = null;
    }
    remotePeers.clear();
    remoteShots = [];
    mpCurrentRoom = "";
    setMpConnectDisabled(false);
    setMpDisconnectDisabled(true);
    setMpStatus("Offline", false);
  }

  function connectMp(opts) {
    const preserveDuel = !!(opts && opts.preserveDuel);
    const { urlEl, roomEl } = mpFormActive();
    if (!urlEl || !roomEl) {
      return;
    }
    disconnectMp({ preserveDuel });
    const url = urlEl.value.trim() || "ws://127.0.0.1:8765";
    const room = (roomEl.value.trim() || "DEVROOM").toUpperCase().slice(0, 24);
    if (mpUrlInput && mpRoomInput) {
      mpUrlInput.value = url;
      mpRoomInput.value = room;
    }
    if (mpUrlLobby && mpRoomLobby) {
      mpUrlLobby.value = url;
      mpRoomLobby.value = room;
    }
    mpClientId = randomClientId();
    setMpStatus("Connecting…", false);
    try {
      const sock = new WebSocket(url);
      mpSocket = sock;
      setMpConnectDisabled(true);
      sock.onopen = () => {
        mpCurrentRoom = room;
        sock.send(
          JSON.stringify({
            t: "join",
            room,
            id: mpClientId,
            name: profile.name || "Agent",
            skin: profile.characterId,
            install_id: installClientId,
          })
        );
        setMpStatus(`Connected · room ${room}`, true);
        setMpDisconnectDisabled(false);
      };
      sock.onmessage = (ev) => {
        let m;
        try {
          m = JSON.parse(String(ev.data));
        } catch {
          return;
        }
        if (m.t === "join_rejected") {
          setMpStatus(`Could not join: ${String(m.reason || "rejected")}`, false);
          duelPendingStart = false;
          if (mpDuelWaiting) {
            mpDuelWaiting.classList.add("hidden");
          }
          stopDuelBattleHeartbeat();
          duelBattleMeta = null;
          duelIsHost = false;
          return;
        }
        if (m.t === "duel_damage" && m.target === mpClientId) {
          const dmg = Math.max(1, Math.floor(Number(m.dmg) || 1));
          playerHp = Math.max(0, playerHp - dmg);
          hurtInvulT = 0.35;
          screenShake = 0.15;
          spawnTechSparks(px, py);
          updateHud();
          if (mpSocket && mpSocket.readyState === 1) {
            mpSocket.send(JSON.stringify({ t: "duel_hp", id: mpClientId, hp: playerHp }));
          }
          if (playerHp <= 0 && m.shooter && m.shooter !== mpClientId) {
            mpSocket?.send(JSON.stringify({ t: "duel_elim", winner: m.shooter, loser: mpClientId }));
            endDuel(false);
          }
          return;
        }
        if (m.t === "duel_hp" && m.id !== mpClientId) {
          duelOpponentHpDisplay = clamp(Number(m.hp) || 0, 0, DUEL_MAX_HP);
          updateHud();
          return;
        }
        if (m.t === "duel_elim") {
          const w = String(m.winner || "");
          const l = String(m.loser || "");
          if (w && l && (w === mpClientId || l === mpClientId)) {
            endDuel(w === mpClientId);
          }
          return;
        }
        if (m.t === "duel_start") {
          const bf = clamp(Math.floor(Number(m.bf) || 0), 0, 2);
          if (duelPendingStart && !duelMode) {
            void startDuelMissionFromNetwork(bf);
          }
          return;
        }
        if (m.t === "peer_join" && m.id !== mpClientId) {
          remotePeers.set(m.id, {
            x: VIEW_W / 2,
            y: VIEW_H / 2,
            a: 0,
            skin: String(m.skin || "ember"),
            name: String(m.name || "Agent"),
            installId: String(m.install_id || ""),
            seen: performance.now(),
          });
          postToExtension({
            type: "mp-peer-joined",
            name: String(m.name || "Agent"),
            room: mpCurrentRoom || room,
          });
          if (duelPendingStart && duelIsHost && String(room).toUpperCase().startsWith("DUEL-")) {
            duelPendingStart = false;
            const bf = clamp(Math.floor(duelSelectedBattlefield) || 0, 0, 2);
            if (mpSocket && mpSocket.readyState === 1) {
              mpSocket.send(JSON.stringify({ t: "duel_start", bf }));
            }
            void startDuelMissionFromNetwork(bf);
          }
        }
        if (m.t === "peer_leave") {
          const leftId = String(m.id || "");
          let forfeitOpp = null;
          if (duelMode && playing && leftId && leftId !== mpClientId) {
            const peer = remotePeers.get(leftId);
            if (peer) {
              forfeitOpp = { name: peer.name, installId: peer.installId };
            }
          }
          remotePeers.delete(leftId);
          if (forfeitOpp) {
            endDuel(true, forfeitOpp);
          }
        }
        if (m.t === "state" && m.id !== mpClientId) {
          const peer = remotePeers.get(m.id) || {
            x: m.x,
            y: m.y,
            a: m.a,
            skin: "ember",
            name: "Agent",
            installId: "",
            seen: performance.now(),
          };
          peer.x = Number(m.x);
          peer.y = Number(m.y);
          peer.a = Number(m.a);
          peer.seen = performance.now();
          if (m.install_id != null) {
            peer.installId = String(m.install_id);
          }
          remotePeers.set(m.id, peer);
        }
        if (m.t === "shoot" && m.id !== mpClientId) {
          remoteShots.push({
            x: Number(m.x),
            y: Number(m.y),
            a: Number(m.a),
            t: 0.2,
          });
        }
      };
      sock.onerror = () => {
        setMpStatus("Socket error — is mp-relay running?", false);
      };
      sock.onclose = () => {
        if (mpSocket === sock) {
          if (duelMode && playing) {
            endDuel(false);
          }
          mpSocket = null;
          mpCurrentRoom = "";
          setMpConnectDisabled(false);
          setMpDisconnectDisabled(true);
          setMpStatus("Disconnected", false);
        }
      };
    } catch {
      setMpStatus("Could not open WebSocket", false);
      setMpConnectDisabled(false);
    }
  }

  function broadcastMpState() {
    if (!mpSocket || mpSocket.readyState !== 1 || !playing) {
      return;
    }
    mpSocket.send(
      JSON.stringify({
        t: "state",
        x: px,
        y: py,
        a: faceAngle,
        install_id: installClientId,
      })
    );
  }

  function broadcastMpShoot(sx, sy, ang) {
    if (!mpSocket || mpSocket.readyState !== 1) {
      return;
    }
    mpSocket.send(
      JSON.stringify({
        t: "shoot",
        x: sx,
        y: sy,
        a: ang,
      })
    );
  }

  function syncOperCarouselIndexFromProfile() {
    const ix = CHARACTERS.findIndex((c) => c.id === profile.characterId);
    operCarouselIndex = ix >= 0 ? ix : 0;
  }

  function insetGlowFromAccent(hex, alpha) {
    if (typeof hex === "string" && hex.startsWith("#") && hex.length === 7) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `inset 0 0 100px rgba(${r},${g},${b},${alpha})`;
    }
    return `inset 0 0 90px rgba(100, 200, 255, ${alpha})`;
  }

  function renderOperCarouselPanel() {
    const c = CHARACTERS[operCarouselIndex];
    if (!c) {
      return;
    }
    if (operShowcaseName) {
      operShowcaseName.textContent = c.name;
      operShowcaseName.style.color = "#f0f4f8";
      operShowcaseName.style.textShadow = `0 0 28px ${c.accent}55`;
    }
    if (operShowcaseLore) {
      operShowcaseLore.textContent = c.lore || c.note;
    }
    if (operCarouselGlow) {
      operCarouselGlow.style.boxShadow = insetGlowFromAccent(c.accent, 0.28);
    }
    if (operShowcaseStats) {
      operShowcaseStats.innerHTML = `
        <div class="char-stat-row"><label>SPD</label><div class="char-stat-track"><span class="char-stat-fill" style="width:${Math.round(c.statSpeed * 100)}%"></span></div></div>
        <div class="char-stat-row"><label>FP</label><div class="char-stat-track"><span class="char-stat-fill" style="width:${Math.round(c.statFire * 100)}%"></span></div></div>
        <div class="char-stat-row"><label>STL</label><div class="char-stat-track"><span class="char-stat-fill" style="width:${Math.round(c.statStealth * 100)}%"></span></div></div>
      `;
    }
    if (operCarouselDots) {
      const dots = operCarouselDots.querySelectorAll(".oper-dot");
      for (let i = 0; i < dots.length; i++) {
        const on = i === operCarouselIndex;
        dots[i].classList.toggle("oper-dot--active", on);
        dots[i].style.setProperty("--dot-color", CHARACTERS[i].accent);
        dots[i].setAttribute("aria-current", on ? "true" : "false");
      }
    }
  }

  function setOperCarouselIndex(ix) {
    const n = CHARACTERS.length;
    if (n === 0) {
      return;
    }
    operCarouselIndex = ((ix % n) + n) % n;
    profile.characterId = CHARACTERS[operCarouselIndex].id;
    saveProfile();
    renderOperCarouselPanel();
  }

  /**
   * @param {CanvasRenderingContext2D} sctx
   * @param {typeof CHARACTERS[0]} skin
   * @param {number} time
   */
  function drawOperativeShowcase(sctx, skin, time) {
    if (!sctx || !skin) {
      return;
    }
    const w = sctx.canvas.width;
    const h = sctx.canvas.height;
    sctx.clearRect(0, 0, w, h);
    const bg = sctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "rgba(35, 48, 68, 0.45)");
    bg.addColorStop(1, "rgba(12, 14, 20, 0.75)");
    sctx.fillStyle = bg;
    sctx.fillRect(0, 0, w, h);

    const portraitImg = getOperativePortraitForSkin(skin);
    if (portraitImg && portraitImg.naturalWidth > 0) {
      const bob = Math.sin(time * 2.75) * 5;
      const cx = w / 2;
      const cy = h / 2 + bob;
      const maxW = w * 0.94;
      const maxH = h * 0.94;
      let dw = portraitImg.naturalWidth;
      let dh = portraitImg.naturalHeight;
      const sc = Math.min(maxW / dw, maxH / dh);
      dw *= sc;
      dh *= sc;
      sctx.save();
      sctx.translate(cx, cy);
      sctx.filter = "none";
      sctx.drawImage(portraitImg, -dw / 2, -dh / 2, dw, dh);
      sctx.restore();
      sctx.save();
      sctx.strokeStyle = skin.accent;
      sctx.globalAlpha = 0.42;
      sctx.lineWidth = 2;
      const ringR = Math.max(dw, dh) * 0.38;
      sctx.beginPath();
      sctx.arc(cx, cy + bob, ringR, 0, Math.PI * 2);
      sctx.stroke();
      sctx.restore();
      return;
    }

    const scale = 4.25;
    const R = PLAYER_R;
    const cx = w / 2;
    const cy = h / 2 + 14;
    const bob = Math.sin(time * 2.75) * 2.8;
    const faceAngle = -Math.PI / 2;

    sctx.save();
    sctx.translate(cx, cy + bob);
    sctx.rotate(faceAngle);
    sctx.scale(scale, scale);

    sctx.fillStyle = skin.body;
    sctx.beginPath();
    sctx.arc(0, 0, R, 0, Math.PI * 2);
    sctx.fill();
    sctx.fillStyle = skin.hood;
    sctx.beginPath();
    sctx.arc(-2, 0, R - 2, 0, Math.PI * 2);
    sctx.fill();
    sctx.fillStyle = skin.hood;
    sctx.beginPath();
    sctx.moveTo(4, -R * 0.85);
    sctx.quadraticCurveTo(R + 5, 0, 4, R * 0.85);
    sctx.lineTo(-2, R * 0.45);
    sctx.lineTo(-2, -R * 0.45);
    sctx.closePath();
    sctx.fill();
    sctx.strokeStyle = "rgba(255,255,255,0.16)";
    sctx.lineWidth = 1 / scale;
    sctx.stroke();
    sctx.fillStyle = "#c8d0e0";
    sctx.beginPath();
    sctx.arc(5, -3.5, 2.1, 0, Math.PI * 2);
    sctx.arc(5, 3.5, 2.1, 0, Math.PI * 2);
    sctx.fill();
    sctx.fillStyle = "#0a0c10";
    sctx.beginPath();
    sctx.arc(6, -3.5, 0.9, 0, Math.PI * 2);
    sctx.arc(6, 3.5, 0.9, 0, Math.PI * 2);
    sctx.fill();
    sctx.fillStyle = skin.gun;
    sctx.fillRect(R - 2, -4, 14, 8);
    sctx.strokeStyle = skin.accent;
    sctx.lineWidth = 1.2 / scale;
    sctx.strokeRect(R - 2, -4, 14, 8);

    sctx.restore();

    sctx.fillStyle = "rgba(0,0,0,0.38)";
    sctx.beginPath();
    sctx.ellipse(cx, cy + R * scale * 0.82 + bob, R * scale * 0.95, R * scale * 0.34, 0, 0, Math.PI * 2);
    sctx.fill();

    sctx.save();
    sctx.strokeStyle = skin.accent;
    sctx.globalAlpha = 0.35;
    sctx.lineWidth = 2;
    sctx.beginPath();
    sctx.arc(cx, cy + bob, R * scale * 1.08, 0, Math.PI * 2);
    sctx.stroke();
    sctx.restore();
  }

  function buildCharGrid() {
    if (!operShowcaseCanvas || !operShowcaseCtx) {
      return;
    }
    if (!operCarouselInited) {
      operCarouselInited = true;
      if (btnOperPrev) {
        btnOperPrev.addEventListener("click", () => {
          playUiClick();
          setOperCarouselIndex(operCarouselIndex - 1);
        });
      }
      if (btnOperNext) {
        btnOperNext.addEventListener("click", () => {
          playUiClick();
          setOperCarouselIndex(operCarouselIndex + 1);
        });
      }
      if (operCarouselDots) {
        operCarouselDots.innerHTML = "";
        for (let i = 0; i < CHARACTERS.length; i++) {
          const d = document.createElement("button");
          d.type = "button";
          d.className = "oper-dot";
          d.setAttribute("aria-label", `Select ${CHARACTERS[i].name}`);
          const idx = i;
          d.addEventListener("click", () => {
            playUiClick();
            setOperCarouselIndex(idx);
          });
          operCarouselDots.appendChild(d);
        }
      }
    }
    syncOperCarouselIndexFromProfile();
    renderOperCarouselPanel();
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }

  function normalizeAngle(a) {
    while (a > Math.PI) {
      a -= Math.PI * 2;
    }
    while (a < -Math.PI) {
      a += Math.PI * 2;
    }
    return a;
  }

  function angleDiff(a, b) {
    return normalizeAngle(a - b);
  }

  function segmentBlocksAabb(ax, ay, bx, by, minX, minY, maxX, maxY) {
    const dx = bx - ax;
    const dy = by - ay;
    let t0 = 0;
    let t1 = 1;

    const clip = (p, q) => {
      if (Math.abs(p) < 1e-9) {
        return q < 0 ? false : true;
      }
      const r = q / p;
      if (p < 0) {
        if (r > t1) {
          return false;
        }
        if (r > t0) {
          t0 = r;
        }
      } else {
        if (r < t0) {
          return false;
        }
        if (r < t1) {
          t1 = r;
        }
      }
      return true;
    };

    if (!clip(-dx, ax - minX)) {
      return false;
    }
    if (!clip(dx, maxX - ax)) {
      return false;
    }
    if (!clip(-dy, ay - minY)) {
      return false;
    }
    if (!clip(dy, maxY - ay)) {
      return false;
    }
    const eps = 0.015;
    return t0 < t1 && t1 > eps && t0 < 1 - eps;
  }

  function lineOfSightClear(gx, gy, tx, ty) {
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (!isSolidObstacle(o)) {
        continue;
      }
      if (segmentBlocksAabb(gx, gy, tx, ty, o.x, o.y, o.x + o.w, o.y + o.h)) {
        return false;
      }
    }
    return true;
  }

  function distSq(ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    return dx * dx + dy * dy;
  }

  function circleRectResolve(x, y, r, o) {
    const cx = clamp(x, o.x, o.x + o.w);
    const cy = clamp(y, o.y, o.y + o.h);
    const dx = x - cx;
    const dy = y - cy;
    const d = Math.hypot(dx, dy);
    if (d < 1e-6 || d >= r) {
      return { x, y };
    }
    const nx = dx / d;
    const ny = dy / d;
    return { x: cx + nx * r, y: cy + ny * r };
  }

  function resolvePlayerAgainstObstacles(x, y, r) {
    let ox = x;
    let oy = y;
    for (let iter = 0; iter < 4; iter++) {
      let moved = false;
      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i];
        if (!isSolidObstacle(o)) {
          continue;
        }
        const p = circleRectResolve(ox, oy, r, o);
        if (p.x !== ox || p.y !== oy) {
          ox = p.x;
          oy = p.y;
          moved = true;
        }
      }
      if (!moved) {
        break;
      }
    }
    return { x: ox, y: oy };
  }

  function pointInObstacle(x, y) {
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (!isSolidObstacle(o)) {
        continue;
      }
      if (x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h) {
        return true;
      }
    }
    return false;
  }

  function guardSeesPlayer(g) {
    if (g.hp <= 0) {
      return false;
    }
    const d2 = distSq(g.x, g.y, px, py);
    if (d2 > g.visionR * g.visionR) {
      return false;
    }
    const toP = Math.atan2(py - g.y, px - g.x);
    if (Math.abs(angleDiff(toP, g.angle)) > g.visionHalf) {
      return false;
    }
    return lineOfSightClear(g.x, g.y, px, py);
  }

  /**
   * @param {number} bf 0 = Grid (classic scaled), 1 = Warehouse, 2 = Nexus
   * @returns {{ interior: object[], pickupPlaces: { x: number, y: number, i: number }[], guardTemplates: object[] }}
   */
  function getBattlefieldPlan(bf, vw, vh) {
    const sx = (x) => Math.round((x * vw) / 720);
    const sy = (y) => Math.round((y * vh) / 380);
    const sw = (w) => Math.max(8, Math.round((w * vw) / 720));
    const sh = (h) => Math.max(8, Math.round((h * vh) / 380));
    const vr = (r) => Math.max(90, Math.round((r * vw) / 720));

    const scaleGuard = (g) => ({
      ...g,
      x: sx(g.x),
      y: sy(g.y),
      visionR: vr(g.visionR),
      path: g.path.map((p) => ({ x: sx(p.x), y: sy(p.y) })),
    });

    if (bf === 1) {
      return {
        interior: [
          { x: 100, y: 68, w: 600, h: 18, kind: "brick" },
          { x: 100, y: 198, w: 600, h: 18, kind: "brick" },
          { x: 100, y: 318, w: 400, h: 18, kind: "brick" },
          { x: 388, y: 86, w: 20, h: 100, kind: "brick" },
          { x: 580, y: 216, w: 20, h: 95, kind: "brick" },
          { x: 220, y: 128, w: 46, h: 46, kind: "crate", hp: 4, maxHp: 4 },
          { x: 662, y: 98, w: 44, h: 44, kind: "crate", hp: 3, maxHp: 3 },
          { x: 520, y: 248, w: 48, h: 48, kind: "crate", hp: 4, maxHp: 4 },
        ],
        pickupPlaces: [
          { x: 200, y: 128, i: 0 },
          { x: 480, y: 128, i: 1 },
          { x: 720, y: 128, i: 2 },
          { x: 300, y: 258, i: 3 },
          { x: 520, y: 258, i: 4 },
          { x: 700, y: 258, i: 5 },
          { x: 420, y: 358, i: 6 },
          { x: 160, y: 358, i: 7 },
        ],
        guardTemplates: [
          {
            x: 720,
            y: 280,
            angle: -Math.PI / 2,
            path: [
              { x: 720, y: 280 },
              { x: 720, y: 100 },
            ],
            wp: 0,
            speed: 52,
            visionR: 158,
            visionHalf: (38 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
          {
            x: 450,
            y: 248,
            angle: Math.PI,
            path: [
              { x: 450, y: 248 },
              { x: 200, y: 248 },
            ],
            wp: 0,
            speed: 44,
            visionR: 142,
            visionHalf: (36 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
          {
            x: 140,
            y: 140,
            angle: 0,
            path: [
              { x: 140, y: 140 },
              { x: 300, y: 140 },
            ],
            wp: 0,
            speed: 48,
            visionR: 132,
            visionHalf: (34 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
        ],
      };
    }

    if (bf === 2) {
      return {
        interior: [
          { x: 300, y: 130, w: 200, h: 20, kind: "brick" },
          { x: 388, y: 78, w: 22, h: 180, kind: "brick" },
          { x: 72, y: 175, w: 200, h: 18, kind: "brick" },
          { x: 528, y: 235, w: 220, h: 18, kind: "brick" },
          { x: 130, y: 275, w: 50, h: 50, kind: "crate", hp: 4, maxHp: 4 },
          { x: 630, y: 310, w: 46, h: 46, kind: "crate", hp: 3, maxHp: 3 },
          { x: 480, y: 95, w: 44, h: 44, kind: "crate", hp: 4, maxHp: 4 },
        ],
        pickupPlaces: [
          { x: 200, y: 95, i: 0 },
          { x: 620, y: 95, i: 1 },
          { x: 750, y: 200, i: 2 },
          { x: 520, y: 330, i: 3 },
          { x: 250, y: 330, i: 4 },
          { x: 400, y: 200, i: 5 },
          { x: 95, y: 250, i: 6 },
          { x: 700, y: 350, i: 7 },
        ],
        guardTemplates: [
          {
            x: 680,
            y: 320,
            angle: Math.PI,
            path: [
              { x: 680, y: 320 },
              { x: 480, y: 320 },
            ],
            wp: 0,
            speed: 50,
            visionR: 160,
            visionHalf: (37 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
          {
            x: 360,
            y: 200,
            angle: -Math.PI / 2,
            path: [
              { x: 360, y: 200 },
              { x: 360, y: 95 },
            ],
            wp: 0,
            speed: 46,
            visionR: 138,
            visionHalf: (35 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
          {
            x: 150,
            y: 220,
            angle: 0,
            path: [
              { x: 150, y: 220 },
              { x: 320, y: 220 },
            ],
            wp: 0,
            speed: 48,
            visionR: 128,
            visionHalf: (34 * Math.PI) / 180,
            hp: 4,
            shootCd: 0.55,
          },
        ],
      };
    }

    const interior = [
      { x: sx(180), y: sy(55), w: sw(200), h: sh(18), kind: "brick" },
      { x: sx(420), y: sy(55), w: sw(140), h: sh(18), kind: "brick" },
      { x: sx(95), y: sy(130), w: sw(160), h: sh(18), kind: "brick" },
      { x: sx(300), y: sy(115), w: sw(22), h: sh(95), kind: "brick" },
      { x: sx(455), y: sy(125), w: sw(170), h: sh(18), kind: "brick" },
      { x: sx(520), y: sy(200), w: sw(22), h: sh(110), kind: "brick" },
      { x: sx(200), y: sy(235), w: sw(210), h: sh(18), kind: "brick" },
      { x: sx(38), y: sy(200), w: sw(22), h: sh(95), kind: "brick" },
      { x: sx(250), y: sy(165), w: sw(52), h: sh(52), kind: "crate", hp: 4, maxHp: 4 },
      { x: sx(600), y: sy(72), w: sw(48), h: sh(48), kind: "crate", hp: 4, maxHp: 4 },
      { x: sx(130), y: sy(72), w: sw(44), h: sh(44), kind: "crate", hp: 3, maxHp: 3 },
      { x: sx(385), y: sy(200), w: sw(48), h: sh(48), kind: "crate", hp: 4, maxHp: 4 },
    ];
    const pickupPlaces = [
      { x: sx(360), y: sy(95), i: 0 },
      { x: sx(230), y: sy(185), i: 1 },
      { x: sx(640), y: sy(160), i: 2 },
      { x: sx(400), y: sy(280), i: 3 },
      { x: sx(150), y: sy(280), i: 4 },
      { x: sx(520), y: sy(320), i: 5 },
      { x: sx(320), y: sy(320), i: 6 },
      { x: sx(95), y: sy(320), i: 7 },
    ];
    const guardTemplates = [
      {
        x: 650,
        y: 300,
        angle: -Math.PI / 2,
        path: [
          { x: 650, y: 300 },
          { x: 650, y: 118 },
        ],
        wp: 0,
        speed: 52,
        visionR: 155,
        visionHalf: (38 * Math.PI) / 180,
        hp: 4,
        shootCd: 0.55,
      },
      {
        x: 400,
        y: 258,
        angle: Math.PI,
        path: [
          { x: 400, y: 258 },
          { x: 200, y: 258 },
        ],
        wp: 0,
        speed: 44,
        visionR: 140,
        visionHalf: (36 * Math.PI) / 180,
        hp: 4,
        shootCd: 0.55,
      },
      {
        x: 120,
        y: 150,
        angle: 0,
        path: [
          { x: 120, y: 150 },
          { x: 280, y: 150 },
        ],
        wp: 0,
        speed: 48,
        visionR: 130,
        visionHalf: (34 * Math.PI) / 180,
        hp: 4,
        shootCd: 0.55,
      },
    ].map(scaleGuard);

    return { interior, pickupPlaces, guardTemplates };
  }

  function readDuelBattlefieldFromUI() {
    const el = document.querySelector('input[name="mp-duel-bf"]:checked');
    const v = el ? parseInt(el.value, 10) : 0;
    return clamp(Number.isFinite(v) ? v : 0, 0, 2);
  }

  function getDuelObstacleLayout(viewW, viewH, bfIdx) {
    const m = 12;
    const cx = viewW * 0.5;
    const cy = viewH * 0.5;
    const border = [
      { x: 0, y: 0, w: viewW, h: m, kind: "brick" },
      { x: 0, y: viewH - m, w: viewW, h: m, kind: "brick" },
      { x: 0, y: 0, w: m, h: viewH, kind: "brick" },
      { x: viewW - m, y: 0, w: m, h: viewH, kind: "brick" },
    ];
    const idx = clamp(Math.floor(bfIdx) || 0, 0, 2);
    if (idx === 0) {
      return [
        ...border,
        { x: cx - 16, y: cy - 72, w: 32, h: 144, kind: "brick" },
        { x: cx - 120, y: cy - 22, w: 44, h: 44, kind: "brick" },
        { x: cx + 76, y: cy - 22, w: 44, h: 44, kind: "brick" },
      ];
    }
    if (idx === 1) {
      return [
        ...border,
        { x: cx - 90, y: cy - 18, w: 180, h: 36, kind: "brick" },
        { x: cx - 40, y: cy - 100, w: 80, h: 28, kind: "brick" },
        { x: cx - 40, y: cy + 72, w: 80, h: 28, kind: "brick" },
      ];
    }
    return [
      ...border,
      { x: m + 8, y: cy - 50, w: 36, h: 100, kind: "brick" },
      { x: viewW - m - 44, y: cy - 50, w: 36, h: 100, kind: "brick" },
      { x: cx - 24, y: m + 40, w: 48, h: 40, kind: "brick" },
      { x: cx - 24, y: viewH - m - 80, w: 48, h: 40, kind: "brick" },
    ];
  }

  function buildLevel() {
    const dm = getDifficultyMods();
    const vExtra = (dm.visionGapDeg * Math.PI) / 180;
    playerMaxHp = 3;
    playerHp = playerMaxHp;
    hurtInvulT = 0;
    scorchMarks = [];
    particles = [];
    paused = false;
    screenShake = 0;
    bossWarnFlash = 0;
    missionStartedAt = performance.now();

    if (duelMode) {
      const cy = VIEW_H * 0.5;
      playerMaxHp = DUEL_MAX_HP;
      playerHp = playerMaxHp;
      obstacles = getDuelObstacleLayout(VIEW_W, VIEW_H, duelActiveBattlefield);
      pickups = [];
      lootTotal = 0;
      lootGot = 0;
      guards = [];
      bullets = [];
      bosses = [];
      shotsFired = 0;
      nextBossAtShot = 999999;
      fireCooldown = 0;
      gunUpgraded = false;
      muzzleFlash = 0;
      firedThisRun = 0;
      guardsKilled = 0;
      if (duelIsHost) {
        px = 96;
        py = cy;
        faceAngle = 0;
      } else {
        px = VIEW_W - 96;
        py = cy;
        faceAngle = Math.PI;
      }
      vx = 0;
      vy = 0;
      playerWalkPhase = 0;
      return;
    }

    const m = 12;
    const bf = clamp(Number(settings.battlefield) || 0, 0, 2);
    const plan = getBattlefieldPlan(bf, VIEW_W, VIEW_H);

    obstacles = [
      { x: 0, y: 0, w: VIEW_W, h: m, kind: "brick" },
      { x: 0, y: VIEW_H - m, w: VIEW_W, h: m, kind: "brick" },
      { x: 0, y: 0, w: m, h: VIEW_H, kind: "brick" },
      { x: VIEW_W - m, y: 0, w: m, h: VIEW_H, kind: "brick" },
      ...plan.interior,
    ];

    pickups = plan.pickupPlaces.map(({ x, y, i }) => {
      const spec = TECH_PICKUPS[i];
      return {
        x,
        y,
        label: spec.label,
        bg: spec.bg,
        fg: spec.fg,
        gunUpgrade: !!spec.gunUpgrade,
        collected: false,
      };
    });
    lootTotal = pickups.length;
    lootGot = 0;

    const guardMk = (g) => ({
      ...g,
      baseSpeed: g.speed * dm.guardMul,
      speed: g.speed * dm.guardMul,
      visionHalf: g.visionHalf + vExtra,
      state: "patrol",
      susT: 0,
      inX: g.x,
      inY: g.y,
      pingT: 0,
      alertLossT: 0,
    });

    const gt = plan.guardTemplates;
    const g1 = guardMk(gt[0]);
    const g2 = guardMk(gt[1]);
    const g3 = guardMk(gt[2]);

    if (settings.difficulty === "rookie") {
      guards = [g1];
    } else if (settings.difficulty === "phantom") {
      guards = [g1, g2, g3];
    } else {
      guards = [g1, g2];
    }

    bullets = [];
    bosses = [];
    shotsFired = 0;
    nextBossAtShot = 7;
    fireCooldown = 0;
    gunUpgraded = false;
    muzzleFlash = 0;
    firedThisRun = 0;
    guardsKilled = 0;

    px = 72;
    py = VIEW_H - 62;
    vx = 0;
    vy = 0;
    faceAngle = -Math.PI / 2;
    playerWalkPhase = 0;
  }

  function updateHud() {
    if (scoreEl) {
      scoreEl.textContent = `${lootGot}/${lootTotal}`;
    }
    if (heatEl) {
      heatEl.textContent = String(shotsFired);
    }
    if (gunEl) {
      gunEl.textContent = gunUpgraded ? "Mk II · Py" : "Mk I";
    }
    if (hudTagsCount) {
      hudTagsCount.textContent = `${lootGot} / ${lootTotal}`;
    }
    if (hudHeatNum) {
      hudHeatNum.textContent = String(shotsFired);
    }
    const hpPct = playerMaxHp > 0 ? (playerHp / playerMaxHp) * 100 : 0;
    if (hudHpFill) {
      hudHpFill.style.width = `${hpPct}%`;
      hudHpFill.classList.toggle("hud-bar-fill--pulse", hpPct > 0 && hpPct < 34);
    }
    const heatPct = clamp((shotsFired / 36) * 100, 0, 100);
    if (hudHeatFill) {
      hudHeatFill.style.width = `${heatPct}%`;
      hudHeatFill.classList.toggle("hud-bar-fill--heat-warn", shotsFired >= 22);
      hudHeatFill.classList.toggle("hud-bar-fill--heat-max", shotsFired >= 30);
    }
    if (hudGunLabel) {
      hudGunLabel.textContent = gunUpgraded ? "Mk II · Py" : "Mk I";
    }
    if (hudCooldownRing) {
      const cdMax = gunUpgraded ? 0.15 : 0.3;
      const p = fireCooldown <= 0 ? 1 : 1 - fireCooldown / cdMax;
      hudCooldownRing.style.setProperty("--cd", String(clamp(p, 0, 1)));
    }
    if (hudTagsRow) {
      if (duelMode) {
        hudTagsRow.innerHTML = `<span class="hud-duel-opp">Opponent · ${Math.max(0, Math.round(duelOpponentHpDisplay))} HP</span>`;
      } else {
        hudTagsRow.innerHTML = "";
      }
    }
    if (tagDeckGrid && pickups.length && !duelMode) {
      tagDeckGrid.innerHTML = "";
      for (let i = 0; i < pickups.length; i++) {
        const p = pickups[i];
        const span = document.createElement("span");
        span.className = "tag-deck-pill" + (p.collected ? " tag-deck-pill--got" : "");
        span.textContent = p.label.length > 3 ? p.label.slice(0, 2) : p.label;
        span.style.background = p.bg;
        span.style.color = p.fg;
        if (p.gunUpgrade) {
          span.classList.add("tag-deck-pill--py");
        }
        tagDeckGrid.appendChild(span);
      }
    }
    if (tagDeckCountEl) {
      tagDeckCountEl.textContent = `${lootGot} / ${lootTotal}`;
    }
    updateHeatVignette();
    const ph = playing && getDifficultyMods().phantomHud;
    ingameHud?.classList.toggle("ingame-hud--phantom", ph);
    ingameHudFoot?.classList.toggle("ingame-hud--phantom", ph);
  }

  function updateHeatVignette() {
    if (!heatVignette) {
      return;
    }
    const h = clamp(shotsFired / 34, 0, 1);
    heatVignette.style.opacity = String(0.12 + h * 0.62);
    heatVignette.classList.toggle("heat-vignette--max", shotsFired >= 28);
  }

  function refreshHudPortrait() {
    if (!portraitCtx || !hudPortrait) {
      return;
    }
    const skin = getSkin();
    const w = hudPortrait.width;
    const h = hudPortrait.height;
    portraitCtx.clearRect(0, 0, w, h);
    portraitCtx.fillStyle = "rgba(0,0,0,0.45)";
    portraitCtx.fillRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2 + 2;
    const pr = 14;
    portraitCtx.fillStyle = skin.body;
    portraitCtx.beginPath();
    portraitCtx.arc(cx, cy, pr, 0, Math.PI * 2);
    portraitCtx.fill();
    portraitCtx.fillStyle = skin.hood;
    portraitCtx.beginPath();
    portraitCtx.arc(cx - 2, cy, pr - 2, 0, Math.PI * 2);
    portraitCtx.fill();
    portraitCtx.strokeStyle = skin.accent;
    portraitCtx.lineWidth = 2;
    portraitCtx.strokeRect(4, 4, w - 8, h - 8);
  }

  function dismissIdeWorkModalResume() {
    ideWorkModal?.classList.add("hidden");
    ideWorkModalOpen = false;
    if (ideWorkResumeUnpause) {
      paused = false;
      ideWorkResumeUnpause = false;
    }
    if (idePauseRestore) {
      pauseModal?.classList.remove("hidden");
      idePauseRestore = false;
    }
    canvas?.focus();
  }

  function dismissIdeWorkModalQuit() {
    ideWorkModal?.classList.add("hidden");
    ideWorkModalOpen = false;
    ideWorkResumeUnpause = false;
    idePauseRestore = false;
    if (!playing) {
      return;
    }
    playing = false;
    paused = false;
    stopAmbientLoop();
    buildLevel();
    updateHud();
    pauseModal?.classList.add("hidden");
    setIngameHudChromeHidden(true);
    gameShell?.classList.add("hidden");
    pageRoot?.classList.remove("page-backdrop--game");
    app?.classList.remove("app--playing");
    showMainMenu();
  }

  function showIdeWorkCompleteModal() {
    if (!ideWorkModal) {
      return;
    }
    ideWorkModalOpen = true;
    idePauseRestore = !!(playing && paused);
    if (playing && !paused) {
      paused = true;
      ideWorkResumeUnpause = true;
    } else {
      ideWorkResumeUnpause = false;
    }
    pauseModal?.classList.add("hidden");
    ideWorkModal.classList.remove("hidden");
    btnIdeWorkResume?.focus();
  }

  function showMainMenu() {
    deploySplashModal?.classList.add("hidden");
    ideWorkModal?.classList.add("hidden");
    ideWorkModalOpen = false;
    ideWorkResumeUnpause = false;
    idePauseRestore = false;
    mpLobbyModal?.classList.add("hidden");
    mainMenu?.classList.remove("hidden");
    mainMenu?.setAttribute("aria-hidden", "false");
    gameShell?.classList.add("hidden");
    startModal?.classList.add("hidden");
    setIngameHudChromeHidden(true);
    pageRoot?.classList.remove("page-backdrop--game");
    app?.classList.remove("app--playing");
    if (heatVignette) {
      heatVignette.style.opacity = "0";
    }
  }

  function openBriefing() {
    if (!profile.name) {
      profileModal?.classList.remove("hidden");
      return;
    }
    deploySplashModal?.classList.add("hidden");
    mpLobbyModal?.classList.add("hidden");
    mainMenu?.classList.add("hidden");
    mainMenu?.setAttribute("aria-hidden", "true");
    startModal?.classList.remove("hidden");
    buildCharGrid();
    refreshBriefingStats();
    syncBattlefieldRadios();
  }

  function showMissionStamp() {
    if (!missionStamp) {
      return;
    }
    missionStamp.classList.remove("hidden");
    missionStamp.classList.remove("mission-stamp--pop");
    void missionStamp.offsetWidth;
    missionStamp.classList.add("mission-stamp--pop");
    window.setTimeout(() => {
      missionStamp?.classList.add("hidden");
    }, 1200);
  }

  function pushLeaderboardEntry(entry) {
    try {
      const raw = localStorage.getItem(LEADER_KEY);
      /** @type {object[]} */
      let list = [];
      if (raw) {
        list = JSON.parse(raw);
        if (!Array.isArray(list)) {
          list = [];
        }
      }
      list.push({
        ...entry,
        at: Date.now(),
      });
      list.sort((a, b) => (b.tags || 0) - (a.tags || 0) || (b.heat || 0) - (a.heat || 0) || (a.time || 9999) - (b.time || 9999));
      list = list.slice(0, 10);
      localStorage.setItem(LEADER_KEY, JSON.stringify(list));
    } catch {
      /* ignore */
    }
    if (cloudSupabaseConfigured() && installClientId !== "browser" && profile.name) {
      void supabaseRpc("lot_games_record_run", {
        _install_id: installClientId,
        _display_name: profile.name,
        _won: !!entry.won,
        _tags: Math.max(0, Math.floor(Number(entry.tags) || 0)),
        _total: Math.max(0, Math.floor(Number(entry.total) || 8)),
        _heat: Math.max(0, Math.floor(Number(entry.heat) || 0)),
        _time_seconds: Math.max(0, Number(entry.time) || 0),
      }).catch(() => {});
    }
  }

  async function renderLeaderboardModal() {
    if (!leaderboardList) {
      return;
    }
    leaderboardList.innerHTML = "";
    if (cloudSupabaseConfigured() && installClientId !== "browser") {
      try {
        const res = await supabaseRpc("lot_games_leaderboard_runs", { _limit: 50 });
        if (res.ok) {
          const raw = await res.json();
          const list = unwrapRpcPayload(raw, "lot_games_leaderboard_runs");
          if (Array.isArray(list) && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
              const r = list[i];
              const li = document.createElement("li");
              const tag = r.won ? "✓" : "·";
              const name = r.display_name || "Pilot";
              const t = Number(r.time_seconds) || 0;
              li.textContent = `${tag} ${name} — tags ${r.tags}/${r.total || 8} · heat ${r.heat} · ${t.toFixed(1)}s`;
              leaderboardList.appendChild(li);
            }
            return;
          }
        }
      } catch {
        /* fall through to local */
      }
    }
    try {
      const raw = localStorage.getItem(LEADER_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list) || !list.length) {
        const li = document.createElement("li");
        li.textContent = "No runs yet — finish a mission.";
        leaderboardList.appendChild(li);
        return;
      }
      for (let i = 0; i < list.length; i++) {
        const r = list[i];
        const li = document.createElement("li");
        const tag = r.won ? "✓" : "·";
        li.textContent = `${tag} ${r.name || "Pilot"} — tags ${r.tags}/${r.total || 8} · heat ${r.heat} · ${(r.time || 0).toFixed(1)}s`;
        leaderboardList.appendChild(li);
      }
    } catch {
      leaderboardList.innerHTML = "<li>Could not read leaderboard.</li>";
    }
  }

  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderProfileView() {
    if (!profileViewBody) {
      return;
    }
    const wr = profile.runs ? Math.round((profile.wins / profile.runs) * 100) : 0;
    const skin = getSkin();
    profileViewBody.innerHTML = `
      <div class="profile-view-grid">
        <div class="profile-view-portrait" style="--accent:${skin.accent}"></div>
        <div>
          <p class="profile-view-name">${escHtml(profile.name || "—")}</p>
          <p class="profile-view-op">Operative · ${skin.name}</p>
          <div class="stat-bars">
            <div class="stat-row"><span>Runs</span><div class="stat-bar"><span style="width:${Math.min(100, profile.runs * 5)}%"></span></div><b>${profile.runs}</b></div>
            <div class="stat-row"><span>Wins</span><div class="stat-bar"><span style="width:${wr}%"></span></div><b>${profile.wins}</b></div>
            <div class="stat-row"><span>Tags (career)</span><div class="stat-bar"><span style="width:${Math.min(100, (profile.totalTags || 0) / 2)}%"></span></div><b>${profile.totalTags || 0}</b></div>
            <div class="stat-row"><span>Heat (career)</span><div class="stat-bar stat-bar--heat"><span style="width:${Math.min(100, (profile.totalHeat || 0) / 5)}%"></span></div><b>${profile.totalHeat || 0}</b></div>
          </div>
        </div>
      </div>`;
  }

  function playUiHover() {
    audio.beep(660, 0.04, 0.025);
  }

  function playUiClick() {
    audio.beep(440, 0.05, 0.035);
  }

  function unlockAchievement(id, label) {
    if (achievementsUnlocked.has(id)) {
      return;
    }
    achievementsUnlocked.add(id);
    saveAchievements();
    if (achievementToast) {
      achievementToast.textContent = `Unlocked · ${label}`;
      achievementToast.classList.remove("hidden");
      window.setTimeout(() => achievementToast?.classList.add("hidden"), 2800);
    }
    playUiClick();
  }

  function playAlertSound() {
    audio.beep(220, 0.06, 0.045);
    window.setTimeout(() => audio.beep(180, 0.08, 0.04), 60);
  }

  function playBossSpawnSound() {
    audio.beep(110, 0.12, 0.06);
    window.setTimeout(() => audio.beep(85, 0.18, 0.055), 100);
  }

  function startAmbientLoop() {
    if (!settings.music || settings.mute) {
      stopAmbientLoop();
      return;
    }
    const ac = audio.ensure();
    if (!ac) {
      return;
    }
    stopAmbientLoop();
    if (ac.state === "suspended") {
      void ac.resume();
    }

    const musicMul = 0.55 * (settings.sfx / 100);
    const master = ac.createGain();
    master.gain.value = 0.22 * musicMul;
    master.connect(ac.destination);

    const padFreqs = [82.41, 123.47, 164.81];
    const pad = [];
    for (let i = 0; i < padFreqs.length; i++) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sine";
      o.frequency.value = padFreqs[i];
      o.detune.value = (i - 1) * 3;
      g.gain.value = [0.5, 0.35, 0.28][i];
      o.connect(g);
      g.connect(master);
      o.start();
      pad.push({ o, g });
    }

    const arpHz = [
      196.0, 246.94, 293.66, 329.63, 392.0, 329.63, 293.66, 261.63, 220.0, 246.94, 293.66, 349.23,
    ];
    let arpStep = 0;
    const pluckMs = 0.11;
    const tick = () => {
      if (!musicOscNodes || musicOscNodes.ac !== ac) {
        return;
      }
      const t = ac.currentTime;
      const f = arpHz[arpStep % arpHz.length];
      arpStep++;
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      const peak = 0.09 * musicMul;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(peak, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.001, t + pluckMs);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + pluckMs + 0.02);
    };

    const intervalMs = Math.round(60000 / (72 * 4));
    const intervalId = window.setInterval(tick, intervalMs);
    musicOscNodes = { pad, master, intervalId, ac };
    tick();
  }

  function stopAmbientLoop() {
    if (!musicOscNodes) {
      return;
    }
    try {
      window.clearInterval(musicOscNodes.intervalId);
      for (let i = 0; i < musicOscNodes.pad.length; i++) {
        const { o, g } = musicOscNodes.pad[i];
        o.stop();
        o.disconnect();
        g.disconnect();
      }
      musicOscNodes.master.disconnect();
    } catch {
      /* ignore */
    }
    musicOscNodes = null;
  }

  function resetGame() {
    playing = false;
    paused = false;
    duelMode = false;
    duelPendingStart = false;
    buildLevel();
    updateHud();
    lastTs = performance.now();
    if (finalLine) {
      finalLine.classList.remove("hidden");
    }
    showProfileGate();
    syncPilotChip();
    refreshBriefingStats();
    stopAmbientLoop();
  }

  function returnToBriefing() {
    playing = false;
    paused = false;
    pauseModal?.classList.add("hidden");
    buildLevel();
    updateHud();
    overlay?.classList.add("hidden");
    stopAmbientLoop();
    openBriefing();
  }

  function openMainMenuFromEnd() {
    playing = false;
    paused = false;
    pauseModal?.classList.add("hidden");
    overlay?.classList.add("hidden");
    buildLevel();
    updateHud();
    stopAmbientLoop();
    showMainMenu();
  }

  function closeDeploySplashToBriefing() {
    deploySplashModal?.classList.add("hidden");
    startModal?.classList.remove("hidden");
    playUiClick();
  }

  function openDeploySplashModal() {
    if (!deploySplashModal || !profile.name) {
      return;
    }
    const skin = CHARACTERS[operCarouselIndex] || getSkin();
    profile.characterId = skin.id;
    saveProfile();
    if (deploySplashName) {
      deploySplashName.textContent = skin.name;
      deploySplashName.style.color = "#f0f4f8";
      deploySplashName.style.textShadow = `0 0 24px ${skin.accent}66`;
    }
    if (deploySplashRole) {
      deploySplashRole.textContent = skin.note || skin.lore || "";
    }
    if (deploySplashPortraitWrap) {
      deploySplashPortraitWrap.style.borderColor = `${skin.accent}99`;
      deploySplashPortraitWrap.style.boxShadow = `0 0 36px ${skin.accent}33, 0 12px 32px rgba(0,0,0,0.45)`;
    }
    const portraitUrl = resolveOperativeImageUrl(skin.portraitFile);
    if (deploySplashPortraitWrap) {
      deploySplashPortraitWrap.classList.toggle("deploy-splash-portrait-wrap--empty", !portraitUrl);
      deploySplashPortraitWrap.classList.remove("deploy-splash-portrait-wrap--broken");
    }
    if (deploySplashImg) {
      deploySplashImg.alt = skin.name;
      deploySplashImg.onerror = () => {
        deploySplashImg.classList.add("deploy-splash-img--missing");
        deploySplashPortraitWrap?.classList.remove("deploy-splash-portrait-wrap--empty");
        deploySplashPortraitWrap?.classList.add("deploy-splash-portrait-wrap--broken");
      };
      deploySplashImg.onload = () => {
        deploySplashImg.classList.remove("deploy-splash-img--missing");
        deploySplashPortraitWrap?.classList.remove("deploy-splash-portrait-wrap--empty");
        deploySplashPortraitWrap?.classList.remove("deploy-splash-portrait-wrap--broken");
      };
      if (portraitUrl) {
        deploySplashImg.src = portraitUrl;
      } else {
        deploySplashImg.removeAttribute("src");
        deploySplashImg.classList.add("deploy-splash-img--missing");
      }
    }
    startModal?.classList.add("hidden");
    deploySplashModal.classList.remove("hidden");
    btnDeploySplashEnter?.focus();
    playUiClick();
  }

  function enterMissionFromSplash() {
    deploySplashModal?.classList.add("hidden");
    startMissionCore();
  }

  function startMissionCore() {
    if (playing) {
      return;
    }
    if (!profile.name) {
      return;
    }
    buildLevel();
    playing = true;
    paused = false;
    startModal?.classList.add("hidden");
    mainMenu?.classList.add("hidden");
    gameShell?.classList.remove("hidden");
    setIngameHudChromeHidden(false);
    pageRoot?.classList.add("page-backdrop--game");
    app?.classList.add("app--playing");
    lastTs = performance.now();
    syncPilotChip();
    refreshHudPortrait();
    updateHud();
    showMissionStamp();
    canvas?.focus();
    startAmbientLoop();
  }

  function beginPlay() {
    if (playing) {
      return;
    }
    if (!profile.name) {
      return;
    }
    openDeploySplashModal();
  }

  function getDuelOpponentEntry() {
    for (const [pid, peer] of remotePeers) {
      if (pid !== mpClientId) {
        return { pid, peer };
      }
    }
    return null;
  }

  function startDuelMissionFromNetwork(battlefieldIdx) {
    if (playing || !profile.name) {
      return;
    }
    duelEndLock = false;
    duelActiveBattlefield = clamp(Math.floor(Number(battlefieldIdx)) || 0, 0, 2);
    duelMode = true;
    duelPendingStart = false;
    duelOpponentHpDisplay = DUEL_MAX_HP;
    mpLobbyModal?.classList.add("hidden");
    if (mpDuelWaiting) {
      mpDuelWaiting.classList.add("hidden");
    }
    if (mpDuelStatus) {
      mpDuelStatus.textContent = "Duel live.";
    }
    buildLevel();
    playing = true;
    paused = false;
    startModal?.classList.add("hidden");
    mainMenu?.classList.add("hidden");
    gameShell?.classList.remove("hidden");
    tagDeckPanel?.classList.add("hidden");
    setIngameHudChromeHidden(false);
    pageRoot?.classList.add("page-backdrop--game");
    app?.classList.add("app--playing");
    lastTs = performance.now();
    syncPilotChip();
    refreshHudPortrait();
    updateHud();
    showMissionStamp();
    canvas?.focus();
    startAmbientLoop();
    if (mpSocket && mpSocket.readyState === 1) {
      mpSocket.send(JSON.stringify({ t: "duel_hp", id: mpClientId, hp: playerHp }));
    }
  }

  function endDuel(won, forfeitOpponent) {
    if (!duelMode || duelEndLock) {
      return;
    }
    duelEndLock = true;
    playing = false;
    paused = false;
    pauseModal?.classList.add("hidden");
    const duration = (performance.now() - missionStartedAt) / 1000;
    let oppName = "Opponent";
    let oppInst = "";
    if (forfeitOpponent && typeof forfeitOpponent === "object") {
      oppName = String(forfeitOpponent.name || "Opponent");
      oppInst = String(forfeitOpponent.installId || "");
    } else {
      const opp = getDuelOpponentEntry();
      if (opp) {
        oppName = opp.peer.name;
        oppInst = String(opp.peer.installId || "");
      }
    }
    if (duelIsHost) {
      void recordDuelToSupabase(won, duration, oppName, oppInst);
      void markBattleDoneSupabase(won ? installClientId : oppInst);
    }
    stopDuelBattleHeartbeat();
    duelBattleMeta = null;
    duelIsHost = false;
    duelPendingStart = false;
    duelMode = false;
    duelOpponentHpDisplay = DUEL_MAX_HP;
    duelActiveBattlefield = 0;
    tagDeckPanel?.classList.remove("hidden");
    disconnectMp();
    saveProfile();
    stopAmbientLoop();
    if (won) {
      playWinSound();
      overlayTitle.textContent = "Duel won";
      overlayReason.textContent = "Opponent eliminated.";
      finalLine?.classList.add("hidden");
      if (finalScoreEl) {
        finalScoreEl.textContent = "1v1";
      }
      runConfetti();
    } else {
      playFailSound();
      overlayTitle.textContent = "Duel lost";
      overlayReason.textContent = "You were eliminated.";
      finalLine?.classList.remove("hidden");
      if (finalScoreEl) {
        finalScoreEl.textContent = "1v1";
      }
    }
    overlay?.classList.remove("hidden");
    gameShell?.classList.remove("hidden");
    setIngameHudChromeHidden(true);
    pageRoot?.classList.remove("page-backdrop--game");
    app?.classList.remove("app--playing");
    void renderDuelHistoryPanel();
    btnRestart?.focus();
  }

  function endMission(won, reasonText) {
    if (!playing) {
      return;
    }
    if (duelMode) {
      return;
    }
    playing = false;
    paused = false;
    pauseModal?.classList.add("hidden");
    profile.runs += 1;
    if (won) {
      profile.wins += 1;
    }
    profile.totalTags = (profile.totalTags || 0) + lootGot;
    profile.totalHeat = (profile.totalHeat || 0) + shotsFired;
    const missionTime = (performance.now() - missionStartedAt) / 1000;
    pushLeaderboardEntry({
      name: profile.name,
      tags: lootGot,
      total: lootTotal,
      heat: shotsFired,
      time: missionTime,
      won,
    });
    if (guardsKilled >= 1) {
      unlockAchievement("first_blood", "First Blood");
    }
    if (won && firedThisRun === 0) {
      unlockAchievement("ghost", "Ghost — no shots fired");
    }
    if (won && missionTime < 60) {
      unlockAchievement("full_stack", "Full Stack — under 60s");
    }
    saveProfile();
    stopAmbientLoop();
    if (won) {
      playWinSound();
      overlayTitle.textContent = "Mission complete";
      overlayReason.textContent = reasonText || "Every stack tag secured.";
      if (finalLine) {
        finalLine.classList.add("hidden");
      }
      if (finalScoreEl) {
        finalScoreEl.textContent = `${lootTotal}/${lootTotal}`;
      }
      runConfetti();
    } else {
      playFailSound();
      overlayTitle.textContent = "Mission failed";
      overlayReason.textContent = reasonText || "";
      if (finalLine) {
        finalLine.classList.remove("hidden");
      }
      if (finalScoreEl) {
        finalScoreEl.textContent = `${lootGot}/${lootTotal}`;
      }
    }
    overlay?.classList.remove("hidden");
    gameShell?.classList.remove("hidden");
    setIngameHudChromeHidden(true);
    pageRoot?.classList.remove("page-backdrop--game");
    app?.classList.remove("app--playing");
    btnRestart?.focus();
  }

  function runConfetti() {
    if (!confettiCanvas) {
      return;
    }
    const c = confettiCanvas.getContext("2d");
    if (!c) {
      return;
    }
    const w = confettiCanvas.width;
    const h = confettiCanvas.height;
    const pieces = [];
    const labs = ["JS", "TS", "{}", "λ", "Py", "▲"];
    for (let i = 0; i < 36; i++) {
      pieces.push({
        x: Math.random() * w,
        y: -10 - Math.random() * 40,
        vy: 40 + Math.random() * 90,
        vx: (Math.random() - 0.5) * 60,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 4,
        lab: labs[(Math.random() * labs.length) | 0],
        col: `hsl(${(Math.random() * 80 + 180) | 0},80%,65%)`,
      });
    }
    let t0 = performance.now();
    let elapsed = 0;
    function frame(now) {
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      elapsed += dt;
      c.clearRect(0, 0, w, h);
      let alive = false;
      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        if (p.y > h + 20) {
          continue;
        }
        alive = true;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.rot);
        c.fillStyle = p.col;
        c.fillRect(-5, -3, 10, 6);
        c.fillStyle = "#fff";
        c.font = '600 7px "JetBrains Mono", monospace';
        c.textAlign = "center";
        c.fillText(p.lab, 0, 2);
        c.restore();
      }
      if (alive && elapsed < 1.85) {
        requestAnimationFrame(frame);
      }
    }
    requestAnimationFrame(frame);
  }

  function getInputDir() {
    let ix = 0;
    let iy = 0;
    if (keys.has("ArrowUp") || keys.has("w") || keys.has("W")) {
      iy -= 1;
    }
    if (keys.has("ArrowDown") || keys.has("s") || keys.has("S")) {
      iy += 1;
    }
    if (keys.has("ArrowLeft") || keys.has("a") || keys.has("A")) {
      ix -= 1;
    }
    if (keys.has("ArrowRight") || keys.has("d") || keys.has("D")) {
      ix += 1;
    }
    const len = Math.hypot(ix, iy);
    if (len < 1e-6) {
      return { x: 0, y: 0 };
    }
    return { x: ix / len, y: iy / len };
  }

  function spawnBullet(sx, sy, angle, speed, dmg, fromPlayer) {
    bullets.push({
      x: sx,
      y: sy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      dmg,
      life: 1.15,
      fromPlayer,
    });
  }

  function spawnEnemyBullet(sx, sy, angle, speed, dmg) {
    spawnBullet(sx, sy, angle, speed, dmg, false);
  }

  function tryFire() {
    if (!playing) {
      return;
    }
    if (fireCooldown > 0) {
      return;
    }
    const cd = gunUpgraded ? 0.15 : 0.3;
    fireCooldown = cd;
    const speed = gunUpgraded ? 500 : 420;
    const dmg = gunUpgraded ? 2 : 1;
    const ox = Math.cos(faceAngle) * 16;
    const oy = Math.sin(faceAngle) * 16;
    shotsFired += 1;
    firedThisRun += 1;
    muzzleFlash = 0.08;
    playShootSound();
    propagateGunfireSound(px, py, 190);

    if (gunUpgraded) {
      const perp = faceAngle + Math.PI / 2;
      const spread = 5;
      spawnBullet(px + ox + Math.cos(perp) * spread, py + oy + Math.sin(perp) * spread, faceAngle, speed, dmg, true);
      spawnBullet(px + ox - Math.cos(perp) * spread, py + oy - Math.sin(perp) * spread, faceAngle, speed, dmg, true);
    } else {
      spawnBullet(px + ox, py + oy, faceAngle, speed, dmg, true);
    }
    broadcastMpShoot(px + ox, py + oy, faceAngle);

    if (!duelMode) {
      while (shotsFired >= nextBossAtShot && bosses.length < 5) {
        spawnBoss();
        nextBossAtShot += 9 + bosses.length * 3;
      }
    }
    updateHud();
  }

  function spawnBoss() {
    const pad = 40;
    const side = (Math.random() * 4) | 0;
    let bx = VIEW_W / 2;
    let by = VIEW_H / 2;
    if (side === 0) {
      bx = pad + Math.random() * (VIEW_W - pad * 2);
      by = pad + 8;
    } else if (side === 1) {
      bx = pad + Math.random() * (VIEW_W - pad * 2);
      by = VIEW_H - pad - 8;
    } else if (side === 2) {
      bx = pad + 8;
      by = pad + Math.random() * (VIEW_H - pad * 2);
    } else {
      bx = VIEW_W - pad - 8;
      by = pad + Math.random() * (VIEW_H - pad * 2);
    }

    const hp = Math.round(16 + shotsFired * 0.7 + bosses.length * 4);
    const landY = by;
    const startY = by - 52;
    const spdMul = settings.difficulty === "phantom" ? 1.1 : 1;
    bosses.push({
      x: bx,
      y: startY,
      landY,
      r: BOSS_BASE_R + Math.min(6, bosses.length * 2),
      hp,
      maxHp: hp,
      speed: clamp(44 + shotsFired * 0.45 + bosses.length * 6, 44, 112) * spdMul,
      shootCd: 1.05 + Math.random() * 0.45,
      windup: 0,
      burstLeft: 0,
      phase: 1,
    });
    playBossSpawnSound();
    bossWarnFlash = 0.45;
  }

  function propagateGunfireSound(sx, sy, radius) {
    for (let i = 0; i < guards.length; i++) {
      const G = guards[i];
      if (G.hp <= 0 || G.state === "alert") {
        continue;
      }
      if (distSq(sx, sy, G.x, G.y) > radius * radius) {
        continue;
      }
      G.state = "suspicious";
      G.inX = sx;
      G.inY = sy;
      G.susT = 3.4;
      G.pingT = 0.85;
    }
  }

  function rippleGuardDown(gx, gy, radius) {
    for (let i = 0; i < guards.length; i++) {
      const G = guards[i];
      if (G.hp <= 0 || G.state === "alert") {
        continue;
      }
      if (distSq(gx, gy, G.x, G.y) > radius * radius) {
        continue;
      }
      G.state = "suspicious";
      G.inX = gx;
      G.inY = gy;
      G.susT = 2.9;
      G.pingT = 0.65;
    }
  }

  function addScorch(x, y) {
    scorchMarks.push({ x, y, t: 0.45 });
  }

  function spawnTechSparks(x, y) {
    for (let k = 0; k < 5; k++) {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 140,
        vy: (Math.random() - 0.5) * 140,
        life: 0.2 + Math.random() * 0.15,
        col: `hsl(${(Math.random() * 60 + 200) | 0},90%,70%)`,
      });
    }
  }

  function updateBullets(dt) {
    for (let b = bullets.length - 1; b >= 0; b--) {
      const B = bullets[b];
      B.x += B.vx * dt;
      B.y += B.vy * dt;
      B.life -= dt;
      if (B.life <= 0 || B.x < 0 || B.x > VIEW_W || B.y < 0 || B.y > VIEW_H) {
        bullets.splice(b, 1);
        continue;
      }

      let wallHit = false;
      for (let i = 0; i < obstacles.length; i++) {
        const o = obstacles[i];
        if (!isSolidObstacle(o)) {
          continue;
        }
        if (B.x >= o.x && B.x <= o.x + o.w && B.y >= o.y && B.y <= o.y + o.h) {
          wallHit = true;
          if (B.fromPlayer && o.kind === "crate" && o.hp != null && o.hp > 0) {
            o.hp -= B.dmg;
            spawnTechSparks(B.x, B.y);
            if (o.hp <= 0) {
              for (let k = 0; k < 10; k++) {
                particles.push({
                  x: B.x,
                  y: B.y,
                  vx: (Math.random() - 0.5) * 160,
                  vy: (Math.random() - 0.5) * 160,
                  life: 0.35,
                  col: "rgba(200,160,110,0.95)",
                });
              }
            }
          } else {
            addScorch(B.x, B.y);
          }
          break;
        }
      }
      if (wallHit) {
        bullets.splice(b, 1);
        continue;
      }

      if (B.fromPlayer && duelMode) {
        const opp = getDuelOpponentEntry();
        if (opp && opp.peer) {
          const peer = opp.peer;
          if (
            distSq(B.x, B.y, peer.x, peer.y) <=
            (BULLET_R + PLAYER_R) * (BULLET_R + PLAYER_R)
          ) {
            bullets.splice(b, 1);
            if (mpSocket && mpSocket.readyState === 1) {
              mpSocket.send(
                JSON.stringify({
                  t: "duel_damage",
                  target: opp.pid,
                  dmg: B.dmg || 1,
                  shooter: mpClientId,
                })
              );
            }
            continue;
          }
        }
      }

      if (!B.fromPlayer) {
        if (hurtInvulT > 0) {
          continue;
        }
        if (distSq(B.x, B.y, px, py) <= (BULLET_R + PLAYER_R) * (BULLET_R + PLAYER_R)) {
          bullets.splice(b, 1);
          playerHp -= 1;
          hurtInvulT = 0.55;
          screenShake = 0.22;
          spawnTechSparks(px, py);
          updateHud();
          if (playerHp <= 0) {
            endMission(false, "Eliminated by hostile fire — use cover and break line of sight.");
            return;
          }
        }
        continue;
      }

      let hit = false;
      for (let g = 0; g < guards.length; g++) {
        const G = guards[g];
        if (G.hp <= 0) {
          continue;
        }
        if (distSq(B.x, B.y, G.x, G.y) <= (BULLET_R + GUARD_R) * (BULLET_R + GUARD_R)) {
          const alive = G.hp > 0;
          G.hp -= B.dmg;
          spawnTechSparks(G.x, G.y);
          if (alive && G.hp <= 0) {
            guardsKilled += 1;
            G.state = "patrol";
            rippleGuardDown(G.x, G.y, 155);
          } else if (G.hp > 0) {
            G.state = "alert";
            G.pingT = 0.5;
          }
          hit = true;
          break;
        }
      }
      if (hit) {
        bullets.splice(b, 1);
        continue;
      }

      for (let k = bosses.length - 1; k >= 0; k--) {
        const Z = bosses[k];
        if (distSq(B.x, B.y, Z.x, Z.y) <= (BULLET_R + Z.r) * (BULLET_R + Z.r)) {
          Z.hp -= B.dmg;
          spawnTechSparks(B.x, B.y);
          bullets.splice(b, 1);
          if (Z.hp <= 0) {
            bosses.splice(k, 1);
          }
          break;
        }
      }
    }
  }

  function updateHostileShooters(dt) {
    const dm = getDifficultyMods();
    for (let i = 0; i < guards.length; i++) {
      const G = guards[i];
      if (G.hp <= 0) {
        continue;
      }
      G.shootCd = Math.max(0, G.shootCd - dt);
      if (!guardSeesPlayer(G)) {
        continue;
      }
      if (G.state !== "alert") {
        continue;
      }
      if (G.shootCd > 0) {
        continue;
      }
      const aim = Math.atan2(py - G.y, px - G.x);
      const muzzle = 14;
      const bspd = 340 * dm.enemyBulletSpeed;
      spawnEnemyBullet(G.x + Math.cos(aim) * muzzle, G.y + Math.sin(aim) * muzzle, aim, bspd, 1);
      G.shootCd = 0.72 + Math.random() * 0.35;
      playEnemyShootSound();
    }

    for (let j = 0; j < bosses.length; j++) {
      const Z = bosses[j];
      if (Z.landY !== undefined && Z.y < Z.landY) {
        continue;
      }
      Z.phase = Z.hp < Z.maxHp * 0.5 ? 2 : 1;
      Z.shootCd = Math.max(0, Z.shootCd - dt);
      const d2 = distSq(Z.x, Z.y, px, py);
      if (d2 > 380 * 380) {
        continue;
      }
      if (Z.shootCd > 0) {
        continue;
      }
      const aim = Math.atan2(py - Z.y, px - Z.x);
      if (!lineOfSightClear(Z.x, Z.y, px, py)) {
        continue;
      }
      const muzzle = Z.r * 0.85;
      const spd = 300 * dm.enemyBulletSpeed;
      if (Z.phase >= 2) {
        spawnEnemyBullet(Z.x + Math.cos(aim) * muzzle, Z.y + Math.sin(aim) * muzzle, aim - 0.14, spd, 1);
        spawnEnemyBullet(Z.x + Math.cos(aim) * muzzle, Z.y + Math.sin(aim) * muzzle, aim, spd, 1);
        spawnEnemyBullet(Z.x + Math.cos(aim) * muzzle, Z.y + Math.sin(aim) * muzzle, aim + 0.14, spd, 1);
        Z.shootCd = 0.5 + Math.random() * 0.22;
      } else {
        spawnEnemyBullet(Z.x + Math.cos(aim) * muzzle, Z.y + Math.sin(aim) * muzzle, aim, spd, 1);
        Z.shootCd = 1.02 + Math.random() * 0.42;
      }
      playEnemyShootSound();
    }
  }

  function updateBosses(dt) {
    for (let i = 0; i < bosses.length; i++) {
      const Z = bosses[i];
      if (Z.landY !== undefined && Z.y < Z.landY) {
        Z.y = Math.min(Z.landY, Z.y + dt * 210);
        continue;
      }
      Z.phase = Z.hp < Z.maxHp * 0.5 ? 2 : 1;
      let sp = Z.speed;
      if (Z.phase >= 2) {
        sp *= 1.28;
      }
      const dx = px - Z.x;
      const dy = py - Z.y;
      const d = Math.hypot(dx, dy) || 1;
      Z.x += (dx / d) * sp * dt;
      Z.y += (dy / d) * sp * dt;
    }
  }

  function checkBossContact() {
    for (let i = 0; i < bosses.length; i++) {
      const Z = bosses[i];
      if (Z.landY !== undefined && Z.y < Z.landY) {
        continue;
      }
      if (distSq(px, py, Z.x, Z.y) <= (PLAYER_R + Z.r * 0.92) * (PLAYER_R + Z.r * 0.92)) {
        endMission(false, "Eliminated by Boss — kite, use cover, and break contact.");
        return;
      }
    }
  }

  function updatePlayer(dt) {
    fireCooldown = Math.max(0, fireCooldown - dt);
    muzzleFlash = Math.max(0, muzzleFlash - dt);
    hurtInvulT = Math.max(0, hurtInvulT - dt);
    screenShake = Math.max(0, screenShake - dt);
    bossWarnFlash = Math.max(0, bossWarnFlash - dt);

    if (keys.has(" ") && fireCooldown <= 0) {
      tryFire();
    }

    const inp = getInputDir();
    const hasInp = inp.x * inp.x + inp.y * inp.y > 0.01;
    let tx = inp.x * PLAYER_MAX_SPEED;
    let ty = inp.y * PLAYER_MAX_SPEED;
    const k = 1 - Math.exp(-VEL_SMOOTH * dt);
    if (hasInp) {
      vx += (tx - vx) * k;
      vy += (ty - vy) * k;
    } else {
      const f = Math.exp(-FRICTION_OFF * dt);
      vx *= f;
      vy *= f;
    }

    let npx = px + vx * dt;
    let npy = py + vy * dt;
    npx = clamp(npx, PLAYER_R + mInset(), VIEW_W - PLAYER_R - mInset());
    npy = clamp(npy, PLAYER_R + mInset(), VIEW_H - PLAYER_R - mInset());

    const r0 = resolvePlayerAgainstObstacles(npx, py, PLAYER_R);
    npx = r0.x;
    const r1 = resolvePlayerAgainstObstacles(npx, npy, PLAYER_R);
    npy = r1.y;
    const r2 = resolvePlayerAgainstObstacles(npx, npy, PLAYER_R);
    npx = r2.x;
    npy = r2.y;

    px = npx;
    py = npy;

    const sp = Math.hypot(vx, vy);
    if (sp > 8) {
      faceAngle = Math.atan2(vy, vx);
    }

    if (sp > 14) {
      playerWalkPhase += dt * sp * 0.62;
    } else {
      playerWalkPhase *= Math.exp(-5 * dt);
    }
  }

  function mInset() {
    return 2;
  }

  function updateGuards(dt) {
    for (let g = 0; g < guards.length; g++) {
      const G = guards[g];
      if (G.hp <= 0) {
        continue;
      }
      G.pingT = Math.max(0, G.pingT - dt);
      const sees = guardSeesPlayer(G);
      if (sees) {
        if (G.state !== "alert") {
          playAlertSound();
        }
        G.state = "alert";
        G.pingT = Math.max(G.pingT, 0.4);
      }

      if (G.state === "alert") {
        if (!sees) {
          G.alertLossT += dt;
          if (G.alertLossT > 1.35) {
            G.state = "patrol";
            G.alertLossT = 0;
          }
        } else {
          G.alertLossT = 0;
        }
        const dx = px - G.x;
        const dy = py - G.y;
        const d = Math.hypot(dx, dy) || 1;
        const step = (G.speed * 0.38 * dt) / d;
        G.x += dx * step;
        G.y += dy * step;
        G.angle = Math.atan2(dy, dx);
        continue;
      }

      if (G.state === "suspicious") {
        G.susT -= dt;
        const dx = G.inX - G.x;
        const dy = G.inY - G.y;
        const d = Math.hypot(dx, dy);
        if (d < 14 || G.susT <= 0) {
          G.state = "patrol";
          continue;
        }
        const step = (G.speed * 0.48 * dt) / d;
        G.x += dx * step;
        G.y += dy * step;
        G.angle = Math.atan2(dy, dx);
        continue;
      }

      const target = G.path[G.wp];
      const dx = target.x - G.x;
      const dy = target.y - G.y;
      const d = Math.hypot(dx, dy);
      if (d < 4) {
        G.wp = (G.wp + 1) % G.path.length;
      } else {
        const step = (G.speed * dt) / d;
        G.x += dx * step;
        G.y += dy * step;
        G.angle = Math.atan2(dy, dx);
      }
    }
  }

  function updatePickups() {
    if (duelMode) {
      return;
    }
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      if (p.collected) {
        continue;
      }
      if (distSq(px, py, p.x, p.y) <= (PLAYER_R + PICKUP_R) * (PLAYER_R + PICKUP_R)) {
        p.collected = true;
        lootGot++;
        if (p.gunUpgrade) {
          gunUpgraded = true;
          playUpgradeSound();
        } else {
          playPickupSound();
        }
        updateHud();
        if (lootGot >= lootTotal) {
          endMission(true, "All stack tags collected — ship it.");
        }
      }
    }
  }

  function drawFloor() {
    const g = ctx.createLinearGradient(0, 0, VIEW_W, VIEW_H);
    g.addColorStop(0, "#1a2838");
    g.addColorStop(0.4, "#243044");
    g.addColorStop(1, "#121a24");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);

    ctx.strokeStyle = "rgba(0,255,200,0.04)";
    ctx.lineWidth = 1;
    const step = 28;
    for (let x = 0; x <= VIEW_W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, VIEW_H);
      ctx.stroke();
    }
    for (let y = 0; y <= VIEW_H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(VIEW_W, y + 0.5);
      ctx.stroke();
    }
    const t = pulseT * 1.2;
    ctx.fillStyle = `rgba(255,100,200,${0.03 + 0.02 * Math.sin(t)})`;
    ctx.fillRect(VIEW_W * 0.65, 12, 3, 26 + Math.sin(t) * 4);
    ctx.fillStyle = `rgba(100,200,255,${0.04 + 0.03 * Math.sin(t * 1.3)})`;
    ctx.fillRect(48, VIEW_H * 0.35, 2, 20);
  }

  function drawObstacle(o) {
    if (o.kind === "brick") {
      const grad = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h);
      grad.addColorStop(0, "#9a3d3a");
      grad.addColorStop(0.5, "#c45a52");
      grad.addColorStop(1, "#7a2f2c");
      ctx.fillStyle = grad;
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.strokeStyle = "rgba(0,0,0,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(o.x + 1, o.y + 1, o.w - 2, o.h - 2);
      const rows = Math.max(1, Math.floor(o.h / 10));
      const cols = Math.max(1, Math.floor(o.w / 22));
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth = 1;
      for (let r = 1; r < rows; r++) {
        const yy = o.y + (r * o.h) / rows;
        ctx.beginPath();
        ctx.moveTo(o.x, yy);
        ctx.lineTo(o.x + o.w, yy);
        ctx.stroke();
      }
      for (let c = 1; c < cols; c++) {
        const xx = o.x + (c * o.w) / cols;
        ctx.beginPath();
        ctx.moveTo(xx, o.y);
        ctx.lineTo(xx, o.y + o.h);
        ctx.stroke();
      }
    } else {
      if (o.hp != null && o.hp <= 0) {
        ctx.fillStyle = "rgba(55,48,40,0.85)";
        ctx.fillRect(o.x, o.y + o.h * 0.55, o.w, o.h * 0.45);
        ctx.fillStyle = "rgba(120,90,65,0.9)";
        for (let k = 0; k < 5; k++) {
          ctx.fillRect(o.x + 4 + k * 6, o.y + o.h * 0.5 - k, 4, 4 + k);
        }
        return;
      }
      const grad = ctx.createLinearGradient(o.x, o.y, o.x + o.w, o.y + o.h);
      grad.addColorStop(0, "#c9e8ff");
      grad.addColorStop(0.45, "#d4b896");
      grad.addColorStop(1, "#7a6048");
      ctx.fillStyle = grad;
      ctx.fillRect(o.x, o.y, o.w, o.h);
      ctx.shadowColor = "rgba(0,240,255,0.12)";
      ctx.shadowBlur = 8;
      ctx.strokeStyle = "rgba(60,40,20,0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(o.x + 1, o.y + 1, o.w - 2, o.h - 2);
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(80,55,30,0.35)";
      ctx.beginPath();
      ctx.moveTo(o.x + 4, o.y + 4);
      ctx.lineTo(o.x + o.w - 4, o.y + o.h - 4);
      ctx.moveTo(o.x + o.w - 4, o.y + 4);
      ctx.lineTo(o.x + 4, o.y + o.h - 4);
      ctx.stroke();
      if (o.hp != null && o.maxHp != null && o.hp < o.maxHp) {
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        const crack = 1 - o.hp / o.maxHp;
        ctx.fillRect(o.x + o.w * 0.2, o.y + o.h * 0.35, o.w * 0.5 * crack, 3);
      }
    }
  }

  function drawVisionCone(g) {
    if (g.hp <= 0) {
      return;
    }
    const r = g.visionR;
    const a0 = g.angle - g.visionHalf;
    const a1 = g.angle + g.visionHalf;
    const grd = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, r);
    if (g.state === "alert") {
      grd.addColorStop(0, "rgba(255,90,90,0.2)");
      grd.addColorStop(0.55, "rgba(255,60,60,0.08)");
      grd.addColorStop(1, "rgba(255,40,40,0)");
    } else if (g.state === "suspicious") {
      grd.addColorStop(0, "rgba(255,220,120,0.18)");
      grd.addColorStop(0.6, "rgba(255,200,80,0.07)");
      grd.addColorStop(1, "rgba(255,180,40,0)");
    } else {
      grd.addColorStop(0, "rgba(255,255,255,0.14)");
      grd.addColorStop(0.65, "rgba(255,255,255,0.06)");
      grd.addColorStop(1, "rgba(255,255,255,0)");
    }
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.moveTo(g.x, g.y);
    ctx.arc(g.x, g.y, r, a0, a1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(g.x, g.y);
    ctx.lineTo(g.x + Math.cos(a0) * r, g.y + Math.sin(a0) * r);
    ctx.moveTo(g.x, g.y);
    ctx.lineTo(g.x + Math.cos(a1) * r, g.y + Math.sin(a1) * r);
    ctx.stroke();
  }

  /** Small on-field marker; full tag labels live in the side tag deck. */
  function drawPickupWaypoint(p, pulse) {
    const bob = Math.sin(pulse) * 1.4;
    const r = 4 + Math.sin(pulse * 1.2) * 0.9;
    ctx.save();
    ctx.translate(p.x, p.y + bob);
    ctx.shadowColor = "rgba(0,0,0,0.45)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 1;
    ctx.fillStyle = p.bg;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    if (p.gunUpgrade) {
      ctx.strokeStyle = "rgba(255,220,100,0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, r + 3, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, r + 1.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  function drawGuardBody(g) {
    if (g.hp <= 0) {
      return;
    }
    ctx.fillStyle = "#1a1a22";
    ctx.beginPath();
    ctx.arc(g.x, g.y, GUARD_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.15)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = "#e8c4a8";
    ctx.beginPath();
    ctx.arc(g.x - 3, g.y - 2, 4.5, 0, Math.PI * 2);
    ctx.arc(g.x + 3, g.y - 2, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#2c2c38";
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(g.angle);
    ctx.fillRect(2, -GUARD_R * 0.35, GUARD_R + 6, GUARD_R * 0.7);
    ctx.restore();

    if (g.hp < 4) {
      const t = g.hp / 4;
      ctx.fillStyle = "rgba(200,60,60,0.85)";
      ctx.fillRect(g.x - 12, g.y - GUARD_R - 7, 24 * t, 3);
      ctx.strokeStyle = "rgba(0,0,0,0.4)";
      ctx.strokeRect(g.x - 12, g.y - GUARD_R - 7, 24, 3);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    if (g.state === "suspicious" && g.pingT > 0) {
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(255,220,120,0.95)";
      ctx.fillText("?", g.x, g.y - GUARD_R - 10);
    } else if (g.state === "alert" && g.pingT > 0) {
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(255,120,120,0.95)";
      ctx.fillText("!", g.x, g.y - GUARD_R - 10);
    }
  }

  function drawBoss(Z) {
    const pulse = 0.6 + 0.4 * Math.sin(performance.now() / 200);
    const grd = ctx.createRadialGradient(Z.x, Z.y, 0, Z.x, Z.y, Z.r);
    grd.addColorStop(0, `rgba(120,40,160,${0.45 * pulse})`);
    grd.addColorStop(0.55, "rgba(60,20,90,0.92)");
    grd.addColorStop(1, "rgba(30,8,45,0.98)");
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(Z.x, Z.y, Z.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,120,200,0.5)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = "#f0c0ff";
    ctx.font = 'bold 9px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("BOSS", Z.x, Z.y - 2);
    const barW = Z.r * 1.6;
    const t = Z.maxHp > 0 ? Z.hp / Z.maxHp : 0;
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.fillRect(Z.x - barW / 2, Z.y + Z.r + 4, barW, 4);
    ctx.fillStyle = "rgba(255,80,140,0.9)";
    ctx.fillRect(Z.x - barW / 2, Z.y + Z.r + 4, barW * t, 4);
  }

  function drawBullets() {
    for (let i = 0; i < bullets.length; i++) {
      const B = bullets[i];
      if (B.fromPlayer) {
        ctx.strokeStyle = "rgba(255,240,160,0.55)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(B.x - B.vx * 0.02, B.y - B.vy * 0.02);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
        ctx.fillStyle = "#fff6c8";
        ctx.strokeStyle = "rgba(255,200,80,0.9)";
      } else {
        ctx.shadowColor = "rgba(255,100,40,0.6)";
        ctx.shadowBlur = 6;
        ctx.fillStyle = "#ff7a4a";
        ctx.strokeStyle = "rgba(255,120,60,0.95)";
      }
      ctx.beginPath();
      ctx.arc(B.x, B.y, BULLET_R, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  function skinTopDownFingerprint(id) {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const u = (h >>> 0) / 2 ** 32;
    const v = (Math.imul(h, 1103515245) >>> 0) / 2 ** 32;
    return {
      torsoRx: 7.8 + u * 1.6,
      torsoRy: 5.9 + v * 1.3,
      headScale: 0.9 + (u + v) * 0.1,
      footRx: 2.7 + v * 0.55,
      handSpread: 6.5 + u * 0.75,
    };
  }

  /**
   * Top-down operative + gun; legs driven by walkPhase (canvas cannot play GIF frames on drawImage).
   */
  function drawTopDownOperative(skin, opts) {
    const {
      x,
      y,
      angle,
      walkPhase,
      bob = 0,
      gunMk2 = false,
      muzzleT = 0,
      alpha = 1,
      drawGun = true,
    } = opts;
    const fp = skinTopDownFingerprint(skin.id);
    const sw = Math.sin(walkPhase);
    const cw = Math.cos(walkPhase);
    const stride = sw * 2.85;
    const sideAlt = sw * 2.05;
    const footFx = cw * 1.05;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y + bob);
    ctx.rotate(angle);

    const shoeFill = "#14161c";
    const shoeEdge = "rgba(245,248,255,0.5)";

    ctx.fillStyle = shoeFill;
    ctx.strokeStyle = shoeEdge;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.ellipse(
      -6.1 + footFx + stride * 0.32,
      -fp.handSpread * 0.52 + sideAlt,
      fp.footRx,
      2.05,
      0,
      0,
      Math.PI * 2
    );
    ctx.ellipse(
      -6.1 + footFx - stride * 0.32,
      fp.handSpread * 0.52 - sideAlt,
      fp.footRx,
      2.05,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.body;
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, fp.torsoRx, fp.torsoRy, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = skin.hood;
    ctx.beginPath();
    const hs = fp.headScale;
    ctx.ellipse(4.1, 0, 3.35 * hs, 3.55 * hs, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.24)";
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.fillStyle = "#c9a882";
    ctx.beginPath();
    ctx.arc(6.35, 0, 1.42 * hs, 0, Math.PI * 2);
    ctx.fill();

    const handY = fp.handSpread * 0.5 + sideAlt * 0.2;
    ctx.fillStyle = "#d4a574";
    ctx.strokeStyle = "rgba(55,40,28,0.4)";
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.ellipse(0.15, handY, 2.45, 2.65, 0.14, 0, Math.PI * 2);
    ctx.ellipse(0.15, -handY, 2.45, 2.65, -0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (drawGun) {
      const barrel = gunMk2 ? 17 : 13;
      const gh = gunMk2 ? 5.5 : 5;
      ctx.fillStyle = skin.gun;
      ctx.fillRect(3.7, -gh / 2, barrel, gh);
      ctx.strokeStyle = skin.accent;
      ctx.lineWidth = 1.05;
      ctx.strokeRect(3.7, -gh / 2, barrel, gh);
      ctx.fillStyle = "rgba(18,20,26,0.9)";
      ctx.fillRect(3.7 + barrel - 2.1, -gh / 2 + 0.55, 2.2, gh - 1.1);

      if (muzzleT > 0) {
        const mz = muzzleT / 0.08;
        const gx = 3.7 + barrel;
        ctx.fillStyle = `rgba(255,235,180,${0.8 * mz})`;
        ctx.beginPath();
        ctx.arc(gx + 2.8 * mz, 0, 3.2 * mz, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,130,70,${0.32 * mz})`;
        ctx.beginPath();
        ctx.arc(gx + 1.8 * mz, 0, 5.5 * mz, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = alpha * 0.42;
    ctx.strokeStyle = skin.accent;
    ctx.lineWidth = 1.15;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.ellipse(0, 0, fp.torsoRx + 1.15, fp.torsoRy + 1.05, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawRemoteSquad() {
    if (!playing) {
      return;
    }
    const now = performance.now();
    const staleMs = duelMode ? 8000 : 3500;
    for (const [, peer] of remotePeers) {
      if (now - peer.seen > staleMs) {
        continue;
      }
      const skin =
        CHARACTERS.find((c) => c.id === peer.skin) ||
        CHARACTERS[0];
      const walkPh = pulseT * 11 + peer.x * 0.03 + peer.y * 0.02;
      const bob = Math.sin(pulseT * 3 + peer.x * 0.05) * 0.28;
      drawTopDownOperative(skin, {
        x: peer.x,
        y: peer.y,
        angle: peer.a,
        walkPhase: walkPh,
        bob,
        gunMk2: false,
        muzzleT: 0,
        alpha: 0.72,
        drawGun: true,
      });
      ctx.save();
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.font = '600 9px "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.fillText(peer.name, peer.x, peer.y - PLAYER_R - 10);
      ctx.restore();
    }

    for (let r = 0; r < remoteShots.length; r++) {
      const R = remoteShots[r];
      const a = Math.max(0, R.t / 0.2);
      ctx.fillStyle = `rgba(180,230,255,${0.5 * a})`;
      ctx.beginPath();
      ctx.arc(R.x + Math.cos(R.a) * 18, R.y + Math.sin(R.a) * 18, 5 * a, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPlayer() {
    const skin = getSkin();
    const sp = Math.hypot(vx, vy);
    const bob = sp > 12 ? Math.sin(pulseT * 14) * 1.05 : Math.sin(pulseT * 2.2) * 0.32;
    drawTopDownOperative(skin, {
      x: px,
      y: py,
      angle: faceAngle,
      walkPhase: playerWalkPhase,
      bob,
      gunMk2: gunUpgraded,
      muzzleT: muzzleFlash,
      alpha: 1,
      drawGun: true,
    });
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(px, py + PLAYER_R + 1.2, PLAYER_R * 0.95, PLAYER_R * 0.34, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  let pulseT = 0;

  function tick(ts) {
    if (!lastTs) {
      lastTs = ts;
    }
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    pulseT += dt;

    if (playing && !paused) {
      updatePlayer(dt);
      updateGuards(dt);
      updateHostileShooters(dt);
      updateBullets(dt);
      updateBosses(dt);
      updatePickups();
      checkBossContact();
      mpSendAcc += dt;
      if (mpSendAcc >= 0.1) {
        mpSendAcc = 0;
        broadcastMpState();
      }
      for (let rs = remoteShots.length - 1; rs >= 0; rs--) {
        remoteShots[rs].t -= dt;
        if (remoteShots[rs].t <= 0) {
          remoteShots.splice(rs, 1);
        }
      }
    }

    for (let pi = particles.length - 1; pi >= 0; pi--) {
      const P = particles[pi];
      P.x += P.vx * dt;
      P.y += P.vy * dt;
      P.life -= dt;
      if (P.life <= 0) {
        particles.splice(pi, 1);
      }
    }
    for (let si = scorchMarks.length - 1; si >= 0; si--) {
      scorchMarks[si].t -= dt;
      if (scorchMarks[si].t <= 0) {
        scorchMarks.splice(si, 1);
      }
    }

    ctx.fillStyle = "#0a1210";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    const shx = playing && screenShake > 0 ? (Math.random() - 0.5) * 7 * screenShake : 0;
    const shy = playing && screenShake > 0 ? (Math.random() - 0.5) * 7 * screenShake : 0;
    ctx.save();
    ctx.translate(shx, shy);
    drawFloor();
    drawRemoteSquad();
    for (let i = 0; i < scorchMarks.length; i++) {
      const s = scorchMarks[i];
      const a = Math.max(0, s.t / 0.45);
      ctx.fillStyle = `rgba(30,22,18,${0.35 * a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, 5 + (1 - a) * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < guards.length; i++) {
      drawVisionCone(guards[i]);
    }
    for (let i = 0; i < obstacles.length; i++) {
      drawObstacle(obstacles[i]);
    }
    for (let i = 0; i < bosses.length; i++) {
      drawBoss(bosses[i]);
    }
    for (let i = 0; i < guards.length; i++) {
      drawGuardBody(guards[i]);
    }
    drawBullets();
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      if (!p.collected) {
        drawPickupWaypoint(p, pulseT * 3 + i);
      }
    }
    drawPlayer();
    for (let i = 0; i < particles.length; i++) {
      const P = particles[i];
      ctx.fillStyle = P.col;
      ctx.globalAlpha = Math.max(0, P.life * 3);
      ctx.fillRect(P.x - 1.5, P.y - 1.5, 3, 3);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    if (playing && minimapCtx && minimapEl) {
      drawMinimap();
    }

    if (playing && bossWarnFlash > 0) {
      ctx.fillStyle = `rgba(255,80,120,${0.12 * (bossWarnFlash / 0.45)})`;
      ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    }

    if (
      startModal &&
      !startModal.classList.contains("hidden") &&
      operShowcaseCtx &&
      (!profileModal || profileModal.classList.contains("hidden")) &&
      (!overlay || overlay.classList.contains("hidden"))
    ) {
      const showSkin = CHARACTERS[operCarouselIndex] || CHARACTERS[0];
      drawOperativeShowcase(operShowcaseCtx, showSkin, pulseT);
    }

    requestAnimationFrame(tick);
  }

  function drawMinimap() {
    if (!minimapCtx || !minimapEl) {
      return;
    }
    const mw = minimapEl.width;
    const mh = minimapEl.height;
    const s = mw / VIEW_W;
    minimapCtx.fillStyle = "rgba(8,12,18,0.92)";
    minimapCtx.fillRect(0, 0, mw, mh);
    minimapCtx.strokeStyle = "rgba(120,200,255,0.35)";
    minimapCtx.strokeRect(0.5, 0.5, mw - 1, mh - 1);
    minimapCtx.save();
    minimapCtx.scale(s, (mh / VIEW_H) * 0.92);
    minimapCtx.translate(0, VIEW_H * 0.04);
    minimapCtx.fillStyle = "rgba(60,80,100,0.5)";
    for (let i = 0; i < obstacles.length; i++) {
      const o = obstacles[i];
      if (!isSolidObstacle(o)) {
        continue;
      }
      minimapCtx.fillRect(o.x, o.y, o.w, o.h);
    }
    minimapCtx.fillStyle = "rgba(255,220,100,0.85)";
    for (let i = 0; i < pickups.length; i++) {
      const p = pickups[i];
      if (!p.collected) {
        minimapCtx.fillRect(p.x - 2, p.y - 2, 4, 4);
      }
    }
    minimapCtx.fillStyle = "rgba(120,255,200,0.9)";
    minimapCtx.fillRect(px - 2, py - 2, 4, 4);
    if (!getDifficultyMods().phantomHud) {
      minimapCtx.strokeStyle = "rgba(255,100,100,0.25)";
      for (let g = 0; g < guards.length; g++) {
        const G = guards[g];
        if (G.hp <= 0) {
          continue;
        }
        minimapCtx.beginPath();
        minimapCtx.moveTo(G.x, G.y);
        minimapCtx.lineTo(G.x + Math.cos(G.angle - G.visionHalf) * G.visionR * 0.22, G.y + Math.sin(G.angle - G.visionHalf) * G.visionR * 0.22);
        minimapCtx.lineTo(G.x + Math.cos(G.angle + G.visionHalf) * G.visionR * 0.22, G.y + Math.sin(G.angle + G.visionHalf) * G.visionR * 0.22);
        minimapCtx.closePath();
        minimapCtx.stroke();
      }
    }
    minimapCtx.restore();
  }

  window.addEventListener(
    "keydown",
    (e) => {
      if (ideWorkModal && !ideWorkModal.classList.contains("hidden")) {
        if (e.key === "Escape") {
          e.preventDefault();
          dismissIdeWorkModalResume();
        } else if (e.key !== "Tab" && e.key !== "Enter" && e.key !== " ") {
          e.preventDefault();
        }
        return;
      }
      if (deploySplashModal && !deploySplashModal.classList.contains("hidden")) {
        if (e.key === "Enter") {
          e.preventDefault();
          enterMissionFromSplash();
          return;
        }
        if (e.key === "Escape") {
          e.preventDefault();
          closeDeploySplashToBriefing();
          return;
        }
        if (e.key !== "Tab" && e.key !== " " && e.key !== "Enter") {
          e.preventDefault();
        }
        return;
      }
      if (
        (e.key === "ArrowLeft" || e.key === "ArrowRight") &&
        startModal &&
        !startModal.classList.contains("hidden") &&
        overlay &&
        overlay.classList.contains("hidden") &&
        (!profileModal || profileModal.classList.contains("hidden")) &&
        document.activeElement &&
        document.activeElement.tagName !== "INPUT" &&
        document.activeElement.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        playUiClick();
        if (e.key === "ArrowLeft") {
          setOperCarouselIndex(operCarouselIndex - 1);
        } else {
          setOperCarouselIndex(operCarouselIndex + 1);
        }
        return;
      }
      if (e.key === "Escape") {
        if (overlay && !overlay.classList.contains("hidden")) {
          return;
        }
        if (!playing) {
          return;
        }
        e.preventDefault();
        if (pauseModal && !pauseModal.classList.contains("hidden")) {
          paused = false;
          pauseModal.classList.add("hidden");
          canvas?.focus();
          return;
        }
        paused = true;
        pauseModal?.classList.remove("hidden");
        return;
      }
      if (e.key === "Enter") {
        if (pilotNameInput && document.activeElement === pilotNameInput) {
          return;
        }
        if (profileModal && !profileModal.classList.contains("hidden")) {
          return;
        }
        if (pauseModal && !pauseModal.classList.contains("hidden")) {
          e.preventDefault();
          paused = false;
          pauseModal.classList.add("hidden");
          canvas?.focus();
          return;
        }
        if (
          startModal &&
          !startModal.classList.contains("hidden") &&
          overlay &&
          overlay.classList.contains("hidden") &&
          profile.name
        ) {
          e.preventDefault();
          beginPlay();
        }
        return;
      }
      if (e.key === " " && e.repeat) {
        e.preventDefault();
        return;
      }
      keys.add(e.key);
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          " ",
          "w",
          "a",
          "s",
          "d",
          "W",
          "A",
          "S",
          "D",
        ].includes(e.key)
      ) {
        e.preventDefault();
      }
    },
    true
  );

  window.addEventListener(
    "keyup",
    (e) => {
      keys.delete(e.key);
    },
    true
  );

  if (btnStartGame) {
    btnStartGame.addEventListener("click", beginPlay);
  }
  if (btnDeploySplashEnter) {
    btnDeploySplashEnter.addEventListener("click", () => {
      playUiClick();
      enterMissionFromSplash();
    });
  }
  if (btnDeploySplashBack) {
    btnDeploySplashBack.addEventListener("click", () => closeDeploySplashToBriefing());
  }
  if (btnRestart) {
    btnRestart.addEventListener("click", () => returnToBriefing());
  }
  if (btnEndMenu) {
    btnEndMenu.addEventListener("click", () => openMainMenuFromEnd());
  }
  if (btnLeaderboard) {
    btnLeaderboard.addEventListener("click", () => {
      void renderLeaderboardModal();
      leaderboardModal?.classList.remove("hidden");
    });
  }
  if (btnLeaderboardClose) {
    btnLeaderboardClose.addEventListener("click", () => leaderboardModal?.classList.add("hidden"));
  }
  if (btnMenuPlay) {
    btnMenuPlay.addEventListener("click", () => {
      playUiClick();
      openBriefing();
    });
    btnMenuPlay.addEventListener("mouseenter", playUiHover);
  }
  if (btnMenuProfile) {
    btnMenuProfile.addEventListener("click", () => {
      playUiClick();
      renderProfileView();
      profileViewModal?.classList.remove("hidden");
    });
    btnMenuProfile.addEventListener("mouseenter", playUiHover);
  }
  if (btnProfileViewClose) {
    btnProfileViewClose.addEventListener("click", () => profileViewModal?.classList.add("hidden"));
  }
  if (btnMenuSquad) {
    btnMenuSquad.addEventListener("click", () => {
      playUiClick();
      squadModal?.classList.remove("hidden");
    });
    btnMenuSquad.addEventListener("mouseenter", playUiHover);
  }
  if (btnSquadClose) {
    btnSquadClose.addEventListener("click", () => squadModal?.classList.add("hidden"));
  }
  if (btnMenuSettings) {
    btnMenuSettings.addEventListener("click", () => {
      playUiClick();
      loadSettings();
      settingsModal?.classList.remove("hidden");
    });
    btnMenuSettings.addEventListener("mouseenter", playUiHover);
  }
  if (btnMenuCredits) {
    btnMenuCredits.addEventListener("click", () => {
      playUiClick();
      creditsModal?.classList.remove("hidden");
    });
    btnMenuCredits.addEventListener("mouseenter", playUiHover);
  }
  if (btnMenuMultiplayer) {
    btnMenuMultiplayer.addEventListener("click", () => {
      playUiClick();
      syncMpLobbyFromBriefing();
      mpLobbyModal?.classList.remove("hidden");
      onMpLobbyModalOpen();
    });
    btnMenuMultiplayer.addEventListener("mouseenter", playUiHover);
  }
  if (btnMpLobbyClose) {
    btnMpLobbyClose.addEventListener("click", () => {
      onMpLobbyModalClose();
      syncMpBriefingFromLobby();
      mpLobbyModal?.classList.add("hidden");
      playUiClick();
    });
  }
  if (btnMpPaywallSubmit) {
    btnMpPaywallSubmit.addEventListener("click", () => {
      playUiClick();
      void submitMultiplayerUnlockProof();
    });
  }
  if (btnMpLobbyRefreshCloud) {
    btnMpLobbyRefreshCloud.addEventListener("click", () => {
      playUiClick();
      void refreshMpCloudLobbyList();
    });
  }
  if (btnMpCreateCloudLobby) {
    btnMpCreateCloudLobby.addEventListener("click", () => {
      playUiClick();
      void createMpCloudLobby();
    });
  }
  if (btnMpStopCloudLobby) {
    btnMpStopCloudLobby.addEventListener("click", () => {
      playUiClick();
      void stopMpCloudAdvertising();
    });
  }
  if (btnCreditsClose) {
    btnCreditsClose.addEventListener("click", () => creditsModal?.classList.add("hidden"));
  }
  if (btnSettingsClose) {
    btnSettingsClose.addEventListener("click", () => {
      settingsModal?.classList.add("hidden");
      playUiClick();
    });
  }
  if (btnBriefingBack) {
    btnBriefingBack.addEventListener("click", () => {
      startModal?.classList.add("hidden");
      showMainMenu();
      playUiClick();
    });
  }
  if (btnPauseResume) {
    btnPauseResume.addEventListener("click", () => {
      paused = false;
      pauseModal?.classList.add("hidden");
      canvas?.focus();
    });
  }
  if (btnPauseRestart) {
    btnPauseRestart.addEventListener("click", () => {
      paused = false;
      pauseModal?.classList.add("hidden");
      startMissionCore();
    });
  }
  if (btnPauseSettings) {
    btnPauseSettings.addEventListener("click", () => {
      loadSettings();
      settingsModal?.classList.remove("hidden");
    });
  }
  if (btnPauseMenu) {
    btnPauseMenu.addEventListener("click", () => {
      paused = false;
      pauseModal?.classList.add("hidden");
      playing = false;
      stopAmbientLoop();
      buildLevel();
      updateHud();
      showMainMenu();
      gameShell?.classList.add("hidden");
      setIngameHudChromeHidden(true);
      pageRoot?.classList.remove("page-backdrop--game");
      app?.classList.remove("app--playing");
    });
  }
  if (btnIdeWorkResume) {
    btnIdeWorkResume.addEventListener("click", () => {
      playUiClick();
      dismissIdeWorkModalResume();
    });
  }
  if (btnIdeWorkQuit) {
    btnIdeWorkQuit.addEventListener("click", () => {
      playUiClick();
      dismissIdeWorkModalQuit();
    });
  }
  document.querySelectorAll('input[name="battlefield"]').forEach((el) => {
    el.addEventListener("change", () => {
      if (el instanceof HTMLInputElement && el.checked) {
        settings.battlefield = clamp(Number(el.value), 0, 2);
        saveSettings();
      }
    });
  });
  window.addEventListener("message", (event) => {
    const d = event.data;
    if (!d || typeof d !== "object") {
      return;
    }
    if (d.type === "lotgames-work-complete") {
      showIdeWorkCompleteModal();
    }
    if (d.type === "lotgames-lobby-refresh") {
      if (multiplayerMatchesUnlocked()) {
        void refreshDuelBattlesList();
      }
    }
  });
  if (settingDifficulty) {
    settingDifficulty.addEventListener("change", () => {
      settings.difficulty = settingDifficulty.value;
      saveSettings();
    });
  }
  if (settingSfx) {
    settingSfx.addEventListener("input", () => {
      settings.sfx = Number(settingSfx.value) || 0;
      saveSettings();
    });
  }
  if (settingMute) {
    settingMute.addEventListener("change", () => {
      settings.mute = !!settingMute.checked;
      saveSettings();
      if (settings.mute) {
        stopAmbientLoop();
      } else if (settings.music && playing) {
        startAmbientLoop();
      }
    });
  }
  if (settingMusic) {
    settingMusic.addEventListener("change", () => {
      settings.music = !!settingMusic.checked;
      saveSettings();
      if (settings.music && playing && !settings.mute) {
        startAmbientLoop();
      } else {
        stopAmbientLoop();
      }
    });
  }

  if (btnSaveProfile) {
    btnSaveProfile.addEventListener("click", () => {
      const n = pilotNameInput ? pilotNameInput.value.trim().slice(0, 20) : "";
      if (n.length < 2) {
        if (pilotNameInput) {
          pilotNameInput.focus();
        }
        return;
      }
      profile.name = n;
      if (!profile.createdAt) {
        profile.createdAt = new Date().toISOString();
      }
      saveProfile();
      syncPilotChip();
      refreshBriefingStats();
      profileModal.classList.add("hidden");
      showMainMenu();
    });
  }

  if (btnMpConnect) {
    btnMpConnect.addEventListener("click", () => connectMp());
  }
  if (btnMpConnectLobby) {
    btnMpConnectLobby.addEventListener("click", () => connectMp());
  }
  if (btnMpDuelCreate) {
    btnMpDuelCreate.addEventListener("click", () => {
      playUiClick();
      void createDuelBattleFlow();
    });
  }
  if (btnMpDisconnect) {
    btnMpDisconnect.addEventListener("click", () => disconnectMp());
  }
  if (btnMpDisconnectLobby) {
    btnMpDisconnectLobby.addEventListener("click", () => disconnectMp());
  }
  if (mpUrlInput && mpUrlLobby) {
    mpUrlInput.addEventListener("input", () => {
      mpUrlLobby.value = mpUrlInput.value;
    });
    mpUrlLobby.addEventListener("input", () => {
      mpUrlInput.value = mpUrlLobby.value;
    });
  }
  if (mpRoomInput && mpRoomLobby) {
    mpRoomInput.addEventListener("input", () => {
      mpRoomLobby.value = mpRoomInput.value;
    });
    mpRoomLobby.addEventListener("input", () => {
      mpRoomInput.value = mpRoomLobby.value;
    });
  }

  async function finishBoot() {
    loadingScreen?.classList.add("hidden");
    preloadAllOperativePortraits();
    loadProfile();
    loadSettings();
    loadAchievements();
    void refreshMultiplayerEntitlement();
    if (cloudSupabaseConfigured() && installClientId !== "browser") {
      await pullPilotFromSupabase();
    }
    buildCharGrid();
    syncPilotChip();
    refreshBriefingStats();
    resetGame();
    requestAnimationFrame(tick);
  }

  function boot() {
    if (!loadingScreen) {
      void finishBoot();
      return;
    }
    const t0 = performance.now();
    function step(now) {
      const p = Math.min(1, (now - t0) / 520);
      if (loadingBarFill) {
        loadingBarFill.style.transform = `scaleX(${p})`;
      }
      if (p < 1) {
        requestAnimationFrame(step);
        return;
      }
      void finishBoot();
    }
    requestAnimationFrame(step);
  }

  boot();
})();
