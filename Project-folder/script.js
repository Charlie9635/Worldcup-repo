/* =====================================================================
   FIFA WORLD CUP 2026 — PREMIUM DASHBOARD SCRIPT
   Vanilla JS only. Organized into small focused modules.
   ===================================================================== */

'use strict';

/* =====================================================================
   1. DATA LAYER
   All tournament data lives here. Nothing below this block should
   contain hardcoded HTML — everything renders dynamically from arrays.
   ===================================================================== */

const QUALIFIED_TEAMS = [
  { name: 'Argentina',      flag: '🇦🇷', confed: 'CONMEBOL', ranking: 1,  qualDate: 'June 2026' },
  { name: 'Spain',          flag: '🇪🇸', confed: 'UEFA',     ranking: 2,  qualDate: 'June 2026' },
  { name: 'France',         flag: '🇫🇷', confed: 'UEFA',     ranking: 3,  qualDate: 'June 2026' },
  { name: 'England',        flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confed: 'UEFA',     ranking: 4,  qualDate: 'June 2026' },
  { name: 'Portugal',       flag: '🇵🇹', confed: 'UEFA',     ranking: 6,  qualDate: 'June 2026' },
  {name : 'Egypt', flag: '🇪🇬', confed: 'CAF', ranking: 7, qualDate: 'June 2026' },
  {name : 'Morocco', flag: '🇲🇦', confed: 'CAF', ranking: 9, qualDate: 'June 2026' },
  {name : 'Norway', flag: '🇳🇴', confed: 'UEFA', ranking: 10, qualDate: 'June 2026' },
  {name : 'Switzerland', flag: '🇨🇭', confed: 'UEFA', ranking: 12, qualDate: 'June 2026' },
  {name : 'USA', flag: '🇺🇸', confed: 'CONCACAF', ranking: 13, qualDate: 'June 2026' },
];

const PENDING_TEAMS = [
  { name: 'Ecuador',       flag: '🇪🇨', confed: 'CONMEBOL', points: 21, remaining: 1, probability: 88, status: 'Eliminated' },
  { name: 'Canada',        flag: '🇨🇦', confed: 'CONCACAF', points: 12, remaining: 0, probability: 8,  status: 'Eliminated' },
  { name: 'Congo',       flag: '🇨🇩', confed: 'CONMEBOL', points: 10, remaining: 0, probability: 4,  status: 'Eliminated' },
  { name: 'Australia',     flag: '🇦🇺', confed: 'CONCACAF', points: 9,  remaining: 2, probability: 22, status: 'Eliminated' },
  { name: 'Iraq',        flag: '🇮🇶', confed: 'AFC',      points: 15, remaining: 1, probability: 55, status: 'Eliminated' },
  { name: 'Iran',         flag: '🇮🇷', confed: 'AFC',      points: 11, remaining: 1, probability: 29, status: 'Eliminated' },
  { name: 'Brazil', flag: '🇧🇷', confed: 'CONMEBOL',    points: 6,  remaining: 1, probability: 17, status: 'Eliminated' },
  { name: 'Ghana',     flag: '🇬🇭', confed: 'CAF', points: 8,  remaining: 0, probability: 3,  status: 'Eliminated' },
];

