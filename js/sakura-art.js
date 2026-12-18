/* ==========================================================================
   Sakura Cyberpunk / Japanese Botanical Line-Art SVGs
   Custom vector illustrations matched to the bonseq mockup:
   - Hero Scene (Crescent Moon, Sakura Branch, 3-Tier Pagoda, Torii Gate, Bonsai)
   - Mobile Top & Bottom Botanical Scenes
   - About Me Open Sensu Folding Fan
   - Skills Central Blooming Sakura Tree Branch
   - Projects Corner Bamboo Stalks
   - Contact Stone Lantern (Toro) over Water & Hanging Sakura Branch
   ========================================================================== */

/**
 * Helper to generate a stylized 5-petal sakura blossom SVG group
 */
function blossom(cx, cy, r = 10, rot = 0, opacity = 1) {
  const petals = [];
  for (let i = 0; i < 5; i++) {
    const angle = rot + i * 72;
    petals.push(
      `<path d="M0,0 C${-r * 0.48},${-r * 0.35} ${-r * 0.52},${-r * 0.95} ${-r * 0.12},${-r} L0,${-r * 0.82} L${r * 0.12},${-r} C${r * 0.52},${-r * 0.95} ${r * 0.48},${-r * 0.35} 0,0 Z" transform="rotate(${angle})" fill="url(#sakuraPetalGrad)" stroke="#FFC2DD" stroke-width="0.65" />`
    );
  }
  return `
    <g transform="translate(${cx},${cy})" opacity="${opacity}" filter="url(#pinkGlow)">
      ${petals.join('')}
      <circle cx="0" cy="0" r="${r * 0.17}" fill="#FFF0F7" />
      <circle cx="${r * 0.24}" cy="${-r * 0.12}" r="${r * 0.06}" fill="#FF238D" />
      <circle cx="${-r * 0.22}" cy="${-r * 0.16}" r="${r * 0.06}" fill="#FF238D" />
      <circle cx="${r * 0.06}" cy="${r * 0.25}" r="${r * 0.06}" fill="#FF238D" />
    </g>
  `;
}

function driftingPetal(x, y, scale = 1, rot = 25, opacity = 0.85) {
  return `
    <path d="M0,0 C-4,-3 -5,-9 -1,-10 L0,-8 L1,-10 C5,-9 4,-3 0,0 Z"
      transform="translate(${x},${y}) rotate(${rot}) scale(${scale})"
      fill="#FF75B5" stroke="#FFC2DD" stroke-width="0.5" opacity="${opacity}" />
  `;
}

export const SHARED_SVG_DEFS = `
<svg width="0" height="0" style="position:absolute;pointer-events:none;" aria-hidden="true">
  <defs>
    <filter id="pinkGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="2.6" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="strongNeon" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4.5" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="sakuraPetalGrad" cx="50%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#FFF0F7" />
      <stop offset="48%" stop-color="#FFC2DD" />
      <stop offset="100%" stop-color="#FF238D" stop-opacity="0.92" />
    </radialGradient>
    <linearGradient id="neonLineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFC2DD" />
      <stop offset="55%" stop-color="#FF75B5" />
      <stop offset="100%" stop-color="#FF238D" />
    </linearGradient>
    <linearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF0F7" stop-opacity="0.95" />
      <stop offset="60%" stop-color="#B9A1C9" stop-opacity="0.65" />
      <stop offset="100%" stop-color="#FF75B5" stop-opacity="0.45" />
    </linearGradient>
  </defs>
</svg>
`;

/**
 * 01 | HERO RIGHT COLUMN ILLUSTRATION
 * Crescent moon + sweeping sakura branch + 3-tier pagoda + Torii gate + bonsai
 */
