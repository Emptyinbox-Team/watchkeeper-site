// Watchkeeper Technologies — site data + tiny render layer.
// To add an app or a person: add an object to the arrays below. Nothing else to touch.

const ICONS = {
  log: '<svg viewBox="0 0 24 24"><path d="M5 4h11l3 3v13H5z"/><path d="M8 9h8M8 13h8M8 17h5"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  crew: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 20a6 6 0 0 1 12 0M14 20a4.5 4.5 0 0 1 8 0"/></svg>',
  sextant: '<svg viewBox="0 0 24 24"><path d="M12 4v8M12 12L5 19M12 12l7 7"/><path d="M6 17a8 8 0 0 0 12 0"/><circle cx="12" cy="12" r="1.4"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.6 1.5A3.5 3.5 0 0 1 17 18z"/><path d="M8 21l1-2M12 21l1-2M16 21l1-2"/></svg>',
  engine: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="13" height="9" rx="2"/><path d="M17 12h3v4h-3M8 9V6h5v3M4 13H2"/></svg>',
  android: '<svg viewBox="0 0 24 24"><path d="M6 10h12v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><path d="M6 10a6 6 0 0 1 12 0M8 6L7 4M16 6l1-2"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
};

// status: live | building | concept
const APPS = [
  {
    id: 'log', name: 'WatchKeeper', status: 'live', featured: true, icon: 'log',
    tagline: 'The passage logbook that keeps watch with you.',
    body: 'Log the watch in a few taps, see your track mile by mile, and let WatchKeeper write the twice-daily shore brief for everyone waiting at home. No signal? It keeps logging. Web, iPhone and iPad.',
    tags: ['Logbook', 'Shore briefs', 'Float plans', 'Offline-first'],
    links: [
      { href: 'https://app.watchkeeper.me', label: 'Open the web app' },
      { href: 'https://apps.apple.com/app/id6840175937', label: 'App Store' },
    ],
  },
  {
    id: 'quicklog', name: 'Quick Log', status: 'live', icon: 'mic',
    tagline: 'Tap the mic and say what is happening.',
    body: 'Position and time come from the phone, wind and sails are filled from your words, and a tack, gybe or course change is one tap.',
    tags: ['Voice entries', 'iPhone'],
    links: [{ href: 'https://apps.apple.com/app/id6840457001', label: 'App Store' }],
  },
  {
    id: 'gotcrew', name: 'GotCrew', status: 'live', icon: 'crew',
    tagline: 'Find crew, or find your next ocean passage.',
    body: 'Miles tracked in WatchKeeper speak for themselves. Ask the crew who sailed before you, talk it through, and join the boat. 100% free.',
    tags: ['Crew finder', 'Passages', 'iPhone'],
    links: [{ href: 'https://apps.apple.com/app/id6839821594', label: 'App Store' }],
  },
  {
    id: 'celestial', name: 'Celestial', status: 'live', icon: 'sextant',
    tagline: 'Learn celestial navigation the way it is done at sea.',
    body: 'Work a Sun, Moon, planet or star sight box by box, get a hint when a number is off, and see your line of position plotted. Works offline.',
    tags: ['Sight reduction', 'iPhone + iPad'],
    links: [{ href: 'https://apps.apple.com/app/id6846182098', label: 'App Store' }],
  },
  {
    id: 'forecasting', name: 'Marine Forecasting', status: 'live', icon: 'cloud',
    tagline: 'Learn to read the weather at sea.',
    body: '92 short narrated lectures with hands-on demos and tests, from your first pressure chart to planning an ocean passage. Works offline.',
    tags: ['92 lectures', 'iPhone + iPad'],
    links: [{ href: 'https://apps.apple.com/app/id6847294989', label: 'App Store' }],
  },
  {
    id: 'diesel', name: 'Marine Diesel', status: 'live', icon: 'engine',
    tagline: 'Know the engine under your companionway steps.',
    body: '77 short narrated lectures covering Yanmar, Volvo Penta and Beta Marine, from how a diesel works to fixing it at sea. Works offline.',
    tags: ['77 lectures', 'iPhone + iPad'],
    links: [{ href: 'https://apps.apple.com/app/id6847316242', label: 'App Store' }],
  },
  {
    id: 'android', name: 'Android', status: 'building', icon: 'android',
    tagline: 'GotCrew and WatchKeeper, coming to Google Play.',
    body: 'Native Kotlin builds. GotCrew is in Google review; the WatchKeeper logbook follows.',
    tags: ['Google Play', 'Kotlin + Compose'],
  },
  {
    id: 'fivecapes', name: 'Five Capes Expedition', status: 'building', icon: 'globe',
    tagline: 'A solo, non-stop lap of the planet, logged in WatchKeeper.',
    body: 'Departing Opua, New Zealand, 1 November 2027 aboard S/V Cloud Nine. The voyage is the long-form field test for everything above, and raises money and awareness for Alzheimer\u2019s.',
    tags: ['Nov 2027', 'Solo non-stop', '24,000+ nm'],
    links: [{ href: 'https://fivecapesexpedition.com', label: 'Follow the expedition' }],
  },
];

