/* ==========================================================================
   bonseq // SAKURA_OS v2.6 — Portfolio Interactive Controller
   ========================================================================== */

import {
  PROFILE,
  CONTRIBUTION_SNAPSHOT,
  RECENT_COMMITS,
  SKILL_CATEGORIES,
  PROJECTS,
  I18N,
} from './data.js';

import {
  SHARED_SVG_DEFS,
  renderHeroScene,
  renderMobileTopArt,
  renderMobileBottomArt,
  renderSensuFanArt,
  renderSkillsBranchArt,
  renderBambooArt,
  renderContactLanternArt,
  renderContactBranchArt,
  renderProjectMiniVisual,
} from './sakura-art.js';

let currentLang = 'en';
let activeFilter = 'all';
let liveRepoCount = PROFILE.publicRepos;
let liveCommits = [...RECENT_COMMITS];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function getNested(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ''), obj);
}

/* --------------------------------------------------------------------------
   1. Mount Bespoke Sakura SVG Illustrations
   -------------------------------------------------------------------------- */
function mountIllustrations() {
  $('#svg-defs-mount').innerHTML = SHARED_SVG_DEFS;
  $('#hero-scene-mount').innerHTML = renderHeroScene();
  $('#mobile-top-art-mount').innerHTML = renderMobileTopArt();
  $('#mobile-bottom-art-mount').innerHTML = renderMobileBottomArt();
  $('#sensu-art-mount').innerHTML = renderSensuFanArt();
  $('#skills-branch-mount').innerHTML = renderSkillsBranchArt();
  $('#bamboo-art-mount').innerHTML = renderBambooArt();
  $('#contact-lantern-mount').innerHTML = renderContactLanternArt();
  $('#contact-branch-mount').innerHTML = renderContactBranchArt();
}

/* --------------------------------------------------------------------------
   2. Bilingual I18N Rendering (EN default matching mockup / ES toggle)
   -------------------------------------------------------------------------- */
function applyTranslations() {
  const dict = I18N[currentLang];
  document.documentElement.lang = currentLang;

  $$('[data-i18n]').forEach((el) => {
    const val = getNested(dict, el.dataset.i18n);
    if (val) el.textContent = val;
  });

  // Update form placeholders
  $('#contact-name').placeholder = dict.contact.namePlaceholder;
  $('#contact-email').placeholder = dict.contact.emailPlaceholder;
  $('#contact-message').placeholder = dict.contact.messagePlaceholder;

  // Toggle active pill styling
  $$('[data-lang-opt]').forEach((opt) => {
    opt.classList.toggle('active', opt.dataset.langOpt === currentLang);
  });

  renderMobileMetrics();
  renderAboutDetails();
  renderSkills();
  renderProjectFilters();
  renderProjects();
  renderGitLog();
}

function renderMobileMetrics() {
  const items = I18N[currentLang].mobileMetrics;
  $('#mobile-metrics-mount').innerHTML = items
    .map(
      (m) => `
      <div class="metric-box">
        <span class="metric-value">${m.value}</span>
        <span class="metric-label">${m.label}</span>
      </div>`
    )
    .join('');
}

function renderAboutDetails() {
  const about = I18N[currentLang].about;
  $('#about-metrics-mount').innerHTML = about.metrics
    .map(
      (m) => `
      <div class="metric-box">
        <span class="metric-value">${m.value}</span>
        <span class="metric-label">${m.label}</span>
      </div>`
    )
    .join('');

  const nf = about.neofetch;
  $('#neofetch-mount').innerHTML = `
    <dt>OS:</dt><dd>${nf.os}</dd>
    <dt>Role:</dt><dd>${nf.role}</dd>
    <dt>Uni:</dt><dd>${nf.edu}</dd>
    <dt>Repos:</dt><dd>${liveRepoCount} (<a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">${PROFILE.githubDisplay}</a>)</dd>
    <dt>Stack:</dt><dd>${nf.stack}</dd>
  `;
}

/* --------------------------------------------------------------------------
   3. Skills Grid (No Percentage Bars per UX/UI Spec)
   -------------------------------------------------------------------------- */