export function renderHeroScene() {
  return `
  <svg viewBox="0 0 460 360" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg hero-scene-svg" role="img" aria-label="Sakura cyberpunk botanical illustration with crescent moon, cherry blossoms, Japanese pagoda, torii gate, and bonsai">
    <!-- Subtle architectural blueprint grid -->
    <g stroke="#FF75B5" stroke-opacity="0.08" stroke-width="0.7">
      ${Array.from({ length: 14 }, (_, i) => `<line x1="${30 + i * 30}" y1="15" x2="${30 + i * 30}" y2="330" />`).join('')}
      ${Array.from({ length: 11 }, (_, i) => `<line x1="20" y1="${20 + i * 30}" x2="440" y2="${20 + i * 30}" />`).join('')}
    </g>

    <!-- Soft atmospheric radial glow behind sakura -->
    <ellipse cx="280" cy="115" rx="145" ry="95" fill="#FF238D" opacity="0.07" />

    <!-- Stars / sparkle dots -->
    <g fill="#FFC2DD" opacity="0.75">
      <circle cx="52" cy="54" r="1.4" />
      <circle cx="152" cy="40" r="1.6" />
      <circle cx="192" cy="128" r="1.2" />
      <circle cx="38" cy="148" r="1.3" />
      <circle cx="420" cy="162" r="1.4" />
      <circle cx="242" cy="192" r="1.1" />
      <path d="M138 96 L140 101 L145 103 L140 105 L138 110 L136 105 L131 103 L136 101 Z" fill="#FFF0F7" opacity="0.75" />
      <path d="M398 44 L399.5 47.5 L403 49 L399.5 50.5 L398 54 L396.5 50.5 L393 49 L396.5 47.5 Z" fill="#FFC2DD" opacity="0.8" />
    </g>

    <!-- Crescent Moon (top-left) -->
    <g transform="translate(88, 72)" filter="url(#pinkGlow)">
      <path d="M12,-34 A34,34 0 1,0 32,22 A27,27 0 1,1 12,-34 Z"
        fill="url(#moonGrad)" stroke="#FFC2DD" stroke-width="1.2" />
      <!-- Fine engraving lines inside moon -->
      <path d="M-12,-14 A22,22 0 0,0 -10,16" stroke="#FFF0F7" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="2 3" />
      <circle cx="-13" cy="-4" r="3" stroke="#0B1020" stroke-opacity="0.35" stroke-width="0.9" />
      <circle cx="-7" cy="12" r="2" stroke="#0B1020" stroke-opacity="0.35" stroke-width="0.8" />
    </g>

    <!-- Main Sakura Branch sweeping from top-right to center-left -->
    <g stroke="#FF75B5" stroke-linecap="round" stroke-linejoin="round" filter="url(#pinkGlow)">
      <!-- Main trunk/bough -->
      <path d="M432,38 C382,66 346,84 298,108 C252,131 218,142 156,158" stroke-width="3.2" stroke="#B9A1C9" />
      <path d="M432,38 C382,66 346,84 298,108 C252,131 218,142 156,158" stroke-width="1.4" stroke="#FFC2DD" />
      <!-- Upper fork -->
      <path d="M362,74 C332,52 300,36 254,32" stroke-width="2" stroke="#FF75B5" />
      <path d="M312,48 C294,40 278,24 266,18" stroke-width="1.2" stroke="#FFC2DD" />
      <!-- Mid-left fork -->
      <path d="M292,110 C258,96 226,82 188,88" stroke-width="1.9" stroke="#FF75B5" />
      <!-- Lower hanging twig -->
      <path d="M330,94 C346,122 362,144 374,174" stroke-width="1.8" stroke="#FF75B5" />
      <path d="M262,124 C278,146 286,164 294,186" stroke-width="1.5" stroke="#FF75B5" />
      <path d="M214,142 C194,158 176,174 162,188" stroke-width="1.3" stroke="#FF75B5" />
    </g>

    <!-- Sakura Blossoms clustered organically along the branch -->
    ${blossom(396, 54, 15, 12)}
    ${blossom(358, 72, 13, 40)}
    ${blossom(326, 50, 14, 18)}
    ${blossom(286, 36, 12, 55)}
    ${blossom(252, 34, 10, 8)}
    ${blossom(314, 96, 16, 26)}
    ${blossom(272, 112, 14, 62)}
    ${blossom(238, 92, 15, 14)}
    ${blossom(198, 88, 12, 33)}
    ${blossom(228, 138, 13, 48)}
    ${blossom(184, 150, 12, 20)}
    ${blossom(154, 160, 9.5, 5)}
    ${blossom(354, 130, 15, 35)}
    ${blossom(374, 164, 12.5, 15)}
    ${blossom(294, 168, 13, 44)}
    ${blossom(326, 148, 10, 68)}
    ${blossom(250, 156, 10, 10)}
    ${blossom(168, 186, 9, 28)}

    <!-- Drifting petals -->
    ${driftingPetal(124, 126, 0.95, 38)}
    ${driftingPetal(148, 212, 0.85, -24)}
    ${driftingPetal(218, 204, 0.9, 52)}
    ${driftingPetal(342, 202, 0.85, -35)}
    ${driftingPetal(412, 118, 0.9, 20)}
    ${driftingPetal(86, 178, 0.75, 65)}

    <!-- Ground Horizon Line -->
    <line x1="28" y1="318" x2="432" y2="318" stroke="#FF75B5" stroke-opacity="0.45" stroke-width="1" />
    <line x1="56" y1="324" x2="404" y2="324" stroke="#B9A1C9" stroke-opacity="0.22" stroke-width="0.8" stroke-dasharray="4 4" />

    <!-- LEFT: Traditional 3-Tier Japanese Pagoda (line-art neon) -->
    <g transform="translate(46, 204)" stroke="#FF75B5" stroke-width="1.25" stroke-linejoin="round" filter="url(#pinkGlow)">
      <!-- Spire (Sorin) -->
      <line x1="48" y1="0" x2="48" y2="20" stroke="#FFC2DD" stroke-width="1.4" />
      <circle cx="48" cy="6" r="2.2" fill="#FF238D" stroke="#FFC2DD" stroke-width="0.8" />
      <line x1="43" y1="12" x2="53" y2="12" stroke="#FFC2DD" stroke-width="0.9" />
      <!-- Tier 1 Roof -->
      <path d="M22,34 Q48,20 74,34 Q64,31 48,31 Q32,31 22,34 Z" fill="#10182A" />
      <path d="M18,32 Q32,27 48,18 Q64,27 78,32" stroke="#FFC2DD" />
      <!-- Tier 1 Body -->
      <rect x="31" y="34" width="34" height="15" fill="#10182A" />
      <line x1="42" y1="34" x2="42" y2="49" stroke-opacity="0.65" />
      <line x1="54" y1="34" x2="54" y2="49" stroke-opacity="0.65" />
      <!-- Tier 2 Roof -->
      <path d="M14,61 Q48,47 82,61 Q68,58 48,58 Q28,58 14,61 Z" fill="#10182A" />
      <path d="M10,59 Q28,54 48,46 Q68,54 86,59" stroke="#FFC2DD" />
      <!-- Tier 2 Body -->
      <rect x="26" y="61" width="44" height="17" fill="#10182A" />
      <rect x="43" y="65" width="10" height="13" fill="#FF238D" fill-opacity="0.22" />
      <!-- Tier 3 Roof -->
      <path d="M6,90 Q48,76 90,90 Q72,87 48,87 Q24,87 6,90 Z" fill="#10182A" />
      <path d="M2,88 Q24,82 48,74 Q72,82 94,88" stroke="#FFC2DD" />
      <!-- Base & Pillars -->
      <rect x="20" y="90" width="56" height="24" fill="#10182A" />
      <line x1="34" y1="90" x2="34" y2="114" />
      <line x1="62" y1="90" x2="62" y2="114" />
      <rect x="42" y="97" width="12" height="17" fill="#FF238D" fill-opacity="0.3" stroke="#FFC2DD" />
      <line x1="12" y1="114" x2="84" y2="114" stroke="#FFC2DD" stroke-width="1.5" />
    </g>

    <!-- CENTER: Iconic Torii Gate -->
    <g transform="translate(166, 224)" stroke="#FF75B5" stroke-width="1.4" stroke-linejoin="round" filter="url(#pinkGlow)">
      <!-- Top curved lintel (Kasagi) -->
      <path d="M0,4 Q64,17 128,4 L124,13 Q64,24 4,13 Z" fill="#10182A" stroke="#FFC2DD" stroke-width="1.5" />
      <!-- Secondary lintel (Shimaki) -->
      <path d="M10,14 Q64,24 118,14" stroke="#FF238D" stroke-width="1.2" />
      <!-- Lower tie beam (Nuki) -->
      <rect x="14" y="30" width="100" height="7" rx="1" fill="#10182A" stroke="#FF75B5" />
      <!-- Center tablet (Gakuzuka) -->
      <rect x="57" y="18" width="14" height="19" fill="#10182A" stroke="#FFC2DD" />
      <line x1="64" y1="22" x2="64" y2="33" stroke="#FF238D" stroke-width="1.2" />
      <!-- Vertical Pillars (Hashira) -->
      <path d="M28,15 L24,94 L35,94 L37,16 Z" fill="#10182A" />
      <path d="M100,15 L104,94 L93,94 L91,16 Z" fill="#10182A" />
      <!-- Pillar bases (Nemaki) -->
      <rect x="21" y="85" width="17" height="9" fill="#FF238D" fill-opacity="0.25" stroke="#FFC2DD" />
      <rect x="90" y="85" width="17" height="9" fill="#FF238D" fill-opacity="0.25" stroke="#FFC2DD" />
      <!-- Subtle perspective pathway lines through gate -->
      <line x1="48" y1="94" x2="56" y2="70" stroke="#B9A1C9" stroke-opacity="0.35" stroke-width="0.9" />
      <line x1="80" y1="94" x2="72" y2="70" stroke="#B9A1C9" stroke-opacity="0.35" stroke-width="0.9" />
    </g>

    <!-- RIGHT: Bonsai Tree in shallow ceramic pot -->
    <g transform="translate(318, 224)" stroke-linecap="round" stroke-linejoin="round">
      <!-- Bonsai Foliage Clouds (Botanical sage + pink highlight) -->
      <g stroke="#8DAE9A" stroke-width="1.25" fill="#10182A">
        <path d="M22,42 C10,42 6,30 16,24 C20,16 36,16 42,24 C52,26 52,40 40,42 Z" />
        <path d="M46,24 C36,24 34,10 46,6 C54,-2 72,0 76,10 C86,12 86,24 72,26 Z" />
        <path d="M62,48 C54,48 52,36 62,33 C68,26 84,26 88,36 C96,38 96,48 84,48 Z" />
      </g>
      <!-- Delicate pink blossoms nestled in bonsai -->
      <circle cx="28" cy="30" r="2.2" fill="#FF75B5" />
      <circle cx="58" cy="12" r="2.4" fill="#FFC2DD" />
      <circle cx="74" cy="38" r="2.2" fill="#FF75B5" />
      <!-- Winding trunk -->
      <path d="M52,78 C46,64 36,56 42,42 C46,34 56,28 58,22" stroke="#B9A1C9" stroke-width="3.2" fill="none" />
      <path d="M42,50 C34,48 30,44 28,40" stroke="#B9A1C9" stroke-width="2" fill="none" />
      <path d="M48,54 C58,52 66,50 72,46" stroke="#B9A1C9" stroke-width="2" fill="none" />
      <!-- Bonsai Tray / Pot -->
      <path d="M22,78 L86,78 L80,94 L28,94 Z" fill="#10182A" stroke="#FF75B5" stroke-width="1.35" />
      <line x1="18" y1="78" x2="90" y2="78" stroke="#FFC2DD" stroke-width="1.6" />
      <line x1="34" y1="86" x2="74" y2="86" stroke="#FF75B5" stroke-opacity="0.45" stroke-width="0.9" />
    </g>
  </svg>
  `;
}

