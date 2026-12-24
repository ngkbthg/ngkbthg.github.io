import { getThemeColors, reducedMotionQuery, observeResize } from "./utils.js";

export function initBackground() {
  const cv = document.getElementById('bgCanvas');
  const bgBtn = document.getElementById('bgBtn');
  if (!cv) return;

  const ctx = cv.getContext('2d', { alpha: false });
  const BG_KEY = 'ngkbthg-bg';
  const MODES = ['topo', 'life', 'off'];
  const LABELS = { topo: 'BG: TOPO', life: 'BG: LIFE', off: 'BG: OFF' };

  // Topo constants
  const TOPO_STEP = 14;
  const TOPO_LEVELS = 9;
  const EDGE_TABLE = [
    [],
    [[3, 2]],
    [[2, 1]],
    [[3, 1]],
    [[0, 1]],
    [[0, 1], [3, 2]],
    [[0, 2]],
    [[3, 0]],
    [[3, 0]],
    [[0, 2]],
    [[0, 3], [1, 2]],
    [[0, 1]],
    [[3, 1]],
    [[2, 1]],
    [[3, 2]],
    []
  ];

  // Life constants
  const LIFE_CELL = 16;
  const LIFE_TICK = 280;
  const LIFE_HIST = 32;
  const LIFE_GRACE = 50;

  let mode = 'topo';
  try {
    const saved = localStorage.getItem(BG_KEY);
    if (MODES.indexOf(saved) >= 0) mode = saved;
  } catch (e) {}

  let cssW = 0, cssH = 0, dpr = 1;
  let colors = getThemeColors();
  let reducedMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);

  // Topo state
  let gx = 0, gy = 0, vals = new Float32Array(0), sinX = new Float32Array(0);
  let phase = 0;
  let rafId = 0, lastFrame = 0;
  const pA = [0, 0];
  const pB = [0, 0];

  // Life state
  let cols = 0, rows = 0, cell = LIFE_CELL, gap = 1;
  let grid = new Uint8Array(0), next = grid;
  let lifeTimer = 0, idle = 0, hist = [];
  let drawing = false, drawPointerId = null, px = 0, py = 0;

  function updateBtn() {
    if (bgBtn) bgBtn.textContent = LABELS[mode];
  }

  function stopAll() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (lifeTimer) {
      clearTimeout(lifeTimer);
      lifeTimer = 0;
    }
  }

  function interp(a, b, vA, vB, iso) {
    const denom = vB - vA;
    if (Math.abs(denom) < 1e-6) return (a + b) * 0.5;
    return a + (iso - vA) * (b - a) / denom;
  }

  function edgeXY(edge, x0, y0, x1, y1, v0, v1, v2, v3, iso, out) {
    if (edge === 0) {
      out[0] = interp(x0, x1, v0, v1, iso);
      out[1] = y0;
    } else if (edge === 1) {
      out[0] = x1;
      out[1] = interp(y0, y1, v1, v2, iso);
    } else if (edge === 2) {
      out[0] = interp(x0, x1, v3, v2, iso);
      out[1] = y1;
    } else {
      out[0] = x0;
      out[1] = interp(y0, y1, v0, v3, iso);
    }
  }

  function renderTopo() {
    if (!gx || !gy) return;
    const stepX = TOPO_STEP * 0.008;
    const stepY = TOPO_STEP * 0.0095;
    const t07 = phase * 0.7;
    const t06 = phase * 0.6;
    const t04 = phase * 0.4;
    for (let i = 0; i < gx; i++) {
      sinX[i] = Math.sin(i * stepX * 1.4 + phase);
    }
    for (let j = 0; j < gy; j++) {
      const ny = j * stepY;
      const cosY = Math.cos(ny * 1.2 - t07);
      const ny17 = ny * 1.7;
      const ny26 = ny * 2.6;
      const row = j * gx;
      for (let i = 0; i < gx; i++) {
        const nx = i * stepX;
        vals[row + i] =
          sinX[i] * cosY +
          0.55 * Math.sin(nx * 2.3 - ny17 + t06) +
          0.35 * Math.cos(nx * 0.8 + ny26 + t04);
      }
    }

    const c = colors;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, cssW, cssH);

    for (let l = 0; l < TOPO_LEVELS; l++) {
      const iso = -1.35 + (2.7 * (l + 0.5)) / TOPO_LEVELS;
      const isIndex = l % 3 === 0;
      ctx.beginPath();
      ctx.strokeStyle = isIndex ? c.ink : c.muted;
      ctx.lineWidth = isIndex ? 0.9 : 0.55;
      ctx.globalAlpha = isIndex ? 0.34 : 0.18;

      for (let j = 0; j < gy - 1; j++) {
        const y0 = j * TOPO_STEP;
        const y1 = y0 + TOPO_STEP;
        const r0 = j * gx;
        const r1 = (j + 1) * gx;

        for (let i = 0; i < gx - 1; i++) {
          const v0 = vals[r0 + i];
          const v1 = vals[r0 + i + 1];
          const v2 = vals[r1 + i + 1];
          const v3 = vals[r1 + i];

          let mask = 0;
          if (v0 >= iso) mask |= 8;
          if (v1 >= iso) mask |= 4;
          if (v2 >= iso) mask |= 2;
          if (v3 >= iso) mask |= 1;
          if (mask === 0 || mask === 15) continue;

          const x0 = i * TOPO_STEP;
          const x1 = x0 + TOPO_STEP;
          const segs = EDGE_TABLE[mask];
          for (let s = 0; s < segs.length; s++) {
            edgeXY(segs[s][0], x0, y0, x1, y1, v0, v1, v2, v3, iso, pA);
            edgeXY(segs[s][1], x0, y0, x1, y1, v0, v1, v2, v3, iso, pB);
            ctx.moveTo(pA[0], pA[1]);
            ctx.lineTo(pB[0], pB[1]);
          }
        }
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function randomizeLife(p, clear) {
    for (let i = 0; i < grid.length; i++) {
      if (Math.random() < p) grid[i] = 1;
      else if (clear) grid[i] = 0;
    }
    idle = 0;
    hist = [];
  }

  function stepLife() {
    let pop = 0;
    for (let y = 0; y < rows; y++) {
      const r0 = (y ? y - 1 : rows - 1) * cols;
      const r1 = y * cols;
      const r2 = (y < rows - 1 ? y + 1 : 0) * cols;
      for (let x = 0; x < cols; x++) {
        const l = x ? x - 1 : cols - 1;
        const r = x < cols - 1 ? x + 1 : 0;
        const n = grid[r0 + l] + grid[r0 + x] + grid[r0 + r] +
                  grid[r1 + l]                + grid[r1 + r] +
                  grid[r2 + l] + grid[r2 + x] + grid[r2 + r];
        pop += next[r1 + x] = (n === 3 || (n === 2 && grid[r1 + x])) ? 1 : 0;
      }
    }
    const tmp = grid;
    grid = next;
    next = tmp;
    return pop;
  }

  function renderLife() {
    if (!cv.width || !cv.height) return;
    const c = colors;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, cv.width, cv.height);

    // Faint grid
    ctx.fillStyle = c.muted;
    ctx.globalAlpha = 0.12;
    for (let x = 0; x <= cv.width; x += cell) ctx.fillRect(x, 0, gap, cv.height);
    for (let y = 0; y <= cv.height; y += cell) ctx.fillRect(0, y, cv.width, gap);

    // Faint live cells
    ctx.fillStyle = c.ink;
    ctx.globalAlpha = 0.34;
    const s = cell - gap;
    ctx.beginPath();
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (grid[y * cols + x]) ctx.rect(x * cell + gap, y * cell + gap, s, s);
      }
    }
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function topoLoop(ts) {
    if (mode !== 'topo' || reducedMotion || document.hidden) {
      rafId = 0;
      return;
    }
    if (ts - lastFrame >= 40) {
      lastFrame = ts;
      phase = (phase + 0.004) % (Math.PI * 20);
      renderTopo();
    }
    rafId = requestAnimationFrame(topoLoop);
  }

  function lifeTick() {
    if (mode !== 'life' || reducedMotion || document.hidden) {
      lifeTimer = 0;
      return;
    }
    const pop = stepLife();
    hist.push(pop);
    if (hist.length > LIFE_HIST) hist.shift();
    if (++idle > LIFE_GRACE && (pop < cols * rows * 0.005 ||
        (hist.length === LIFE_HIST && Math.max.apply(null, hist) - Math.min.apply(null, hist) <= 2))) {
      randomizeLife(0.08, false);
    }
    renderLife();
    lifeTimer = setTimeout(lifeTick, LIFE_TICK);
  }

  function resize() {
    if (mode === 'off') return;
    const rect = cv.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(rect.width * nextDpr);
    const nextH = Math.round(rect.height * nextDpr);
    if (nextW === cv.width && nextH === cv.height && nextDpr === dpr && gx && cols) return;

    dpr = nextDpr;
    cssW = rect.width;
    cssH = rect.height;
    cv.width = nextW;
    cv.height = nextH;

    // Update Topo buffers
    gx = Math.ceil(cssW / TOPO_STEP) + 1;
    gy = Math.ceil(cssH / TOPO_STEP) + 1;
    vals = new Float32Array(gx * gy);
    sinX = new Float32Array(gx);

    // Update Life grid
    cell = Math.round(LIFE_CELL * dpr);
    gap = Math.max(1, Math.round(dpr));
    const nc = Math.ceil(cv.width / cell);
    const nr = Math.ceil(cv.height / cell);
    const ng = new Uint8Array(nc * nr);
    const first = !grid.length;
    for (let y = 0; y < Math.min(rows, nr); y++) {
      ng.set(grid.subarray(y * cols, y * cols + Math.min(cols, nc)), y * nc);
    }
    cols = nc;
    rows = nr;
    grid = ng;
    next = new Uint8Array(nc * nr);
    if (first) randomizeLife(0.14, true);

    renderCurrent();
  }

  function renderCurrent() {
    if (mode === 'topo') renderTopo();
    else if (mode === 'life') renderLife();
  }

  function sync() {
    stopAll();
    cv.hidden = mode === 'off';
    updateBtn();
    if (mode === 'off') return;

    resize();
    renderCurrent();
    if (reducedMotion || document.hidden) return;

    if (mode === 'topo') {
      lastFrame = 0;
      rafId = requestAnimationFrame(topoLoop);
    } else if (mode === 'life') {
      lifeTimer = setTimeout(lifeTick, LIFE_TICK);
    }
  }

  // Optional desktop drag-to-draw on empty background in Life mode
  function paintAt(clientX, clientY, isStart) {
    if (!cols || !rows) return;
    const x = Math.floor((clientX * dpr) / cell);
    const y = Math.floor((clientY * dpr) / cell);
    if (isStart) { px = x; py = y; }
    const n = Math.max(Math.abs(x - px), Math.abs(y - py)) || 1;
    for (let i = 0; i <= n; i++) {
      const cx = Math.round(px + (x - px) * i / n);
      const cy = Math.round(py + (y - py) * i / n);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) grid[cy * cols + cx] = 1;
    }
    px = x;
    py = y;
    idle = 0;
    hist = [];
    renderLife();
  }

  window.addEventListener('pointerdown', function (e) {
    if (mode !== 'life' || e.pointerType !== 'mouse' || e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest('.bento-frame')) return;
    drawing = true;
    drawPointerId = e.pointerId;
    paintAt(e.clientX, e.clientY, true);
  });

  window.addEventListener('pointermove', function (e) {
    if (!drawing || e.pointerId !== drawPointerId || mode !== 'life') return;
    paintAt(e.clientX, e.clientY, false);
  }, { passive: true });

  function stopDraw(e) {
    if (e.pointerId === drawPointerId) {
      drawing = false;
      drawPointerId = null;
    }
  }
  window.addEventListener('pointerup', stopDraw);
  window.addEventListener('pointercancel', stopDraw);

  if (bgBtn) {
    bgBtn.addEventListener('click', function () {
      const idx = MODES.indexOf(mode);
      mode = MODES[(idx + 1) % MODES.length];
      try { localStorage.setItem(BG_KEY, mode); } catch (e) {}
      sync();
    });
  }

  observeResize(cv, resize);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('themechange', function () {
    colors = getThemeColors();
    if (mode !== 'off') renderCurrent();
  });
  if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', function (e) {
      reducedMotion = e.matches;
      sync();
    });
  }

  sync();
}