const FIXTURES = [
  {
    round: 'Round Of 16',
    home: { name: 'Portugal', flag: '🇵🇹' },
    away: { name: 'Spain', flag: '🇪🇸' },
    date: '2026-07-07T19:00:00',
    venue: 'Dallas Stadium, Dallas',
  },
  {
    round: 'Round Of 16',
    home: { name: 'USA', flag: '🇺🇸' },
    away: { name: 'Belgium', flag: '🇧🇪' },
    date: '2026-07-07T17:01:00',
    venue: 'Seattle Stadium, Seattle',
  },
  {
    round: 'Round Of 16',
    home: { name: 'Argentina', flag: '🇦🇷' },
    away: { name: 'Egypt', flag: '🇪🇬' },
    date: '2026-07-07T15:17:00',
    venue: 'Atlanta Stadium, Atlanta',
  },
  {
    round: 'Round Of 16',
    home: { name: 'Switzerland', flag: '🇨🇭' },
    away: { name: 'Colombia', flag: '🇨🇴' },
    date: '2026-07-07T20:21:00',
    venue: 'BC Place, Vancouver',
  },
  {
    round: 'Quarter-Final',
    home: { name: 'France', flag: '🇫🇷' },
    away: { name: 'Morocco', flag: '🇲🇦' },
    date: '2026-07-09T18:21:00',
    venue: 'Boston Stadium, Boston',
  },

];