/**
 * 02 | MOBILE TOP ART (Compact Crescent Moon + Sakura Branch)
 */
export function renderMobileTopArt() {
  return `
  <svg viewBox="0 0 320 145" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg mobile-top-svg" role="img" aria-label="Crescent moon and cherry blossom branch">
    <g transform="translate(68, 56)" filter="url(#pinkGlow)">
      <path d="M9,-26 A26,26 0 1,0 24,17 A21,21 0 1,1 9,-26 Z"
        fill="url(#moonGrad)" stroke="#FFC2DD" stroke-width="1.1" />
    </g>
    <g stroke="#FF75B5" stroke-linecap="round" filter="url(#pinkGlow)">
      <path d="M312,24 C264,46 218,62 152,78 C118,86 96,94 74,104" stroke-width="2.4" stroke="#B9A1C9" />
      <path d="M250,48 C222,34 198,26 168,24" stroke-width="1.6" />
      <path d="M214,62 C230,84 244,102 256,120" stroke-width="1.5" />
    </g>
    ${blossom(284, 34, 12, 10)}
    ${blossom(242, 48, 12, 36)}
    ${blossom(202, 30, 10.5, 18)}
    ${blossom(196, 66, 13, 52)}
    ${blossom(150, 78, 11, 20)}
    ${blossom(108, 92, 9.5, 42)}
    ${blossom(244, 104, 11, 14)}
    ${driftingPetal(124, 52, 0.8, 35)}
    ${driftingPetal(182, 116, 0.8, -28)}
  </svg>
  `;
}

