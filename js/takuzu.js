import { onekoBridge, sleep, NORMAL_NEKO_CFG, SOLVE_NEKO_CFG } from "./utils.js";

export function initTakuzu() {
  const boardEl = document.getElementById('tkBoard');
  const readoutEl = document.getElementById('tkReadout');
  const clearBtn = document.getElementById('tkClearBtn');
  const modeBtn = document.getElementById('tkModeBtn');
  const solveBtn = document.getElementById('tkSolveBtn');
  const newBtn = document.getElementById('tkNewBtn');
  const sizeBtns = Array.prototype.slice.call(document.querySelectorAll('.tk-size'));
  if (!boardEl || !readoutEl || !clearBtn || !newBtn) return;

  const validRowsCache = {};
  function getValidRows(n) {
    if (validRowsCache[n]) return validRowsCache[n];
    const half = n >> 1;
    const total = 1 << n;
    const list = [];
    for (let m = 0; m < total; m++) {
      let ones = 0;
      let run = 1;
      let prev = m & 1;
      if (prev) ones++;
      let ok = true;
      for (let c = 1; c < n; c++) {
        const b = (m >> c) & 1;
        if (b) ones++;
        if (b === prev) {
          if (++run > 2) { ok = false; break; }
        } else {
          prev = b;
          run = 1;
        }
      }
      if (ok && ones === half) list.push(m);
    }
    validRowsCache[n] = list;
    return list;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function genSolved(n) {
    const rows = getValidRows(n);
    const half = n >> 1;
    const grid = new Uint16Array(n);
    const col1 = new Uint8Array(n);
    let nodes = 0;

    function dfs(r) {
      if (++nodes > 4000) return false;
      if (r === n) {
        const seen = new Set();
        for (let c = 0; c < n; c++) {
          let cm = 0;
          for (let rr = 0; rr < n; rr++) cm = (cm << 1) | ((grid[rr] >> c) & 1);
          if (seen.has(cm)) return false;
          seen.add(cm);
        }
        return true;
      }
      let must0 = 0;
      let must1 = 0;
      for (let c = 0; c < n; c++) {
        if (col1[c] === half) must0 |= 1 << c;
        else if (r - col1[c] === half) must1 |= 1 << c;
        if (r >= 2) {
          const b1 = (grid[r - 1] >> c) & 1;
          const b2 = (grid[r - 2] >> c) & 1;
          if (b1 === b2) {
            if (b1) must0 |= 1 << c;
            else must1 |= 1 << c;
          }
        }
      }
      if ((must0 & must1) !== 0) return false;
      const cands = [];
      for (let i = 0; i < rows.length; i++) {
        const m = rows[i];
        if ((m & must1) !== must1 || (m & must0) !== 0) continue;
        let dup = false;
        for (let pr = 0; pr < r; pr++) {
          if (grid[pr] === m) { dup = true; break; }
        }
        if (!dup) cands.push(m);
      }
      shuffle(cands);
      for (let i = 0; i < cands.length; i++) {
        const m = cands[i];
        grid[r] = m;
        for (let c = 0; c < n; c++) col1[c] += (m >> c) & 1;
        if (dfs(r + 1)) return true;
        for (let c = 0; c < n; c++) col1[c] -= (m >> c) & 1;
      }
      return false;
    }

    while (true) {
      nodes = 0;
      col1.fill(0);
      if (dfs(0)) {
        const out = new Int8Array(n * n);
        for (let r = 0; r < n; r++) {
          const m = grid[r];
          for (let c = 0; c < n; c++) out[r * n + c] = (m >> c) & 1;
        }
        return out;
      }
    }
  }

  function countSolutions(src, n, limit, maxNodes) {
    const half = n >> 1;
    let nodes = 0;

    function setLineCell(g, idx, val) {
      if (g[idx] === val) return 0;
      if (g[idx] !== -1) return -1;
      g[idx] = val;
      return 1;
    }

    function propagate(g) {
      let changed = true;
      while (changed) {
        changed = false;
        const rowMasks = new Set();
        const colMasks = new Set();
        for (let line = 0; line < n; line++) {
          for (let isCol = 0; isCol < 2; isCol++) {
            let c0 = 0;
            let c1 = 0;
            let mask = 0;
            for (let k = 0; k < n; k++) {
              const idx = isCol ? k * n + line : line * n + k;
              const v = g[idx];
              if (v === 0) c0++;
              else if (v === 1) { c1++; mask |= 1 << k; }
              if (k + 2 < n) {
                const idx1 = isCol ? (k + 1) * n + line : line * n + (k + 1);
                const idx2 = isCol ? (k + 2) * n + line : line * n + (k + 2);
                const a = v, b = g[idx1], c = g[idx2];
                if (a !== -1 && a === b && b === c) return false;
                if (a !== -1 && a === b && c === -1) {
                  g[idx2] = a ^ 1;
                  changed = true;
                } else if (b !== -1 && b === c && a === -1) {
                  g[idx] = b ^ 1;
                  changed = true;
                } else if (a !== -1 && a === c && b === -1) {
                  g[idx1] = a ^ 1;
                  changed = true;
                }
              }
            }
            if (c0 > half || c1 > half) return false;
            if (c0 === half || c1 === half) {
              const fill = c0 === half ? 1 : 0;
              for (let k = 0; k < n; k++) {
                const idx = isCol ? k * n + line : line * n + k;
                if (g[idx] === -1) {
                  const res = setLineCell(g, idx, fill);
                  if (res < 0) return false;
                  if (res > 0) changed = true;
                }
              }
            } else if (c0 + c1 === n) {
              const set = isCol ? colMasks : rowMasks;
              if (set.has(mask)) return false;
              set.add(mask);
            }
          }
        }
      }
      return true;
    }

    function search(g) {
      if (!propagate(g)) return 0;
      let bestIdx = -1;
      let bestScore = n + 1;
      for (let r = 0; r < n; r++) {
        let empty = 0;
        let firstEmpty = -1;
        for (let c = 0; c < n; c++) {
          const idx = r * n + c;
          if (g[idx] === -1) {
            empty++;
            if (firstEmpty === -1) firstEmpty = idx;
          }
        }
        if (empty > 0 && empty < bestScore) {
          bestScore = empty;
          bestIdx = firstEmpty;
          if (bestScore === 1) break;
        }
      }
      if (bestIdx === -1) return 1;
      if (++nodes >= maxNodes) return limit;
      let total = 0;
      for (let v = 0; v < 2; v++) {
        const next = new Int8Array(g);
        next[bestIdx] = v;
        total += search(next);
        if (total >= limit) return total;
      }
      return total;
    }

    return search(new Int8Array(src));
  }

  function generatePuzzle(n) {
    const sol = genSolved(n);
    const puzzle = sol.slice();
    const order = new Array(n * n);
    for (let i = 0; i < order.length; i++) order[i] = i;
    shuffle(order);
    for (let i = 0; i < order.length; i++) {
      const idx = order[i];
      const saved = puzzle[idx];
      puzzle[idx] = -1;
      if (countSolutions(puzzle, n, 2, 60) !== 1) {
        puzzle[idx] = saved;
      }
    }
    const fixed = new Uint8Array(n * n);
    for (let i = 0; i < puzzle.length; i++) {
      if (puzzle[i] !== -1) fixed[i] = 1;
    }
    return { puzzle: puzzle, fixed: fixed, solution: sol };
  }

  let size = 6;
  let placeMode = 0;
  let board = new Int8Array(size * size);
  let fixed = new Uint8Array(size * size);
  let solution = new Int8Array(size * size);
  let cells = [];
  let status = 'READY';
  let paneActive = true;
  let elapsed = 0;
  let timerId = 0;
  let solving = false;
  let solveToken = 0;
  let partnerCat = null;
  let solveCleanupTimer = 0;
  const peekTimers = new Map();

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = 0;
    }
  }

  function startTimer() {
    if (timerId) return;
    timerId = setInterval(function () {
      if (status !== 'ACTIVE' || document.hidden) return;
      elapsed = Math.min(999, elapsed + 1);
      updateReadout(lastLeft, lastErrs);
    }, 1000);
  }

  let lastLeft = 0;
  let lastErrs = 0;

  function updateReadout(left, errs) {
    lastLeft = left;
    lastErrs = errs;
    const errStr = errs ? ' \u2022 ERR ' + errs : '';
    const doneStr = status === 'SOLVED' ? ' \u2022 SOLVED' : '';
    readoutEl.textContent =
      size + 'X' + size + ' \u2022 ' +
      String(left).padStart(2, '0') + ' LEFT' + errStr + ' \u2022 ' +
      String(elapsed).padStart(3, '0') + 'S' + doneStr;
  }

  function validateAndSync() {
    const half = size >> 1;
    const errs = new Uint8Array(size * size);

    for (let r = 0; r < size; r++) {
      let c0 = 0, c1 = 0;
      for (let c = 0; c < size; c++) {
        const v = board[r * size + c];
        if (v === 0) c0++;
        else if (v === 1) c1++;
        if (c + 2 < size && v !== -1 && v === board[r * size + c + 1] && v === board[r * size + c + 2]) {
          errs[r * size + c] = errs[r * size + c + 1] = errs[r * size + c + 2] = 1;
        }
      }
      if (c0 > half || c1 > half) {
        for (let c = 0; c < size; c++) {
          const v = board[r * size + c];
          if ((c0 > half && v === 0) || (c1 > half && v === 1)) errs[r * size + c] = 1;
        }
      }
    }

    for (let c = 0; c < size; c++) {
      let c0 = 0, c1 = 0;
      for (let r = 0; r < size; r++) {
        const v = board[r * size + c];
        if (v === 0) c0++;
        else if (v === 1) c1++;
        if (r + 2 < size && v !== -1 && v === board[(r + 1) * size + c] && v === board[(r + 2) * size + c]) {
          errs[r * size + c] = errs[(r + 1) * size + c] = errs[(r + 2) * size + c] = 1;
        }
      }
      if (c0 > half || c1 > half) {
        for (let r = 0; r < size; r++) {
          const v = board[r * size + c];
          if ((c0 > half && v === 0) || (c1 > half && v === 1)) errs[r * size + c] = 1;
        }
      }
    }

    const rowMap = Object.create(null);
    const colMap = Object.create(null);
    for (let r = 0; r < size; r++) {
      let full = true;
      let key = '';
      for (let c = 0; c < size; c++) {
        const v = board[r * size + c];
        if (v === -1) { full = false; break; }
        key += v;
      }
      if (full) {
        if (rowMap[key] !== undefined) {
          for (let c = 0; c < size; c++) {
            errs[r * size + c] = 1;
            errs[rowMap[key] * size + c] = 1;
          }
        } else {
          rowMap[key] = r;
        }
      }
    }
    for (let c = 0; c < size; c++) {
      let full = true;
      let key = '';
      for (let r = 0; r < size; r++) {
        const v = board[r * size + c];
        if (v === -1) { full = false; break; }
        key += v;
      }
      if (full) {
        if (colMap[key] !== undefined) {
          for (let r = 0; r < size; r++) {
            errs[r * size + c] = 1;
            errs[r * size + colMap[key]] = 1;
          }
        } else {
          colMap[key] = c;
        }
      }
    }

    let left = 0;
    let errCount = 0;
    for (let i = 0; i < board.length; i++) {
      const v = board[i];
      const isF = fixed[i] === 1;
      const isE = errs[i] === 1;
      if (v === -1) left++;
      if (isE) errCount++;
      const btn = cells[i];
      const keepPeek = isF && btn.classList.contains('is-peek');
      btn.className = 'tk-cell' +
        (v === 0 ? ' is-w' : v === 1 ? ' is-b' : '') +
        (isF ? ' is-fixed' : '') +
        (keepPeek ? ' is-peek' : '') +
        (isE ? ' is-err' : '');
      const nextText = v === -1 ? '\u00B7' : '';
      if (btn.textContent !== nextText) btn.textContent = nextText;
      const r = Math.floor(i / size) + 1;
      const c = (i % size) + 1;
      btn.setAttribute('aria-label', 'R' + r + 'C' + c + ' ' +
        (v === 0 ? 'white' : v === 1 ? 'black' : 'empty') +
        (isF ? ' fixed' : '') +
        (isE ? ' error' : ''));
    }

    if (left === 0 && errCount === 0) {
      status = 'SOLVED';
      stopTimer();
    }
    updateReadout(left, errCount);
  }

  function clearPeekTimers() {
    peekTimers.forEach(function (t) { clearTimeout(t); });
    peekTimers.clear();
  }

  function revealFixedDot(idx) {
    const btn = cells[idx];
    if (!btn) return;
    btn.classList.add('is-peek');
    const prev = peekTimers.get(idx);
    if (prev) clearTimeout(prev);
    peekTimers.set(idx, setTimeout(function () {
      peekTimers.delete(idx);
      if (cells[idx]) cells[idx].classList.remove('is-peek');
    }, 750));
  }

  function setSolveUi(active) {
    if (!solveBtn) return;
    solveBtn.textContent = active ? 'STOP' : 'SOLVE';
    solveBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
    solveBtn.classList.toggle('is-active', active);
  }

  function destroyPartnerCat() {
    if (partnerCat) {
      try { partnerCat.destroy(); } catch (e) {}
      partnerCat = null;
    }
  }

  const claimStop = function () { stopSolve(false); };

  function stopSolve(restoreMain) {
    solveToken++;
    solving = false;
    onekoBridge.release(claimStop);
    setSolveUi(false);
    if (solveCleanupTimer) {
      clearTimeout(solveCleanupTimer);
      solveCleanupTimer = 0;
    }
    destroyPartnerCat();
    if (restoreMain !== false) {
      const cat = onekoBridge.getCat();
      if (cat) {
        cat.update(NORMAL_NEKO_CFG);
        cat.follow();
      }
    }
  }

  function moveCatToCell(cat, idx, token) {
    const btn = cells[idx];
    if (!btn) return Promise.resolve(false);
    const rect = btn.getBoundingClientRect();
    const target = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    return Promise.race([
      cat.goTo(target).then(function () { return true; }),
      sleep(3200).then(function () { return false; })
    ]).then(function () {
      return token === solveToken;
    });
  }

  function pickNearestTarget(targetVal, lastIdx) {
    const ref = lastIdx >= 0 ? lastIdx : (targetVal === 0 ? 0 : size * size - 1);
    const rx = ref % size;
    const ry = Math.floor(ref / size);
    let best = -1;
    let bestDist = Infinity;
    for (let i = 0; i < board.length; i++) {
      if (fixed[i] || solution[i] !== targetVal || board[i] === targetVal) continue;
      const dx = (i % size) - rx;
      const dy = Math.floor(i / size) - ry;
      const dist = Math.abs(dx) + Math.abs(dy) + Math.hypot(dx, dy) * 0.01;
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    return best;
  }

  async function runCat(cat, targetVal, label, token) {
    let lastIdx = -1;
    while (token === solveToken && status !== 'SOLVED') {
      const idx = pickNearestTarget(targetVal, lastIdx);
      if (idx < 0) break;
      const ok = await moveCatToCell(cat, idx, token);
      if (!ok || token !== solveToken || status === 'SOLVED') break;
      lastIdx = idx;
      if (!fixed[idx] && board[idx] !== targetVal) {
        if (status === 'READY') {
          status = 'ACTIVE';
          startTimer();
        }
        board[idx] = targetVal;
        validateAndSync();
        if (status !== 'SOLVED') cat.say(label, { duration: 900 });
        await sleep(100);
      }
    }
  }

  async function startSolve() {
    if (solving) {
      stopSolve(true);
      return;
    }
    if (status === 'SOLVED') {
      startNewPuzzle(size);
    }
    stopSolve(false);
    onekoBridge.claim(claimStop);
    solving = true;
    const token = ++solveToken;
    setSolveUi(true);

    const bRect = boardEl.getBoundingClientRect();
    if (bRect.top < 8 || bRect.bottom > window.innerHeight - 8) {
      boardEl.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'nearest' });
    }
    const rect = boardEl.getBoundingClientRect();
    const partnerPos = {
      x: Math.min(window.innerWidth - 24, Math.max(24, rect.right - 16)),
      y: Math.min(window.innerHeight - 24, Math.max(24, rect.bottom - 16))
    };

    const cats = await Promise.all([
      onekoBridge.ensure(),
      onekoBridge.spawn(Object.assign({}, SOLVE_NEKO_CFG, { initialPos: partnerPos }))
    ]);
    const mainCat = cats[0];
    const extraCat = cats[1];

    if (token !== solveToken || !mainCat || !extraCat) {
      if (extraCat) { try { extraCat.destroy(); } catch (e) {} }
      if (token === solveToken) stopSolve(false);
      return;
    }

    partnerCat = extraCat;
    mainCat.update(SOLVE_NEKO_CFG);

    await Promise.all([
      runCat(mainCat, 0, 'white.', token),
      runCat(extraCat, 1, 'black.', token)
    ]);

    if (token !== solveToken) return;
    if (status === 'SOLVED') {
      mainCat.sit();
      extraCat.sit();
      mainCat.say('ez', { duration: 2200 });
      extraCat.say('ez', { duration: 2200 });
      solving = false;
      onekoBridge.release(claimStop);
      setSolveUi(false);
      solveCleanupTimer = setTimeout(function () {
        solveCleanupTimer = 0;
        destroyPartnerCat();
        const c = onekoBridge.getCat();
        if (c && !solving) {
          c.update(NORMAL_NEKO_CFG);
          c.follow();
        }
      }, 2200);
    } else {
      stopSolve(true);
    }
  }

  function setCell(idx, targetVal) {
    if (status === 'SOLVED') return;
    if (fixed[idx]) {
      revealFixedDot(idx);
      return;
    }
    if (status === 'READY') {
      status = 'ACTIVE';
      startTimer();
    }
    board[idx] = board[idx] === targetVal ? -1 : targetVal;
    validateAndSync();
  }

  function buildBoard() {
    clearPeekTimers();
    boardEl.style.setProperty('--tk-n', String(size));
    boardEl.innerHTML = '';
    cells = new Array(size * size);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < cells.length; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tk-cell';
      btn.setAttribute('role', 'gridcell');
      btn.setAttribute('data-i', String(i));
      cells[i] = btn;
      frag.appendChild(btn);
    }
    boardEl.appendChild(frag);
  }

  function startNewPuzzle(newSize) {
    if (newSize) size = newSize;
    stopSolve();
    stopTimer();
    elapsed = 0;
    status = 'READY';
    const gen = generatePuzzle(size);
    board = gen.puzzle;
    fixed = gen.fixed;
    solution = gen.solution;
    buildBoard();
    validateAndSync();
  }

  boardEl.addEventListener('click', function (e) {
    if (!paneActive) return;
    const btn = e.target.closest('.tk-cell');
    if (!btn) return;
    setCell(Number(btn.getAttribute('data-i')), placeMode);
  });

  boardEl.addEventListener('contextmenu', function (e) {
    if (!paneActive) return;
    const btn = e.target.closest('.tk-cell');
    if (!btn) return;
    e.preventDefault();
    setCell(Number(btn.getAttribute('data-i')), placeMode ^ 1);
  });

  if (modeBtn) {
    modeBtn.addEventListener('click', function () {
      placeMode = placeMode ? 0 : 1;
      modeBtn.textContent = placeMode ? 'MODE: BLACK' : 'MODE: WHITE';
      modeBtn.setAttribute('aria-pressed', placeMode ? 'true' : 'false');
      modeBtn.classList.toggle('is-active', placeMode === 1);
    });
  }

  boardEl.addEventListener('keydown', function (e) {
    if (!paneActive) return;
    const btn = e.target.closest('.tk-cell');
    if (!btn) return;
    const idx = Number(btn.getAttribute('data-i'));
    const k = e.key;
    if (k === 'w' || k === 'W' || k === '0') {
      e.preventDefault();
      setCell(idx, 0);
    } else if (k === 'b' || k === 'B' || k === '1') {
      e.preventDefault();
      setCell(idx, 1);
    } else if (k === 'Backspace' || k === 'Delete') {
      e.preventDefault();
      if (status !== 'SOLVED') {
        if (fixed[idx]) revealFixedDot(idx);
        else {
          board[idx] = -1;
          validateAndSync();
        }
      }
    } else if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault();
      let r = Math.floor(idx / size);
      let c = idx % size;
      if (k === 'ArrowRight') c = (c + 1) % size;
      else if (k === 'ArrowLeft') c = (c - 1 + size) % size;
      else if (k === 'ArrowDown') r = (r + 1) % size;
      else if (k === 'ArrowUp') r = (r - 1 + size) % size;
      const nextBtn = cells[r * size + c];
      if (nextBtn) nextBtn.focus();
    }
  });

  sizeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      sizeBtns.forEach(function (b) { b.classList.remove('is-active'); });
      btn.classList.add('is-active');
      startNewPuzzle(Number(btn.getAttribute('data-size')));
    });
  });

  clearBtn.addEventListener('click', function () {
    stopSolve();
    stopTimer();
    elapsed = 0;
    status = 'READY';
    for (let i = 0; i < board.length; i++) {
      if (!fixed[i]) board[i] = -1;
    }
    validateAndSync();
  });

  if (solveBtn) solveBtn.addEventListener('click', startSolve);
  onekoBridge.onDisable(function () {
    if (solving || partnerCat || solveCleanupTimer) stopSolve(false);
  });

  newBtn.addEventListener('click', function () {
    startNewPuzzle(size);
  });

  startNewPuzzle(6);

  return {
    setActive: function (isActive) {
      paneActive = Boolean(isActive);
      if (!paneActive) {
        stopTimer();
        if (solving || partnerCat || solveCleanupTimer) stopSolve(true);
      } else if (status === 'ACTIVE') {
        startTimer();
      }
    }
  };
}
