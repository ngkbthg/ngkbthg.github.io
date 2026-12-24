export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function sleep(ms) {
  return new Promise(function (resolve) { setTimeout(resolve, ms); });
}

export function getThemeColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return isDark
    ? { bg: '#000000', ink: '#F8F7F2', muted: '#AAAAAA', isDark: true }
    : { bg: '#F8F7F2', ink: '#000000', muted: '#555555', isDark: false };
}

export const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

export function observeResize(el, fn) {
  let raf = 0;
  function schedule() {
    if (raf) return;
    raf = requestAnimationFrame(function () {
      raf = 0;
      fn();
    });
  }
  if (window.ResizeObserver) {
    new ResizeObserver(schedule).observe(el);
  } else {
    window.addEventListener('resize', schedule);
  }
}

export const NORMAL_NEKO_CFG = {
  speed: 10,
  freerunChance: 0.06,
  bubbleChance: 0.5,
  sleepEnabled: true,
  opacity: 1
};

export const SOLVE_NEKO_CFG = {
  speed: 18,
  freerunChance: 0,
  bubbleChance: 0,
  sleepEnabled: false,
  opacity: 1
};

export const onekoBridge = (function () {
  const disableListeners = [];
  let activeStop = null;
  return {
    ensure: function () { return Promise.resolve(null); },
    spawn: function () { return Promise.resolve(null); },
    getCat: function () { return null; },
    claim: function (stopFn) {
      if (activeStop && activeStop !== stopFn) {
        const prev = activeStop;
        activeStop = null;
        prev();
      }
      activeStop = typeof stopFn === 'function' ? stopFn : null;
    },
    release: function (stopFn) {
      if (!stopFn || activeStop === stopFn) activeStop = null;
    },
    onDisable: function (fn) { if (typeof fn === 'function') disableListeners.push(fn); },
    _notifyDisable: function () { disableListeners.forEach(function (fn) { fn(); }); }
  };
})();