/**
 * 02 | MOBILE BOTTOM ART (Lantern + Open Mini Sensu Fan + Hanging Branch)
 */
export function renderMobileBottomArt() {
  return `
  <svg viewBox="0 0 320 112" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg mobile-bottom-svg" role="img" aria-label="Japanese lantern, folding fan, and sakura twigs">
    <!-- Left Lantern -->
    <g transform="translate(36, 22)" stroke="#FF75B5" stroke-width="1.2" filter="url(#pinkGlow)">
      <path d="M10,16 Q22,6 34,16 Z" fill="#10182A" stroke="#FFC2DD" />
      <rect x="14" y="16" width="16" height="22" fill="#FF238D" fill-opacity="0.16" />
      <line x1="22" y1="16" x2="22" y2="38" stroke="#FFC2DD" stroke-opacity="0.7" />
      <line x1="14" y1="27" x2="30" y2="27" stroke="#FFC2DD" stroke-opacity="0.7" />
      <path d="M11,38 L33,38 L29,46 L15,46 Z" fill="#10182A" />
      <rect x="19" y="46" width="6" height="20" fill="#10182A" />
      <path d="M10,66 L34,66 L38,74 L6,74 Z" fill="#10182A" stroke="#FFC2DD" />
    </g>
    <!-- Center Mini Sensu Fan -->
    <g transform="translate(158, 92)" stroke="#FF75B5" stroke-width="1.15" filter="url(#pinkGlow)">
      <path d="M0,0 L-46,-36 A58,58 0 0,1 46,-36 Z" fill="#10182A" fill-opacity="0.85" stroke="#FFC2DD" />
      <path d="M-32,-25 A40,40 0 0,1 32,-25" stroke="#FF238D" stroke-opacity="0.7" />
      ${[-32, -16, 0, 16, 32]
        .map((deg) => `<line x1="0" y1="0" x2="${(Math.sin((deg * Math.PI) / 180) * 56).toFixed(1)}" y2="${(-Math.cos((deg * Math.PI) / 180) * 56).toFixed(1)}" stroke-opacity="0.65" />`)
        .join('')}
      <circle cx="0" cy="0" r="3" fill="#FFC2DD" />
    </g>
    <!-- Right Sakura Twig -->
    <g stroke="#FF75B5" stroke-width="1.4" stroke-linecap="round">
      <path d="M312,38 C282,48 260,60 232,74" />
      <path d="M276,52 C264,42 252,38 238,38" />
    </g>
    ${blossom(286, 46, 9, 15)}
    ${blossom(252, 62, 8.5, 40)}
    ${blossom(240, 38, 7.5, 5)}
  </svg>
  `;
}

