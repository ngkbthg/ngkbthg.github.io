import { getThemeColors, observeResize } from "./utils.js";

export function initBulletDodge() {
  const cv = document.getElementById('dodgeCanvas');
  const timerEl = document.getElementById('dodgeTimer');
  const bestEl = document.getElementById('dodgeBest');
  if (!cv || !timerEl || !bestEl) return;

  const ctx = cv.getContext('2d', { alpha: false });
  const CIRCLE_R = 12;
  const BULLET_SPEED = 185;
  const BEST_KEY = 'ngkbthg-dodge-best';
  let width = 300;
  let height = 240;
  let dpr = 1;
  let colors = getThemeColors();

  let active = false;
  let paneActive = true;
  let elapsedMs = 0;
  let bestMs = 0;
  let savedBestMs = 0;
  let lastTimerText = '';
  let lastBestText = '';
  let playerX = 150;
  let playerY = 120;
  let prevPlayerX = 150;
  let prevPlayerY = 120;
  let activeTouchId = null;
  let inView = true;
  let bullets = [];
  let spawnAcc = 0;
  let nextSpawnInterval = 0.28;
  let rafId = 0;
  let lastTs = 0;

  function formatDodgeTime(ms) {
    const totalCs = Math.max(0, Math.floor(ms / 10));
    const secs = Math.floor(totalCs / 100);
    const cs = String(totalCs % 100).padStart(2, '0');
    return secs + ':' + cs;
  }

  function setTimerText(ms) {
    const next = formatDodgeTime(ms);
    if (next !== lastTimerText) {
      lastTimerText = next;
      timerEl.textContent = next;
    }
  }

  function setBestText(ms) {
    const next = formatDodgeTime(ms);
    if (next !== lastBestText) {
      lastBestText = next;
      bestEl.textContent = next;
    }
  }

  try {
    const savedBest = Number(localStorage.getItem(BEST_KEY));
    if (Number.isFinite(savedBest) && savedBest > 0) {
      bestMs = savedBest;
      savedBestMs = savedBest;
    }
  } catch (e) {}
  setBestText(bestMs);

  function clampPlayer(x, y) {
    playerX = Math.max(CIRCLE_R, Math.min(width - CIRCLE_R, x));
    playerY = Math.max(CIRCLE_R, Math.min(height - CIRCLE_R, y));
  }

  function getCanvasPoint(e) {
    const rect = cv.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function distSqToSegment(px, py, ax, ay, bx, by) {
    const abx = bx - ax;
    const aby = by - ay;
    const lenSq = abx * abx + aby * aby;
    if (lenSq < 1e-6) {
      const dx = px - ax;
      const dy = py - ay;
      return dx * dx + dy * dy;
    }
    let t = ((px - ax) * abx + (py - ay) * aby) / lenSq;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    const cx = ax + abx * t;
    const cy = ay + aby * t;
    const dx = px - cx;
    const dy = py - cy;
    return dx * dx + dy * dy;
  }

  function resize() {
    const rect = cv.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
    const nextW = Math.round(rect.width);
    const nextH = Math.round(rect.height);
    if (nextW === width && nextH === height && nextDpr === dpr) return;
    dpr = nextDpr;
    width = nextW;
    height = nextH;
    cv.width = Math.round(width * dpr);
    cv.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    clampPlayer(playerX, playerY);
    prevPlayerX = playerX;
    prevPlayerY = playerY;
    render();
  }

  function computeNextSpawnInterval(elapsedSec) {
    const base = active ? Math.max(0.14, 0.34 - elapsedSec * 0.008) : 0.32;
    return base * (0.55 + Math.random() * 0.9);
  }

  function spawnBullet() {
    const edge = Math.floor(Math.random() * 4);
    const margin = CIRCLE_R + 4;
    let sx = 0;
    let sy = 0;

    if (edge === 0) {
      sx = Math.random() * width;
      sy = -margin;
    } else if (edge === 1) {
      sx = width + margin;
      sy = Math.random() * height;
    } else if (edge === 2) {
      sx = Math.random() * width;
      sy = height + margin;
    } else {
      sx = -margin;
      sy = Math.random() * height;
    }

    // Randomized target point across the playfield (occasionally biased near player when active)
    let tx;
    let ty;
    if (active && Math.random() < 0.28) {
      tx = playerX + (Math.random() - 0.5) * width * 0.45;
      ty = playerY + (Math.random() - 0.5) * height * 0.45;
    } else {
      tx = (0.1 + Math.random() * 0.8) * width;
      ty = (0.1 + Math.random() * 0.8) * height;
    }

    const angle = Math.atan2(ty - sy, tx - sx) + (Math.random() - 0.5) * 0.35;

    bullets.push({
      x: sx,
      y: sy,
      vx: Math.cos(angle) * BULLET_SPEED,
      vy: Math.sin(angle) * BULLET_SPEED
    });
  }

  function onPlayerHit(finalMs) {
    if (finalMs > bestMs) bestMs = finalMs;
    setBestText(bestMs);
    if (bestMs > savedBestMs) {
      savedBestMs = bestMs;
      try {
        localStorage.setItem(BEST_KEY, String(Math.floor(bestMs)));
      } catch (e) {}
    }
    active = false;
    activeTouchId = null;
    cv.classList.remove('is-playing');
    setTimerText(finalMs);
  }

  function render() {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);

    // Lighter grey bullets (always visible & flowing)
    if (bullets.length) {
      ctx.fillStyle = colors.isDark ? '#666666' : '#999999';
      ctx.beginPath();
      for (let i = 0; i < bullets.length; i++) {
        const b = bullets[i];
        ctx.moveTo(b.x + CIRCLE_R, b.y);
        ctx.arc(b.x, b.y, CIRCLE_R, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    if (!active) {
      ctx.fillStyle = colors.muted;
      ctx.globalAlpha = 0.65;
      ctx.font = "500 10px 'Roboto Mono', ui-monospace, monospace";
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText('CLICK OR TAP TO PLAY', width / 2, height - 14);
      ctx.globalAlpha = 1;
      return;
    }

    // Black player circle (same size as bullets)
    ctx.fillStyle = colors.ink;
    ctx.beginPath();
    ctx.arc(playerX, playerY, CIRCLE_R, 0, Math.PI * 2);
    ctx.fill();
  }

  function loop(ts) {
    if (!paneActive || document.hidden || (!inView && !active)) {
      rafId = 0;
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;

    if (active) {
      elapsedMs += dt * 1000;
      setTimerText(elapsedMs);
      if (elapsedMs > bestMs) {
        bestMs = elapsedMs;
        setBestText(bestMs);
      }
    }
    const elapsedSec = active ? elapsedMs / 1000 : 0;

    spawnAcc += dt;
    while (spawnAcc >= nextSpawnInterval) {
      spawnAcc -= nextSpawnInterval;
      spawnBullet();
      if (Math.random() < 0.25) spawnBullet();
      nextSpawnInterval = computeNextSpawnInterval(elapsedSec);
    }

    const pad = CIRCLE_R * 2 + 12;
    const hitR = CIRCLE_R * 2 - 2;
    const hitRSq = hitR * hitR;
    let hit = false;

    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.x += b.vx * dt;
      b.y += b.vy * dt;

      if (b.x < -pad || b.x > width + pad || b.y < -pad || b.y > height + pad) {
        bullets[i] = bullets[bullets.length - 1];
        bullets.pop();
        continue;
      }

      if (active && !hit) {
        if (distSqToSegment(b.x, b.y, prevPlayerX, prevPlayerY, playerX, playerY) <= hitRSq) {
          hit = true;
        }
      }
    }

    prevPlayerX = playerX;
    prevPlayerY = playerY;

    if (hit) {
      onPlayerHit(elapsedMs);
    }

    render();
    rafId = requestAnimationFrame(loop);
  }

  function ensureLoop() {
    if (!rafId && paneActive && !document.hidden && (inView || active)) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function startRun(e) {
    const pt = getCanvasPoint(e);
    clampPlayer(pt.x, pt.y);
    prevPlayerX = playerX;
    prevPlayerY = playerY;
    // Clear only bullets immediately overlapping the spawn click so the rest keep flowing
    const safeRSq = (CIRCLE_R * 4.5) * (CIRCLE_R * 4.5);
    bullets = bullets.filter(function (b) {
      const dx = b.x - playerX;
      const dy = b.y - playerY;
      return dx * dx + dy * dy > safeRSq;
    });
    active = true;
    elapsedMs = 0;
    cv.classList.add('is-playing');
    setTimerText(0);
    spawnAcc = 0;
    nextSpawnInterval = computeNextSpawnInterval(0);
    render();
    ensureLoop();
  }

  cv.addEventListener('pointerdown', function (e) {
    if (!paneActive) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (e.pointerType !== 'mouse') activeTouchId = e.pointerId;
    if (!active) {
      startRun(e);
    } else {
      const pt = getCanvasPoint(e);
      clampPlayer(pt.x, pt.y);
    }
  });

  window.addEventListener('pointermove', function (e) {
    if (!paneActive || !active) return;
    if (e.pointerType !== 'mouse' && e.pointerId !== activeTouchId) return;
    const pt = getCanvasPoint(e);
    clampPlayer(pt.x, pt.y);
  }, { passive: true });

  function clearTouch(e) {
    if (e.pointerId === activeTouchId) activeTouchId = null;
  }
  window.addEventListener('pointerup', clearTouch);
  window.addEventListener('pointercancel', clearTouch);

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (active) {
        onPlayerHit(elapsedMs);
        render();
      }
    } else {
      ensureLoop();
    }
  });

  window.addEventListener('themechange', function () {
    colors = getThemeColors();
    render();
  });

  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (inView || active) {
        ensureLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }, { rootMargin: '80px' }).observe(cv);
  }

  observeResize(cv, resize);
  resize();
  ensureLoop();

  return {
    setActive: function (isActive) {
      paneActive = Boolean(isActive);
      if (!paneActive) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        if (active) {
          onPlayerHit(elapsedMs);
          render();
        }
      } else {
        resize();
        ensureLoop();
      }
    }
  };
}
