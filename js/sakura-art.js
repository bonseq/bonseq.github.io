/* ==========================================================================
   Sakura Cyberpunk ASCII-SVG Art Loader & Project Mini Visuals
   Loads transparent ASCII-style SVGs from ./assets/*.svg inline so they
   inherit the page's loaded JetBrains Mono font cleanly with zero extra imports.
   ========================================================================== */

export const SHARED_SVG_DEFS = '';

export const ASCII_SVG_SLOTS = [
  { mount: '#hero-scene-mount', src: 'assets/hero.svg', variant: 'hero' },
  { mount: '#mobile-top-art-mount', src: 'assets/mobile-top.svg', variant: 'mobile-top' },
  { mount: '#mobile-bottom-art-mount', src: 'assets/mobile-bottom.svg', variant: 'mobile-bottom' },
  { mount: '#sensu-art-mount', src: 'assets/about.svg', variant: 'about' },
  { mount: '#skills-branch-mount', src: 'assets/skills.svg', variant: 'skills' },
  { mount: '#bamboo-art-mount', src: 'assets/projects.svg', variant: 'bamboo' },
  { mount: '#contact-lantern-mount', src: 'assets/contact-lantern.svg', variant: 'lantern' },
  { mount: '#contact-branch-mount', src: 'assets/contact-branch.svg', variant: 'branch' },
];

async function mountSingleSvg({ mount, src, variant }) {
  const container = document.querySelector(mount);
  if (!container) return;

  try {
    const res = await fetch(src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
    const svg = doc.querySelector('svg');
    if (!svg) return;

    // Remove embedded @import style block (JetBrains Mono is already loaded globally
    // and scoped via .ascii-svg text in css/styles.css)
    svg.querySelectorAll('style').forEach((s) => s.remove());

    svg.removeAttribute('width');
    svg.removeAttribute('height');
    svg.classList.add('ascii-svg', `ascii-svg-${variant}`);

    const adopted = document.importNode(svg, true);
    container.innerHTML = '';
    container.appendChild(adopted);
  } catch (err) {
    console.warn(`[SVG] Could not load ${src}:`, err);
  }
}

export async function mountAllAsciiArt() {
  await Promise.all(ASCII_SVG_SLOTS.map(mountSingleSvg));
}

/**
 * Project card mini telemetry graphic (bar chart / phone / checks / pulse)
 */
export function renderProjectMiniVisual(type) {
  if (type === 'bars') {
    const heights = [10, 16, 12, 22, 18, 28, 24, 34, 26, 38, 30, 42];
    return `
      <svg viewBox="0 0 180 48" class="proj-mini-viz" aria-hidden="true">
        <line x1="0" y1="45" x2="180" y2="45" stroke="#FF75B5" stroke-opacity="0.3" stroke-width="1" />
        ${heights
          .map((h, idx) => {
            const x = 6 + idx * 14;
            const y = 44 - h;
            const color = idx >= 9 ? '#FF238D' : idx >= 6 ? '#FF75B5' : '#B9A1C9';
            return `<rect x="${x}" y="${y}" width="8" height="${h}" rx="1" fill="${color}" fill-opacity="${idx >= 9 ? 0.92 : 0.6}" />`;
          })
          .join('')}
      </svg>
    `;
  }
  if (type === 'phone') {
    return `
      <svg viewBox="0 0 54 78" class="proj-mini-phone" aria-hidden="true">
        <rect x="4" y="3" width="46" height="72" rx="7" fill="#0B1020" stroke="#FF75B5" stroke-width="1.3" />
        <line x1="20" y1="9" x2="34" y2="9" stroke="#B9A1C9" stroke-width="1.3" stroke-linecap="round" />
        <circle cx="27" cy="27" r="9" fill="#FF238D" fill-opacity="0.2" stroke="#FFC2DD" stroke-width="1.1" />
        <path d="M23,27 L26,30 L32,24" stroke="#8DAE9A" stroke-width="1.4" fill="none" stroke-linecap="round" />
        <rect x="12" y="42" width="30" height="5" rx="2" fill="#FF75B5" fill-opacity="0.45" />
        <rect x="15" y="51" width="24" height="4" rx="2" fill="#B9A1C9" fill-opacity="0.35" />
        <rect x="12" y="60" width="30" height="8" rx="3" fill="#FF238D" fill-opacity="0.32" stroke="#FF75B5" stroke-width="0.9" />
      </svg>
    `;
  }
  if (type === 'checks') {
    return `
      <div class="proj-mini-qa" aria-hidden="true">
        <span><i class="qa-pass">PASS</i> Selenium · ChromeDriver</span>
        <span><i class="qa-pass">PASS</i> TestNG · Assertions Suite</span>
      </div>
    `;
  }
  if (type === 'pulse') {
    return `
      <div class="proj-mini-qa" aria-hidden="true">
        <span><i class="qa-pass">31/31</i> pytest contract_tests.py</span>
        <span><i class="qa-info">200</i> GET /health/ready (PG+Redis)</span>
      </div>
    `;
  }
  if (type === 'pulse-m3') {
    return `
      <div class="proj-mini-qa" aria-hidden="true">
        <span><i class="qa-pass">PASS</i> SolicitudesContractTest · 2s SLA</span>
        <span><i class="qa-info">AMQP</i> RabbitMQ · M6 → M3 → M4 sync</span>
      </div>
    `;
  }
  return '';
}