/**
 * 03 | ABOUT ME — Open Japanese Sensu Folding Fan in Neon Pink
 */
export function renderSensuFanArt() {
  const ribs = [];
  const innerArcDots = [];
  const totalRibs = 13;
  for (let i = 0; i < totalRibs; i++) {
    const deg = -66 + (i * 132) / (totalRibs - 1);
    const rad = (deg * Math.PI) / 180;
    const xOuter = (Math.sin(rad) * 148).toFixed(1);
    const yOuter = (-Math.cos(rad) * 148).toFixed(1);
    ribs.push(`<line x1="0" y1="0" x2="${xOuter}" y2="${yOuter}" stroke="#FF75B5" stroke-opacity="${i === 0 || i === totalRibs - 1 ? 0.95 : 0.6}" stroke-width="${i === 0 || i === totalRibs - 1 ? 2 : 1.05}" />`);
    if (i > 0 && i < totalRibs - 1 && i % 2 === 1) {
      const mx = (Math.sin(rad) * 108).toFixed(1);
      const my = (-Math.cos(rad) * 108).toFixed(1);
      innerArcDots.push(blossom(Number(mx), Number(my), 7.5, deg + 20, 0.92));
    }
  }

  return `
  <svg viewBox="0 0 360 320" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg sensu-svg" role="img" aria-label="Neon pink Japanese sensu folding fan surrounded by sakura blossoms">
    <!-- Soft radial aura -->
    <circle cx="180" cy="145" r="120" fill="#FF238D" opacity="0.06" />

    <!-- Fan structure pivoted at (180, 212) -->
    <g transform="translate(180, 212)">
      <!-- Outer paper fan arc -->
      <path d="M-135.2,-60.2 A148,148 0 0,1 135.2,-60.2 L74.9,-33.3 A82,82 0 0,0 -74.9,-33.3 Z"
        fill="#141E34" fill-opacity="0.68" stroke="#FFC2DD" stroke-width="1.6" filter="url(#pinkGlow)" />

      <!-- Decorative inner arcs -->
      <path d="M-126.1,-56.1 A138,138 0 0,1 126.1,-56.1" stroke="#FF238D" stroke-opacity="0.7" stroke-width="1" stroke-dasharray="3 4" />
      <path d="M-74.9,-33.3 A82,82 0 0,1 74.9,-33.3" stroke="#FF75B5" stroke-width="1.2" />

      <!-- Ribs -->
      ${ribs.join('')}

      <!-- Delicate Sakura blossoms printed on the fan canvas -->
      ${innerArcDots.join('')}
      ${blossom(0, -118, 9.5, 0, 0.95)}

      <!-- Pivot rivet -->
      <circle cx="0" cy="0" r="6" fill="#10182A" stroke="#FFC2DD" stroke-width="1.6" filter="url(#pinkGlow)" />
      <circle cx="0" cy="0" r="2.2" fill="#FF238D" />

      <!-- Decorative knot & hanging silk tassel -->
      <g stroke="#FF75B5" stroke-width="1.2" filter="url(#pinkGlow)">
        <line x1="0" y1="6" x2="0" y2="24" stroke="#FFC2DD" />
        <path d="M-8,26 Q0,18 8,26 Q0,34 -8,26 Z" fill="#FF238D" fill-opacity="0.35" stroke="#FFC2DD" />
        <rect x="-5" y="34" width="10" height="7" rx="2" fill="#10182A" stroke="#FFC2DD" />
        <line x1="-4" y1="41" x2="-9" y2="80" stroke-opacity="0.85" />
        <line x1="-2" y1="41" x2="-4" y2="84" stroke-opacity="0.9" />
        <line x1="0" y1="41" x2="0" y2="86" stroke="#FFC2DD" />
        <line x1="2" y1="41" x2="4" y2="84" stroke-opacity="0.9" />
        <line x1="4" y1="41" x2="9" y2="80" stroke-opacity="0.85" />
      </g>
    </g>

    <!-- Floating blossoms & petals around the fan -->
    ${blossom(66, 214, 11, 18)}
    ${blossom(294, 212, 10, 44)}
    ${blossom(304, 96, 8.5, 12, 0.85)}
    ${blossom(58, 104, 8, 30, 0.85)}
    ${driftingPetal(116, 258, 0.9, -22)}
    ${driftingPetal(248, 256, 0.9, 34)}
    ${driftingPetal(180, 32, 0.85, 14)}
    ${driftingPetal(84, 54, 0.75, 58)}
    ${driftingPetal(278, 52, 0.75, -48)}
  </svg>
  `;
}

