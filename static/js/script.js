/* =========================================================
   PORTFOLIO SCRIPT (you do not need to edit this)
   ========================================================= */

document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------------------------------------------------
   1. NAV — scroll state + mobile toggle
--------------------------------------------------------- */
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ---------------------------------------------------------
   1b. SCROLL PROGRESS BAR
--------------------------------------------------------- */
const scrollProgress = document.getElementById('scrollProgress');
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress, { passive: true });
updateScrollProgress();

/* ---------------------------------------------------------
   1c. CURSOR SPOTLIGHT GLOW (desktop, fine pointer only)
--------------------------------------------------------- */
const cursorGlow = document.getElementById('cursorGlow');
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotionGlobal = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (cursorGlow && canHover && !prefersReducedMotionGlobal) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.transform = `translate(${e.clientX - 230}px, ${e.clientY - 230}px)`;
    cursorGlow.classList.add('active');
  }, { passive: true });
  document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));
} else if (cursorGlow) {
  cursorGlow.style.display = 'none';
}

/* ---------------------------------------------------------
   1d. ACTIVE-SECTION NAV HIGHLIGHTING (scrollspy)
--------------------------------------------------------- */
const spySections = document.querySelectorAll('main section[id]');
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const spy = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      spyLinks.forEach(a => a.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
spySections.forEach(s => spy.observe(s));

/* ---------------------------------------------------------
   1e. 3D TILT ON HOVER (cards)
--------------------------------------------------------- */
function attachTilt(selector, maxTilt = 7) {
  if (!canHover || prefersReducedMotionGlobal) return;
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (py - 0.5) * -maxTilt;
      const ry = (px - 0.5) * maxTilt;
      el.style.transition = 'none';
      el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transition = 'transform .4s var(--ease, ease), border-color .3s ease, box-shadow .3s ease';
      el.style.transform = '';
    });
  });
}

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ---------------------------------------------------------
   2. ROLE CYCLER (hero)
--------------------------------------------------------- */
const roleEl = document.getElementById('roleCycle');
let roleIdx = 0;
if (roles.length) roleEl.textContent = roles[0];
setInterval(() => {
  if (roles.length < 2) return;
  roleIdx = (roleIdx + 1) % roles.length;
  roleEl.style.opacity = 0;
  setTimeout(() => {
    roleEl.textContent = roles[roleIdx];
    roleEl.style.opacity = 1;
  }, 260);
}, 2600);
roleEl.style.transition = 'opacity .26s ease';

/* ---------------------------------------------------------
   3. SCROLL REVEAL
--------------------------------------------------------- */
const revealTargets = document.querySelectorAll('.reveal, .section-title, .stat-card, .stack-card, .tl-item, .project-card, .cert-item, .contact-card, .about-text, .about-stats');
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => io.observe(el));

// Hero reveals immediately with a slight stagger on load
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('in-view'), 120 + i * 110);
  });
});

/* 4. FILL IN YOUR DETAILS (from content.js); blanks show a placeholder */
const P = PROFILE;
const values = { ...P, fullName: [P.firstName, P.lastName].filter(Boolean).join(' '),
  initials: ((P.firstName[0] || '') + (P.lastName[0] || '')).toUpperCase() };
document.querySelectorAll('[data-f]').forEach(el => {
  if (values[el.dataset.f]) el.textContent = values[el.dataset.f];
});
const links = {
  email: P.email && 'mailto:' + P.email,
  linkedin: P.linkedin && 'https://www.linkedin.com/in/' + P.linkedin,
  github: P.github && 'https://github.com/' + P.github
};
document.querySelectorAll('[data-link]').forEach(a => { a.href = links[a.dataset.link] || '#'; });
if (P.photo) document.getElementById('photo').src = P.photo;
if (values.fullName) {
  document.title = values.fullName + (roles[0] ? ' — ' + roles[0] : '');
  document.querySelector('link[rel="icon"]').href = document.querySelector('link[rel="icon"]').href.replace('%3EYN%3C', '%3E' + encodeURIComponent(values.initials) + '%3C');
}
const or = (v, placeholder) => v || placeholder;

