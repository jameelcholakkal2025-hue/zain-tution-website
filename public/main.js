// ─── populate from content.js ────────────────────────────────────────────────

function get(path) {
  return path.split('.').reduce((o, k) => o?.[k], CONTENT);
}

// meta
document.title = CONTENT.meta.title;
document.querySelector('meta[name="description"]').setAttribute('content', CONTENT.meta.description);

// textContent
document.querySelectorAll('[data-c]').forEach(el => {
  const v = get(el.dataset.c); if (v != null) el.textContent = v;
});

// innerHTML
document.querySelectorAll('[data-ch]').forEach(el => {
  const v = get(el.dataset.ch); if (v != null) el.innerHTML = v;
});

// href attributes
document.querySelectorAll('[data-href]').forEach(el => {
  const v = get(el.dataset.href); if (v != null) el.href = v;
});

// hero stats
const heroMeta = document.querySelector('.hero-meta');
if (heroMeta) {
  heroMeta.innerHTML = CONTENT.hero.stats.map(s =>
    `<div><div class="stat-num">${s.num}</div><div class="stat-lbl">${s.lbl}</div></div>`
  ).join('');
}

// marquee
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  const inner = CONTENT.marquee.map(t => `${t} <span class="star">✦</span> `).join('');
  marqueeTrack.innerHTML = `<span>${inner}${inner}</span>`;
}

// why cards
const whyGrid = document.querySelector('.why-grid');
if (whyGrid) {
  const delays = ['', 'd1', 'd2', 'd1', 'd2', 'd3'];
  whyGrid.innerHTML = CONTENT.why.cards.map((c, i) =>
    `<div class="why-card reveal${delays[i] ? ' ' + delays[i] : ''}">
      <div class="num">${c.num}</div>
      <h3>${c.title}</h3>
      <p>${c.body}</p>
    </div>`
  ).join('');
}

// course cards
const courseGrid = document.querySelector('.course-grid');
if (courseGrid) {
  const delays = ['', 'd1', 'd2', '', 'd2'];
  courseGrid.innerHTML = CONTENT.courses.list.map((c, i) =>
    `<article class="course-card ${c.cls}${c.featured ? ' featured' : ''} reveal${delays[i] ? ' ' + delays[i] : ''}">
      <div class="grade"${c.gradeStyle ? ` style="${c.gradeStyle}"` : ''}>${c.grade}</div>
      <h4>${c.title}</h4>
      <p>${c.body}</p>
      <ul>${c.features.map(f => `<li>${f}</li>`).join('')}</ul>
    </article>`
  ).join('');
}

// teacher cards
const teachersGrid = document.querySelector('.teachers-grid');
if (teachersGrid) {
  const delays = ['', 'd1', 'd2', 'd3', '', 'd1', 'd2', 'd3'];
  teachersGrid.innerHTML = CONTENT.teachers.list.map((t, i) =>
    `<div class="teacher reveal${delays[i] ? ' ' + delays[i] : ''}">
      <div class="photo">${t.initial}</div>
      <div class="info"><h4>${t.name}</h4><p>${t.subject}</p></div>
    </div>`
  ).join('');
}

// branch cards
const branchesGrid = document.querySelector('.branches-grid');
if (branchesGrid) {
  const delays = ['', 'd1', 'd2', 'd3'];
  branchesGrid.innerHTML = CONTENT.branches.list.map((b, i) =>
    `<div class="branch reveal${delays[i] ? ' ' + delays[i] : ''}">
      <span class="badge">${b.badge}</span>
      <h4>${b.name}</h4>
      <p class="addr">${b.address}</p>
      <div class="phones">
        ${b.phones.map(p => `<a href="${p.href}" class="phone-pill">📞 ${p.display}</a>`).join('')}
      </div>
    </div>`
  ).join('');
}

// diploma features
const diplomaFeatures = document.querySelector('.diploma-features');
if (diplomaFeatures) {
  diplomaFeatures.innerHTML = CONTENT.diploma.features.map(f => `<div>${f}</div>`).join('');
}

// footer lists
const footProg = document.querySelector('.foot-programmes');
if (footProg) {
  footProg.innerHTML = CONTENT.courses.list.map(c =>
    `<li><a href="#courses">${c.title}</a></li>`
  ).join('');
}

const footBranch = document.querySelector('.foot-branches');
if (footBranch) {
  footBranch.innerHTML = CONTENT.branches.list.map(b =>
    `<li><a href="#branches">${b.name}</a></li>`
  ).join('');
}

const footContact = document.querySelector('.foot-contact');
if (footContact) {
  const c = CONTENT.contact;
  footContact.innerHTML = [
    `📞 ${c.phone1.display}`,
    `📞 ${c.phone2.display}`,
    `✉️ ${c.email}`,
    `📷 ${c.social}`,
  ].map(item => `<li>${item}</li>`).join('');
}

// nav links
const navLinks = document.getElementById('nav-links');
if (navLinks) {
  navLinks.innerHTML =
    CONTENT.nav.links.map(l => `<a href="${l.href}">${l.label}</a>`).join('') +
    `<a href="${CONTENT.nav.cta.href}" class="cta">${CONTENT.nav.cta.label}</a>`;
}

// ─── mobile menu ─────────────────────────────────────────────────────────────

const tog = document.getElementById('menu-toggle');
const links = document.getElementById('nav-links');
tog.addEventListener('click', () => {
  tog.classList.toggle('open');
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  tog.classList.remove('open'); links.classList.remove('open');
}));

// ─── reveal on scroll ────────────────────────────────────────────────────────

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin:'0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