/**
 * 04 | SKILLS / TECH STACK — Central Vertical Sakura Tree Branch
 */
export function renderSkillsBranchArt() {
  return `
  <svg viewBox="0 0 220 420" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg skills-branch-svg" role="img" aria-label="Glowing sakura branch centerpiece">
    <ellipse cx="112" cy="195" rx="85" ry="155" fill="#FF238D" opacity="0.06" />

    <!-- Main rising trunk & organic forks -->
    <g stroke-linecap="round" stroke-linejoin="round" filter="url(#pinkGlow)">
      <path d="M98,408 C104,352 118,312 114,256 C110,204 94,162 118,96 C128,68 144,44 162,22" stroke="#B9A1C9" stroke-width="3.2" />
      <path d="M98,408 C104,352 118,312 114,256 C110,204 94,162 118,96 C128,68 144,44 162,22" stroke="#FFC2DD" stroke-width="1.2" />

      <!-- Left branches -->
      <path d="M112,286 C86,262 56,248 26,238" stroke="#FF75B5" stroke-width="2" />
      <path d="M104,196 C78,176 54,158 34,132" stroke="#FF75B5" stroke-width="1.9" />
      <path d="M112,118 C92,98 74,78 58,54" stroke="#FF75B5" stroke-width="1.6" />

      <!-- Right branches -->
      <path d="M114,252 C142,232 168,216 194,194" stroke="#FF75B5" stroke-width="1.9" />
      <path d="M110,160 C138,140 164,126 188,104" stroke="#FF75B5" stroke-width="1.8" />
      <path d="M134,64 C156,56 176,54 192,46" stroke="#FF75B5" stroke-width="1.4" />
      <path d="M106,336 C132,324 156,314 176,304" stroke="#FF75B5" stroke-width="1.5" />
    </g>

    <!-- Blossoms along branches -->
    ${blossom(162, 26, 13, 12)}
    ${blossom(132, 62, 12, 42)}
    ${blossom(188, 50, 10, 20)}
    ${blossom(64, 62, 13, 28)}
    ${blossom(104, 110, 14, 54)}
    ${blossom(182, 108, 13, 8)}
    ${blossom(144, 138, 11, 35)}
    ${blossom(42, 140, 14, 16)}
    ${blossom(78, 174, 12, 48)}
    ${blossom(114, 206, 13, 22)}
    ${blossom(188, 196, 13.5, 60)}
    ${blossom(150, 228, 11, 14)}
    ${blossom(34, 240, 13, 32)}
    ${blossom(74, 264, 12, 5)}
    ${blossom(172, 306, 11.5, 44)}
    ${blossom(122, 328, 10, 18)}

    <!-- Drifting petals -->
    ${driftingPetal(36, 98, 0.85, 34)}
    ${driftingPetal(176, 154, 0.8, -26)}
    ${driftingPetal(46, 310, 0.85, 48)}
    ${driftingPetal(166, 366, 0.8, -18)}
  </svg>
  `;
}

