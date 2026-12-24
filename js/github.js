import { pad2 } from "./utils.js";

export function initGitHub() {
  const GH_USER = 'ngkbthg';
  const GH_CACHE_KEY = 'ngkbthg-gh-cache-v1';
  const GH_CACHE_TTL = 30 * 60 * 1000;

  const syncBtn = document.getElementById('syncBtn');
  let hasData = false;
  let isSyncing = false;

  function showStat(id, text) {
    const el = document.getElementById(id);
    if (!el || !text) return;
    el.textContent = text;
    el.hidden = false;
  }

  function normalizeLang(lang) {
    if (!lang) return '';
    if (lang === 'JavaScript') return 'JS';
    if (lang === 'TypeScript') return 'TS';
    return lang.toUpperCase();
  }

  function classifyDomain(repo) {
    const text = (
      repo.name + ' ' +
      (repo.description || '') + ' ' +
      (Array.isArray(repo.topics) ? repo.topics.join(' ') : '')
    ).toLowerCase();
    if (text.includes('gruvbox-material-css') || text.includes('stylus')) return 'STYLUS';
    if (text.includes('kernel') || text.includes('susfs') || text.includes('bakasu') || text.includes('sukisu') || text.includes('resukisu')) return 'KERNEL';
    if (text.includes('dotfiles')) return 'DOTFILES';
    return '';
  }

  function normalizeRawRepos(rawRepos) {
    return rawRepos.map(function (r) {
      if (typeof r.stars === 'number' && typeof r.domain === 'string') return r;
      return {
        name: r.name,
        lang: normalizeLang(r.language),
        pushed: r.pushed_at ? String(r.pushed_at).slice(0, 10) : '',
        domain: classifyDomain(r),
        stars: r.stargazers_count || 0
      };
    });
  }

  function applyGitHubData(user, repos) {
    hasData = true;
    const repoCount = typeof user.public_repos === 'number' ? user.public_repos : repos.length;
    const totalStars = repos.reduce(function (sum, r) { return sum + (r.stars || 0); }, 0);
    const latestPush = repos.reduce(function (max, r) { return r.pushed > max ? r.pushed : max; }, '');

    const summary = [pad2(repoCount) + ' REPOS', pad2(totalStars) + '\u2605'];
    if (latestPush) summary.push(latestPush);
    showStat('ghSummary', summary.join(' \u2022 '));

    const byName = Object.create(null);
    const stylusRepos = [];
    const dotfilesRepos = [];
    const kernelRepos = [];

    repos.forEach(function (r) {
      byName[r.name] = r;
      if (r.domain === 'STYLUS') stylusRepos.push(r);
      else if (r.domain === 'DOTFILES') dotfilesRepos.push(r);
      else if (r.domain === 'KERNEL') kernelRepos.push(r);
    });

    const hexRepo = byName['hexboard'];
    if (hexRepo) showStat('statHex', (hexRepo.lang || 'KOTLIN') + ' \u2022 ' + pad2(hexRepo.stars) + '\u2605');

    const gh4aRepo = byName['gh4a'];
    if (gh4aRepo) showStat('statGh4a', (gh4aRepo.lang || 'JAVA') + ' \u2022 ' + pad2(gh4aRepo.stars) + '\u2605');

    if (kernelRepos.length) {
      const kernelStars = kernelRepos.reduce(function (sum, r) { return sum + (r.stars || 0); }, 0);
      showStat('statKernels', pad2(kernelRepos.length) + ' REPOS \u2022 ' + pad2(kernelStars) + '\u2605');
    }

    const dotRepo = byName['dotfiles'];
    if (dotRepo) showStat('statDotfiles', (dotRepo.lang || 'CSS') + ' \u2022 ' + pad2(dotRepo.stars) + '\u2605');
    else if (dotfilesRepos.length) showStat('statDotfiles', pad2(dotfilesRepos.length) + ' REPOS \u2022 CSS');

    const siteRepo = byName['ngkbthg.github.io'];
    if (siteRepo) showStat('statSite', (siteRepo.lang || 'JS') + ' \u2022 ' + pad2(siteRepo.stars) + '\u2605');

    const STYLUS_NAMES = { gmail: 'Gmail', wikipedia: 'Wikipedia', '4chan': '4chan', youtube: 'YouTube' };
    const names = stylusRepos.map(function (r) {
      const key = r.name.replace(/-gruvbox-material-css$/i, '').toLowerCase();
      return STYLUS_NAMES[key] || (key.charAt(0).toUpperCase() + key.slice(1));
    });
    if (names.length) {
      const descEl = document.getElementById('descStylus');
      if (descEl) descEl.textContent = 'Gruvbox themes for ' + names.join(', ');
      showStat('statStylus', pad2(stylusRepos.length) + ' THEMES \u2022 CSS');
    }
  }

  function formatResetTime(ms) {
    if (!ms || !Number.isFinite(ms)) return '';
    const d = new Date(ms);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function syncGitHub() {
    if (isSyncing) return;
    isSyncing = true;
    if (syncBtn) {
      syncBtn.disabled = true;
      syncBtn.textContent = 'SYNCING...';
    }
    Promise.all([
      fetch('https://api.github.com/users/' + GH_USER),
      fetch('https://api.github.com/users/' + GH_USER + '/repos?per_page=100&sort=pushed')
    ])
      .then(function (responses) {
        for (let i = 0; i < responses.length; i++) {
          const res = responses[i];
          if (!res.ok) {
            const err = new Error('HTTP ' + res.status);
            if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
              err.rateLimited = true;
              const resetSec = Number(res.headers.get('x-ratelimit-reset'));
              err.resetAt = Number.isFinite(resetSec) && resetSec > 0 ? resetSec * 1000 : 0;
            }
            throw err;
          }
        }
        return Promise.all([responses[0].json(), responses[1].json()]);
      })
      .then(function (results) {
        const user = { public_repos: (results[0] || {}).public_repos };
        const repos = normalizeRawRepos(Array.isArray(results[1]) ? results[1] : []);
        try {
          localStorage.setItem(GH_CACHE_KEY, JSON.stringify({
            user: user,
            repos: repos,
            fetchedAt: Date.now()
          }));
        } catch (err) {}
        applyGitHubData(user, repos);
        if (syncBtn) syncBtn.textContent = 'SYNC: LIVE';
      })
      .catch(function (err) {
        if (err && err.rateLimited) {
          const hhmm = formatResetTime(err.resetAt);
          if (syncBtn) syncBtn.textContent = hhmm ? 'SYNC: LIMIT ' + hhmm : 'SYNC: LIMIT';
          return;
        }
        if (syncBtn) syncBtn.textContent = hasData ? 'SYNC: CACHED' : 'SYNC: OFFLINE';
      })
      .finally(function () {
        isSyncing = false;
        if (syncBtn) syncBtn.disabled = false;
      });
  }

  if (syncBtn) syncBtn.addEventListener('click', syncGitHub);

  let cached = null;
  try {
    const raw = localStorage.getItem(GH_CACHE_KEY);
    if (raw) cached = JSON.parse(raw);
  } catch (err) {
    cached = null;
  }
  const hasValidCache = Boolean(cached && cached.user && Array.isArray(cached.repos) && cached.repos.length);
  if (hasValidCache) {
    applyGitHubData(cached.user, normalizeRawRepos(cached.repos));
    if (syncBtn) syncBtn.textContent = 'SYNC: CACHED';
  }
  if (!hasValidCache || !cached.fetchedAt || (Date.now() - cached.fetchedAt > GH_CACHE_TTL)) {
    syncGitHub();
  }
}
