export function pad2(n) {
  return String(n).padStart(2, '0');
}

export function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

export function formatLocalDate(d) {
  const yyyy = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return yyyy + '-' + mo + '-' + dd;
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

export const onekoBridge = (function () {
  const enableListeners = [];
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
    onEnable: function (fn) { if (typeof fn === 'function') enableListeners.push(fn); },
    onDisable: function (fn) { if (typeof fn === 'function') disableListeners.push(fn); },
    _notifyEnable: function (cat) { enableListeners.forEach(function (fn) { fn(cat); }); },
    _notifyDisable: function () { disableListeners.forEach(function (fn) { fn(); }); }
  };
})();