// Combined standings table data (qualified + pending, unified shape)
const STANDINGS = [
  { name: 'Argentina', flag: '🇦🇷', confed: 'CONMEBOL', played: 18, wins: 14, draws: 3, losses: 1, gf: 38, ga: 12, status: 'Qualified' },
  { name: 'Spain',     flag: '🇪🇸', confed: 'UEFA',     played: 10, wins: 9,  draws: 1, losses: 0, gf: 29, ga: 5,  status: 'Qualified' },
  { name: 'France',    flag: '🇫🇷', confed: 'UEFA',     played: 10, wins: 8,  draws: 1, losses: 1, gf: 26, ga: 8,  status: 'Qualified' },
  { name: 'Brazil',    flag: '🇧🇷', confed: 'CONMEBOL', played: 18, wins: 13, draws: 2, losses: 3, gf: 34, ga: 15, status: 'Qualified' },
  { name: 'England',   flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', confed: 'UEFA',     played: 10, wins: 8,  draws: 2, losses: 0, gf: 24, ga: 6,  status: 'Qualified' },
  { name: 'Portugal',  flag: '🇵🇹', confed: 'UEFA',     played: 10, wins: 7,  draws: 2, losses: 1, gf: 22, ga: 9,  status: 'Qualified' },
  { name: 'Egypt',     flag: '🇪🇬', confed: 'CAF',      played: 10, wins: 7,  draws: 0, losses: 3, gf: 21, ga: 10, status: 'Eliminated' },
  { name: 'Sweden',    flag: '🇸🇪', confed: 'UEFA',     played: 10, wins: 4,  draws: 2, losses: 4, gf: 14, ga: 15, status: 'Eliminated' },
  { name: 'Iraq',      flag: '🇮🇶', confed: 'AFC',      played: 10, wins: 4,  draws: 3, losses: 3, gf: 15, ga: 13, status: 'Eliminated' },
  { name: 'UAE',       flag: '🇦🇪', confed: 'AFC',      played: 10, wins: 3,  draws: 2, losses: 5, gf: 11, ga: 17, status: 'Eliminated' },
  { name: 'Scotland',   flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', confed: 'UEFA',     played: 18, wins: 2,  draws: 2, losses: 14, gf: 8,  ga: 35, status: 'Eliminated' },
  { name: 'South Africa',    flag: '🇿🇦', confed: 'CAF',      played: 18, wins: 1,  draws: 5, losses: 12, gf: 9,  ga: 31, status:'Eliminated' },
  { name: 'Korea (South)', flag: '🇰🇷', confed: 'OFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  { name: 'Qatar', flag: '🇶🇦', confed: 'OFC',      played: 10, wins: 1,  draws: 1, losses: 8, gf: 5,  ga: 22, status: 'Eliminated' },
  { name: 'Brazil', flag: '🇧🇷', confed: 'CONMEBOL', played: 18, wins: 13, draws: 2, losses: 3, gf: 34, ga: 15, status: 'Eliminated' },
  { name: 'Senegal', flag: '🇸🇳', confed: 'CAF',      played: 18, wins: 1,  draws: 5, losses: 12, gf: 9,  ga: 31, status: 'Eliminated' },
  {name: 'Ghana',flag: '🇬🇭', confed: 'CAF',      played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  {name: 'Iran', flag: '🇮🇷', confed: 'AFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  {name: 'Iraq', flag: '🇮🇶', confed: 'AFC',      played: 10, wins: 4,  draws: 3, losses: 3, gf: 15, ga: 13, status: 'Eliminated' },
  {name: 'Croatia', flag: '🇭🇷', confed: 'UEFA',     played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  { name: 'Jordan', flag: '🇯🇴', confed: 'AFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  {name: 'Algeria', flag: '🇩🇿', confed: 'CAF',      played: 18, wins: 1,  draws: 5, losses: 12, gf: 9,  ga: 31, status: 'Eliminated' },
  {name: 'Panama', flag: '🇵🇦', confed: 'CONCACAF', played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  {name: 'Uzbekistan', flag: '🇺🇿', confed: 'AFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  {name: 'Australia', flag: '🇦🇺', confed: 'AFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  {name: 'Japan', flag: '🇯🇵', confed: 'AFC',      played: 10, wins: 1,  draws: 2, losses: 7, gf: 6,  ga: 20, status: 'Eliminated' },
  {name: 'Ecuador', flag: '🇪🇨', confed: 'CONMEBOL', played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  {name: 'Paraguay', flag: '🇵🇾', confed: 'CONMEBOL', played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  {name: 'Congo (DRC)', flag: '🇨🇩', confed: 'CAF',      played: 18, wins: 1,  draws: 5, losses: 12, gf: 9,  ga: 31, status: 'Eliminated' },
  {name: 'Czech Republic (Czechia)', flag: '🇨🇿', confed: 'UEFA',     played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  {name: 'Côte d\'Ivoire', flag: '🇨🇮', confed: 'CAF',      played: 18, wins: 1,  draws: 4, losses: 13, gf: 8,  ga: 33, status: 'Eliminated' },
  
  
];


const NEWS_ITEMS = [
  { tag: 'Draw',        icon: 'fa-shuffle',     title: 'Final Draw Set for December in Las Vegas',            excerpt: 'All 48 nations will discover their group-stage opponents in a star-studded ceremony.', date: 'Jul 2, 2026' },
  { tag: 'Qualifiers',  icon: 'fa-futbol',      title: 'Egypt One Win Away From First Ticket in 8 Years',       excerpt: 'Salah-led Pharaohs sit top of their group with two matches to play.', date: 'Jun 29, 2026' },
  { tag: 'Host Cities',  icon: 'fa-city',        title: 'Stadium Upgrades Complete Across All Three Nations',     excerpt: 'Sixteen venues across the US, Canada and Mexico pass final FIFA inspection.', date: 'Jun 24, 2026' },
  { tag: 'Playoffs',    icon: 'fa-bolt',        title: 'Intercontinental Playoff Bracket Confirmed',            excerpt: 'Six nations will battle for the final two spots in a single-city playoff tournament.', date: 'Jun 20, 2026' },
  { tag: 'Tickets',     icon: 'fa-ticket',      title: 'Second Ticket Sales Window Opens Next Month',           excerpt: 'Fans can register now for priority access ahead of general sale.', date: 'Jun 15, 2026' },
  { tag: 'Format',      icon: 'fa-diagram-project', title: '48-Team Format: How the New Groups Will Work',      excerpt: 'A breakdown of the expanded 12-group format and knockout path to the final.', date: 'Jun 9, 2026' },
];

const STATISTICS = [
  { icon: 'fa-flag-checkered', value: 20,  label: 'Qualified Teams' },
  { icon: 'fa-hourglass-half', value: 28,  label: 'Remaining Slots' },
  { icon: 'fa-futbol',         value: 842, label: 'Matches Played' },
  { icon: 'fa-calendar-days',  value: 96,  label: 'Upcoming Matches' },
  { icon: 'fa-bullseye',       value: 2318,label: 'Goals Scored' },
  { icon: 'fa-earth-americas', value: 6,   label: 'Confederations' },
];

/* =====================================================================
   2. UTILITIES
   ===================================================================== */

const $  = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/** Convert a "Still Alive" style status into a CSS-safe class suffix */
function statusClass(status) {
  return 'status-' + status.replace(/\s+/g, '-');
}

/** Debounce helper for search input performance */
function debounce(fn, delay = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* =====================================================================
   3. PRELOADER
   ===================================================================== */
window.addEventListener('load', () => {
  const preloader = $('#preloader');
  setTimeout(() => preloader.classList.add('hidden'), 500);
});

/* =====================================================================
   4. STICKY HEADER + MOBILE MENU
   ===================================================================== */
function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu after a link is tapped
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* =====================================================================
   5. DARK / LUXURY THEME TOGGLE
   ===================================================================== */
function initThemeToggle() {
  const toggle = $('#themeToggle');
  const icon = toggle.querySelector('i');

  toggle.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('theme-light');
    toggle.setAttribute('aria-pressed', String(isLight));
    icon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });
}

/* =====================================================================
   6. BUTTON RIPPLE MICRO-INTERACTION
   ===================================================================== */
function initRipples() {
  $$('.ripple').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', `${e.clientX - rect.left}px`);
      btn.style.setProperty('--ry', `${e.clientY - rect.top}px`);
      btn.classList.remove('rippling');
      void btn.offsetWidth; // restart animation
      btn.classList.add('rippling');
    });
  });
}

/* =====================================================================
   7. SCROLL REVEAL ANIMATIONS
   ===================================================================== */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach(el => observer.observe(el));
}

/* =====================================================================
   8. ANIMATED STATISTICS COUNTERS
   ===================================================================== */
function renderStatistics() {
  const grid = $('#statsGrid');
  grid.innerHTML = STATISTICS.map((stat, i) => `
    <div class="stat-card reveal" style="transition-delay:${i * 60}ms">
      <div class="stat-icon"><i class="fa-solid ${stat.icon}" aria-hidden="true"></i></div>
      <div class="stat-value" data-target="${stat.value}">0</div>
      <div class="stat-label">${stat.label}</div>
    </div>
  `).join('');

  // Re-observe newly created reveal elements
  $$('.stat-card', grid).forEach(card => card.classList.add('reveal'));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  $$('.stat-value', grid).forEach(el => counterObserver.observe(el));
}

function animateCounter(el) {
  const target = Number(el.dataset.target);
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    // Ease-out cubic for a premium counting feel
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* =====================================================================
   9. QUALIFIED TEAMS RENDERING + FILTER
   ===================================================================== */
function renderQualifiedTeams(confed = 'ALL') {
  const grid = $('#qualifiedGrid');
  const searchTerm = ($('#globalSearch').value || '').toLowerCase().trim();

  const filtered = QUALIFIED_TEAMS.filter(team => {
    const matchesConfed = confed === 'ALL' || team.confed === confed;
    const matchesSearch = team.name.toLowerCase().includes(searchTerm);
    return matchesConfed && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-binoculars"></i><p>No qualified nations match.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(team => `
    <div class="country-card">
      <div class="country-card-top">
        <span class="flag-emoji" aria-hidden="true">${team.flag}</span>
        <div>
          <div class="country-name">${team.name}</div>
          <div class="country-confed">${team.confed}</div>
        </div>
      </div>
      <div class="country-meta">
        <span class="rank-pill">FIFA #${team.ranking}</span>
        <span class="status-badge ${statusClass('Qualified')}">Qualified</span>
      </div>
      <p class="qual-date"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i>&nbsp; Qualified: ${team.qualDate}</p>
    </div>
  `).join('');
}

/* =====================================================================
   10. YET-TO-QUALIFY RENDERING + FILTER
   ===================================================================== */
function renderPendingTeams(status = 'ALL') {
  const grid = $('#pendingGrid');
  const searchTerm = ($('#globalSearch').value || '').toLowerCase().trim();

  const filtered = PENDING_TEAMS.filter(team => {
    const matchesStatus = status === 'ALL' || team.status === status;
    const matchesSearch = team.name.toLowerCase().includes(searchTerm);
    return matchesStatus && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-binoculars"></i><p>No nations match.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(team => `
    <div class="country-card">
      <div class="country-card-top">
        <span class="flag-emoji" aria-hidden="true">${team.flag}</span>
        <div>
          <div class="country-name">${team.name}</div>
          <div class="country-confed">${team.confed}</div>
        </div>
      </div>
      <div class="country-meta">
        <span class="rank-pill">${team.points} pts</span>
        <span class="status-badge ${statusClass(team.status)}">${team.status}</span>
      </div>
      <p class="qual-date"><i class="fa-solid fa-list-check" aria-hidden="true"></i>&nbsp; ${team.remaining} match(es) remaining</p>
      <div class="progress-track"><div class="progress-fill" style="width:${team.probability}%"></div></div>
      <div class="prob-label"><span>Qualification odds</span><span>${team.probability}%</span></div>
    </div>
  `).join('');
}

/* =====================================================================
   11. MINI FILTER CHIPS (trophy side panels)
   ===================================================================== */
function initMiniFilters() {
  const qualifiedRow = $('#qualifiedFilterRow');
  const pendingRow = $('#pendingFilterRow');

  qualifiedRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    $$('.chip', qualifiedRow).forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    renderQualifiedTeams(btn.dataset.confed);
  });

  pendingRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    $$('.chip', pendingRow).forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    renderPendingTeams(btn.dataset.status);
  });
}

/* =====================================================================
   12. FIXTURES RENDERING + LIVE COUNTDOWNS
   ===================================================================== */
let countdownIntervalId = null;

function renderFixtures() {
  const grid = $('#fixturesGrid');
  const searchTerm = ($('#globalSearch').value || '').toLowerCase().trim();

  const filtered = FIXTURES.filter(fx =>
    fx.home.name.toLowerCase().includes(searchTerm) ||
    fx.away.name.toLowerCase().includes(searchTerm)
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-calendar-xmark"></i><p>No fixtures match your search.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map((fx, i) => {
    const dateObj = new Date(fx.date);
    const dateLabel = dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const timeLabel = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    return `
      <article class="fixture-card" data-match-date="${fx.date}">
        <p class="fixture-round">${fx.round}</p>
        <div class="fixture-teams">
          <div class="fixture-team">
            <span class="flag-emoji" aria-hidden="true">${fx.home.flag}</span>
            <span class="fixture-team-name">${fx.home.name}</span>
          </div>
          <div class="vs-circle">VS</div>
          <div class="fixture-team">
            <span class="flag-emoji" aria-hidden="true">${fx.away.flag}</span>
            <span class="fixture-team-name">${fx.away.name}</span>
          </div>
        </div>
        <div class="fixture-meta">
          <span><i class="fa-solid fa-calendar-day"></i>${dateLabel}</span>
          <span><i class="fa-solid fa-clock"></i>${timeLabel}</span>
          <span><i class="fa-solid fa-location-dot"></i>${fx.venue}</span>
        </div>
        <div class="countdown" data-countdown-index="${i}">
          <div class="countdown-unit"><div class="countdown-value" data-unit="days">00</div><div class="countdown-label">Days</div></div>
          <div class="countdown-unit"><div class="countdown-value" data-unit="hours">00</div><div class="countdown-label">Hrs</div></div>
          <div class="countdown-unit"><div class="countdown-value" data-unit="minutes">00</div><div class="countdown-label">Min</div></div>
          <div class="countdown-unit"><div class="countdown-value" data-unit="seconds">00</div><div class="countdown-label">Sec</div></div>
        </div>
      </article>
    `;
  }).join('');

  // Restart the ticking countdown loop against the freshly rendered cards
  if (countdownIntervalId) clearInterval(countdownIntervalId);
  tickCountdowns();
  countdownIntervalId = setInterval(tickCountdowns, 1000);
}

function tickCountdowns() {
  const cards = $$('.fixture-card');
  const now = new Date().getTime();

  cards.forEach(card => {
    const target = new Date(card.dataset.matchDate).getTime();
    let diff = target - now;

    if (diff < 0) diff = 0;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const pad = (n) => String(n).padStart(2, '0');

    card.querySelector('[data-unit="days"]').textContent = pad(days);
    card.querySelector('[data-unit="hours"]').textContent = pad(hours);
    card.querySelector('[data-unit="minutes"]').textContent = pad(minutes);
    card.querySelector('[data-unit="seconds"]').textContent = pad(seconds);
  });
}

/* =====================================================================
   13. NEWS RENDERING
   ===================================================================== */
function renderNews() {
  const grid = $('#newsGrid');
  grid.innerHTML = NEWS_ITEMS.map(item => `
    <article class="news-card">
      <div class="news-thumb"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></div>
      <div class="news-body">
        <span class="news-tag">${item.tag}</span>
        <h3 class="news-title">${item.title}</h3>
        <p class="news-excerpt">${item.excerpt}</p>
        <span class="news-date">${item.date}</span>
      </div>
    </article>
  `).join('');
}

/* =====================================================================
   14. STANDINGS TABLE — RENDER, SORT, FILTER, SEARCH
   ===================================================================== */
let currentSort = { key: 'points', direction: 'desc' };
let activeConfedFilter = 'ALL';
let activeStatusFilter = 'ALL';

function computeDerivedFields(team) {
  return {
    ...team,
    gd: team.gf - team.ga,
    points: team.wins * 3 + team.draws,
  };
}

function getFilteredStandings() {
  const searchTerm = ($('#globalSearch').value || '').toLowerCase().trim();

  return STANDINGS
    .map(computeDerivedFields)
    .filter(team => {
      const matchesConfed = activeConfedFilter === 'ALL' || team.confed === activeConfedFilter;
      const matchesStatus = activeStatusFilter === 'ALL' || team.status === activeStatusFilter;
      const matchesSearch = team.name.toLowerCase().includes(searchTerm);
      return matchesConfed && matchesStatus && matchesSearch;
    });
}

function sortStandings(data) {
  const { key, direction } = currentSort;
  const sorted = [...data].sort((a, b) => {
    let valA = a[key];
    let valB = b[key];
    if (typeof valA === 'string') {
      return direction === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
    }
    return direction === 'asc' ? valA - valB : valB - valA;
  });
  return sorted;
}

function renderStandingsTable() {
  const tbody = $('#standingsBody');
  const emptyState = $('#tableEmptyState');
  const resultCount = $('#filterResultCount');

  const filtered = getFilteredStandings();
  const sorted = sortStandings(filtered);

  resultCount.textContent = `Showing ${sorted.length} of ${STANDINGS.length} nations`;

  if (sorted.length === 0) {
    tbody.innerHTML = '';
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  tbody.innerHTML = sorted.map((team, index) => `
    <tr>
      <td>${index + 1}</td>
      <td class="team-cell"><span class="flag-emoji" aria-hidden="true">${team.flag}</span>${team.name}</td>
      <td class="hide-sm">${team.played}</td>
      <td class="hide-sm">${team.wins}</td>
      <td class="hide-sm">${team.draws}</td>
      <td class="hide-sm">${team.losses}</td>
      <td class="hide-xs">${team.gd > 0 ? '+' + team.gd : team.gd}</td>
      <td><strong>${team.points}</strong></td>
      <td><span class="status-badge ${statusClass(team.status)}">${team.status}</span></td>
    </tr>
  `).join('');
}

function initTableSorting() {
  $$('#standingsTable thead th').forEach(th => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (currentSort.key === key) {
        currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
      } else {
        currentSort = { key, direction: 'desc' };
      }
      $$('#standingsTable thead th').forEach(h => h.classList.remove('sorted'));
      th.classList.add('sorted');
      renderStandingsTable();
    });
  });
}

/* =====================================================================
   15. GLOBAL FILTER TOOLBAR (confederation + status selects)
   ===================================================================== */
function initGlobalFilters() {
  const continentFilter = $('#continentFilter');
  const statusFilter = $('#statusFilter');
  const resetBtn = $('#resetFilters');

  continentFilter.addEventListener('change', () => {
    activeConfedFilter = continentFilter.value;
    renderStandingsTable();
  });

  statusFilter.addEventListener('change', () => {
    activeStatusFilter = statusFilter.value;
    renderStandingsTable();
  });

  resetBtn.addEventListener('click', () => {
    continentFilter.value = 'ALL';
    statusFilter.value = 'ALL';
    activeConfedFilter = 'ALL';
    activeStatusFilter = 'ALL';
    $('#globalSearch').value = '';
    renderAllDynamicSections();
  });
}

/* =====================================================================
   16. LIVE GLOBAL SEARCH
   Filters countries, fixtures, and the standings table simultaneously.
   ===================================================================== */
function initLiveSearch() {
  const searchInput = $('#globalSearch');
  const clearBtn = $('#searchClear');

  const runSearch = debounce(() => {
    clearBtn.hidden = searchInput.value.length === 0;
    renderAllDynamicSections();
  }, 150);

  searchInput.addEventListener('input', runSearch);

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearBtn.hidden = true;
    renderAllDynamicSections();
  });
}

/** Re-renders every section that responds to search/filter state */
function renderAllDynamicSections() {
  const activeQualifiedChip = $('.chip.active', $('#qualifiedFilterRow'));
  const activePendingChip = $('.chip.active', $('#pendingFilterRow'));

  renderQualifiedTeams(activeQualifiedChip ? activeQualifiedChip.dataset.confed : 'ALL');
  renderPendingTeams(activePendingChip ? activePendingChip.dataset.status : 'ALL');
  renderFixtures();
  renderStandingsTable();
}

/* =====================================================================
   17. SMOOTH SCROLL FOR ANCHOR NAV LINKS
   ===================================================================== */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* =====================================================================
   18. BACK TO TOP BUTTON
   ===================================================================== */
function initBackToTop() {
  const btn = $('#backToTop');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =====================================================================
   19. AMBIENT PARTICLE BACKGROUND (floating footballs / dots)
   ===================================================================== */
function initParticles() {
  const canvas = $('#particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = document.body.scrollHeight;
  }

  function createParticles() {
    const count = Math.min(60, Math.floor(window.innerWidth / 22));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.6,
      speedY: Math.random() * 0.35 + 0.08,
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.5 + 0.15,
      hue: Math.random() > 0.5 ? '232,184,75' : '79,143,232', // gold or blue
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.opacity})`;
      ctx.fill();

      p.y -= p.speedY;
      p.x += p.speedX;

      if (p.y < -10) p.y = height + 10;
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
    });
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', debounce(() => {
    resize();
    createParticles();
  }, 250));
}

/* =====================================================================
   20. INITIALIZATION
   ===================================================================== */
function initApp() {
  initHeader();
  initThemeToggle();
  initRipples();
  initSmoothScroll();
  initBackToTop();
  initParticles();
  initMiniFilters();
  initGlobalFilters();
  initLiveSearch();
  initTableSorting();

  renderStatistics();
  renderQualifiedTeams();
  renderPendingTeams();
  renderFixtures();
  renderStandingsTable();
  renderNews();

  // Reveal animations must be initialized after dynamic content exists
  initScrollReveal();
}

document.addEventListener('DOMContentLoaded', initApp);
