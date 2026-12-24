import { initBulletDodge } from "./bullet-dodge.js";
import { initMinesweeper } from "./minesweeper.js";
import { initChess } from "./chess.js";
import { initTakuzu } from "./takuzu.js";

export function initGames() {
  const tabList = document.querySelector('.game-tabs');
  if (!tabList) return;

  const tabs = {
    dodge: {
      btn: document.getElementById('tabDodgeBtn'),
      pane: document.getElementById('dodgePane'),
      readout: document.getElementById('dodgeReadout'),
      init: initBulletDodge
    },
    ms: {
      btn: document.getElementById('tabMsBtn'),
      pane: document.getElementById('msPane'),
      readout: document.getElementById('msReadout'),
      init: initMinesweeper
    },
    chess: {
      btn: document.getElementById('tabChessBtn'),
      pane: document.getElementById('chessPane'),
      readout: document.getElementById('chessReadout'),
      init: initChess
    },
    tk: {
      btn: document.getElementById('tabTkBtn'),
      pane: document.getElementById('tkPane'),
      readout: document.getElementById('tkReadout'),
      init: initTakuzu
    }
  };

  const order = ['dodge', 'ms', 'chess', 'tk'];
  const controllers = Object.create(null);
  let activeId = null;

  function selectGame(id) {
    if (!tabs[id] || id === activeId) return;

    if (activeId && controllers[activeId] && typeof controllers[activeId].setActive === 'function') {
      controllers[activeId].setActive(false);
    }

    activeId = id;
    for (let i = 0; i < order.length; i++) {
      const key = order[i];
      const entry = tabs[key];
      const isCurrent = key === id;
      if (entry.btn) {
        entry.btn.classList.toggle('is-active', isCurrent);
        entry.btn.setAttribute('aria-selected', String(isCurrent));
      }
      if (entry.pane) entry.pane.hidden = !isCurrent;
      if (entry.readout) entry.readout.hidden = !isCurrent;
    }

    if (!controllers[id]) {
      controllers[id] = tabs[id].init() || {};
    }
    if (typeof controllers[id].setActive === 'function') {
      controllers[id].setActive(true);
    }
  }

  tabList.addEventListener('click', function (e) {
    const btn = e.target.closest('.game-tab');
    if (!btn) return;
    const id = btn.getAttribute('data-game');
    if (id) selectGame(id);
  });

  tabList.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const btn = e.target.closest('.game-tab');
    if (!btn) return;
    const idx = order.indexOf(btn.getAttribute('data-game'));
    if (idx < 0) return;
    e.preventDefault();
    const nextIdx = e.key === 'ArrowRight'
      ? (idx + 1) % order.length
      : (idx - 1 + order.length) % order.length;
    const nextId = order[nextIdx];
    selectGame(nextId);
    if (tabs[nextId].btn) tabs[nextId].btn.focus();
  });

  // Default tab: Dodge (lazy-inits others on first open)
  selectGame('dodge');
}