document.getElementById('stats').innerHTML = STATS.map(s => `
  <div class="stat-card reveal"><span class="stat-num">${or(s.number, '00')}</span><span class="stat-label">${or(s.label, 'Your highlight')}</span></div>`).join('');
document.querySelectorAll('#stats .stat-card').forEach(el => io.observe(el));

/* ---------------------------------------------------------
   5. RENDERERS
--------------------------------------------------------- */
function renderStack() {
  const grid = document.getElementById('stackGrid');
  grid.innerHTML = STACK.map(group => `
    <div class="stack-card reveal">
      <h3>${or(group.title, 'Skill category')}</h3>
      <div class="tag-row">
        ${(group.tags.length ? group.tags : ['Skill 1', 'Skill 2', 'Skill 3']).map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const tl = document.getElementById('timeline');
  tl.innerHTML = EXPERIENCE.map(job => `
    <div class="tl-item reveal ${job.current ? 'current' : ''}">
      <div class="tl-head">
        <span class="tl-role">${or(job.role, 'Job title')}${job.current ? ' <span>· current</span>' : ''}</span>
        <span class="tl-date">${or(job.date, 'Start date — End date')}</span>
      </div>
      <div class="tl-company">${or(job.company, 'Company, City')}</div>
      <ul class="tl-bullets">
        ${(job.bullets.length ? job.bullets : ['Describe what you did and the result.']).map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  grid.innerHTML = PROJECTS.map(p => `
    <div class="project-card reveal">
      <div class="card-top"><span></span><span></span><span></span></div>
      <h3 class="project-title">${or(p.title, 'Project name')}</h3>
      <p class="project-desc">${or(p.desc, 'Describe the project, the problem it solves and the result.')}</p>
      <div class="project-tags">${(p.tags.length ? p.tags : ['Tool 1', 'Tool 2']).map(t => `<span>${t}</span>`).join('')}</div>
      <div class="project-links">
        ${p.live || !p.title ? `<a class="live" href="${or(p.live, '#')}" target="_blank" rel="noopener">Live Demo ↗</a>` : ''}
        ${p.code || !p.title ? `<a class="code" href="${or(p.code, '#')}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        ${p.title && !p.live && !p.code ? `<span class="soon">Link coming soon</span>` : ''}
      </div>
    </div>
  `).join('');
}

function renderCerts() {
  const list = document.getElementById('certList');
  list.innerHTML = CERTS.map(c => `
    <div class="cert-item reveal">
      <span class="cert-icon">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l2.6 5.7 6.2.6-4.7 4.2 1.4 6.2L12 15.8l-5.5 2.9 1.4-6.2-4.7-4.2 6.2-.6L12 2z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
      </span>
      <div>
        <h3>${or(c.title, 'Certification or achievement')}</h3>
        <p>${or(c.desc, 'Issuer, year and a short note.')}</p>
      </div>
    </div>
  `).join('');
}

renderStack();
renderTimeline();
renderProjects();
renderCerts();

// re-observe dynamically injected reveal elements
document.querySelectorAll('.stack-card, .tl-item, .project-card, .cert-item').forEach(el => io.observe(el));

// tilt effect on dynamically injected + static cards
attachTilt('.project-card');
attachTilt('.stack-card', 5);
attachTilt('.cert-item', 5);
attachTilt('.contact-card', 6);
attachTilt('.stat-card', 5);

/* ---------------------------------------------------------
   6. AMBIENT NODE-FIELD (embedding vector network)
--------------------------------------------------------- */
(function nodeField() {
  const canvas = document.getElementById('node-field');
  const ctx = canvas.getContext('2d');
  let w, h, nodes, dpr;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const COLORS = ['53,231,179', '242,166,90'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25 * dpr,
      vy: (Math.random() - 0.5) * 0.25 * dpr,
      r: (Math.random() * 1.4 + 0.8) * dpr,
      c: COLORS[Math.random() > 0.82 ? 1 : 0]
    }));
  }

  function step() {
    ctx.clearRect(0, 0, w, h);
    const linkDist = 130 * dpr;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.16;
          ctx.strokeStyle = `rgba(${n.c},${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(${n.c},0.55)`;
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!prefersReducedMotion) requestAnimationFrame(step);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });
  step();
  if (prefersReducedMotion) {
    // draw a single static frame, no loop
  }
})();