const TEAM = [
  {
    name: 'James Dunnigan', initials: 'JD', role: 'Founder · Product & engineering',
    bio: 'RYA Yachtmaster Offshore with 30,000+ ocean miles. Builds every app in the suite from the nav station of a Jeanneau 409, currently in the Bay of Islands.',
  },
  { open: true, role: 'Open · Android engineer', bio: 'Kotlin, Compose, offline sync, and a stomach for testing at 30° of heel.' },
  { open: true, role: 'Open · Design', bio: 'Instruments, not dashboards. Dark-adapted eyes are the client.' },
];

const STATUS_LABEL = { live: 'LIVE', building: 'IN PROGRESS', concept: 'CONCEPT' };

function renderApps() {
  const grid = document.getElementById('app-grid');
  grid.innerHTML = APPS.map(a => `
    <article class="card${a.featured ? ' featured' : ''}" id="app-${a.id}">
      <div class="card-top">
        <span class="card-icon" aria-hidden="true">${ICONS[a.icon]}</span>
        <span class="mono status status-${a.status}">${STATUS_LABEL[a.status]}</span>
      </div>
      <h3>${a.name}</h3>
      <p><strong style="color:var(--paper-200);font-weight:500">${a.tagline}</strong><br>${a.body}</p>
      ${a.tags ? `<ul class="mono">${a.tags.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
      ${a.links ? `<div class="card-links">${a.links.map(l => `<a class="card-link" href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join('')}</div>` : ''}
    </article>`).join('');
}

function renderTeam() {
  document.getElementById('team-grid').innerHTML = TEAM.map(p => `
    <div class="person${p.open ? ' open' : ''}">
      <div class="avatar" aria-hidden="true">${p.open ? '+' : p.initials}</div>
      ${p.name ? `<h3>${p.name}</h3>` : ''}
      <span class="mono role">${p.role.toUpperCase()}</span>
      <p>${p.bio}</p>
    </div>`).join('');
}

// Theme toggle, remembered per browser.
function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const apply = t => {
    root.dataset.theme = t;
    btn.querySelector('span').textContent = t === 'dark' ? 'NIGHT WATCH' : 'CALM';
    document.querySelector('meta[name=theme-color]').content = t === 'dark' ? '#05090f' : '#eef4f6';
  };
  let saved = null;
  try { saved = localStorage.getItem('wk-theme'); } catch (_) {}
  apply(saved || 'dark');
  btn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    apply(next);
    try { localStorage.setItem('wk-theme', next); } catch (_) {}
  });
}

// UTC clock in the hero eyebrow — sailors live in Zulu.
function initClock() {
  const el = document.getElementById('utc-clock');
  const tick = () => { el.textContent = new Date().toISOString().slice(11, 16) + 'Z'; };
  tick(); setInterval(tick, 30000);
}

renderApps();
renderTeam();
initTheme();
initClock();
document.getElementById('year').textContent = new Date().getFullYear();