function renderSkills() {
  const makeCard = (cat) => `
    <article class="skill-card">
      <h3 class="skill-card-title">${cat.title[currentLang]}</h3>
      <ul class="skill-tags">
        ${cat.items.map((item) => `<li class="skill-tag">${item}</li>`).join('')}
      </ul>
    </article>
  `;

  $('#skills-left-mount').innerHTML = SKILL_CATEGORIES.filter((c) => c.side === 'left')
    .map(makeCard)
    .join('');
  $('#skills-right-mount').innerHTML = SKILL_CATEGORIES.filter((c) => c.side === 'right')
    .map(makeCard)
    .join('');
}

/* --------------------------------------------------------------------------
   4. Projects Grid, Category Filter & Inspection Modal
   -------------------------------------------------------------------------- */
function renderProjectFilters() {
  const filters = I18N[currentLang].projects.filters;
  const container = $('#project-filters-mount');
  container.innerHTML = filters
    .map(
      (f) => `
      <button
        type="button"
        role="tab"
        aria-selected="${activeFilter === f.id}"
        class="filter-btn ${activeFilter === f.id ? 'active' : ''}"
        data-filter="${f.id}"
      >${f.label}</button>`
    )
    .join('');
}

function renderProjects() {
  const dict = I18N[currentLang].projects;
  const filtered =
    activeFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter);

  $('#projects-count').textContent = `${filtered.length} / ${PROJECTS.length} REPOS`;

  $('#projects-grid-mount').innerHTML = filtered
    .map((proj) => {
      const sidePhone = proj.visual === 'phone' ? renderProjectMiniVisual('phone') : '';
      const bottomViz = proj.visual !== 'phone' ? renderProjectMiniVisual(proj.visual) : '';

      return `
      <article class="project-card">
        <div>
          <div class="project-card-top">
            <div>
              <span class="project-tag">${proj.tag[currentLang]}</span>
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-stack">${proj.stack.join(' · ')}</p>
            </div>
            ${sidePhone}
          </div>
          <p class="project-desc">${proj.summary[currentLang]}</p>
          ${bottomViz}
        </div>

        <div class="project-card-footer">
          <button type="button" class="project-link-btn" data-inspect-id="${proj.id}">
            ${dict.inspectBtn}
          </button>
          <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-repo-link">
            ${dict.repoBtn}
          </a>
        </div>
      </article>`;
    })
    .join('');
}

function openProjectModal(projectId) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  const dict = I18N[currentLang].projects;
  $('#modal-window-path').textContent = `inspect ~/projects/${proj.id}`;
  $('#modal-body-content').innerHTML = `
    <span class="project-tag">${proj.tag[currentLang]}</span>
    <h3 id="modal-title" class="project-title" style="font-size:1.15rem;">${proj.title}</h3>
    <p class="project-stack">${proj.stack.join(' · ')}</p>
    <p class="about-paragraph">${proj.summary[currentLang]}</p>
    <h4 class="modal-highlights-title">${dict.modalHighlights}</h4>
    <ul class="modal-highlights-list">
      ${proj.highlights[currentLang].map((h) => `<li>${h}</li>`).join('')}
    </ul>
    <div class="hero-actions">
      <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        ${dict.repoBtn}
      </a>
    </div>
  `;

  const modal = $('#project-modal');
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  $('#modal-close-btn').focus();
}

