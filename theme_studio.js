// JEE Sprint '27 — Customisable Theme & Appearance Studio
// 12 Dark + 12 Light curated presets + Live Custom Colour Pickers (Background, Surface, Text, Accent)
// + Typography Scale, Corner Radius & Reduce-Motion UX controls.

export const DEFAULT_THEME_CONFIG = {
  mode: 'light',          // 'light' | 'dark'
  presetId: 'light-paper',// preset id or 'custom'
  customDark:  { bg: '#000000', surface: '#141416', text: '#F4F4F6', accent: '#F4F4F6' },
  customLight: { bg: '#F4F4F6', surface: '#FFFFFF', text: '#000000', accent: '#000000' },
  fontScale: 'default',   // 'compact' | 'default' | 'large'
  fontFamily: 'sans',     // 'sans' | 'serif' | 'mono'
  radius: 'apple',        // 'sharp' | 'apple' | 'round'
  reduceMotion: false
};

export const THEME_PRESETS = {
  dark: [
    { id: 'dark-titanium', name: 'Main',      bg: '#000000', surface: '#141416', text: '#F4F4F6', accent: '#F4F4F6' },
    { id: 'dark-obsidian', name: 'Dark',      bg: '#0D0E12', surface: '#171920', text: '#E6E8EE', accent: '#9B7BFF' },
    { id: 'dark-midnight', name: 'Midnight',  bg: '#0A1020', surface: '#131C33', text: '#E5ECF8', accent: '#7CA8FF' },
    { id: 'dark-nord',     name: 'Nord',      bg: '#242933', surface: '#2E3440', text: '#ECEFF4', accent: '#88C0D0' },
    { id: 'dark-dusk',     name: 'Dusk',      bg: '#191829', surface: '#24223A', text: '#ECEAF8', accent: '#F4A28C' },
    { id: 'dark-plum',     name: 'Plum',      bg: '#1A1224', surface: '#261B35', text: '#F3EAF9', accent: '#D09BFF' },
    { id: 'dark-rose',     name: 'Rose',      bg: '#1E1219', surface: '#2C1B24', text: '#F9EAF2', accent: '#F48FB1' },
    { id: 'dark-mocha',    name: 'Mocha',     bg: '#1A1512', surface: '#271F1A', text: '#F4ECE5', accent: '#DFA072' },
    { id: 'dark-gruvbox',  name: 'Gruvbox',   bg: '#1D2021', surface: '#282828', text: '#EBDBB2', accent: '#FABD2F' },
    { id: 'dark-moss',     name: 'Moss',      bg: '#141A13', surface: '#1E271C', text: '#E8F0E5', accent: '#B4D677' },
    { id: 'dark-forest',   name: 'Forest',    bg: '#0E1914', surface: '#16261E', text: '#E6F4EC', accent: '#7AE2A8' },
    { id: 'dark-teal',     name: 'Deep teal', bg: '#0B1A1D', surface: '#13272B', text: '#E4F3F5', accent: '#5EEAD4' }
  ],
  light: [
    { id: 'light-paper',    name: 'Main',       bg: '#F4F4F6', surface: '#FFFFFF', text: '#000000', accent: '#000000' },
    { id: 'light-snow',     name: 'Pure Snow',  bg: '#FFFFFF', surface: '#F7F7FA', text: '#111114', accent: '#6D28D9' },
    { id: 'light-warm',     name: 'Warm Paper', bg: '#F6F2E9', surface: '#FFFDF8', text: '#26211A', accent: '#B45309' },
    { id: 'light-sepia',    name: 'Sepia',      bg: '#EFE8D8', surface: '#F9F5EB', text: '#2D2419', accent: '#8B5E34' },
    { id: 'light-nord',     name: 'Nord Light', bg: '#ECEFF4', surface: '#FFFFFF', text: '#2E3440', accent: '#5E81AC' },
    { id: 'light-slate',    name: 'Midnight',   bg: '#EEF3FA', surface: '#FFFFFF', text: '#0F172A', accent: '#2563EB' },
    { id: 'light-lavender', name: 'Plum',       bg: '#F4F1FA', surface: '#FFFFFF', text: '#231936', accent: '#7C3AED' },
    { id: 'light-rose',     name: 'Rose',       bg: '#FAF1F4', surface: '#FFFFFF', text: '#2E1620', accent: '#BE185D' },
    { id: 'light-latte',    name: 'Mocha',      bg: '#F5EFE9', surface: '#FFFCF9', text: '#2B211A', accent: '#9A5B32' },
    { id: 'light-matcha',   name: 'Moss',       bg: '#F0F5EE', surface: '#FCFDFB', text: '#1C261B', accent: '#4D7C0F' },
    { id: 'light-mint',     name: 'Forest',     bg: '#ECF6F1', surface: '#FFFFFF', text: '#12261E', accent: '#047857' },
    { id: 'light-ocean',    name: 'Deep teal',  bg: '#ECF5F7', surface: '#FFFFFF', text: '#102428', accent: '#0F766E' }
  ]
};

