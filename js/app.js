/* East Coast Winter Journey — renders the page from data/trip.js + data/places.js. */
(function () {
  const { esc, t, plain, TYPES, illustration, markerSVG, gmSearch, gmDir, PIN, ext } = window.U;
  const TRIP = window.TRIP, P = window.PLACES;
  // "publicOnly" items stand in for hidden ones on the public site; never shown here
  TRIP.days.forEach(d => { d.items = d.items.filter(it => !it.publicOnly); });
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const isEn = () => document.documentElement.classList.contains('is-en');
  const CITY = Object.fromEntries(TRIP.cities.map(c => [c.id, c]));
  const TAGS = { booked: { zh: '已訂', en: 'Booked' }, optional: { zh: '選配', en: 'Optional' }, option1: { zh: '候選一', en: 'Option 1' }, option2: { zh: '候選二', en: 'Option 2' } };
  const credits = new Map();
  const credit = ph => { if (ph && ph.page) credits.set(ph.page, ph); return ph; };
  const pad = n => String(n).padStart(2, '0');
  const cityOfDay = d => (d.stay && P[d.stay].city) || d.cities[d.cities.length - 1];

  /* ---------- small renderers ---------- */
  const mapLink = (k, label) => P[k] && P[k].q ? ext(gmSearch(P[k].q), PIN + esc(label || P[k].name), 'link maplink') : '';
  const tagsHtml = tags => (tags || []).map(k => `<span class="tag tag-${k}">${t(TAGS[k])}</span>`).join('');
  function photo(ph, alt, note, fallbackSvg, cls) {
    if (!ph) return `<figure class="${cls || 'thumb'}">${fallbackSvg}</figure>`;
    credit(ph);
    return `<figure class="${cls || 'thumb'}"><img src="${esc(ph.src)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.innerHTML=this.parentNode.querySelector('template').innerHTML">` +
      `<template>${fallbackSvg}</template>${note ? `<span class="ph-note">${t(note)}</span>` : ''}` +
      `<a class="ph-credit" href="${esc(ph.page)}" target="_blank" rel="noopener noreferrer" title="${esc(ph.by)} · ${esc(ph.lic)}">©</a></figure>`;
  }

  /* ---------- per-day stops & movement ---------- */
  function dayInfo(day, prevStay) {
    const stops = [], byKey = {}, segments = [], hubs = new Set();
    const ll = k => k && P[k] && P[k].ll;
    const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1];
    let cur = ll(prevStay) || null;
    day.items.forEach(it => {
      if (it.type === 'transit') {
        const a = ll(it.from), b = ll(it.to);
        if (it.mode === 'flight') { cur = b || cur; return; }
        if (cur && a && !same(cur, a)) segments.push({ from: cur, to: a, mode: 'link' });
        if (a && b) segments.push({ from: a, to: b, mode: it.mode });
        [it.from, it.to].forEach(k => { if (ll(k) && P[k].city !== 'mw') hubs.add(k); });
        cur = b || cur;
        return;
      }
      const key = (it.places || []).find(k => ll(k));
      if (!key) return;
      if (!byKey[key]) { byKey[key] = stops.length + 1; stops.push({ num: byKey[key], key, type: it.type }); }
      it._stop = byKey[key];
      if (cur && !same(cur, ll(key))) segments.push({ from: cur, to: ll(key), mode: 'link' });
      cur = ll(key);
    });
    const homes = [prevStay, day.stay].filter((k, i, arr) => ll(k) && arr.indexOf(k) === i && !byKey[k]);
    stops.forEach(s => hubs.delete(s.key)); homes.forEach(k => hubs.delete(k));
    return { stops, segments, hubs: [...hubs], homes };
  }

  /* ---------- hero, stats ---------- */
  const STOPS = TRIP.days.reduce((n, d) => n + d.items.filter(i => i.type !== 'transit' && i.type !== 'private').length, 0);
  const SHOWS = TRIP.days.reduce((n, d) => n + d.items.filter(i => i.type === 'stage').length, 0);
  $('#hero-grid').innerHTML = TRIP.cities.map(c => (credit(c.photo),
    `<a class="hero-city" href="#city-${c.id}"><img src="${esc(c.photo.src)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()"><span>${esc(c.en)}<small>${esc(c.dates)}</small></span></a>`)).join('');
  $('#stats').innerHTML =
    `<a href="#itinerary"><b>${TRIP.days.length}</b>${t({ zh: '天', en: 'Days' })}</a>` +
    `<a href="#route"><b>${pad(TRIP.cities.length)}</b>${t({ zh: '城市', en: 'Cities' })}</a>` +
    `<a href="#itinerary"><b>${STOPS}</b>${t({ zh: '個行程點', en: 'Stops' })}</a>` +
    `<a href="#itinerary" data-filter-type="stage"><b>${SHOWS}</b>${t({ zh: '場候選演出 →', en: 'Candidate shows →' })}</a>`;

  /* ---------- city cards & intercity legs ---------- */
  $('#citygrid').innerHTML = TRIP.cities.map((c, i) => {
    const firstDay = TRIP.days.find(d => cityOfDay(d) === c.id);
    const s = P[c.stay];
    return `<article class="citycard" id="city-${c.id}">` +
      photo(c.photo, c.en, null, illustration('stay', 'stay'), 'thumb city') +
      `<span class="num">${pad(i + 1)} / ${esc(c.dates)} · ${t({ zh: c.nights + ' 夜', en: c.nights + ' nights' })}</span>` +
      `<h3>${t(c.name)}</h3><p class="theme">${t(c.theme)}</p>` +
      `<dl><dt>${t({ zh: '住宿', en: 'Stay' })} ${tagsHtml(['booked'])}</dt><dd><b>${esc(s.name)}</b><br>${mapLink(c.stay, s.addr)} ${c.site ? ext(c.site, t({ zh: '官網', en: 'Website' })) : ''}</dd>` +
      `<dt>${t({ zh: '市內交通', en: 'Local transit' })}</dt><dd><b>${esc(c.transit.name)}</b> · ${t(c.transit.fare)}<br><small>${t(c.transit.note)}</small><br>` +
      `<span class="links">${ext(c.transit.url, t({ zh: '官網／路線', en: 'Routes' }))}${(c.links || []).map(l => ext(l.url, t(l.label))).join('')}</span></dd></dl>` +
      `<a class="more" href="#day-${firstDay.n}" data-city-pick="${c.id}">${t({ zh: '看這座城市的行程', en: "See this city's days" })} ↓</a></article>`;
  }).join('');
  const legs = [];
  TRIP.days.forEach(d => d.items.forEach(it => { if (it.mode === 'train' || it.mode === 'flight') legs.push({ d, it }); }));
  $('#legs').innerHTML = `<li class="lh">${t({ zh: `城際移動 · ${legs.length} 段皆已訂`, en: `Intercity · all ${legs.length} legs booked` })}</li>` +
    legs.map(({ d, it }) => `<li>${markerSVG('transit', null, 22)}<span class="ld">${t(d.label)}</span><span class="lt">${t(it.time)}</span><a href="#day-${d.n}"><b>${t(it.title)}</b></a></li>`).join('');

  /* ---------- overview map ---------- */
  const overviewMarkers = {};
  TRIP.days.forEach(d => d.items.forEach(it => {
    const keys = it.type === 'transit' ? [it.from, it.to] : (it.places || []);
    keys.forEach(k => {
      if (!P[k] || !P[k].ll || P[k].city === 'mw') return;
      const m = overviewMarkers[k] || (overviewMarkers[k] = { key: k, type: it.type, days: [] });
      if (m.type === 'transit' && it.type !== 'transit') m.type = it.type;
      if (it.type !== 'transit' && !m.days.includes(d.n)) m.days.push(d.n);
    });
  }));
  Maps.legend($('#legend'));
  Maps.initOverview($('#map'), $('#maptabs'), Object.values(overviewMarkers), TRIP.cities, n => goToDay(n));

  /* ---------- days ---------- */
  const INFO = {};
  function itemHtml(day, it, i) {
    if (it.type === 'private')  // placeholder for plans kept off the public site
      return `<article class="activity private" data-type="private" data-search="${esc(plain(it.title))}">` +
        `<div class="time"><span>${t(it.time)}</span></div><div><h3>${t(it.title)}</h3>${it.desc ? `<p>${t(it.desc)}</p>` : ''}</div></article>`;
    const type = TYPES[it.type];
    const label = `${type.en.toUpperCase().split(' ')[0]} / ${pad(day.n)}.${pad(i + 1)}`;
    const art = illustration(it.type, it.art, label);
    const search = esc([plain(it.title), plain(it.desc), plain(it.price), plain(it.bike), type.zh, type.en].join(' '));
    if (it.type === 'transit') {
      const inter = it.mode === 'train' || it.mode === 'flight';
      const maps = !it.from ? '' : inter ? mapLink(it.from) + mapLink(it.to)
        : ext(gmDir(P[it.from].q, P[it.to].q, it.mode === 'walk' ? 'walking' : it.mode === 'car' ? 'driving' : 'transit'), PIN + t({ zh: 'Google Maps 路線', en: 'Google Maps directions' }), 'link maplink');
      return `<article class="activity transit" data-type="transit" data-search="${search}">` +
        `<div class="time"><span>${t(it.time)}</span></div><figure class="thumb">${art}</figure>` +
        `<div><h3>${t(it.title)} ${tagsHtml(it.tags)}</h3><p>${t(it.desc)}</p>${it.bike ? `<p class="alt-bike"><b>${t({ zh: '單車替代', en: 'By bike' })}</b> ${it.bikeFrom ? t({ zh: `借車站：${it.bikeFrom}。`, en: `Pick up at ${it.bikeFrom}. ` }) : ''}${t(it.bike)}</p>` : ''}${it.price ? `<div class="price">${t(it.price)}</div>` : ''}` +
        `<div class="links">${maps}${it.bike && it.from ? ext(gmDir(P[it.from].q, P[it.to].q, 'bicycling'), PIN + t({ zh: '單車路線', en: 'Bike route' }), 'link maplink') : ''}${(it.links || []).map(l => ext(l.url, t(l.label))).join('')}</div></div></article>`;
    }
    const places = it.places || [];
    let ph = null, note = null;
    for (const k of places) {
      const p = P[k]; if (!p.photo) continue;
      if (it.type === 'food' && p.kind !== 'dish') continue;
      ph = p.photo; note = p.kind === 'dish' ? { zh: '菜色示意', en: 'Dish, illustrative' } : p.kind === 'area' ? { zh: '周邊街區', en: 'Neighbourhood' } : null; break;
    }
    if (!ph && it.type === 'food') {
      const venue = places.map(k => P[k]).find(p => p && p.photo);
      if (venue) {
        ph = venue.photo;
        note = venue.kind === 'area' ? { zh: '用餐周邊街區', en: 'Dining neighbourhood' } : { zh: '用餐所在場館', en: 'Dining venue' };
      }
    }
    const stop = it._stop ? `<button type="button" class="stop" data-stop="${it._stop}" aria-label="Map ${it._stop}">${markerSVG(it.type, it._stop, 24)}</button>` : '';
    return `<article class="activity t-${it.type}" data-type="${it.type}" data-search="${search}"${it._stop ? ` data-stop="${it._stop}"` : ''}>` +
      `<div class="time"><span>${t(it.time)}</span><small>${t(type)}</small>${stop}</div>` +
      photo(ph, plain(it.title), note, art) +
      `<div><h3>${t(it.title)} ${tagsHtml(it.tags)}</h3><p>${t(it.desc)}</p>${it.price ? `<div class="price">${t(it.price)}</div>` : ''}` +
      `<div class="links">${places.map(k => mapLink(k)).join('')}${(it.links || []).map(l => ext(l.url, t(l.label))).join('')}</div></div></article>`;
  }
  function guideHtml(day) {
    if (!day.guide) return '';
    const li = day.guide.map(g => {
      const img = g.img ? (credit(g.img), photo(g.img, plain(g.title), g.imgNote, illustration('art', 'art'), 'g-img')) : `<figure class="g-img">${illustration('art', 'art')}</figure>`;
      const wiki = (g.zhWiki ? `<a class="link zh" href="${esc(g.zhWiki)}" target="_blank" rel="noopener noreferrer">維基百科 ↗</a>` : '') +
        (g.wiki ? ext(g.wiki, 'Wikipedia') : '');
      return `<li>${img}<div><h4>${g.star ? '<b class="st">★</b> ' : ''}${t(g.title)}</h4>` +
        (g.where ? `<p class="loc">${t(g.where)}</p>` : '') + `<p>${t(g.note)}</p>${wiki ? `<div class="links">${wiki}</div>` : ''}</div></li>`;
    }).join('');
    return `<details class="guide"><summary>${t({ zh: '館藏攻略', en: 'Collection guide' })} <span class="cnt">${t({ zh: `${day.guide.length} 組作品 · ★ 優先推薦`, en: `${day.guide.length} works · ★ top picks` })}</span></summary><ul>${li}</ul></details>`;
  }
  $('#days').innerHTML = TRIP.days.map((d, idx) => {
    const info = INFO[d.n] = dayInfo(d, idx ? TRIP.days[idx - 1].stay : null);
    const cityLbl = d.cities.map(c => CITY[c].name);
    const stay = d.stay ? `<p class="stay-line"><b>${t({ zh: '宿', en: 'Stay' })}</b> ${mapLink(d.stay)}</p>` : `<p class="stay-line"><b>${t({ zh: '返程', en: 'Home' })}</b> ${t(TRIP.homeLabel || { zh: '搭機返程', en: 'Flying home' })}</p>`;
    const hasMap = info.stops.length || info.segments.length;
    return `<section class="day" id="day-${d.n}" data-n="${d.n}" data-city="${d.cities.join(' ')}">` +
      `<header class="day-head"><div class="day-no">${pad(d.n)}</div><div><p class="eyebrow">${t(d.label)} / ${cityLbl.map(t).join(' → ')}</p><h2>${t(d.title)}</h2>${stay}${d.weather ? `<p class="stay-line"><b>${t({ zh: '天氣', en: 'Weather' })}</b> ${t(d.weather)}</p>` : ''}</div>` +
      (hasMap ? `<button class="daymap-btn" type="button" aria-expanded="false">${t({ zh: '當日移動地圖', en: 'Day route map' })}</button>` : '') + `</header>` +
      `<div class="day-body"><div class="day-list">${d.items.map((it, i) => itemHtml(d, it, i)).join('')}${guideHtml(d)}</div>` +
      `<aside class="day-map"><div class="mapbox"></div><p class="hint">${t({ zh: '點行程或編號可在地圖上定位；點地圖標記可跳到對應行程。', en: 'Tap an item or its number to find it on the map; tap a marker to jump to the item.' })}</p></aside></div></section>`;
  }).join('');
  $('#credits').innerHTML = [...credits.values()].map(c => `<li>${ext(c.page, esc(c.by || 'unknown') + ' · ' + esc(c.lic), 'creditlink')}</li>`).join('');

  /* ---------- day map interaction ---------- */
  const CTRL = {};
  function openDayMap(sec, open) {
    const n = +sec.dataset.n, btn = $('.daymap-btn', sec);
    if (!btn) return null;
    open = open ?? !sec.classList.contains('map-open');
    sec.classList.toggle('map-open', open);
    btn.setAttribute('aria-expanded', open);
    if (open) {
      if (!CTRL[n]) CTRL[n] = Maps.buildDay($('.mapbox', sec), INFO[n], num => flashStop(sec, num));
      else CTRL[n] && CTRL[n].resize();
    }
    return CTRL[n];
  }
  function flashStop(sec, num) {
    const row = $(`.activity[data-stop="${num}"]`, sec);
    if (!row) return;
    row.scrollIntoView({ behavior: 'smooth', block: 'center' });
    row.classList.add('flash'); setTimeout(() => row.classList.remove('flash'), 1400);
  }
  $('#days').addEventListener('click', e => {
    const sec = e.target.closest('.day'); if (!sec) return;
    if (e.target.closest('.daymap-btn')) { openDayMap(sec); return; }
    const stopBtn = e.target.closest('.stop');
    if (stopBtn) { const c = openDayMap(sec, true); c && setTimeout(() => c.focus(+stopBtn.dataset.stop), 60); return; }
    const row = e.target.closest('.activity[data-stop]');
    if (row && sec.classList.contains('map-open') && !e.target.closest('a')) { const c = CTRL[sec.dataset.n]; c && c.focus(+row.dataset.stop); }
  });
  ['mouseover', 'mouseout'].forEach(ev => $('#days').addEventListener(ev, e => {
    const row = e.target.closest('.activity[data-stop]'); if (!row || row.contains(e.relatedTarget)) return;
    const sec = row.closest('.day'); const c = CTRL[sec.dataset.n];
    if (c && sec.classList.contains('map-open')) c.hot(+row.dataset.stop, ev === 'mouseover');
  }));

  /* ---------- filters ---------- */
  const fCity = $('#f-city'), fType = $('#f-type'), fSearch = $('#f-search');
  fCity.innerHTML = `<option value="all">全部城市 · All</option>` + TRIP.cities.map(c => `<option value="${c.id}">${esc(c.name.zh)} · ${esc(c.en)}</option>`).join('');
  fType.innerHTML = `<option value="all">全部類型 · All</option>` + Object.entries(TYPES).map(([k, v]) => `<option value="${k}">${esc(v.zh)} · ${esc(v.en)}</option>`).join('');
  function filter() {
    const city = fCity.value, type = fType.value, q = fSearch.value.toLowerCase().trim();
    let count = 0, days = 0;
    $$('.day').forEach(sec => {
      const inCity = city === 'all' || sec.dataset.city.split(' ').includes(city);
      const dayText = $('.day-head', sec).textContent.toLowerCase();
      let n = 0;
      $$('.activity', sec).forEach(a => {
        const show = inCity && (type === 'all' || a.dataset.type === type) && (!q || (a.dataset.search + ' ' + dayText).toLowerCase().includes(q));
        a.hidden = !show; if (show) n++;
      });
      count += n; sec.hidden = !n; if (n) days++;
      const g = $('.guide', sec); if (g) g.hidden = !n || !['all', 'art', 'history', 'maps'].includes(type);
      const o = $(`.outline a[href="#day-${sec.dataset.n}"]`); if (o) o.classList.toggle('dim', !n);
    });
    $('#result').innerHTML = t({ zh: `顯示 ${days} 天 · ${count} 項`, en: `Showing ${days} days · ${count} items` });
    // one-line summary for the collapsed (mobile) filter bar
    const pick = [city !== 'all' && TRIP.cities.find(c => c.id === city), type !== 'all' && TYPES[type]].filter(Boolean)
      .map(x => ({ zh: x.zh || x.name.zh, en: x.en }));
    if (q) pick.push({ zh: `“${fSearch.value.trim()}”`, en: `“${fSearch.value.trim()}”` });
    $('#f-sum').innerHTML = t({ zh: (pick.length ? pick.map(p => p.zh).join(' · ') : '全部') + ` · ${count} 項`,
      en: (pick.length ? pick.map(p => p.en).join(' · ') : 'All') + ` · ${count} items` });
    $('#f-toggle').classList.toggle('active', pick.length > 0);
    $('#empty').hidden = count !== 0;
  }
  function setFilter(city, type) { fCity.value = city || 'all'; fType.value = type || 'all'; fSearch.value = ''; filter(); }
  [fCity, fType, fSearch].forEach(el => el.addEventListener('input', filter));
  $('#f-reset').addEventListener('click', () => setFilter());
  $('#f-toggle').addEventListener('click', () => {
    const open = $('#filters').classList.toggle('open');
    $('#f-toggle').setAttribute('aria-expanded', open);
    document.documentElement.classList.toggle('filters-open', open);
  });
  // Links that set a filter before the browser follows the #anchor
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-filter-type],[data-city-pick]');
    if (!a) return;
    setFilter(a.dataset.cityPick, a.dataset.filterType);
  });
  function goToDay(n) {
    const sec = $('#day-' + n);
    if (sec && sec.hidden) setFilter();
    sec && sec.scrollIntoView({ behavior: 'smooth' });
  }

  /* ---------- outline (floating table of contents) ---------- */
  const groups = TRIP.cities.map(c => ({ c, days: TRIP.days.filter(d => cityOfDay(d) === c.id) }));
  $('#outline').innerHTML = `<h2>${t({ zh: '目錄', en: 'Outline' })}</h2><nav><ul>` +
    `<li><a class="o-city" href="#route">${t({ zh: '路線地圖', en: 'Route map' })}</a>` +
    `<div class="o-quick"><a href="#itinerary" data-filter-type="stage">${t({ zh: `演出 ${SHOWS}`, en: `Shows ${SHOWS}` })}</a><a href="#itinerary" data-filter-type="art">${t({ zh: '藝術', en: 'Art' })}</a><a href="#itinerary" data-filter-type="all">${t({ zh: '全部', en: 'All' })}</a></div></li>` +
    groups.map(({ c, days }) => `<li><a class="o-city" href="#day-${days[0].n}">${t(c.name)}</a><ul>` +
      days.map(d => `<li><a class="o-day" href="#day-${d.n}"><b>${pad(d.n)}</b>${t(d.label)}<br>${t(d.title)}</a></li>`).join('') + `</ul></li>`).join('') +
    `</ul></nav>`;
  const outline = $('#outline'), toggle = $('#outline-toggle');
  toggle.addEventListener('click', () => { const o = !outline.classList.contains('open'); outline.classList.toggle('open', o); toggle.setAttribute('aria-expanded', o); });
  outline.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#day-"]');
    if (a) { const sec = $(a.getAttribute('href')); if (sec && sec.hidden) setFilter(); }
    if (e.target.closest('a')) { outline.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }
  });
  // scroll spy
  const links = Object.fromEntries($$('.outline a.o-day').map(a => [a.getAttribute('href').slice(5), a]));
  const visible = new Map();
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => en.isIntersecting ? visible.set(+en.target.dataset.n, en.boundingClientRect.top) : visible.delete(+en.target.dataset.n));
    const cur = [...visible.keys()].sort((a, b) => a - b)[0];
    $$('.outline a.active').forEach(a => a.classList.remove('active'));
    const a = cur && links[cur];
    if (a) { a.classList.add('active'); if (outline.scrollHeight > outline.clientHeight) a.scrollIntoView({ block: 'nearest' }); }
  }, { rootMargin: '-140px 0px -55% 0px' });
  $$('.day').forEach(s => io.observe(s));

  /* ---------- language ---------- */
  function setLang(l) {
    document.documentElement.classList.toggle('is-en', l === 'en');
    document.documentElement.lang = l === 'en' ? 'en' : 'zh-Hant';
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    try { localStorage.setItem('ecwj-lang', l); } catch (e) { }
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  setLang(isEn() ? 'en' : 'zh');
  filter();
  if (location.hash.startsWith('#day-')) setTimeout(() => goToDay(+location.hash.slice(5)), 50);
})();