function closeProjectModal() {
  const modal = $('#project-modal');
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   5. GitHub Activity Heatmap (Real 370-day bonseq data) + Live API Refresh
   -------------------------------------------------------------------------- */
function renderHeatmap() {
  const levelsStr = CONTRIBUTION_SNAPSHOT.levels;
  const start = new Date(`${CONTRIBUTION_SNAPSHOT.startDate}T12:00:00Z`);
  const grid = $('#heatmap-grid');
  const monthsBar = $('#heatmap-months');
  const readout = $('#heatmap-readout');

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthMarkers = new Array(53).fill('');
  let lastMonth = -1;

  const cellsHtml = [];
  for (let i = 0; i < levelsStr.length; i++) {
    const d = new Date(start.getTime() + i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const lvl = Number(levelsStr[i]);
    const weekIdx = Math.floor(i / 7);
    const m = d.getUTCMonth();

    if (m !== lastMonth && weekIdx < 53) {
      monthMarkers[weekIdx] = monthNames[m];
      lastMonth = m;
    }

    const intensityLabel =
      lvl === 0
        ? 'No recorded pushes'
        : lvl === 1
          ? 'Light commit activity'
          : lvl === 2
            ? 'Steady coding session'
            : lvl === 3
              ? 'High sprint activity'
              : 'Peak FlyRank capstone sprint';

    cellsHtml.push(
      `<button type="button" class="heat-cell lvl-${lvl}" data-date="${iso}" data-lvl="${lvl}" data-desc="${intensityLabel}" aria-label="${iso}: ${intensityLabel}"></button>`
    );
  }

  monthsBar.innerHTML = `<span></span>${monthMarkers.map((m) => `<span>${m}</span>`).join('')}`;
  grid.innerHTML = cellsHtml.join('');

  grid.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (!cell) return;
    readout.textContent = `[${cell.dataset.date}] — ${cell.dataset.desc} (level ${cell.dataset.lvl})`;
  });

  grid.addEventListener('focusin', (e) => {
    const cell = e.target.closest('.heat-cell');
    if (!cell) return;
    readout.textContent = `[${cell.dataset.date}] — ${cell.dataset.desc} (level ${cell.dataset.lvl})`;
  });
}

function renderGitLog() {
  $('#git-log-mount').innerHTML = liveCommits
    .map(
      (c) => `
      <li class="git-log-item">
        <a href="${c.url}" target="_blank" rel="noopener noreferrer" class="commit-hash">[${c.sha}]</a>
        <span class="commit-repo">${c.repo}:</span>
        <span class="commit-msg">${c.message}</span>
      </li>`
    )
    .join('');
}

async function syncGitHubLive() {
  try {
    const userRes = await fetch('https://api.github.com/users/bonseq');
    if (!userRes.ok) return;
    const user = await userRes.json();
    if (typeof user.public_repos === 'number') {
      liveRepoCount = user.public_repos;
      $('#stat-repos-val').textContent = String(liveRepoCount);
      renderAboutDetails();
    }
    const badge = $('#github-sync-badge');
    badge.textContent = I18N[currentLang].activity.liveSync;
  } catch {
    // Graceful fallback: verified snapshot data is already rendered
  }
}

/* --------------------------------------------------------------------------
   6. Interactive Terminal Command Line in Hero
   -------------------------------------------------------------------------- */
function runTerminalCommand(rawCmd) {
  const cmd = rawCmd.trim().toLowerCase();
  const out = $('#terminal-output');
  if (!cmd) return;

  if (cmd === 'clear') {
    out.hidden = true;
    out.textContent = '';
    return;
  }

  let response = '';
  if (cmd === './init_portfolio' || cmd === 'init') {
    response =
      '[OK] Sakura_OS v2.6 initialized.\n' +
      '[OK] Loaded 6 featured repositories from github.com/bonseq.\n' +
      '[OK] QA checks: 31/31 FlyRank contract tests passing · Selenium/TestNG active.';
  } else if (cmd === 'help') {
    response =
      'Available commands:\n' +
      '  whoami        — Juliana Bonguan (bonseq) bio & role\n' +
      '  ls projects   — list featured FlyRank, QA & UTN repos\n' +
      '  qa            — display QA automation & testing stack\n' +
      '  neofetch      — jump to system metadata\n' +
      '  contact       — jump to contact form\n' +
      '  clear         — clear terminal output';
  } else if (cmd === 'whoami') {
    response =
      'Juliana Bonguan (bonseq / Taima)\n' +
      'Role: QA Automation & Backend Developer\n' +
      'Uni:  UTN FRRe — Systems Engineering (3rd yr)\n' +
      'Loc:  Argentina // Remote';
  } else if (cmd === 'ls projects' || cmd === 'ls') {
    response = PROJECTS.map((p) => `  • ${p.title}  ${p.tag.en}`).join('\n');
  } else if (cmd === 'qa' || cmd === 'qa --status') {
    response =
      '[PASS] FlyrankBackend: 31/31 pytest contract tests (PostgreSQL 16)\n' +
      '[PASS] DIGITALERS2026: Java + Selenium WebDriver + TestNG suites\n' +
      '[PASS] flyrank-capstone-widget-platform: clean-clone verified + Ruff';
  } else if (cmd === 'neofetch') {
    response = '[NAV] Scrolling to 03 | ABOUT ME (neofetch)...';
    $('#about').scrollIntoView({ behavior: 'smooth' });
  } else if (cmd === 'contact') {
    response = '[NAV] Scrolling to 07 | CONTACT...';
    $('#contact').scrollIntoView({ behavior: 'smooth' });
  } else {
    response = `bash: ${cmd}: command not found — try 'help'`;
  }

  out.textContent = response;
  out.hidden = false;
}

