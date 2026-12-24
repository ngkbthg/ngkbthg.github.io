import { onekoBridge, sleep, NORMAL_NEKO_CFG, SOLVE_NEKO_CFG } from "./utils.js";

export function initMinesweeper() {
  const boardEl = document.getElementById('msBoard');
  const readoutEl = document.getElementById('msReadout');
  const flagBtn = document.getElementById('msFlagBtn');
  const solveBtn = document.getElementById('msSolveBtn');
  const resetBtn = document.getElementById('msResetBtn');
  const msSection = document.getElementById('msPane');
  const diffBtns = document.querySelectorAll('.ms-diff');
  if (!boardEl) return;

  let paneActive = true;

  const PRESETS = {
    easy: { cols: 9, rows: 9, mines: 10 },
    medium: { cols: 12, rows: 9, mines: 16 },
    hard: { cols: 16, rows: 10, mines: 28 }
  };

  let preset = PRESETS.medium;
  let mines = new Uint8Array(0);
  let counts = new Uint8Array(0);
  let state = new Uint8Array(0); // 0 hidden, 1 open, 2 flagged
  let firstClick = true;
  let status = 'READY'; // READY, ACTIVE, CLEARED, DETONATED
  let flagMode = false;
  let seconds = 0;
  let timerId = 0;
  let hitIdx = -1;
  let cellBtns = [];
  let solving = false;
  let solveToken = 0;
  let explodeRestoreTimer = 0;

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = 0; }
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(function () {
      if (!document.hidden && status === 'ACTIVE' && seconds < 999) {
        seconds++;
        updateReadout();
      }
    }, 1000);
  }

  function updateReadout() {
    let flags = 0;
    for (let i = 0; i < state.length; i++) if (state[i] === 2) flags++;
    const rem = preset.mines - flags;
    const remStr = (rem < 0 ? '-' : '') + String(Math.abs(rem)).padStart(2, '0');
    readoutEl.textContent =
      remStr + ' MINES \u2022 ' +
      String(seconds).padStart(3, '0') + 'S \u2022 ' +
      status;
  }

  function neighbors(idx) {
    const x = idx % preset.cols;
    const y = Math.floor(idx / preset.cols);
    const list = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue;
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < preset.cols && ny >= 0 && ny < preset.rows) {
          list.push(ny * preset.cols + nx);
        }
      }
    }
    return list;
  }

  function placeMines(safeIdx) {
    const total = preset.cols * preset.rows;
    const excluded = new Set([safeIdx].concat(neighbors(safeIdx)));
    const pool = [];
    for (let i = 0; i < total; i++) {
      if (!excluded.has(i)) pool.push(i);
    }
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    mines.fill(0);
    counts.fill(0);
    for (let k = 0; k < Math.min(preset.mines, pool.length); k++) {
      mines[pool[k]] = 1;
    }
    for (let i = 0; i < total; i++) {
      if (mines[i]) continue;
      let c = 0;
      neighbors(i).forEach(function (n) { c += mines[n]; });
      counts[i] = c;
    }
  }

  function checkWin() {
    if (status === 'DETONATED') return;
    const total = preset.cols * preset.rows;
    let opened = 0;
    for (let i = 0; i < total; i++) if (state[i] === 1 && !mines[i]) opened++;
    if (opened === total - preset.mines) {
      status = 'CLEARED';
      stopTimer();
      for (let i = 0; i < total; i++) if (mines[i]) state[i] = 2;
    }
  }

  function revealFrom(startIdx) {
    const queue = [startIdx];
    let head = 0;
    while (head < queue.length) {
      const idx = queue[head++];
      if (state[idx] !== 0) continue;
      if (mines[idx]) {
        status = 'DETONATED';
        hitIdx = idx;
        stopTimer();
        for (let i = 0; i < mines.length; i++) {
          if (mines[i]) state[i] = 1;
        }
        return;
      }
      state[idx] = 1;
      if (counts[idx] === 0) {
        neighbors(idx).forEach(function (n) {
          if (state[n] === 0) queue.push(n);
        });
      }
    }
    checkWin();
  }

  function handleReveal(idx) {
    if (status === 'CLEARED' || status === 'DETONATED') return;
    if (state[idx] === 2) return;
    if (firstClick) {
      firstClick = false;
      status = 'ACTIVE';
      placeMines(idx);
      startTimer();
    }
    if (state[idx] === 1) {
      if (counts[idx] > 0) {
        const adj = neighbors(idx);
        let adjFlags = 0;
        adj.forEach(function (n) { if (state[n] === 2) adjFlags++; });
        if (adjFlags === counts[idx]) {
          for (let k = 0; k < adj.length; k++) {
            if (status !== 'ACTIVE') break;
            const n = adj[k];
            if (state[n] === 0) revealFrom(n);
          }
        }
      }
    } else {
      revealFrom(idx);
    }
    render();
    updateReadout();
  }

  function handleFlag(idx) {
    if (status === 'CLEARED' || status === 'DETONATED') return;
    if (state[idx] === 1) return;
    state[idx] = state[idx] === 2 ? 0 : 2;
    render();
    updateReadout();
  }

  function cellAriaLabel(idx) {
    const row = Math.floor(idx / preset.cols) + 1;
    const col = (idx % preset.cols) + 1;
    let desc = 'hidden';
    if (state[idx] === 2) {
      desc = 'flagged';
    } else if (state[idx] === 1) {
      if (mines[idx]) {
        desc = idx === hitIdx ? 'detonated mine' : 'mine';
      } else if (counts[idx] === 1) {
        desc = '1 adjacent mine';
      } else {
        desc = counts[idx] ? counts[idx] + ' adjacent mines' : 'empty';
      }
    }
    return 'Row ' + row + ', Col ' + col + ', ' + desc;
  }

  function render() {
    for (let i = 0; i < state.length; i++) {
      const btn = cellBtns[i];
      if (!btn) continue;
      let nextClass = 'ms-cell';
      let nextText = '\u00B7';
      if (state[i] === 2) {
        nextClass = 'ms-cell is-flag';
        nextText = 'F';
      } else if (state[i] === 1) {
        if (mines[i]) {
          nextClass = 'ms-cell is-mine';
          nextText = i === hitIdx ? 'X' : '*';
        } else {
          nextClass = 'ms-cell is-open';
          nextText = counts[i] ? String(counts[i]) : '';
        }
      }
      const nextLabel = cellAriaLabel(i);
      if (btn.className !== nextClass) btn.className = nextClass;
      if (btn.textContent !== nextText) btn.textContent = nextText;
      if (btn.getAttribute('aria-label') !== nextLabel) btn.setAttribute('aria-label', nextLabel);
    }
  }

  function setSolveUi(active) {
    if (!solveBtn) return;
    solveBtn.textContent = active ? 'STOP' : 'SOLVE';
    solveBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    solveBtn.classList.toggle('is-active', active);
  }

  const claimStop = function () { stopSolve(false); };

  function stopSolve(restoreCat) {
    solveToken++;
    solving = false;
    onekoBridge.release(claimStop);
    setSolveUi(false);
    if (explodeRestoreTimer) {
      clearTimeout(explodeRestoreTimer);
      explodeRestoreTimer = 0;
    }
    if (restoreCat !== false) {
      const cat = onekoBridge.getCat();
      if (cat) {
        cat.update(NORMAL_NEKO_CFG);
        cat.follow();
      }
    }
  }

  function spawnExplosion(cx, cy) {
    if (msSection) {
      msSection.classList.remove('ms-shake');
      void msSection.offsetWidth;
      msSection.classList.add('ms-shake');
      setTimeout(function () {
        msSection.classList.remove('ms-shake');
      }, 320);
    }

    const layer = document.createElement('div');
    layer.className = 'ms-boom-layer';
    layer.setAttribute('aria-hidden', 'true');

    const flash = document.createElement('div');
    flash.className = 'ms-boom-flash';
    flash.style.left = cx + 'px';
    flash.style.top = cy + 'px';
    layer.appendChild(flash);

    for (let r = 0; r < 2; r++) {
      const ring = document.createElement('div');
      ring.className = 'ms-boom-ring';
      ring.style.left = cx + 'px';
      ring.style.top = cy + 'px';
      if (r === 1) ring.style.animationDelay = '90ms';
      layer.appendChild(ring);
    }

    const glyphs = ['*', 'X', '#', '+', '!', '\u25A0'];
    for (let p = 0; p < 14; p++) {
      const part = document.createElement('div');
      part.className = 'ms-boom-part';
      part.textContent = glyphs[p % glyphs.length];
      const angle = (Math.PI * 2 * p) / 14 + (Math.random() - 0.5) * 0.35;
      const dist = 36 + Math.random() * 74;
      const dx = Math.round(Math.cos(angle) * dist);
      const dy = Math.round(Math.sin(angle) * dist);
      const rot = Math.round((Math.random() - 0.5) * 360);
      part.style.left = cx + 'px';
      part.style.top = cy + 'px';
      part.style.setProperty('--dx', dx + 'px');
      part.style.setProperty('--dy', dy + 'px');
      part.style.setProperty('--rot', rot + 'deg');
      layer.appendChild(part);
    }

    document.body.appendChild(layer);
    setTimeout(function () {
      layer.remove();
    }, 800);
  }

  function moveCatToCell(cat, idx, token) {
    const btn = cellBtns[idx];
    if (!btn) return Promise.resolve(false);
    const rect = btn.getBoundingClientRect();
    const outOfView =
      rect.top < 8 ||
      rect.bottom > window.innerHeight - 8 ||
      rect.left < 8 ||
      rect.right > window.innerWidth - 8;
    if (outOfView) {
      btn.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
    }
    const r2 = btn.getBoundingClientRect();
    const target = {
      x: r2.left + r2.width / 2,
      y: r2.top + r2.height / 2
    };
    return Promise.race([
      cat.goTo(target).then(function () { return true; }),
      sleep(3200).then(function () { return false; })
    ]).then(function () {
      return token === solveToken;
    });
  }

  function pickNearest(indices, refIdx) {
    const ref = refIdx >= 0
      ? refIdx
      : Math.floor(preset.rows / 2) * preset.cols + Math.floor(preset.cols / 2);
    const rx = ref % preset.cols;
    const ry = Math.floor(ref / preset.cols);
    let best = -1;
    let bestDist = Infinity;
    indices.forEach(function (idx) {
      const dx = (idx % preset.cols) - rx;
      const dy = Math.floor(idx / preset.cols) - ry;
      const dist = Math.abs(dx) + Math.abs(dy) + Math.hypot(dx, dy) * 0.01;
      if (dist < bestDist) {
        bestDist = dist;
        best = idx;
      }
    });
    return best;
  }

  function pickNextMove(lastIdx) {
    if (firstClick) {
      const center = Math.floor(preset.rows / 2) * preset.cols + Math.floor(preset.cols / 2);
      return { type: 'reveal', idx: center };
    }

    const total = preset.cols * preset.rows;
    const frontierSet = new Set();
    const mustFlag = new Set();
    const mustReveal = new Set();

    for (let i = 0; i < total; i++) {
      if (state[i] !== 1 || counts[i] === 0) continue;
      const adj = neighbors(i);
      const hidden = [];
      let flagged = 0;
      for (let k = 0; k < adj.length; k++) {
        const n = adj[k];
        if (state[n] === 0) hidden.push(n);
        else if (state[n] === 2) flagged++;
      }
      if (!hidden.length) continue;
      const rem = counts[i] - flagged;
      if (rem === hidden.length) {
        hidden.forEach(function (h) { mustFlag.add(h); });
      } else if (rem === 0) {
        hidden.forEach(function (h) { mustReveal.add(h); });
      }
      hidden.forEach(function (h) { frontierSet.add(h); });
    }

    if (mustFlag.size) {
      const idx = pickNearest(mustFlag, lastIdx);
      if (Math.random() < 0.025) {
        return { type: 'reveal', idx: idx };
      }
      return { type: 'flag', idx: idx };
    }
    if (mustReveal.size) {
      return { type: 'reveal', idx: pickNearest(mustReveal, lastIdx) };
    }

    if (frontierSet.size) {
      const frontier = Array.from(frontierSet);
      return { type: 'reveal', idx: frontier[Math.floor(Math.random() * frontier.length)] };
    }

    const hiddenCells = [];
    for (let i = 0; i < total; i++) {
      if (state[i] === 0) hiddenCells.push(i);
    }
    if (!hiddenCells.length) return null;
    return { type: 'reveal', idx: hiddenCells[Math.floor(Math.random() * hiddenCells.length)] };
  }

  async function startSolve() {
    if (solving) {
      stopSolve(true);
      return;
    }
    if (status === 'CLEARED' || status === 'DETONATED') {
      resetGame();
    }
    if (explodeRestoreTimer) {
      clearTimeout(explodeRestoreTimer);
      explodeRestoreTimer = 0;
    }

    onekoBridge.claim(claimStop);
    solving = true;
    const token = ++solveToken;
    setSolveUi(true);

    const cat = await onekoBridge.ensure();
    if (!cat || token !== solveToken) {
      stopSolve(false);
      return;
    }

    cat.update(SOLVE_NEKO_CFG);
    let lastIdx = -1;

    while (token === solveToken && status !== 'CLEARED' && status !== 'DETONATED') {
      const move = pickNextMove(lastIdx);
      if (!move) break;

      const ok = await moveCatToCell(cat, move.idx, token);
      if (!ok || status === 'CLEARED' || status === 'DETONATED') break;

      lastIdx = move.idx;

      if (move.type === 'flag') {
        if (state[move.idx] === 0) {
          handleFlag(move.idx);
          cat.say('mine.', { duration: 1100 });
          await sleep(160);
        }
      } else {
        if (state[move.idx] === 0) {
          handleReveal(move.idx);
          if (status === 'CLEARED') {
            cat.sit();
            cat.say('ez', { duration: 3200 });
            solving = false;
            setSolveUi(false);
            explodeRestoreTimer = setTimeout(function () {
              const c = onekoBridge.getCat();
              if (c && !solving) {
                c.update(NORMAL_NEKO_CFG);
                c.follow();
              }
            }, 1800);
            return;
          }
          if (status === 'DETONATED') {
            const hitBtn = cellBtns[hitIdx >= 0 ? hitIdx : move.idx];
            const r = hitBtn.getBoundingClientRect();
            cat.sit();
            cat.say('rigged', { duration: 2800 });
            cat.update({ opacity: 0 });
            spawnExplosion(r.left + r.width / 2, r.top + r.height / 2);
            solving = false;
            setSolveUi(false);
            explodeRestoreTimer = setTimeout(function () {
              const c = onekoBridge.getCat();
              if (c && !solving) {
                c.update(NORMAL_NEKO_CFG);
                c.follow();
              }
            }, 2500);
            return;
          }
          await sleep(110);
        }
      }
    }

    if (token === solveToken) {
      stopSolve(true);
    }
  }

  function resetGame() {
    if (solving || explodeRestoreTimer) stopSolve(true);
    stopTimer();
    const total = preset.cols * preset.rows;
    mines = new Uint8Array(total);
    counts = new Uint8Array(total);
    state = new Uint8Array(total);
    firstClick = true;
    status = 'READY';
    seconds = 0;
    hitIdx = -1;

    boardEl.style.setProperty('--ms-cols', String(preset.cols));
    boardEl.innerHTML = '';
    cellBtns = new Array(total);
    const frag = document.createDocumentFragment();
    for (let r = 0; r < preset.rows; r++) {
      const rowEl = document.createElement('div');
      rowEl.className = 'ms-row';
      rowEl.setAttribute('role', 'row');
      for (let c = 0; c < preset.cols; c++) {
        const idx = r * preset.cols + c;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ms-cell';
        btn.setAttribute('role', 'gridcell');
        btn.setAttribute('data-idx', String(idx));
        btn.textContent = '\u00B7';
        btn.setAttribute('aria-label', cellAriaLabel(idx));
        cellBtns[idx] = btn;
        rowEl.appendChild(btn);
      }
      frag.appendChild(rowEl);
    }
    boardEl.appendChild(frag);
    updateReadout();
  }

  boardEl.addEventListener('click', function (e) {
    if (!paneActive) return;
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-idx'));
    if (flagMode) handleFlag(idx);
    else handleReveal(idx);
  });

  boardEl.addEventListener('contextmenu', function (e) {
    if (!paneActive) return;
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    e.preventDefault();
    handleFlag(Number(btn.getAttribute('data-idx')));
  });

  boardEl.addEventListener('keydown', function (e) {
    if (!paneActive) return;
    const k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'ArrowDown' && k !== 'ArrowUp') return;
    const btn = e.target.closest('.ms-cell');
    if (!btn) return;
    e.preventDefault();
    const idx = Number(btn.getAttribute('data-idx'));
    let r = Math.floor(idx / preset.cols);
    let c = idx % preset.cols;
    if (k === 'ArrowRight') c = (c + 1) % preset.cols;
    else if (k === 'ArrowLeft') c = (c - 1 + preset.cols) % preset.cols;
    else if (k === 'ArrowDown') r = (r + 1) % preset.rows;
    else if (k === 'ArrowUp') r = (r - 1 + preset.rows) % preset.rows;
    const nextBtn = cellBtns[r * preset.cols + c];
    if (nextBtn) nextBtn.focus();
  });

  diffBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      diffBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      preset = PRESETS[btn.getAttribute('data-preset')] || PRESETS.medium;
      resetGame();
    });
  });

  flagBtn.addEventListener('click', function () {
    flagMode = !flagMode;
    flagBtn.textContent = flagMode ? 'FLAG: ON' : 'FLAG: OFF';
    flagBtn.setAttribute('aria-pressed', flagMode ? 'true' : 'false');
    flagBtn.classList.toggle('is-active', flagMode);
  });

  if (solveBtn) solveBtn.addEventListener('click', startSolve);
  onekoBridge.onDisable(function () {
    if (solving) stopSolve(false);
    if (explodeRestoreTimer) {
      clearTimeout(explodeRestoreTimer);
      explodeRestoreTimer = 0;
    }
  });

  resetBtn.addEventListener('click', resetGame);
  resetGame();

  return {
    setActive: function (isActive) {
      paneActive = Boolean(isActive);
      if (!paneActive) {
        stopTimer();
        if (solving || explodeRestoreTimer) stopSolve(true);
      } else if (status === 'ACTIVE') {
        startTimer();
      }
    }
  };
}