function clamp(v, lo = 0, hi = 255) { return Math.max(lo, Math.min(hi, Math.round(v))); }

export function normalizeHex(hex, fallback = '#000000') {
  if (!hex || typeof hex !== 'string') return fallback;
  let s = hex.trim().replace(/^#/, '');
  if (s.length === 3) s = s.split('').map(c => c + c).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return fallback;
  return '#' + s.toUpperCase();
}

function hexToRgb(hex) {
  const n = normalizeHex(hex).slice(1);
  return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => clamp(x).toString(16).padStart(2, '0')).join('').toUpperCase();
}

function mixHex(h1, h2, weight2 = 0.5) {
  const [r1, g1, b1] = hexToRgb(h1);
  const [r2, g2, b2] = hexToRgb(h2);
  const w1 = 1 - weight2;
  return rgbToHex(r1 * w1 + r2 * weight2, g1 * w1 + g2 * weight2, b1 * w1 + b2 * weight2);
}

function rgbaHex(hex, alpha) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastInk(bgHex) {
  return relativeLuminance(bgHex) > 0.42 ? '#000000' : '#FFFFFF';
}

function hslToHex(h, s, l) {
  const sn = s / 100, ln = l / 100;
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const col = ln - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * col);
  };
  return rgbToHex(f(0), f(8), f(4));
}

function generateHarmoniousPalette(mode) {
  const h = Math.floor(Math.random() * 360);
  const accH = (h + 25 + Math.floor(Math.random() * 140)) % 360;
  if (mode === 'dark') {
    return {
      bg: hslToHex(h, 24, 7),
      surface: hslToHex(h, 22, 12),
      text: hslToHex(h, 18, 93),
      accent: hslToHex(accH, 74, 72)
    };
  }
  return {
    bg: hslToHex(h, 28, 95),
    surface: '#FFFFFF',
    text: hslToHex(h, 30, 12),
    accent: hslToHex(accH, 72, 42)
  };
}

function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}

export function resolvePalette(cfg) {
  const mode = cfg?.mode === 'dark' ? 'dark' : 'light';
  const list = THEME_PRESETS[mode];
  if (cfg?.presetId === 'custom') {
    const c = mode === 'dark' ? (cfg.customDark || DEFAULT_THEME_CONFIG.customDark) : (cfg.customLight || DEFAULT_THEME_CONFIG.customLight);
    return {
      bg: normalizeHex(c.bg, mode === 'dark' ? '#000000' : '#F4F4F6'),
      surface: normalizeHex(c.surface, mode === 'dark' ? '#141416' : '#FFFFFF'),
      text: normalizeHex(c.text, mode === 'dark' ? '#F4F4F6' : '#000000'),
      accent: normalizeHex(c.accent, mode === 'dark' ? '#F4F4F6' : '#000000'),
      isDefaultMono: false
    };
  }
  const found = list.find(p => p.id === cfg?.presetId) || list[0];
  const isDefaultMono = found.id === 'light-paper' || found.id === 'dark-titanium';
  return { ...found, isDefaultMono };
}

const CUSTOM_CSS_PROPS = [
  '--bg', '--surface', '--surface-subtle', '--surface-hover',
  '--border', '--border-strong', '--ink', '--ink-secondary', '--ink-muted',
  '--brand', '--brand-soft', '--primary', '--primary-ink',
  '--phy', '--phy-soft', '--chem', '--chem-soft', '--math', '--math-soft',
  '--glass', '--glass-card'
];

