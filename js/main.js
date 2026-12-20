// Watchkeeper Technologies — studio site data + a tiny render layer.
// To add a project, a service or a stack item: edit the arrays. Nothing else to touch.

const STACK = [
  'Swift & SwiftUI', 'Kotlin & Jetpack Compose', 'Next.js & React', 'TypeScript', 'Supabase & Postgres',
  'Stripe', 'Claude & OpenAI', 'ElevenLabs narration', 'Inngest', 'Resend', 'Vercel', 'App Store & Google Play',
];

// Real, shipped work. kind = one line on what it is; stack = what it was built with.
const WORK = [
  {
    name: 'WatchKeeper', kind: 'Passage logbook · web, iPhone, iPad', href: 'https://watchkeeper.me',
    desc: 'An offline-first logbook for ocean sailors that writes a calm, AI-drafted brief to family ashore twice a day and escalates in steps when a boat goes quiet. Subscription SaaS with three tiers.',
    stack: ['Next.js', 'SwiftUI', 'Supabase', 'Stripe', 'Claude', 'Inngest'],
  },
  {
    name: 'Quick Log', kind: 'Voice logging · iPhone', href: 'https://apps.apple.com/app/id6840457001',
    desc: 'Tap the mic, say what is happening. Speech becomes a structured log entry with position and time from the phone and wind and sail state parsed from the words.',
    stack: ['SwiftUI', 'Speech', 'Core Location'],
  },
  {
    name: 'GotCrew', kind: 'Two-sided marketplace · iPhone, Android in review', href: 'https://apps.apple.com/app/id6839821594',
    desc: 'Skippers find crew, crew find passages. Profiles carry verified miles from WatchKeeper, references from past crew, and in-app conversations. Free, with paid upgrades.',
    stack: ['SwiftUI', 'Kotlin + Compose', 'Supabase', 'Push'],
  },
  {
    name: 'Celestial', kind: 'Interactive teaching tool · iPhone, iPad', href: 'https://apps.apple.com/app/id6846182098',
    desc: 'Celestial navigation worked box by box the way it is done at sea, with hints when a number is off and the line of position plotted. Fully offline.',
    stack: ['SwiftUI', 'Nautical almanac engine', 'Offline'],
  },
  {
    name: 'Marine Forecasting', kind: 'Narrated course app · iPhone, iPad', href: 'https://apps.apple.com/app/id6847294989',
    desc: '92 short narrated lessons with hands-on demos and tests, from a first pressure chart to planning an ocean passage. Content pipeline from script to synthesized voice to store in weeks.',
    stack: ['SwiftUI', 'ElevenLabs', 'Content pipeline'],
  },
  {
    name: 'Marine Diesel', kind: 'Narrated course app · iPhone, iPad', href: 'https://apps.apple.com/app/id6847316242',
    desc: '77 lessons across Yanmar, Volvo Penta and Beta Marine engines, owner to workshop depth. Same pipeline as Forecasting, shipped three weeks after it.',
    stack: ['SwiftUI', 'ElevenLabs', 'Content pipeline'],
  },
  {
    name: 'One Glove', kind: 'Lost-and-found matching · iPhone and Android', href: 'https://github.com/Emptyinbox-Team/one-glove',
    desc: 'Photograph the glove you found or the one you lost; the app matches the pair and connects the two people. A small, kind product shipped natively on both platforms.',
    stack: ['SwiftUI', 'Kotlin + Compose', 'Supabase', 'Image matching'],
  },
  {
    name: 'Ctrl Alt Delete tooling', kind: 'Internal automation · managed IT', href: 'https://ctrl-alt-delete.ca',
    desc: 'Quote portal, ticket-triage agents and reporting built for a working MSP: AI where it saves a technician an hour, plain scripts where it does not.',
    stack: ['Next.js', 'Supabase', 'Autotask API', 'Claude'],
  },
];

