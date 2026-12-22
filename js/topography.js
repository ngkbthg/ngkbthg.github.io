import { getThemeColors, reducedMotionQuery, observeResize } from "./utils.js";

export function initTopography() {
  const cv = document.getElementById('topoCanvas');
  const statsEl = document.getElementById('topoStats');
  const toggleBtn = document.getElementById('topoToggle');
  if (!cv) return;

  const ctx = cv.getContext('2d', { alpha: false });
  const STEP = 10;
  const LEVELS = 10;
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

  let cssW = 0, cssH = 0, dpr = 1;
  let gx = 0, gy = 0, vals = new Float32Array(0), sinX = new Float32Array(0);
  let phase = 0;
  let running = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  let inView = true;
  let lastStatsText = '';
  let colors = getThemeColors();
  let rafId = 0, lastFrame = 0;
  const pA = [0, 0];
  const pB = [0, 0];

  function resize() {
    const rect = cv.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(rect.width * nextDpr);
    const nextH = Math.round(rect.height * nextDpr);
    if (nextW === cv.width && nextH === cv.height && nextDpr === dpr) return;
    dpr = nextDpr;
    cssW = rect.width;
    cssH = rect.height;
    cv.width = nextW;
    cv.height = nextH;
    gx = Math.ceil(cssW / STEP) + 1;
    gy = Math.ceil(cssH / STEP) + 1;
    vals = new Float32Array(gx * gy);
    sinX = new Float32Array(gx);
    renderFrame();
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

  function renderFrame() {
    if (!gx || !gy) return;
    const stepX = STEP * 0.011;
    const stepY = STEP * 0.013;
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

    for (let l = 0; l < LEVELS; l++) {
      const iso = -1.35 + (2.7 * (l + 0.5)) / LEVELS;
      const isIndex = l % 3 === 0;
      ctx.beginPath();
      ctx.strokeStyle = isIndex ? c.ink : c.muted;
      ctx.lineWidth = isIndex ? 1.3 : 0.85;
      ctx.globalAlpha = isIndex ? 1 : 0.55;

      for (let j = 0; j < gy - 1; j++) {
        const y0 = j * STEP;
        const y1 = y0 + STEP;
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

          const x0 = i * STEP;
          const x1 = x0 + STEP;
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
    if (statsEl) {
      const nextStats =
        'LVL: ' + LEVELS +
        ' \u2022 PHASE: ' + phase.toFixed(2).padStart(5, '0') +
        ' \u2022 ' + (running ? 'FLOW' : 'PAUSED');
      if (nextStats !== lastStatsText) {
        lastStatsText = nextStats;
        statsEl.textContent = nextStats;
      }
    }
  }

  function loop(ts) {
    if (!running || !inView || document.hidden) return;
    if (ts - lastFrame >= 33) {
      lastFrame = ts;
      phase = (phase + 0.0045) % (Math.PI * 20);
      renderFrame();
    }
    rafId = requestAnimationFrame(loop);
  }

  function sync() {
    cancelAnimationFrame(rafId);
    toggleBtn.textContent = running ? 'PAUSE' : 'FLOW';
    toggleBtn.classList.toggle('is-active', running);
    if (running && inView && !document.hidden) {
      rafId = requestAnimationFrame(loop);
    } else if (inView && !document.hidden) {
      renderFrame();
    }
  }

  toggleBtn.addEventListener('click', function () {
    running = !running;
    sync();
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
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      sync();
    }, { rootMargin: '80px' }).observe(cv);
  }
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('themechange', function () {
    colors = getThemeColors();
    renderFrame();
  });

  resize();
  sync();
}