/**
 * 05 | PROJECTS — Subtle Botanical Bamboo Stalks (bottom-right accent)
 */
export function renderBambooArt() {
  return `
  <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg bamboo-svg" aria-hidden="true">
    <g stroke="#8DAE9A" stroke-linecap="round" opacity="0.65">
      <!-- Tall right stalk -->
      <path d="M138,180 L142,132 M142,128 L145,82 M145,78 L148,30" stroke-width="2.6" />
      <line x1="137" y1="130" x2="147" y2="130" stroke-width="1.6" />
      <line x1="140" y1="80" x2="150" y2="80" stroke-width="1.6" />
      <line x1="143" y1="28" x2="153" y2="28" stroke-width="1.6" />
      <!-- Second stalk -->
      <path d="M108,180 L104,136 M104,132 L100,88 M100,84 L96,46" stroke-width="2.2" />
      <line x1="99" y1="134" x2="109" y2="134" stroke-width="1.4" />
      <line x1="95" y1="86" x2="105" y2="86" stroke-width="1.4" />
      <!-- Bamboo leaves -->
      <path d="M144,80 C128,74 118,64 114,54 C126,60 136,68 144,80 Z" fill="#8DAE9A" fill-opacity="0.32" />
      <path d="M146,56 C160,48 168,38 174,28 C162,34 152,44 146,56 Z" fill="#8DAE9A" fill-opacity="0.32" />
      <path d="M102,110 C84,104 72,96 64,86 C78,90 90,98 102,110 Z" fill="#8DAE9A" fill-opacity="0.28" />
      <path d="M104,132 C118,124 128,116 134,106 C122,112 112,120 104,132 Z" fill="#8DAE9A" fill-opacity="0.28" />
      <path d="M98,68 C82,60 72,50 66,38 C78,44 88,54 98,68 Z" fill="#8DAE9A" fill-opacity="0.28" />
    </g>
    ${driftingPetal(52, 134, 0.9, 28, 0.75)}
    ${driftingPetal(122, 42, 0.75, -36, 0.75)}
  </svg>
  `;
}

