import { getThemeColors, reducedMotionQuery, observeResize, onekoBridge } from "./utils.js";

export function initGoltab() {
  const section = document.getElementById('goltab');
  const cv = document.getElementById('golCanvas');
  const statsEl = document.getElementById('golStats');
  const toggleBtn = document.getElementById('golToggle');
  const stepBtn = document.getElementById('golStep');
  const randomBtn = document.getElementById('golRandom');
  const clearBtn = document.getElementById('golClear');
  if (!cv || !section) return;

  const ctx = cv.getContext('2d', { alpha: false });
  const CELL = 12, TICK = 90, HIST = 40, GRACE = 100;

  let cols = 0, rows = 0, cell = CELL, gap = 1, img;
  let grid = new Uint8Array(0), next = grid;
  let running = !(reducedMotionQuery && reducedMotionQuery.matches);
  let drawing = false, drawPointerId = null, dirty = false, timer = 0, idle = 0, hist = [], px = 0, py = 0;
  let gen = 0, lastPop = 0, golHovered = false, inView = true;
  let colors = getThemeColors();

  function countPop() {
    let p = 0;
    for (let i = 0; i < grid.length; i++) p += grid[i];
    return p;
  }

  function updateUi() {
    statsEl.textContent =
      'GEN: ' + String(gen).padStart(4, '0') +
      ' \u2022 POP: ' + String(lastPop).padStart(3, '0') +
      ' \u2022 STATE: ' + (running ? 'RUNNING' : 'PAUSED');
    toggleBtn.textContent = running ? 'PAUSE [SPACE]' : 'PLAY [SPACE]';
    toggleBtn.classList.toggle('is-active', running);
  }

  function wake() {
    if (!dirty) { dirty = true; requestAnimationFrame(draw); }
  }

  function drawGridBg() {
    if (!cv.width || !cv.height) return;
    const c = colors;
    img = document.createElement('canvas');
    img.width = cv.width; img.height = cv.height;
    const g = img.getContext('2d');
    g.fillStyle = c.bg;
    g.fillRect(0, 0, img.width, img.height);
    g.fillStyle = c.muted;
    g.globalAlpha = c.isDark ? 0.28 : 0.22;
    for (let x = 0; x <= img.width; x += cell) g.fillRect(x, 0, gap, img.height);
    for (let y = 0; y <= img.height; y += cell) g.fillRect(0, y, img.width, gap);
    g.globalAlpha = 1;
  }

  function resize() {
    const rect = cv.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const d = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * d);
    const h = Math.round(rect.height * d);
    if (w === cv.width && h === cv.height && img) return;

    cv.width = w;
    cv.height = h;
    cell = Math.round(CELL * d);
    gap = Math.max(1, Math.round(d));
    const nc = Math.ceil(cv.width / cell), nr = Math.ceil(cv.height / cell);
    const ng = new Uint8Array(nc * nr), first = !grid.length;
    for (let y = 0; y < Math.min(rows, nr); y++) {
      ng.set(grid.subarray(y * cols, y * cols + Math.min(cols, nc)), y * nc);
    }
    cols = nc; rows = nr; grid = ng; next = new Uint8Array(nc * nr);

    drawGridBg();

    if (first) {
      randomize(0.15, true);
    } else {
      lastPop = countPop();
      updateUi();
      wake();
    }
  }

  function randomize(p, clear) {
    for (let i = 0; i < grid.length; i++) {
      if (Math.random() < p) grid[i] = 1;
      else if (clear) grid[i] = 0;
    }
    if (clear) gen = 0;
    idle = 0;
    hist = [];
    lastPop = countPop();
    updateUi();
    wake();
  }

  function step() {
    let pop = 0;
    for (let y = 0; y < rows; y++) {
      const r0 = (y ? y - 1 : rows - 1) * cols, r1 = y * cols, r2 = (y < rows - 1 ? y + 1 : 0) * cols;
      for (let x = 0; x < cols; x++) {
        const l = x ? x - 1 : cols - 1, r = x < cols - 1 ? x + 1 : 0;
        const n = grid[r0 + l] + grid[r0 + x] + grid[r0 + r]
                + grid[r1 + l]               + grid[r1 + r]
                + grid[r2 + l] + grid[r2 + x] + grid[r2 + r];
        pop += next[r1 + x] = (n === 3 || (n === 2 && grid[r1 + x])) ? 1 : 0;
      }
    }
    const tmp = grid; grid = next; next = tmp;
    gen++;
    lastPop = pop;
    updateUi();
    return pop;
  }

  function draw() {
    dirty = false;
    if (!img) return;
    ctx.drawImage(img, 0, 0);
    ctx.fillStyle = colors.ink;
    const s = cell - gap;
    ctx.beginPath();
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        if (grid[y * cols + x]) ctx.rect(x * cell + gap, y * cell + gap, s, s);
      }
    }
    ctx.fill();
  }

  function tick() {
    const pop = step();
    hist.push(pop);
    if (hist.length > HIST) hist.shift();
    if (++idle > GRACE && (pop < cols * rows * 0.005 ||
        (hist.length === HIST && Math.max.apply(null, hist) - Math.min.apply(null, hist) <= 2))) {
      randomize(0.08, false);
    }
    wake();
    timer = setTimeout(tick, TICK);
  }

  function sync() {
    clearTimeout(timer);
    if (running && inView && !document.hidden) timer = setTimeout(tick, TICK);
    updateUi();
  }

  function cellAt(e) {
    const rect = cv.getBoundingClientRect();
    const cx = (e.clientX - rect.left) * cv.width / rect.width;
    const cy = (e.clientY - rect.top) * cv.height / rect.height;
    return [Math.floor(cx / cell), Math.floor(cy / cell)];
  }

  function paintTo(e) {
    const pos = cellAt(e);
    const x = pos[0], y = pos[1];
    const n = Math.max(Math.abs(x - px), Math.abs(y - py)) || 1;
    for (let i = 0; i <= n; i++) {
      const cx = Math.round(px + (x - px) * i / n);
      const cy = Math.round(py + (y - py) * i / n);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) grid[cy * cols + cx] = 1;
    }
    px = x; py = y; idle = 0; hist = [];
    lastPop = countPop();
    updateUi();
    wake();
  }

  cv.addEventListener('pointerdown', function (e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (drawing) return;
    drawing = true;
    drawPointerId = e.pointerId;
    cv.setPointerCapture(e.pointerId);
    const pos = cellAt(e);
    px = pos[0]; py = pos[1];
    paintTo(e);
  });
  cv.addEventListener('pointermove', function (e) {
    if (drawing && e.pointerId === drawPointerId) paintTo(e);
  });
  function stopDraw(e) {
    if (e.pointerId === drawPointerId) {
      drawing = false;
      drawPointerId = null;
    }
  }
  cv.addEventListener('pointerup', stopDraw);
  cv.addEventListener('pointercancel', stopDraw);

  section.addEventListener('mouseenter', function () { golHovered = true; });
  section.addEventListener('mouseleave', function () { golHovered = false; });

  toggleBtn.addEventListener('click', function () { running = !running; sync(); });
  stepBtn.addEventListener('click', function () { step(); wake(); });
  randomBtn.addEventListener('click', function () { randomize(0.15, true); });
  clearBtn.addEventListener('click', function () {
    grid.fill(0); hist = []; idle = 0; gen = 0; lastPop = 0; running = false; sync(); wake();
  });

  observeResize(cv, resize);
  if (reducedMotionQuery && reducedMotionQuery.addEventListener) {
    reducedMotionQuery.addEventListener('change', function (e) {
      if (e.matches) {
        running = false;
        sync();
      }
    });
  }
  document.addEventListener('visibilitychange', function () { sync(); wake(); });
  window.addEventListener('themechange', function () { colors = getThemeColors(); drawGridBg(); wake(); });

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return;
    if (!(golHovered || section.contains(document.activeElement))) return;
    const k = e.key.toLowerCase();
    if (e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) { running = !running; sync(); }
    } else if (k === 's') {
      step(); wake();
    } else if (k === 'r') {
      if (!e.repeat) randomize(0.15, true);
    } else if (k === 'c') {
      if (!e.repeat) {
        grid.fill(0); hist = []; idle = 0; gen = 0; lastPop = 0; running = false; sync(); wake();
      }
    }
  });

  let nekoInCanvas = false, nekoHasPos = false, nekoPrevX = 0, nekoPrevY = 0, nekoPrevGx = 0, nekoPrevGy = 0;
  let nekoTrackId = 0;
  let catEl = null;

  function paintNekoTrail(x0, y0, x1, y1) {
    const n = Math.min(12, Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1);
    for (let i = 0; i <= n; i++) {
      const cx = Math.round(x0 + (x1 - x0) * i / n);
      const cy = Math.round(y0 + (y1 - y0) * i / n);
      if (cx >= 0 && cx < cols && cy >= 0 && cy < rows) grid[cy * cols + cx] = 1;
      if (cx + 1 >= 0 && cx + 1 < cols && cy >= 0 && cy < rows) grid[cy * cols + (cx + 1)] = 1;
      if (cx >= 0 && cx < cols && cy + 1 >= 0 && cy + 1 < rows) grid[(cy + 1) * cols + cx] = 1;
    }
    idle = 0;
    hist = [];
    lastPop = countPop();
    updateUi();
    wake();
  }

  function trackOneko() {
    if (document.hidden || !inView || !cols || !rows || !onekoBridge.getCat()) return;
    if (!catEl || !catEl.isConnected) {
      catEl = document.querySelector('[data-oneko-cat]');
    }
    if (!catEl || catEl.style.opacity === '0') {
      nekoInCanvas = false;
      nekoHasPos = false;
      return;
    }
    const catRect = catEl.getBoundingClientRect();
    const catX = catRect.left + catRect.width / 2;
    const catY = catRect.top + catRect.height / 2;
    const moved = nekoHasPos && Math.hypot(catX - nekoPrevX, catY - nekoPrevY) >= 1.5;
    nekoPrevX = catX;
    nekoPrevY = catY;
    nekoHasPos = true;

    const rect = cv.getBoundingClientRect();
    if (catX < rect.left || catX > rect.right || catY < rect.top || catY > rect.bottom) {
      nekoInCanvas = false;
      return;
    }

    const gx = Math.floor(((catX - rect.left) * cv.width / rect.width) / cell);
    const gy = Math.floor(((catY - rect.top) * cv.height / rect.height) / cell);

    if (moved) {
      if (nekoInCanvas && Math.hypot(gx - nekoPrevGx, gy - nekoPrevGy) <= 10) {
        paintNekoTrail(nekoPrevGx, nekoPrevGy, gx, gy);
      } else {
        paintNekoTrail(gx, gy, gx, gy);
      }
    }
    nekoInCanvas = true;
    nekoPrevGx = gx;
    nekoPrevGy = gy;
  }

  function stopNekoTrack() {
    if (nekoTrackId) {
      clearInterval(nekoTrackId);
      nekoTrackId = 0;
    }
  }

  function syncNekoTrack() {
    const shouldTrack = Boolean(onekoBridge.getCat()) && inView && !document.hidden;
    if (shouldTrack && !nekoTrackId) {
      nekoTrackId = setInterval(trackOneko, 60);
    } else if (!shouldTrack) {
      stopNekoTrack();
    }
  }

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      sync();
      syncNekoTrack();
    }, { rootMargin: '80px' }).observe(section);
  }

  document.addEventListener('visibilitychange', syncNekoTrack);
  onekoBridge.onEnable(syncNekoTrack);
  onekoBridge.onDisable(function () {
    catEl = null;
    nekoInCanvas = false;
    nekoHasPos = false;
    stopNekoTrack();
  });

  resize();
  sync();
  syncNekoTrack();
}