/* --------------------------------------------------------------------------
   7. Contact Form & Copy Email
   -------------------------------------------------------------------------- */
function setupContactForm() {
  const form = $('#contact-form');
  const feedback = $('#contact-feedback');
  const copyBtn = $('#copy-email-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const dict = I18N[currentLang].contact;
    const name = $('#contact-name').value.trim();
    const email = $('#contact-email').value.trim();
    const message = $('#contact-message').value.trim();

    if (!name || !email || !email.includes('@') || !message) {
      feedback.textContent = dict.validationError;
      feedback.classList.add('is-error');
      feedback.hidden = false;
      return;
    }

    const subject = encodeURIComponent(`[Portfolio bonseq] Message from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    feedback.textContent = dict.sentStatus;
    feedback.classList.remove('is-error');
    feedback.hidden = false;
    form.reset();
  });

  copyBtn.addEventListener('click', async () => {
    const dict = I18N[currentLang].contact;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      copyBtn.textContent = dict.copiedEmail;
      setTimeout(() => {
        copyBtn.textContent = I18N[currentLang].contact.copyEmail;
      }, 2200);
    } catch {
      window.prompt('Copy email:', PROFILE.email);
    }
  });
}

/* --------------------------------------------------------------------------
   8. Navigation Scroll-Spy & Mobile Drawer
   -------------------------------------------------------------------------- */
function setupNavigation() {
  const menuBtn = $('#mobile-menu-btn');
  const drawer = $('#mobile-nav-drawer');

  menuBtn.addEventListener('click', () => {
    const isOpen = !drawer.hidden;
    drawer.hidden = isOpen;
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });

  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = $$('section[id]');
  const allNavLinks = $$('.nav-link, .mobile-nav-link');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        allNavLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      });
    },
    { rootMargin: '-32% 0px -55% 0px', threshold: 0.05 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   8b. Progressive Upward Scroll-Reveal Observer
   -------------------------------------------------------------------------- */
function setupScrollReveal() {
  document.documentElement.classList.add('js-reveal');
  const sections = $$('.section-block');

  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -60px 0px' }
  );

  sections.forEach((sec) => revealObserver.observe(sec));

  // Immediately glide in the hero on initial paint
  requestAnimationFrame(() => {
    const hero = $('#home');
    if (hero) hero.classList.add('is-visible');
  });
}

/* --------------------------------------------------------------------------
   9. Global Event Wiring & Boot
   -------------------------------------------------------------------------- */
function init() {
  mountIllustrations();
  renderHeatmap();
  applyTranslations();
  setupContactForm();
  setupNavigation();
  setupScrollReveal();
  syncGitHubLive();

  // Language switcher
  $('#lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'es' : 'en';
    applyTranslations();
  });

  // Project filter delegation
  $('#project-filters-mount').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderProjectFilters();
    renderProjects();
  });

  // Project inspect modal delegation
  $('#projects-grid-mount').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inspect-id]');
    if (!btn) return;
    openProjectModal(btn.dataset.inspectId);
  });

  $('#modal-close-btn').addEventListener('click', closeProjectModal);
  $('#project-modal').addEventListener('click', (e) => {
    if (e.target.id === 'project-modal') closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  // Hero interactive terminal
  $('#terminal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminalCommand($('#terminal-input').value);
  });

  $$('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.dataset.cmd;
      $('#terminal-input').value = cmd;
      runTerminalCommand(cmd);
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
