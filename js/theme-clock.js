import { formatLocalDate } from "./utils.js";

const themeBtn = document.getElementById('themeBtn');

function applyTheme(mode) {
  const isDark = mode === 'dark';
  if (isDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  if (themeBtn) {
    themeBtn.textContent = isDark ? 'THEME: DARK' : 'THEME: LIGHT';
    themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }
  try {
    localStorage.setItem('ngkbthg-theme', isDark ? 'dark' : 'light');
  } catch (e) {}
  window.dispatchEvent(new Event('themechange'));
}

export function initTheme() {
  let saved = 'light';
  try {
    if (localStorage.getItem('ngkbthg-theme') === 'dark') saved = 'dark';
  } catch (e) {}
  applyTheme(saved);
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }
}

const heroKpiEl = document.getElementById('heroKpi');
const heroClockMetaEl = document.getElementById('heroClockMeta');

export function initClock() {
let lastClockMeta = '';
  function updateLiveClock() {
    if (document.hidden) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    if (heroKpiEl) heroKpiEl.textContent = hh + ':' + mm + ':' + ss;
    if (heroClockMetaEl) {
      const offsetMin = -now.getTimezoneOffset();
      const sign = offsetMin >= 0 ? '+' : '-';
      const absMin = Math.abs(offsetMin);
      const offH = String(Math.floor(absMin / 60)).padStart(2, '0');
      const offM = String(absMin % 60).padStart(2, '0');
      const nextMeta = formatLocalDate(now) + ' \u2022 UTC' + sign + offH + ':' + offM + ' \u2022 LIVE';
      if (nextMeta !== lastClockMeta) {
        lastClockMeta = nextMeta;
        heroClockMetaEl.textContent = nextMeta;
      }
    }
  }
  updateLiveClock();
  setInterval(updateLiveClock, 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) updateLiveClock();
  });
}

export function initSpecimenInput() {
  const inputEl = document.getElementById('specimenInput');
  const lines = document.querySelectorAll('#specimen .type-line');
  if (!inputEl || !lines.length) return;

  function updateSpecimen() {
    const raw = (inputEl.value || 'ngkbthg').slice(0, 64);
    const repeated = raw.repeat(Math.ceil(64 / raw.length));
    lines.forEach(function (el) {
      el.textContent = repeated;
    });
  }

  inputEl.addEventListener('input', updateSpecimen);
  updateSpecimen();
}
