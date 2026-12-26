/* Leaflet maps: the overview map (all cities) and the per-day movement maps. */
(function () {
  const { t, esc, markerSVG, TYPES } = window.U;
  const P = window.PLACES;
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/';
  const ROUTE_STYLE = {
    metro: { color: '#c49a00', weight: 4 },
    walk:  { color: '#151515', weight: 3, dashArray: '1 7', lineCap: 'round' },
    bus:   { color: '#2344ba', weight: 3, dashArray: '8 6' },
    train: { color: '#dc2520', weight: 4 },
    car:   { color: '#151515', weight: 3, opacity: .7 },
    link:  { color: '#8a8880', weight: 2, dashArray: '2 6' },
  };
  const ok = () => !!window.L;

  function tiles(map) {
    L.tileLayer(ESRI + 'World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16, attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
    }).addTo(map);
    // labels layer, darkened in CSS (.tiles-ref) so place names stay readable
    L.tileLayer(ESRI + 'World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', { maxZoom: 16, className: 'tiles-ref', pane: 'overlayPane' }).addTo(map);
  }
  function icon(type, label, size) {
    size = size || (type === 'transit' ? 20 : label != null ? 28 : 26);
    return L.divIcon({ className: 'mk', html: markerSVG(type, label, size), iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2] });
  }
  const gLink = k => `<a href="${esc(window.U.gmSearch(P[k].q))}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>`;

  /* ---------------- legend ---------------- */
  function legend(el) {
    el.innerHTML = Object.keys(TYPES).map(k => `<li>${markerSVG(k, null, 20)}${t(TYPES[k])}</li>`).join('') +
      `<li><i class="lg-line lg-walk"></i>${t({ zh: '步行', en: 'Walk' })}</li>` +
      `<li><i class="lg-line lg-bus"></i>${t({ zh: '公車', en: 'Bus' })}</li>` +
      `<li><i class="lg-line lg-train"></i>${t({ zh: '火車', en: 'Train' })}</li>`;
  }

  /* ---------------- overview ---------------- */
  let overview = null;
  function initOverview(el, tabsEl, markers, cities, onDay) {
    const views = [{ id: 'all', label: { zh: '全程', en: 'Whole trip' } }].concat(cities.map(c => ({ id: c.id, label: c.name })));
    tabsEl.innerHTML = views.map((v, i) => `<button type="button" data-view="${v.id}" aria-pressed="${i === 0}">${t(v.label)}</button>`).join('');
    if (!ok()) { el.textContent = 'Map could not load.'; return; }
    const map = L.map(el, { scrollWheelZoom: false });
    tiles(map);
    markers.forEach(m => {
      const days = m.days.map(n => `<a href="#day-${n}" data-goto-day="${n}">Day ${n}</a>`).join('');
      L.marker(P[m.key].ll, { icon: icon(m.type), title: P[m.key].name, zIndexOffset: m.type === 'stay' ? 1000 : m.type === 'transit' ? -500 : 0 })
        .bindPopup(`<div class="pop"><b>${esc(P[m.key].name)}</b>${days ? `<div class="pd">${days}</div>` : ''}${gLink(m.key)}</div>`).addTo(map);
    });
    // dotted route between the four city bases + city flags
    const pts = cities.map(c => P[c.stay].ll);
    L.polyline(pts, { color: '#dc2520', weight: 4, dashArray: '2 9', lineCap: 'round', interactive: false }).addTo(map);
    const flagColor = ['#dc2520', '#f1ca28', '#2344ba', '#151515'];
    cities.forEach((c, i) => L.marker(P[c.stay].ll, {
      interactive: false, zIndexOffset: 2000,
      icon: L.divIcon({ className: '', iconSize: [0, 0], html: `<span class="city-flag" style="background:${flagColor[i]};${i === 1 ? 'color:#151515' : ''}">${esc(c.en)}</span>` })
    }).addTo(map));
    map.on('popupopen', e => e.popup.getElement().querySelectorAll('[data-goto-day]').forEach(a => a.addEventListener('click', () => onDay && onDay(+a.dataset.gotoDay))));
    overview = { map, markers, cities };
    tabsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) view(b.dataset.view, tabsEl); });
    view('all', tabsEl);
  }
  function view(id, tabsEl) {
    tabsEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === id));
    if (!overview) return;
    const { map, markers, cities } = overview;
    const lls = id === 'all' ? cities.map(c => P[c.stay].ll) : markers.filter(m => P[m.key].city === id && m.type !== 'transit').map(m => P[m.key].ll);
    map.fitBounds(L.latLngBounds(lls).pad(id === 'all' ? .15 : .08));
  }

  /* ---------------- day maps ---------------- */
  /** info = { stops:[{num,key,type}], segments:[{from:ll,to:ll,mode}], hubs:[key], homes:[key] } */
  function buildDay(box, info, onStop) {
    if (!ok()) { box.textContent = 'Map could not load.'; return null; }
    const map = L.map(box, { scrollWheelZoom: false });
    tiles(map);
    const all = [];
    info.segments.forEach(s => { L.polyline([s.from, s.to], ROUTE_STYLE[s.mode] || ROUTE_STYLE.link).addTo(map); all.push(s.from, s.to); });
    info.hubs.forEach(k => { L.marker(P[k].ll, { icon: icon('transit'), title: P[k].name, zIndexOffset: -200 }).bindPopup(`<div class="pop"><b>${esc(P[k].name)}</b>${gLink(k)}</div>`).addTo(map); all.push(P[k].ll); });
    (info.homes || []).forEach(k => { L.marker(P[k].ll, { icon: icon('stay', null, 24), title: P[k].name, zIndexOffset: 300 }).bindPopup(`<div class="pop"><b>${esc(P[k].name)}</b>${gLink(k)}</div>`).addTo(map); all.push(P[k].ll); });
    const byNum = {};
    info.stops.forEach(s => {
      const mk = L.marker(P[s.key].ll, { icon: icon(s.type, s.num), title: P[s.key].name, zIndexOffset: 500 })
        .bindPopup(`<div class="pop"><b>${s.num}. ${esc(P[s.key].name)}</b>${gLink(s.key)}</div>`).addTo(map);
      mk.on('click', () => onStop && onStop(s.num));
      byNum[s.num] = mk; all.push(P[s.key].ll);
    });
    if (all.length > 1) map.fitBounds(L.latLngBounds(all).pad(.12), { maxZoom: 15 });
    else if (all.length) map.setView(all[0], 15);
    return {
      map,
      focus(num) { const mk = byNum[num]; if (!mk) return; map.setView(mk.getLatLng(), Math.max(map.getZoom() || 0, 14), { animate: true }); mk.openPopup(); },
      hot(num, on) { const el = byNum[num] && byNum[num].getElement(); if (el) el.classList.toggle('hot', on); },
      resize() { map.invalidateSize(); },
    };
  }

  window.Maps = { legend, initOverview, buildDay };
})();