/**
 * 07 | CONTACT — Bottom-Left Stone Lantern (Toro) over Water Ripples
 */
export function renderContactLanternArt() {
  return `
  <svg viewBox="0 0 190 190" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg lantern-svg" aria-hidden="true">
    <!-- Warm neon lantern glow -->
    <circle cx="84" cy="76" r="42" fill="#FF238D" opacity="0.11" />

    <!-- Stone Lantern -->
    <g transform="translate(46, 22)" stroke="#FF75B5" stroke-width="1.35" stroke-linejoin="round" filter="url(#pinkGlow)">
      <!-- Top finial (Hoju) -->
      <path d="M38,4 Q43,12 38,16 Q33,12 38,4 Z" fill="#FFC2DD" />
      <!-- Curved roof (Kasa) -->
      <path d="M8,32 Q38,12 68,32 L62,36 L14,36 Z" fill="#10182A" stroke="#FFC2DD" />
      <!-- Firebox (Hibukuro) -->
      <rect x="20" y="36" width="36" height="32" fill="#FF238D" fill-opacity="0.18" stroke="#FFC2DD" />
      <line x1="32" y1="36" x2="32" y2="68" stroke-opacity="0.7" />
      <line x1="44" y1="36" x2="44" y2="68" stroke-opacity="0.7" />
      <line x1="20" y1="52" x2="56" y2="52" stroke-opacity="0.7" />
      <!-- Glow core -->
      <circle cx="38" cy="52" r="5" fill="#FFF0F7" opacity="0.85" />
      <!-- Platform (Chudai) -->
      <path d="M14,68 L62,68 L54,78 L22,78 Z" fill="#10182A" />
      <!-- Pillar (Sao) -->
      <rect x="31" y="78" width="14" height="32" fill="#10182A" />
      <!-- Pedestal (Kiso) -->
      <path d="M16,110 L60,110 L68,122 L8,122 Z" fill="#10182A" stroke="#FFC2DD" />
    </g>

    <!-- Water reflection ripples -->
    <g stroke="#FF75B5" stroke-linecap="round">
      <ellipse cx="84" cy="148" rx="54" ry="8" stroke-opacity="0.45" stroke-width="1" />
      <ellipse cx="84" cy="158" rx="68" ry="10" stroke-opacity="0.28" stroke-width="0.9" stroke-dasharray="6 5" />
      <line x1="56" y1="154" x2="112" y2="154" stroke="#FFC2DD" stroke-opacity="0.45" stroke-width="1" />
      <line x1="68" y1="163" x2="100" y2="163" stroke="#FF238D" stroke-opacity="0.4" stroke-width="1" />
      <line x1="74" y1="171" x2="94" y2="171" stroke="#FF75B5" stroke-opacity="0.3" stroke-width="0.9" />
    </g>
  </svg>
  `;
}

/**
 * 07 | CONTACT — Top-Right Hanging Sakura Branch
 */
export function renderContactBranchArt() {
  return `
  <svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" class="art-svg contact-branch-svg" aria-hidden="true">
    <g stroke="#FF75B5" stroke-linecap="round" filter="url(#pinkGlow)">
      <path d="M240,16 C196,36 164,48 118,58 C88,64 62,66 36,62" stroke="#B9A1C9" stroke-width="2.4" />
      <path d="M190,36 C172,58 158,82 146,112" stroke-width="1.6" />
      <path d="M138,54 C118,74 102,90 88,108" stroke-width="1.4" />
    </g>
    ${blossom(208, 28, 12, 15)}
    ${blossom(166, 46, 12.5, 42)}
    ${blossom(122, 58, 11, 18)}
    ${blossom(72, 64, 10, 52)}
    ${blossom(160, 86, 11.5, 25)}
    ${blossom(144, 116, 9, 5)}
    ${blossom(96, 98, 9.5, 36)}
    ${driftingPetal(52, 98, 0.85, 34)}
    ${driftingPetal(192, 124, 0.8, -28)}
  </svg>
  `;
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
  return '';
}
