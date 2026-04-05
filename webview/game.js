/**
 * LOT-game — Nokia-style grid snake; eat JS / React / Vue / … instead of apples.
 * Sections: audio → food → snake → grid → game loop → input
 */

(function () {
  "use strict";

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const overlay = document.getElementById("overlay");
  const overlayReason = document.getElementById("overlay-reason");
  const finalScoreEl = document.getElementById("final-score");
  const btnRestart = document.getElementById("btn-restart");

  const VIEW_W = canvas.width;
  const VIEW_H = canvas.height;

  /** @type {{ label: string, bg: string, fg: string }[]} */
  const TECH_FOODS = [
    { label: "JS", bg: "#f7df1e", fg: "#1a1a1a" },
    { label: "TS", bg: "#3178c6", fg: "#ffffff" },
    { label: "React", bg: "#20232a", fg: "#61dafb" },
    { label: "Vue", bg: "#35495e", fg: "#42b883" },
    { label: "Node", bg: "#303030", fg: "#3c873a" },
    { label: "npm", bg: "#cb3837", fg: "#ffffff" },
    { label: "CSS", bg: "#264de4", fg: "#ffffff" },
    { label: "HTML", bg: "#e34f26", fg: "#ffffff" },
    { label: "Svelte", bg: "#ff3e00", fg: "#ffffff" },
    { label: "Go", bg: "#00add8", fg: "#ffffff" },
    { label: "Rust", bg: "#dea584", fg: "#1a1a1a" },
    { label: "Py", bg: "#3776ab", fg: "#ffd43b" },
  ];

  const CELL = 20;
  const COLS = Math.floor(VIEW_W / CELL);
  const ROWS = Math.floor(VIEW_H / CELL);
  const GRID_W = COLS * CELL;
  const GRID_H = ROWS * CELL;
  const OFF_X = Math.floor((VIEW_W - GRID_W) / 2);
  const OFF_Y = Math.floor((VIEW_H - GRID_H) / 2);

  /** @type {{ x: number, y: number }[]} */
  let snake = [];
  let dir = { x: 1, y: 0 };
  /** Queued turn (Nokia-style: one buffered direction). */
  let pendingDir = null;

  /** @type {{ x: number, y: number, label: string, bg: string, fg: string } | null} */
  let food = null;

  let running = false;
  let moveAccumulator = 0;
  /** Ms between steps; shrinks slightly as you score (classic difficulty ramp). */
  let moveInterval = 145;
  let score = 0;
  let lastTs = 0;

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
    beep(freq, duration, vol = 0.06) {
      const c = this.ensure();
      if (!c) {
        return;
      }
      if (c.state === "suspended") {
        c.resume();
      }
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = "square";
      o.frequency.value = freq;
      g.gain.value = vol;
      o.connect(g);
      g.connect(c.destination);
      o.start();
      o.stop(c.currentTime + duration);
    },
  };

  function playEatSound() {
    audio.beep(520, 0.04, 0.05);
    setTimeout(() => audio.beep(660, 0.04, 0.04), 45);
  }

  function playGameOverSound() {
    audio.beep(140, 0.1, 0.07);
    setTimeout(() => audio.beep(90, 0.14, 0.06), 90);
  }

  function cellOccupied(x, y) {
    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === x && snake[i].y === y) {
        return true;
      }
    }
    return false;
  }

  function randomFoodSpec() {
    return TECH_FOODS[(Math.random() * TECH_FOODS.length) | 0];
  }

  function spawnFood() {
    let x = 0;
    let y = 0;
    let guard = 0;
    do {
      x = (Math.random() * COLS) | 0;
      y = (Math.random() * ROWS) | 0;
      guard++;
    } while (cellOccupied(x, y) && guard < 500);

    const spec = randomFoodSpec();
    food = { x, y, label: spec.label, bg: spec.bg, fg: spec.fg };
  }

  function resetGame() {
    const mx = (COLS / 2) | 0;
    const my = (ROWS / 2) | 0;
    snake = [
      { x: mx, y: my },
      { x: mx - 1, y: my },
      { x: mx - 2, y: my },
    ];
    dir = { x: 1, y: 0 };
    pendingDir = null;
    score = 0;
    moveInterval = 145;
    moveAccumulator = 0;
    running = true;
    spawnFood();
    overlay.classList.add("hidden");
    scoreEl.textContent = "0";
    lastTs = performance.now();
    canvas.focus();
  }

  function gameOver(reason) {
    if (!running) {
      return;
    }
    running = false;
    playGameOverSound();
    overlayReason.textContent = reason;
    finalScoreEl.textContent = String(score);
    overlay.classList.remove("hidden");
    btnRestart.focus();
  }

  function opposite(a, b) {
    return a.x === -b.x && a.y === -b.y;
  }

  function trySetDirection(nx, ny) {
    if (!running) {
      return;
    }
    const next = { x: nx, y: ny };
    if (opposite(next, dir)) {
      return;
    }
    pendingDir = next;
  }

  function applyStep() {
    if (pendingDir && !opposite(pendingDir, dir)) {
      dir = pendingDir;
      pendingDir = null;
    }

    const head = snake[0];
    const nx = head.x + dir.x;
    const ny = head.y + dir.y;

    if (nx < 0 || nx >= COLS || ny < 0 || ny >= ROWS) {
      gameOver("Wall!");
      return;
    }

    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === nx && snake[i].y === ny) {
        gameOver("Bit yourself!");
        return;
      }
    }

    const growing = food && nx === food.x && ny === food.y;
    snake.unshift({ x: nx, y: ny });

    if (growing) {
      score += 1;
      scoreEl.textContent = String(score);
      playEatSound();
      moveInterval = Math.max(72, moveInterval - 2);
      spawnFood();
    } else {
      snake.pop();
    }
  }

  function drawGridBackground() {
    ctx.fillStyle = "#c4cfa1";
    ctx.fillRect(OFF_X, OFF_Y, GRID_W, GRID_H);

    ctx.strokeStyle = "rgba(0,0,0,0.12)";
    ctx.lineWidth = 1;
    for (let c = 0; c <= COLS; c++) {
      const x = OFF_X + c * CELL + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, OFF_Y);
      ctx.lineTo(x, OFF_Y + GRID_H);
      ctx.stroke();
    }
    for (let r = 0; r <= ROWS; r++) {
      const y = OFF_Y + r * CELL + 0.5;
      ctx.beginPath();
      ctx.moveTo(OFF_X, y);
      ctx.lineTo(OFF_X + GRID_W, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "#2d3319";
    ctx.lineWidth = 2;
    ctx.strokeRect(OFF_X + 1, OFF_Y + 1, GRID_W - 2, GRID_H - 2);
  }

  function drawSnake() {
    for (let i = snake.length - 1; i >= 0; i--) {
      const seg = snake[i];
      const px = OFF_X + seg.x * CELL;
      const py = OFF_Y + seg.y * CELL;
      const pad = i === 0 ? 2 : 3;
      if (i === 0) {
        ctx.fillStyle = "#1b3308";
      } else if (i % 2 === 0) {
        ctx.fillStyle = "#2d5016";
      } else {
        ctx.fillStyle = "#3d6b1f";
      }
      ctx.fillRect(px + pad, py + pad, CELL - pad * 2, CELL - pad * 2);
    }

    const head = snake[0];
    const hx = OFF_X + head.x * CELL;
    const hy = OFF_Y + head.y * CELL;
    ctx.fillStyle = "#8fce00";
    const eye = 3;
    const inset = 5;
    if (dir.x === 1) {
      ctx.fillRect(hx + CELL - inset - eye, hy + 4, eye, eye);
      ctx.fillRect(hx + CELL - inset - eye, hy + CELL - 4 - eye, eye, eye);
    } else if (dir.x === -1) {
      ctx.fillRect(hx + inset, hy + 4, eye, eye);
      ctx.fillRect(hx + inset, hy + CELL - 4 - eye, eye, eye);
    } else if (dir.y === -1) {
      ctx.fillRect(hx + 4, hy + inset, eye, eye);
      ctx.fillRect(hx + CELL - 4 - eye, hy + inset, eye, eye);
    } else {
      ctx.fillRect(hx + 4, hy + CELL - inset - eye, eye, eye);
      ctx.fillRect(hx + CELL - 4 - eye, hy + CELL - inset - eye, eye, eye);
    }
  }

  function drawFood() {
    if (!food) {
      return;
    }
    const px = OFF_X + food.x * CELL;
    const py = OFF_Y + food.y * CELL;
    ctx.fillStyle = food.bg;
    ctx.fillRect(px + 2, py + 2, CELL - 4, CELL - 4);

    ctx.strokeStyle = "rgba(0,0,0,0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 2.5, py + 2.5, CELL - 5, CELL - 5);

    ctx.fillStyle = food.fg;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    let fontPx = 11;
    if (food.label.length > 4) {
      fontPx = 8;
    } else if (food.label.length > 2) {
      fontPx = 9;
    }
    ctx.font = `bold ${fontPx}px "Segoe UI", system-ui, sans-serif`;
    ctx.fillText(food.label, px + CELL / 2, py + CELL / 2 + 0.5);
  }

  function tick(ts) {
    if (!lastTs) {
      lastTs = ts;
    }
    const dt = Math.min(48, ts - lastTs);
    lastTs = ts;

    if (running) {
      moveAccumulator += dt;
      while (moveAccumulator >= moveInterval) {
        moveAccumulator -= moveInterval;
        applyStep();
        if (!running) {
          break;
        }
      }
    }

    ctx.fillStyle = "#8a9568";
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    drawGridBackground();
    drawFood();
    drawSnake();

    requestAnimationFrame(tick);
  }

  window.addEventListener(
    "keydown",
    (e) => {
      switch (e.key) {
        case "ArrowUp":
        case "w":
        case "W":
          e.preventDefault();
          trySetDirection(0, -1);
          break;
        case "ArrowDown":
        case "s":
        case "S":
          e.preventDefault();
          trySetDirection(0, 1);
          break;
        case "ArrowLeft":
        case "a":
        case "A":
          e.preventDefault();
          trySetDirection(-1, 0);
          break;
        case "ArrowRight":
        case "d":
        case "D":
          e.preventDefault();
          trySetDirection(1, 0);
          break;
        case " ":
          e.preventDefault();
          break;
        default:
          break;
      }
    },
    true
  );

  btnRestart.addEventListener("click", () => resetGame());

  resetGame();
  requestAnimationFrame(tick);
})();