const GLYPHS = {
  phone: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18h4"/></svg>',
  web: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8"/></svg>',
  ai: '<svg viewBox="0 0 24 24"><path d="M12 3l1.8 4.6L18 9.4l-4.2 1.8L12 16l-1.8-4.8L6 9.4l4.2-1.8z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>',
  course: '<svg viewBox="0 0 24 24"><path d="M4 5h16v12H4z"/><path d="M10 9l4 2.5L10 14zM8 21h8"/></svg>',
  market: '<svg viewBox="0 0 24 24"><circle cx="8" cy="8" r="3"/><circle cx="17" cy="15" r="3"/><path d="M11 8h5a2 2 0 0 1 2 2v2M13 15H8a2 2 0 0 1-2-2v-2"/></svg>',
  ops: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h7"/><circle cx="18" cy="16" r="3"/><path d="M20.5 18.5L22 20"/></svg>',
};

const SERVICES = [
  { glyph: 'phone', title: 'Native mobile apps', body: 'iPhone, iPad and Android apps in Swift and Kotlin. Offline-first when the job needs it, store submission handled end to end.', proof: '7 apps shipped across the App Store and Google Play' },
  { glyph: 'web', title: 'Web products & SaaS', body: 'Subscription products on Next.js and Supabase: auth, billing, roles, email, background jobs. Launched with analytics and error tracking already in place.', proof: 'WatchKeeper, three paid tiers' },
  { glyph: 'ai', title: 'AI features that earn their place', body: 'Summaries, drafting, voice input, agents on your own data. We use Claude and OpenAI where they make a product better and leave them out where they would just be a demo.', proof: 'Daily AI shore briefs in production since 2026' },
  { glyph: 'course', title: 'Narrated course & content apps', body: 'A pipeline that takes a syllabus to synthesized narration, demos and tests inside a polished app, in weeks rather than quarters.', proof: '169 lessons shipped across two apps' },
  { glyph: 'market', title: 'Marketplaces & communities', body: 'Two-sided products with profiles, trust signals, messaging and moderation, built to be free to join and clear about what costs money.', proof: 'GotCrew' },
  { glyph: 'ops', title: 'Automation for operators', body: 'Internal tools, portals and agents for businesses that already have systems: ticketing, quoting, reporting. A working managed-IT firm behind it.', proof: 'Ctrl Alt Delete, BC' },
];

function render() {
  document.getElementById('ticker').innerHTML = [...STACK, ...STACK].map(s => `<span>${s}</span>`).join('');

  document.getElementById('work-list').innerHTML = WORK.map((w, i) => `
    <li><a href="${w.href}" target="_blank" rel="noopener">
      <span class="num">${String(i + 1).padStart(2, '0')}</span>
      <div><h3>${w.name}</h3><span class="kind">${w.kind}</span></div>
      <div><p class="desc">${w.desc}</p><div class="stack">${w.stack.map(s => `<span>${s}</span>`).join('')}</div></div>
      <span class="arrow" aria-hidden="true">↗</span>
    </a></li>`).join('');

  document.getElementById('services').innerHTML = SERVICES.map(s => `
    <div class="service">
      <span class="glyph" aria-hidden="true">${GLYPHS[s.glyph]}</span>
      <h3>${s.title}</h3>
      <p>${s.body}</p>
      <span class="proofline">${s.proof}</span>
    </div>`).join('');

  document.getElementById('year').textContent = new Date().getFullYear();
}

render();

// Scroll reveal + count-up on the proof strip.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.section-head, .work li, .service, .steps li, .principles li, .proof div, .studio-text').forEach(el => el.classList.add('reveal'));
if (reduce) {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
} else {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    const n = e.target.querySelector('.proof strong, strong[data-count]');
    if (e.target.matches('.proof div')) countUp(e.target.querySelector('strong'));
  }), { threshold: .2 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function countUp(el) {
  const target = parseInt(el.textContent.replace(/,/g, ''), 10);
  if (!target) return;
  const t0 = performance.now(), dur = 1100;
  const tick = now => {
    const k = Math.min(1, (now - t0) / dur), v = Math.round(target * (1 - Math.pow(1 - k, 3)));
    el.textContent = v.toLocaleString('en');
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Hero art: gentle tilt toward the pointer (desktop only).
const art = document.querySelector('#hero-art img');
if (art && !reduce && matchMedia('(hover:hover)').matches) {
  const fig = art.parentElement;
  fig.addEventListener('pointermove', e => {
    const r = fig.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    art.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
  });
  fig.addEventListener('pointerleave', () => { art.style.transform = ''; });
}
