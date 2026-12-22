/* Shared helpers: escaping, bilingual text, links, illustrations and map-marker shapes. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /** Bilingual text -> HTML. Accepts "same in both" strings or {zh, en}. */
  const t = v => {
    if (v == null) return '';
    if (typeof v === 'string') return esc(v);
    if (v.zh === v.en) return esc(v.zh);
    return `<span class="zh">${esc(v.zh)}</span><span class="en">${esc(v.en)}</span>`;
  };
  /** Plain text of both languages (for search). */
  const plain = v => v == null ? '' : typeof v === 'string' ? v : `${v.zh} ${v.en}`;

  const TYPES = {
    art:     { zh: '藝術', en: 'Art', color: '#2344ba', shape: 'circle' },
    history: { zh: '歷史', en: 'History', color: '#dc2520', shape: 'diamond' },
    maps:    { zh: '地圖建築', en: 'Maps & architecture', color: '#0b7a75', shape: 'hexagon' },
    stage:   { zh: '演出', en: 'Stage', color: '#f1ca28', shape: 'star', ink: true },
    food:    { zh: '美食', en: 'Food', color: '#e08a1e', shape: 'square' },
    stay:    { zh: '住宿', en: 'Stay', color: '#151515', shape: 'house' },
    transit: { zh: '交通', en: 'Transit', color: '#8a8880', shape: 'roundsq' },
  };
  // Original illustration colours
  const ART_COLOR = { art: '#2148c0', history: '#d52520', maps: '#2148c0', stage: '#d52520', food: '#eabf13', transit: '#161616', stay: '#2148c0' };

  /** Original-style illustration (used when there is no photo). */
  function illustration(type, glyph, label) {
    const c = ART_COLOR[type] || '#161616';
    const g = (window.ART_GLYPHS || {})[glyph] || (window.ART_GLYPHS || {}).art || '';
    const gc = type === 'food' ? '#151515' : c;
    return `<svg viewBox="0 0 256 192" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="256" height="192" fill="#f4f2ea"/>` +
      `<rect width="64" height="192" fill="${c}" opacity=".12"/><rect x="200" width="56" height="192" fill="${c}"/>` +
      `<path d="M0 173H256" stroke="#111"/><g color="${gc}" transform="translate(8 4) scale(.95)">${g}</g>` +
      (label ? `<text x="10" y="186" fill="#151515" font-family="Arial, sans-serif" font-size="9" font-weight="700" letter-spacing="1.4">${esc(label)}</text>` : '') + `</svg>`;
  }

  /* ---- map marker shapes (28x28 viewBox) ---- */
  const SHAPES = {
    circle: '<circle cx="14" cy="14" r="11"/>',
    diamond: '<path d="M14 1.5 26.5 14 14 26.5 1.5 14Z"/>',
    hexagon: '<path d="M14 2 24.4 8v12L14 26 3.6 20V8Z"/>',
    star: '<path d="M14 1.5l3.6 7.6 8.3 1-6.1 5.8 1.6 8.2L14 20l-7.4 4.1 1.6-8.2-6.1-5.8 8.3-1z"/>',
    square: '<rect x="3.5" y="3.5" width="21" height="21"/>',
    house: '<path d="M14 2.5 26 12.5V26H2V12.5Z"/>',
    roundsq: '<rect x="5" y="5" width="18" height="18" rx="5"/>',
  };
  // tiny white glyphs drawn inside shapes (overview map / legend)
  const GLYPHS = {
    art: '<path d="M8.5 10h11v8h-11z M8.5 18l3.5-4 2.5 2.5 2-1.8 3 3.3" fill="none" stroke-width="1.6"/>',
    history: '<path d="M9 11h10M9.5 18.5h9M11 12v5.5M14 12v5.5M17 12v5.5M8.5 10.5 14 8l5.5 2.5" fill="none" stroke-width="1.6"/>',
    maps: '<circle cx="14" cy="14" r="5.5" fill="none" stroke-width="1.6"/><path d="M8.5 14h11M14 8.5c-2.5 3-2.5 8 0 11M14 8.5c2.5 3 2.5 8 0 11" fill="none" stroke-width="1.3"/>',
    stage: '',
    food: '<path d="M10.5 8v12M9 8v4a1.5 1.5 0 0 0 3 0V8M17.5 20V8c-1.8.8-2.5 3-2.5 6h2.5" fill="none" stroke-width="1.5"/>',
    stay: '<path d="M9 21v-5h10v5M9 18h10M10 16v-2h3v2" fill="none" stroke-width="1.5"/>',
    transit: '<path d="M10.5 9.5h7v7h-7zM10.5 13h7M11.5 18.5l-1 1.5M16.5 18.5l1 1.5" fill="none" stroke-width="1.4"/>',
  };
  /** Marker SVG: shape by type; inside either a number label or the type glyph. */
  function markerSVG(type, label, size) {
    const m = TYPES[type] || TYPES.transit;
    size = size || 26;
    const fg = m.ink ? '#151515' : '#fff';
    const inner = label != null
      ? `<text x="14" y="${m.shape === 'house' ? 20.5 : m.shape === 'star' ? 18.2 : 18.3}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${String(label).length > 1 ? 10 : 11.5}" font-weight="700" fill="${fg}">${esc(label)}</text>`
      : `<g stroke="${fg}" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[type] || ''}</g>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" aria-hidden="true"><g fill="${m.color}" stroke="${type === 'stay' ? '#fff' : '#151515'}" stroke-width="1.6">${SHAPES[m.shape]}</g>${inner}</svg>`;
  }

  const gmSearch = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  const gmDir = (a, b, mode) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(a) + '&destination=' + encodeURIComponent(b) + '&travelmode=' + (mode || 'transit');
  const PIN = '<svg class="ico" viewBox="0 0 12 16" aria-hidden="true"><path d="M6 0a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6zm0 8.2A2.2 2.2 0 1 1 6 3.8a2.2 2.2 0 0 1 0 4.4z" fill="currentColor"/></svg>';
  const ext = (url, inner, cls) => `<a class="${cls || 'link'}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${inner} <span aria-hidden="true">↗</span></a>`;

  window.U = { esc, t, plain, TYPES, illustration, markerSVG, gmSearch, gmDir, PIN, ext };
})();
