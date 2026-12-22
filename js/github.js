import { pad2, setText, formatLocalDate } from "./utils.js";

export function initGitHub() {
const GH_USER = 'ngkbthg';
  const GH_CACHE_KEY = 'ngkbthg-gh-cache-v1';
  const GH_CACHE_TTL = 30 * 60 * 1000;
  const DOMAIN_ORDER = ['ANDROID', 'STYLUS', 'DOTFILES', 'KERNEL', 'WEB'];
  const REPO_COLLAPSE_LIMIT = 6;

  const ledgerEl = document.getElementById('repoLedger');
  const countBadgeEl = document.getElementById('repoCountBadge');
  const domainPillsEl = document.getElementById('domainPills');
  const repoToggleBtn = document.getElementById('repoToggleBtn');
  const syncBtn = document.getElementById('syncBtn');

  let liveRepos = [];
  let activeDomain = 'ALL';
  let reposExpanded = false;
  let isSyncing = false;

  

  function normalizeLang(lang) {
    if (!lang) return '\u2014';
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
    if (text.includes('android') || text.includes('morphe') || text.includes('hexboard') || text.includes('termux')) return 'ANDROID';
    return 'WEB';
  }

  function renderEmptyLedger(message) {
    ledgerEl.innerHTML = '';
    const empty = document.createElement('div');
    empty.className = 'repo-empty';
    empty.textContent = message;
    ledgerEl.appendChild(empty);
  }

  function renderDomainPills() {
    const counts = Object.create(null);
    liveRepos.forEach(function (r) {
      counts[r.domain] = (counts[r.domain] || 0) + 1;
    });
    if (activeDomain !== 'ALL' && !counts[activeDomain]) activeDomain = 'ALL';

    domainPillsEl.innerHTML = '';
    const frag = document.createDocumentFragment();
    const domains = ['ALL'].concat(DOMAIN_ORDER.filter(function (d) { return counts[d] > 0; }));
    domains.forEach(function (d) {
      const btn = document.createElement('button');
      const isActive = d === activeDomain;
      btn.className = 'filter-pill' + (isActive ? ' is-active' : '');
      btn.setAttribute('data-domain', d);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      btn.textContent = d === 'ALL' ? 'ALL [' + pad2(liveRepos.length) + ']' : d;
      frag.appendChild(btn);
    });
    domainPillsEl.appendChild(frag);
  }

  function renderRepos(domain) {
    if (!liveRepos.length) {
      if (repoToggleBtn) repoToggleBtn.hidden = true;
      renderEmptyLedger('LOADING REPOSITORIES FROM GITHUB...');
      return;
    }
    const list = domain === 'ALL'
      ? liveRepos
      : liveRepos.filter(function (r) { return r.domain === domain; });
    const canCollapse = list.length > REPO_COLLAPSE_LIMIT;
    const visible = (canCollapse && !reposExpanded)
      ? list.slice(0, REPO_COLLAPSE_LIMIT)
      : list;

    countBadgeEl.textContent = 'SHOWING ' + pad2(visible.length) + '/' + pad2(liveRepos.length);
    ledgerEl.innerHTML = '';
    const frag = document.createDocumentFragment();

    visible.forEach(function (repo) {
      const a = document.createElement('a');
      a.className = 'repo-row';
      a.href = repo.url || ('https://github.com/' + GH_USER + '/' + repo.name);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'repo-name';
      nameSpan.textContent = repo.name + (repo.stars ? ' \u2605' + repo.stars : '');

      const langSpan = document.createElement('span');
      langSpan.className = 'repo-lang';
      langSpan.textContent = repo.lang;

      const dateSpan = document.createElement('span');
      dateSpan.className = 'repo-date num';
      dateSpan.textContent = repo.pushed;

      a.appendChild(nameSpan);
      a.appendChild(langSpan);
      a.appendChild(dateSpan);
      frag.appendChild(a);
    });
    ledgerEl.appendChild(frag);

    if (repoToggleBtn) {
      repoToggleBtn.hidden = !canCollapse;
      repoToggleBtn.setAttribute('aria-expanded', String(reposExpanded));
      repoToggleBtn.textContent = reposExpanded
        ? 'COLLAPSE INDEX'
        : 'EXPAND INDEX [+' + pad2(list.length - REPO_COLLAPSE_LIMIT) + ']';
    }
  }

  if (repoToggleBtn) {
    repoToggleBtn.addEventListener('click', function () {
      reposExpanded = !reposExpanded;
      renderRepos(activeDomain);
    });
  }

  domainPillsEl.addEventListener('click', function (e) {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeDomain = btn.getAttribute('data-domain') || 'ALL';
    reposExpanded = false;
    const pills = domainPillsEl.querySelectorAll('.filter-pill');
    pills.forEach(function (b) {
      const match = b === btn;
      b.classList.toggle('is-active', match);
      b.setAttribute('aria-selected', match ? 'true' : 'false');
    });
    renderRepos(activeDomain);
  });

  function applyGitHubData(user, repos) {
    liveRepos = repos;
    const repoCount = typeof user.public_repos === 'number' ? user.public_repos : repos.length;
    const repoCountStr = pad2(repoCount);
    const totalStars = repos.reduce(function (sum, r) { return sum + (r.stars || 0); }, 0);
    const latestPush = repos.reduce(function (max, r) { return r.pushed > max ? r.pushed : max; }, '');
    const handle = '@' + String(user.login || GH_USER).toUpperCase();
    const owner = String(user.name || user.login || GH_USER).toUpperCase();
    const host = String(user.blog || (GH_USER + '.github.io')).replace(/^https?:\/\//i, '').replace(/\/$/, '').toUpperCase();
    const joined = user.created_at ? String(user.created_at).slice(0, 10) : '--';

    setText('metaHandle', handle);
    setText('metaOwner', owner);
    setText('metaHost', host);
    setText('metaJoined', joined);
    setText('metaRepos', repoCountStr);
    setText('metaFollowers', typeof user.followers === 'number' ? pad2(user.followers) : '--');
    setText('metaStars', pad2(totalStars));
    setText('metaLatestPush', latestPush || '--');

    const byName = Object.create(null);
    const langCounts = Object.create(null);
    const stylusRepos = [];
    const dotfilesRepos = [];
    const kernelRepos = [];

    repos.forEach(function (r) {
      byName[r.name] = r;
      if (r.lang && r.lang !== '\u2014') {
        langCounts[r.lang] = (langCounts[r.lang] || 0) + 1;
      }
      if (r.domain === 'STYLUS') stylusRepos.push(r);
      else if (r.domain === 'DOTFILES') dotfilesRepos.push(r);
      else if (r.domain === 'KERNEL') kernelRepos.push(r);
    });

    const topLangs = Object.keys(langCounts)
      .sort(function (a, b) { return langCounts[b] - langCounts[a] || a.localeCompare(b); })
      .slice(0, 5);

    const hexRepo = byName['hexboard'];
    const hexStars = hexRepo ? pad2(hexRepo.stars) : '--';
    const morpheRepo = byName['facebook-lite-morphe'];
    const morpheStars = morpheRepo ? pad2(morpheRepo.stars) : '--';
    const stylusList = stylusRepos.map(function (r) {
      const short = r.name.replace(/-gruvbox-material-css$/i, '');
      return (short === 'wikipedia' ? 'wiki' : short).toUpperCase();
    });

    setText('subHexStars', hexStars + '\u2605');
    setText('subStylusCount', pad2(stylusRepos.length));
    setText('subStylusList', stylusList.length ? stylusList.join(' \u2022 ') : '--');
    setText('subDotfilesCount', pad2(dotfilesRepos.length));
    setText('subRepos', repoCountStr);
    setText('subLangs', topLangs.length ? topLangs.join(' \u2022 ') : '--');

    const STYLUS_NAMES = { gmail: 'Gmail', wikipedia: 'Wikipedia', '4chan': '4chan', youtube: 'YouTube' };
    const stylusDisplayNames = stylusRepos.map(function (r) {
      const key = r.name.replace(/-gruvbox-material-css$/i, '').toLowerCase();
      return STYLUS_NAMES[key] || (key.charAt(0).toUpperCase() + key.slice(1));
    });
    if (stylusDisplayNames.length) {
      const formattedThemes = stylusDisplayNames.length === 1
        ? stylusDisplayNames[0]
        : stylusDisplayNames.length === 2
          ? stylusDisplayNames[0] + ' and ' + stylusDisplayNames[1]
          : stylusDisplayNames.slice(0, -1).join(', ') + ', and ' + stylusDisplayNames[stylusDisplayNames.length - 1];
      setText('cardStylusDesc', 'Cohesive Gruvbox Material Dark Medium Stylus themes for ' + formattedThemes + '.');
    }

    setText('cardHexMeta', (hexRepo ? hexRepo.lang : 'KOTLIN') + ' \u2022 ' + hexStars + '\u2605 \u2022 TELEX');
    setText('cardStylusMeta', pad2(stylusRepos.length) + ' THEMES \u2022 CSS');
    setText('cardDotfilesMeta', pad2(dotfilesRepos.length) + ' REPOS \u2022 CSS');
    setText('cardMorpheMeta', 'MORPHE \u2022 ' + morpheStars + '\u2605 \u2022 ' + pad2(kernelRepos.length) + ' KERNELS');

    setText('receiptDate', latestPush ? '#' + latestPush : '#----');
    setText('receiptOwner', owner);
    setText('receiptHandle', handle);
    setText('receiptRepos', repoCountStr);

    renderDomainPills();
    renderRepos(activeDomain);
  }

  function normalizeRawRepos(rawRepos) {
    return rawRepos.map(function (r) {
      if (r.domain && r.pushed && typeof r.stars === 'number') return r;
      return {
        name: r.name,
        url: r.html_url || r.url,
        lang: normalizeLang(r.language),
        pushed: r.pushed_at ? String(r.pushed_at).slice(0, 10) : '--',
        domain: classifyDomain(r),
        stars: r.stargazers_count || 0
      };
    });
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
        const rawUser = results[0] || {};
        const rawRepos = Array.isArray(results[1]) ? results[1] : [];
        const user = {
          login: rawUser.login,
          name: rawUser.name,
          blog: rawUser.blog,
          created_at: rawUser.created_at,
          public_repos: rawUser.public_repos,
          followers: rawUser.followers
        };
        const repos = normalizeRawRepos(rawRepos);
        try {
          localStorage.setItem(GH_CACHE_KEY, JSON.stringify({
            user: user,
            repos: repos,
            fetchedAt: Date.now()
          }));
        } catch (err) {}
        applyGitHubData(user, repos);
        if (syncBtn) {
          syncBtn.textContent = 'SYNC: ' + formatLocalDate(new Date()) + ' \u2022 LIVE';
          syncBtn.title = 'Click to query live GitHub user stats';
        }
      })
      .catch(function (err) {
        if (err && err.rateLimited) {
          const hhmm = formatResetTime(err.resetAt);
          if (syncBtn) {
            syncBtn.textContent = hhmm ? 'SYNC: LIMIT ' + hhmm : 'SYNC: RATE LIMIT';
            syncBtn.title = 'GitHub API rate limit (60/hr) reached.' + (hhmm ? ' Resets at ' + hhmm + '.' : '') + ' Showing latest snapshot.';
          }
          if (!liveRepos.length) {
            if (countBadgeEl) countBadgeEl.textContent = 'RATE LIMIT';
            renderEmptyLedger('GITHUB API RATE LIMITED' + (hhmm ? ' UNTIL ' + hhmm : '') + ' \u2014 CLICK SYNC LATER');
          }
          return;
        }
        if (liveRepos.length) {
          if (syncBtn) syncBtn.textContent = 'SYNC: ' + formatLocalDate(new Date()) + ' \u2022 CACHED';
        } else {
          if (syncBtn) syncBtn.textContent = 'SYNC: ' + formatLocalDate(new Date()) + ' \u2022 OFFLINE';
          if (countBadgeEl) countBadgeEl.textContent = 'OFFLINE';
          renderEmptyLedger('GITHUB API UNAVAILABLE \u2014 CLICK SYNC TO RETRY');
        }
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
      if (syncBtn) {
        const d = cached.fetchedAt ? new Date(cached.fetchedAt) : new Date();
        syncBtn.textContent = 'SYNC: ' + formatLocalDate(d) + ' \u2022 CACHED';
      }
    } else {
      renderEmptyLedger('LOADING REPOSITORIES FROM GITHUB...');
    }
    if (!hasValidCache || !cached.fetchedAt || (Date.now() - cached.fetchedAt > GH_CACHE_TTL)) {
      syncGitHub();
    }
}