export function applyThemeConfig(rawConfig, fallbackTheme = 'light') {
  const cfg = {
    ...DEFAULT_THEME_CONFIG,
    mode: fallbackTheme === 'dark' ? 'dark' : 'light',
    ...(rawConfig || {})
  };
  const root = document.documentElement;
  const isDark = cfg.mode === 'dark';
  root.setAttribute('data-theme', cfg.mode);

  const pal = resolvePalette(cfg);
  if (pal.isDefaultMono) {
    // Pure native Apple Monochrome & Titanium tokens from styles.css
    CUSTOM_CSS_PROPS.forEach(p => root.style.removeProperty(p));
    root.removeAttribute('data-custom-palette');
  } else {
    root.setAttribute('data-custom-palette', 'true');
    const subtle = isDark ? mixHex(pal.surface, pal.text, 0.06) : mixHex(pal.surface, pal.bg, 0.55);
    const hover = isDark ? mixHex(pal.surface, pal.text, 0.11) : mixHex(pal.bg, pal.text, 0.06);
    const border = rgbaHex(pal.text, isDark ? 0.12 : 0.11);
    const borderStrong = rgbaHex(pal.text, isDark ? 0.22 : 0.20);
    const inkSec = mixHex(pal.text, pal.surface, isDark ? 0.34 : 0.42);
    const inkMuted = mixHex(pal.text, pal.surface, isDark ? 0.54 : 0.58);
    const accentInk = contrastInk(pal.accent);
    const accentSoft = rgbaHex(pal.accent, isDark ? 0.16 : 0.12);

    root.style.setProperty('--bg', pal.bg);
    root.style.setProperty('--surface', pal.surface);
    root.style.setProperty('--surface-subtle', subtle);
    root.style.setProperty('--surface-hover', hover);
    root.style.setProperty('--border', border);
    root.style.setProperty('--border-strong', borderStrong);
    root.style.setProperty('--ink', pal.text);
    root.style.setProperty('--ink-secondary', inkSec);
    root.style.setProperty('--ink-muted', inkMuted);
    root.style.setProperty('--brand', pal.accent);
    root.style.setProperty('--brand-soft', accentSoft);
    root.style.setProperty('--primary', pal.accent);
    root.style.setProperty('--primary-ink', accentInk);
    root.style.setProperty('--phy', pal.accent);
    root.style.setProperty('--phy-soft', accentSoft);
    root.style.setProperty('--chem', inkSec);
    root.style.setProperty('--chem-soft', rgbaHex(pal.text, isDark ? 0.09 : 0.07));
    root.style.setProperty('--math', mixHex(pal.accent, pal.text, 0.5));
    root.style.setProperty('--math-soft', rgbaHex(pal.text, isDark ? 0.09 : 0.07));
    root.style.setProperty('--glass', rgbaHex(pal.bg, 0.82));
    root.style.setProperty('--glass-card', rgbaHex(pal.surface, 0.88));
  }

  // Typography Scale & Reading Font Family
  root.setAttribute('data-font-scale', cfg.fontScale || 'default');
  root.setAttribute('data-font-family', cfg.fontFamily || 'sans');
  // Card Roundness
  root.setAttribute('data-radius', cfg.radius || 'apple');
  // Reduce Motion
  root.classList.toggle('reduce-motion', !!cfg.reduceMotion);

  // Trigger Concept Lab canvas MutationObservers cleanly on any palette change
  root.setAttribute('data-theme-rev', String((Number(root.getAttribute('data-theme-rev')) || 0) + 1));

  // Sync browser/PWA status bar color
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', pal.bg);

  // Sync sidebar swatch indicator dots if present
  const dotBg = document.getElementById('themeSwatchBg');
  const dotAcc = document.getElementById('themeSwatchAcc');
  if (dotBg) dotBg.style.background = pal.surface;
  if (dotAcc) dotAcc.style.background = pal.accent;

  return pal;
}

export function openThemeStudioModal({ getConfig, onUpdate, openModal, closeModal, isHi }) {
  const renderStudio = () => {
    const cfg = getConfig();
    const mode = cfg.mode === 'dark' ? 'dark' : 'light';
    const presets = THEME_PRESETS[mode];
    const activePal = resolvePalette(cfg);
    const customObj = mode === 'dark'
      ? { ...DEFAULT_THEME_CONFIG.customDark, ...(cfg.customDark || {}) }
      : { ...DEFAULT_THEME_CONFIG.customLight, ...(cfg.customLight || {}) };
    const isCustom = cfg.presetId === 'custom';

    const cardMarkup = (p, active) => `
      <button type="button" class="ts-card ${active ? 'active' : ''}" data-ts-preset="${p.id}" style="--ts-bg:${p.bg};--ts-surf:${p.surface};--ts-txt:${p.text};--ts-acc:${p.accent};">
        <div class="ts-preview" style="background:${p.bg};border-color:${rgbaHex(p.text, 0.16)};">
          <div class="ts-preview-inner" style="background:${p.surface};">
            <span class="ts-bar ts-bar-lg" style="background:${rgbaHex(p.text, 0.78)};"></span>
            <span class="ts-bar ts-bar-sm" style="background:${rgbaHex(p.text, 0.36)};"></span>
            <span class="ts-pill" style="background:${p.accent};"></span>
          </div>
        </div>
        <div class="ts-card-foot">
          <span class="ts-card-name">${p.name}</span>
          ${active ? '<span class="ts-check">✓</span>' : ''}
        </div>
      </button>
    `;

    const customPreview = `
      <button type="button" class="ts-card ${isCustom ? 'active' : ''}" data-ts-preset="custom" style="--ts-acc:${customObj.accent};">
        <div class="ts-preview" style="background:${customObj.bg};border-color:${rgbaHex(customObj.text, 0.18)};">
          <div class="ts-preview-inner" style="background:${customObj.surface};">
            <span class="ts-bar ts-bar-lg" style="background:${rgbaHex(customObj.text, 0.8)};"></span>
            <span class="ts-bar ts-bar-sm" style="background:${rgbaHex(customObj.text, 0.38)};"></span>
            <span class="ts-droplet" style="color:${customObj.accent};">💧</span>
            <span class="ts-pill" style="background:${customObj.accent};"></span>
          </div>
        </div>
        <div class="ts-card-foot">
          <span class="ts-card-name">${isHi ? 'कस्टम' : 'Custom'}</span>
          ${isCustom ? '<span class="ts-check">✓</span>' : ''}
        </div>
      </button>
    `;

    const pickerRow = (key, label, val) => `
      <div class="ts-color-row">
        <label class="ts-color-lbl" for="tsPick_${key}">${label}</label>
        <div class="ts-color-inputs">
          <input type="color" id="tsPick_${key}" class="ts-swatch-input" data-ts-color="${key}" value="${normalizeHex(val)}" aria-label="${label}" />
          <input type="text" id="tsHex_${key}" class="ts-hex-input" data-ts-hex="${key}" value="${normalizeHex(val)}" maxlength="7" spellcheck="false" />
        </div>
      </div>
    `;

    const host = document.getElementById('themeStudioRoot');
    const html = `
      <div class="ts-studio" id="themeStudioRoot">
        <div class="ts-header">
          <div>
            <h2>${isHi ? 'थीम और अपीयरेंस' : 'Theme'}</h2>
            <p class="subtitle">${isHi ? 'अपनी पसंद की थीम चुनें या खुद के रंग सेट करें।' : 'Pick a look, or tweak your own colours.'}</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm ts-x-btn" id="tsCloseXBtn" aria-label="Close">✕</button>
        </div>

        <div class="ts-mode-seg" role="tablist">
          <button type="button" class="ts-mode-btn ${mode === 'dark' ? 'active' : ''}" data-ts-mode="dark">☾ ${isHi ? 'डार्क' : 'Dark'}</button>
          <button type="button" class="ts-mode-btn ${mode === 'light' ? 'active' : ''}" data-ts-mode="light">☀ ${isHi ? 'लाइट' : 'Light'}</button>
        </div>

        <div class="ts-live-sample" id="tsLiveSample" style="background:${activePal.bg};border-color:${rgbaHex(activePal.text, 0.16)};">
          <div class="ts-live-sample-card" style="background:${activePal.surface};border-color:${rgbaHex(activePal.text, 0.14)};color:${activePal.text};">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="ts-sample-badge" style="background:${rgbaHex(activePal.accent, mode === 'dark' ? 0.18 : 0.12)};color:${activePal.accent};">PHYSICS · TIER 1</span>
              <span class="ts-sample-btn" style="background:${activePal.accent};color:${contrastInk(activePal.accent)};">Start Sprint →</span>
            </div>
            <div class="ts-sample-title">Electrostatics &amp; Gauss's Law</div>
            <div class="ts-sample-sub" style="color:${mixHex(activePal.text, activePal.surface, mode === 'dark' ? 0.38 : 0.44)};">Φ = q_in / ε₀ · Live preview of your active surface, ink &amp; accent</div>
          </div>
        </div>

        <div class="ts-grid">
          ${presets.map(p => cardMarkup(p, !isCustom && (cfg.presetId === p.id || (!presets.some(x => x.id === cfg.presetId) && p.id === presets[0].id)))).join('')}
          ${customPreview}
        </div>

        <div class="ts-custom-section">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2px;flex-wrap:wrap;">
            <div class="ts-sec-label" style="margin:0;">${isHi ? 'कस्टम रंग (लाइव प्रीव्यू)' : 'Custom Colours (Live Preview)'}</div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="btn btn-ghost btn-sm" id="tsSurpriseBtn" style="padding:2px 8px;font-size:11px;" title="Generate a harmonious high-contrast palette">✦ ${isHi ? 'नया रंग' : 'Surprise'}</button>
              ${(() => {
                const sCol = isCustom ? customObj.surface : activePal.surface;
                const tCol = isCustom ? customObj.text : activePal.text;
                const cr = contrastRatio(sCol, tCol);
                const ok = cr >= 4.5;
                return `<span class="ts-contrast-pill ${ok ? 'ok' : 'warn'}" id="tsContrastPill">${ok ? 'AA ✓' : 'Low contrast'} · ${cr.toFixed(1)}:1</span>`;
              })()}
            </div>
          </div>
          ${pickerRow('bg', isHi ? 'बैकग्राउंड' : 'Background', isCustom ? customObj.bg : activePal.bg)}
          ${pickerRow('surface', isHi ? 'कार्ड / सरफ़ेस' : 'Surface / Cards', isCustom ? customObj.surface : activePal.surface)}
          ${pickerRow('text', isHi ? 'टेक्स्ट' : 'Text', isCustom ? customObj.text : activePal.text)}
          ${pickerRow('accent', isHi ? 'एक्सेंट / बटन' : 'Accent', isCustom ? customObj.accent : activePal.accent)}
        </div>

        <div class="ts-ux-section">
          <div class="ts-ux-row">
            <span>${isHi ? 'रीडिंग फ़ॉन्ट' : 'Reading Font'}</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${(cfg.fontFamily || 'sans') === 'sans' ? 'active' : ''}" data-ts-font="sans">Sans</button>
              <button type="button" class="seg-btn ${cfg.fontFamily === 'serif' ? 'active' : ''}" data-ts-font="serif">Serif</button>
              <button type="button" class="seg-btn ${cfg.fontFamily === 'mono' ? 'active' : ''}" data-ts-font="mono">Mono</button>
            </div>
          </div>
          <div class="ts-ux-row">
            <span>${isHi ? 'फ़ॉन्ट आकार' : 'Text Size'}</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${cfg.fontScale === 'compact' ? 'active' : ''}" data-ts-scale="compact">A−</button>
              <button type="button" class="seg-btn ${(cfg.fontScale || 'default') === 'default' ? 'active' : ''}" data-ts-scale="default">A</button>
              <button type="button" class="seg-btn ${cfg.fontScale === 'large' ? 'active' : ''}" data-ts-scale="large">A+</button>
            </div>
          </div>
          <div class="ts-ux-row">
            <span>${isHi ? 'कार्ड कॉर्नर' : 'Corners'}</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${cfg.radius === 'sharp' ? 'active' : ''}" data-ts-rad="sharp">Sharp</button>
              <button type="button" class="seg-btn ${(cfg.radius || 'apple') === 'apple' ? 'active' : ''}" data-ts-rad="apple">Apple</button>
              <button type="button" class="seg-btn ${cfg.radius === 'round' ? 'active' : ''}" data-ts-rad="round">Round</button>
            </div>
          </div>
          <label class="ts-ux-row" style="cursor:pointer;">
            <span>${isHi ? 'कम एनिमेशन (तेज़ मोबाइल)' : 'Reduce Motion (Ultra-Snappy)'}</span>
            <input type="checkbox" id="tsReduceMotionChk" ${cfg.reduceMotion ? 'checked' : ''} />
          </label>
        </div>

        <div class="ts-footer">
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-ghost btn-sm" id="tsResetBtn">${isHi ? 'थीम रीसेट करें' : 'Reset'}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="tsCopyCodeBtn" title="Copy shareable palette code">${isHi ? 'कोड कॉपी' : 'Copy Code'}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="tsPasteCodeBtn" title="Import a shared palette code">${isHi ? 'पेस्ट करें' : 'Import'}</button>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="tsDoneBtn">${isHi ? 'हो गया' : 'Done'}</button>
        </div>
      </div>
    `;

    if (host) {
      host.outerHTML = html;
    } else {
      openModal(html);
    }

    const root = document.getElementById('themeStudioRoot');
    if (!root) return;

    root.querySelector('#tsCloseXBtn')?.addEventListener('click', () => closeModal());
    root.querySelector('#tsDoneBtn')?.addEventListener('click', () => closeModal());
    root.querySelector('#tsSurpriseBtn')?.addEventListener('click', () => {
      const cur = getConfig();
      const m = cur.mode === 'dark' ? 'dark' : 'light';
      const ck = m === 'dark' ? 'customDark' : 'customLight';
      onUpdate({ ...cur, presetId: 'custom', [ck]: generateHarmoniousPalette(m) });
      renderStudio();
    });

    root.querySelector('#tsResetBtn')?.addEventListener('click', () => {
      const m = getConfig().mode === 'dark' ? 'dark' : 'light';
      onUpdate({
        ...DEFAULT_THEME_CONFIG,
        mode: m,
        presetId: m === 'dark' ? 'dark-titanium' : 'light-paper'
      });
      renderStudio();
    });
    root.querySelector('#tsCopyCodeBtn')?.addEventListener('click', () => {
      const cur = getConfig();
      const pal = resolvePalette(cur);
      const code = `${cur.mode === 'dark' ? 'dark' : 'light'}|${pal.bg}|${pal.surface}|${pal.text}|${pal.accent}`;
      navigator.clipboard?.writeText(code).catch(() => {});
      const btn = root.querySelector('#tsCopyCodeBtn');
      if (btn) {
        const prev = btn.textContent;
        btn.textContent = isHi ? 'कॉपी ✓' : 'Copied ✓';
        setTimeout(() => { btn.textContent = prev; }, 1400);
      }
    });
    root.querySelector('#tsPasteCodeBtn')?.addEventListener('click', () => {
      const raw = prompt(isHi ? 'पैलेट कोड पेस्ट करें (उदा. dark|#0A1020|#131C33|#E5ECF8|#7CA8FF):' : 'Paste palette code (e.g. dark|#0A1020|#131C33|#E5ECF8|#7CA8FF):');
      if (!raw) return;
      const parts = raw.trim().split('|').map(s => s.trim());
      if (parts.length !== 5 || !['dark', 'light'].includes(parts[0].toLowerCase())) return;
      const m = parts[0].toLowerCase();
      const ck = m === 'dark' ? 'customDark' : 'customLight';
      const cur = getConfig();
      onUpdate({
        ...cur,
        mode: m,
        presetId: 'custom',
        [ck]: {
          bg: normalizeHex(parts[1], cur[ck]?.bg || '#000000'),
          surface: normalizeHex(parts[2], cur[ck]?.surface || '#141416'),
          text: normalizeHex(parts[3], cur[ck]?.text || '#F4F4F6'),
          accent: normalizeHex(parts[4], cur[ck]?.accent || '#F4F4F6')
        }
      });
      renderStudio();
    });

    root.querySelectorAll('[data-ts-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.tsMode;
        const cur = getConfig();
        const nextPreset = cur.presetId === 'custom'
          ? 'custom'
          : (THEME_PRESETS[nextMode][0].id);
        onUpdate({ ...cur, mode: nextMode, presetId: nextPreset });
        renderStudio();
      });
    });

    root.querySelectorAll('[data-ts-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.tsPreset;
        const cur = getConfig();
        const next = { ...cur, presetId: pid };
        if (pid === 'custom') {
          const basePal = resolvePalette(cur);
          const ck = cur.mode === 'dark' ? 'customDark' : 'customLight';
          if (!cur[ck]) next[ck] = { bg: basePal.bg, surface: basePal.surface, text: basePal.text, accent: basePal.accent };
        }
        onUpdate(next);
        renderStudio();
      });
    });

    const applyCustomColor = (key, hexVal, reRenderFull = false) => {
      const cur = getConfig();
      const m = cur.mode === 'dark' ? 'dark' : 'light';
      const ck = m === 'dark' ? 'customDark' : 'customLight';
      const base = cur.presetId === 'custom' ? (cur[ck] || resolvePalette(cur)) : resolvePalette(cur);
      const nextCustom = {
        bg: base.bg, surface: base.surface, text: base.text, accent: base.accent,
        [key]: normalizeHex(hexVal, base[key])
      };
      onUpdate({ ...cur, presetId: 'custom', [ck]: nextCustom });
      const crEl = root.querySelector('#tsContrastPill');
      if (crEl) {
        const cr = contrastRatio(nextCustom.surface, nextCustom.text);
        const ok = cr >= 4.5;
        crEl.className = `ts-contrast-pill ${ok ? 'ok' : 'warn'}`;
        crEl.textContent = `${ok ? 'AA ✓' : 'Low contrast'} · ${cr.toFixed(1)}:1`;
      }
      const smp = root.querySelector('#tsLiveSample');
      if (smp) {
        smp.style.background = nextCustom.bg;
        smp.style.borderColor = rgbaHex(nextCustom.text, 0.16);
        const sc = smp.querySelector('.ts-live-sample-card');
        if (sc) {
          sc.style.background = nextCustom.surface;
          sc.style.borderColor = rgbaHex(nextCustom.text, 0.14);
          sc.style.color = nextCustom.text;
        }
        const sb = smp.querySelector('.ts-sample-badge');
        if (sb) {
          sb.style.background = rgbaHex(nextCustom.accent, m === 'dark' ? 0.18 : 0.12);
          sb.style.color = nextCustom.accent;
        }
        const sbtn = smp.querySelector('.ts-sample-btn');
        if (sbtn) {
          sbtn.style.background = nextCustom.accent;
          sbtn.style.color = contrastInk(nextCustom.accent);
        }
        const ssub = smp.querySelector('.ts-sample-sub');
        if (ssub) ssub.style.color = mixHex(nextCustom.text, nextCustom.surface, m === 'dark' ? 0.38 : 0.44);
      }
      if (reRenderFull) renderStudio();
    };

    root.querySelectorAll('[data-ts-color]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.tsColor;
        const hexEl = root.querySelector(`#tsHex_${k}`);
        if (hexEl) hexEl.value = inp.value.toUpperCase();
        applyCustomColor(k, inp.value, false);
      });
      inp.addEventListener('change', () => renderStudio());
    });

    root.querySelectorAll('[data-ts-hex]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.tsHex;
        const v = inp.value.trim();
        if (/^#?[0-9a-fA-F]{6}$/.test(v)) {
          const norm = normalizeHex(v);
          const pick = root.querySelector(`#tsPick_${k}`);
          if (pick) pick.value = norm;
          applyCustomColor(k, norm, false);
        }
      });
      inp.addEventListener('blur', () => renderStudio());
    });

    root.querySelectorAll('[data-ts-font]').forEach(btn => {
      btn.addEventListener('click', () => {
        onUpdate({ ...getConfig(), fontFamily: btn.dataset.tsFont });
        renderStudio();
      });
    });

    root.querySelectorAll('[data-ts-scale]').forEach(btn => {
      btn.addEventListener('click', () => {
        onUpdate({ ...getConfig(), fontScale: btn.dataset.tsScale });
        renderStudio();
      });
    });

    root.querySelectorAll('[data-ts-rad]').forEach(btn => {
      btn.addEventListener('click', () => {
        onUpdate({ ...getConfig(), radius: btn.dataset.tsRad });
        renderStudio();
      });
    });

    root.querySelector('#tsReduceMotionChk')?.addEventListener('change', (e) => {
      onUpdate({ ...getConfig(), reduceMotion: !!e.target.checked });
    });
  };

  renderStudio();
}
