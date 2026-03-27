// ─── STATE ────────────────────────────────────────────────────────────────────
let map, currentIdx = -1, mode = 'overview';
const lmMarkers  = {};   // lm.id  → maplibregl.Marker
const circleEls  = {};   // ch.id  → DOM element of chapter circle
const circleRefs = {};   // ch.id  → maplibregl.Marker ref

// ─── Coord helper: [lat,lng] → [lng,lat] for MapLibre ─────────────────────────
const LL  = p   => [p[1], p[0]];
const LLs = arr => arr.map(LL);

// ─── INIT ON PAGE LOAD (map renders behind intro) ─────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initMap();
  buildNav();
  initBottomSheetDrag();
});

// ─── BOTTOM SHEET — snap points ───────────────────────────────────────────────
// CSS uses `!important` so JS must use setProperty(...,'important') to win.
// Read actual position via getComputedStyle + DOMMatrix (reliable on all browsers).

const snapFull    = () => 0;
const snapHalf    = () => Math.round(window.innerHeight * 0.29); // ~56 vh visible
const snapDismiss = () => Math.round(window.innerHeight * 0.85); // off-screen

const EASE = 'cubic-bezier(0.32,0.72,0,1)';

let _sheetY = null; // tracks current translateY; null = dismissed (CSS controls)

function sheetSetT(sheet, y) {
  _sheetY = y;
  sheet.style.setProperty('transform',  `translateY(${y}px)`, 'important');
}
function sheetSetAnim(sheet, ms = 380) {
  sheet.style.setProperty('transition', `transform ${ms}ms ${EASE}`, 'important');
}
function sheetClearInline(sheet) {
  _sheetY = null;
  sheet.style.removeProperty('transform');
  sheet.style.removeProperty('transition');
}

function sheetOpen() {
  const sheet = document.getElementById('detail');
  if (!sheet) return;
  sheet.classList.add('mob-open');
  // Instant-place at bottom edge, then animate to half-open
  sheet.style.setProperty('transition', 'none', 'important');
  sheetSetT(sheet, snapDismiss());
  requestAnimationFrame(() => requestAnimationFrame(() => {
    sheetSetAnim(sheet, 420);
    sheetSetT(sheet, snapHalf());
  }));
}

function sheetClose(cb) {
  const sheet = document.getElementById('detail');
  if (!sheet) return;
  sheetSetAnim(sheet, 360);
  sheetSetT(sheet, snapDismiss());
  setTimeout(() => {
    sheet.classList.remove('mob-open');
    sheetClearInline(sheet);   // hand back control to CSS (hidden state)
    if (cb) cb();
  }, 380);
}

function initBottomSheetDrag() {
  const sheet    = document.getElementById('detail');
  const dragZone = document.getElementById('sheet-drag-zone');
  if (!dragZone || !sheet) return;

  let startY = 0, startTranslate = 0, dragging = false;

  function onStart(e) {
    startY         = e.touches[0].clientY;
    startTranslate = _sheetY !== null ? _sheetY : snapHalf();
    dragging       = true;
    sheet.style.setProperty('transition', 'none', 'important');
  }

  function onMove(e) {
    if (!dragging) return;
    e.preventDefault(); // stop browser scroll hijack
    const dy   = e.touches[0].clientY - startY;
    const newY = Math.max(snapFull(), Math.min(snapDismiss(), startTranslate + dy));
    sheetSetT(sheet, newY);
  }

  function onEnd(e) {
    if (!dragging) return;
    dragging     = false;
    const finalY = _sheetY !== null ? _sheetY : snapHalf();
    const dMax   = snapDismiss();

    if (finalY > dMax * 0.65) {
      sheetClose(() => backToOverview());           // dismiss
    } else if (finalY < dMax * 0.20) {
      sheetSetAnim(sheet); sheetSetT(sheet, snapFull());   // fully open
    } else {
      sheetSetAnim(sheet); sheetSetT(sheet, snapHalf());   // half-open
    }
  }

  // Single target — the whole drag zone (large, unambiguous touch area)
  dragZone.addEventListener('touchstart', onStart, { passive: true });
  dragZone.addEventListener('touchmove',  onMove,  { passive: false }); // false → can preventDefault
  dragZone.addEventListener('touchend',   onEnd);
}

// ─── MOBILE NAV TOGGLE ────────────────────────────────────────────────────────
function toggleMobNav() {
  const nav     = document.getElementById('nav');
  const overlay = document.getElementById('nav-overlay');
  const isOpen  = nav.classList.contains('mob-open');
  nav.classList.toggle('mob-open', !isOpen);
  overlay.classList.toggle('on', !isOpen);
}

// ─── BEGIN — fades intro, reveals panels ──────────────────────────────────────
function begin() {
  const intro = document.getElementById('intro');
  intro.classList.add('out');
  setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('app').classList.add('ready');
    // Ensure MapLibre re-measures the container after layout change
    setTimeout(() => map && map.resize(), 80);
  }, 1400);
}

// ─── MAP INIT (MapLibre GL — 3D bird's-eye view) ──────────────────────────────
function initMap() {
  map = new maplibregl.Map({
    container: 'map',
    style: {
      version: 8,
      sources: {
        watercolor: {
          type: 'raster',
          tiles: [
            'https://watercolormaps.collection.cooperhewitt.org/tile/watercolor/{z}/{x}/{y}.jpg'
          ],
          tileSize: 256,
          attribution: 'Map tiles by <a href="https://stamen.com">Stamen Design</a> / Cooper Hewitt Archive · Data © <a href="https://openstreetmap.org">OpenStreetMap</a>'
        }
      },
      layers: [
        // warm parchment background while tiles load
        { id: 'bg', type: 'background', paint: { 'background-color': '#ecdfc0' } },
        // watercolor raster layer
        { id: 'watercolor', type: 'raster', source: 'watercolor', paint: { 'raster-opacity': 1 } }
      ]
    },
    center: [76.2, 30.3],  // [lng, lat]
    zoom:    7.2,
    pitch:   52,            // 3D bird's-eye tilt
    bearing: -10,
    antialias: true,
    attributionControl: false
  });

  // Controls
  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  map.addControl(new maplibregl.AttributionControl({ compact: true }), 'bottom-right');

  // Draw roads + markers once tiles are ready
  map.on('load', () => {
    drawRoads();
    drawChapterCircles();
  });
}

// ─── DRAW ROADS ───────────────────────────────────────────────────────────────
function drawRoads() {
  // ── GT Road ──
  addLineSource('gt-road', LLs(GT_ROAD_LATLNGS));
  map.addLayer({ id: 'gt-glow', type: 'line', source: 'gt-road',
    paint: { 'line-color': 'rgba(120,20,20,0.10)', 'line-width': 22, 'line-blur': 10 } });
  map.addLayer({ id: 'gt-mid',  type: 'line', source: 'gt-road',
    paint: { 'line-color': 'rgba(140,25,25,0.50)', 'line-width': 5, 'line-cap': 'round' } });
  map.addLayer({ id: 'gt-fine', type: 'line', source: 'gt-road',
    paint: { 'line-color': 'rgba(100,15,15,0.85)', 'line-width': 1.5, 'line-cap': 'round' } });

  // ── Detour branches ──
  [DETOUR_ANANDPUR, DETOUR_SULTANPUR, DETOUR_SANGHOL].forEach((pts, i) => {
    const id = `detour-${i}`;
    addLineSource(id, LLs(pts));
    map.addLayer({ id: id + '-bg', type: 'line', source: id,
      paint: { 'line-color': 'rgba(80,30,140,0.22)', 'line-width': 5 } });
    map.addLayer({ id: id + '-line', type: 'line', source: id,
      paint: { 'line-color': 'rgba(80,30,140,0.60)', 'line-width': 1.5,
               'line-dasharray': [5, 5] } });
  });

  // ── Amritsar walled city polygon ──
  const amrCh = CHAPTERS.find(c => c.id === 'amritsar');
  if (amrCh && amrCh.walledCityBounds) {
    const ring = LLs([...amrCh.walledCityBounds, amrCh.walledCityBounds[0]]);
    map.addSource('walled-city', {
      type: 'geojson',
      data: { type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring] } }
    });
    map.addLayer({ id: 'walled-fill', type: 'fill', source: 'walled-city',
      paint: { 'fill-color': 'rgba(212,160,23,0.07)' } });
    map.addLayer({ id: 'walled-outline', type: 'line', source: 'walled-city',
      paint: { 'line-color': 'rgba(180,120,10,0.65)', 'line-width': 1.5,
               'line-dasharray': [6, 4] } });
  }

  // Walled city label as custom HTML marker
  const amrLabelEl = document.createElement('div');
  amrLabelEl.className = 'amr-city-label';
  amrLabelEl.textContent = 'WALLED CITY OF AMRITSAR';
  new maplibregl.Marker({ element: amrLabelEl, anchor: 'center' })
    .setLngLat([74.8765, 31.6200])
    .addTo(map);
}

function addLineSource(id, coords) {
  map.addSource(id, {
    type: 'geojson',
    data: { type: 'Feature', geometry: { type: 'LineString', coordinates: coords } }
  });
}

// ─── DRAW CHAPTER CIRCLES ─────────────────────────────────────────────────────
function drawChapterCircles() {
  CHAPTERS.forEach((ch, i) => {

    // Pre-build landmark markers (not added to map yet)
    ch.landmarks.forEach(lm => {
      const el  = makeLmEl(lm.tradition);
      const pop = new maplibregl.Popup({ offset: 14, maxWidth: '270px', className: 'ml-popup' })
        .setHTML(`
          <div class="popup-inner">
            <div class="popup-trad" style="color:${TRADITIONS[lm.tradition].color}">
              ${TRADITIONS[lm.tradition].icon} ${TRADITIONS[lm.tradition].label}
            </div>
            <div class="popup-name">${lm.name}</div>
            <div class="popup-era" style="color:${TRADITIONS[lm.tradition].color}">${lm.era}</div>
            <div class="popup-snippet">${lm.story.split('.')[0]}.</div>
            <button class="popup-btn" onclick="selectAndOpen(${i},'${lm.id}')">Read Full Story</button>
          </div>
        `);
      const m = new maplibregl.Marker({ element: el, anchor: 'center' })
        .setLngLat(LL(lm.latlng))
        .setPopup(pop);
      // Store but don't add to map yet
      lmMarkers[lm.id] = m;
    });

    // Chapter circle
    const size = ch.isChapterCity ? 72 : 58;
    const el   = document.createElement('div');
    el.innerHTML = buildCircleHTML(ch, i, size);
    circleEls[ch.id] = el;

    el.addEventListener('mouseenter', () => showPreview(ch, i));
    el.addEventListener('mouseleave', hidePreview);
    el.addEventListener('click', () => select(i));
    // Touch: skip preview, go straight to chapter
    el.addEventListener('touchend', (e) => { e.preventDefault(); hidePreview(); select(i); });

    const ref = new maplibregl.Marker({ element: el, anchor: 'center' })
      .setLngLat(LL(ch.latlng))
      .addTo(map);
    circleRefs[ch.id] = ref;
  });
}

// ─── CIRCLE HTML ──────────────────────────────────────────────────────────────
function buildCircleHTML(ch, idx, size) {
  const col   = ch.color;
  const abbr  = ch.title.split(/[—·]/)[0].trim().split(' ').slice(0, 2).join(' ');
  const dots  = ch.traditions.map(t =>
    `<div class="ch-td" style="background:${TRADITIONS[t].color}"></div>`).join('');
  const pulse = ch.isChapterCity
    ? `<div style="position:absolute;inset:-7px;border-radius:50%;border:1.5px solid ${col};opacity:0.3;animation:pring 2.2s ease-out infinite;pointer-events:none"></div>`
    : '';
  return `
    <div class="ch-circle-outer" style="width:${size}px;height:${size}px;border-color:${col};position:relative;">
      ${pulse}
      <div class="ch-circle-inner" style="color:${col}">
        <div class="ch-num">${idx + 1}</div>
        <div class="ch-abbr">${abbr}</div>
        <div class="ch-trad-dots">${dots}</div>
      </div>
    </div>`;
}

// ─── LANDMARK MARKER ELEMENT ──────────────────────────────────────────────────
function makeLmEl(tradition) {
  const col = TRADITIONS[tradition].color;
  const el  = document.createElement('div');
  el.innerHTML = `
    <div class="mk-outer" style="width:17px;height:17px;border-color:${col}">
      <div class="mk-inner" style="width:11px;height:11px;background:${col}"></div>
    </div>`;
  return el;
}

// ─── HOVER PREVIEW ────────────────────────────────────────────────────────────
let previewTimer = null;

function showPreview(ch, idx) {
  clearTimeout(previewTimer);
  const prev  = document.getElementById('ch-preview');
  const inner = document.getElementById('prev-inner');
  const trads = ch.traditions.map(t =>
    `<span class="prev-trad" style="color:${TRADITIONS[t].color};border-color:${TRADITIONS[t].color}">${TRADITIONS[t].icon} ${TRADITIONS[t].label}</span>`
  ).join('');
  const detTag = ch.isDetour
    ? `<span style="font-size:9px;color:#5b21b6;margin-left:5px">↗ Detour</span>` : '';

  inner.innerHTML = `
    <div class="prev-num">Chapter ${idx+1} · ${ch.gtKm === 0 ? 'Start' : ch.gtKm + ' km'} ${detTag}</div>
    <div class="prev-title" style="color:${ch.color}">${ch.title.replace('—','·')}</div>
    <div class="prev-sub">${ch.subtitle}</div>
    <div class="prev-story">${ch.preview}</div>
    <div class="prev-trads">${trads}</div>
    <div style="margin-top:9px;padding:6px;background:${ch.color};color:#fff;border-radius:2px;font-family:'Cinzel',serif;font-size:8px;letter-spacing:2px;text-transform:uppercase;text-align:center">
      Click to Explore →
    </div>`;

  prev.style.display = 'block';
  positionPreviewNear(ch.id);
}

function positionPreviewNear(chId) {
  const el       = circleEls[chId];
  if (!el) return;
  const elRect   = el.getBoundingClientRect();
  const wrapRect = document.getElementById('map-wrap').getBoundingClientRect();
  const prev     = document.getElementById('ch-preview');
  const pw = 235, ph = 280;
  let x = elRect.left - wrapRect.left + elRect.width + 14;
  let y = elRect.top  - wrapRect.top  - 20;
  if (x + pw > wrapRect.width  - 10) x = elRect.left - wrapRect.left - pw - 10;
  if (y < 10) y = 10;
  if (y + ph > wrapRect.height - 10) y = wrapRect.height - ph - 10;
  prev.style.left = x + 'px';
  prev.style.top  = y + 'px';
}

function hidePreview() {
  previewTimer = setTimeout(() => {
    document.getElementById('ch-preview').style.display = 'none';
  }, 150);
}

// ─── SELECT CHAPTER ───────────────────────────────────────────────────────────
function select(i) {
  hidePreview();
  mode       = 'chapter';
  currentIdx = i;
  const ch   = CHAPTERS[i];

  // Remove all landmark markers, then add this chapter's
  Object.values(lmMarkers).forEach(m => m.remove());
  ch.landmarks.forEach(lm => {
    if (lmMarkers[lm.id]) lmMarkers[lm.id].addTo(map);
  });

  // Update circle active states
  Object.keys(circleEls).forEach(id => {
    const outer = circleEls[id].querySelector('.ch-circle-outer');
    if (outer) outer.classList.toggle('active', id === ch.id);
  });

  // Nav highlight
  document.querySelectorAll('.ci').forEach(e => e.classList.remove('active'));
  const ci = document.getElementById(`ci-${ch.id}`);
  if (ci) { ci.classList.add('active'); ci.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }

  // Fly to chapter — maintain 3D pitch
  map.flyTo({
    center:  LL(ch.latlng),
    zoom:    ch.zoom,
    pitch:   52,
    bearing: -10,
    duration: 1500,
    easing: t => t < 0.5 ? 2*t*t : -1+(4-2*t)*t
  });

  // Detail panel
  showDetailPanel(ch);
  buildLandmarkCards(ch);

  // Mobile: slide up bottom sheet, label dismiss bar, close nav if open
  if (window.innerWidth <= 768) {
    const sheetTop   = document.getElementById('sheet-top');
    const sheetLabel = document.getElementById('sheet-chapter-label');
    if (sheetTop)   sheetTop.style.display = 'flex';
    if (sheetLabel) sheetLabel.textContent = ch.title.split('—')[0].trim();
    sheetOpen();
    const nav = document.getElementById('nav');
    if (nav.classList.contains('mob-open')) toggleMobNav();
    setTimeout(() => map && map.resize(), 50);
  }
}

function selectAndOpen(i, lmId) {
  select(i);
  setTimeout(() => {
    const card = document.getElementById(`lmc-${lmId}`);
    if (card) {
      document.querySelectorAll('.lm-card.open').forEach(c => c.classList.remove('open'));
      card.classList.add('open');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, 500);
}

// ─── BACK TO OVERVIEW ─────────────────────────────────────────────────────────
function backToOverview() {
  mode = 'overview'; currentIdx = -1;
  Object.values(lmMarkers).forEach(m => m.remove());
  Object.keys(circleEls).forEach(id => {
    const outer = circleEls[id].querySelector('.ch-circle-outer');
    if (outer) outer.classList.remove('active');
  });
  document.querySelectorAll('.ci').forEach(e => e.classList.remove('active'));
  map.flyTo({ center: [76.2, 30.3], zoom: 7.2, pitch: 52, bearing: -10, duration: 1400 });
  showOverviewPanel();

  // Mobile: animate sheet down + hide dismiss bar
  if (window.innerWidth <= 768) {
    const sheetTop = document.getElementById('sheet-top');
    if (sheetTop) sheetTop.style.display = 'none';
    const sheet = document.getElementById('detail');
    if (sheet && sheet.classList.contains('mob-open')) {
      sheetClose(() => map && map.resize());
    }
  }
}

// ─── PANEL HELPERS ────────────────────────────────────────────────────────────
function showOverviewPanel() {
  document.getElementById('detail-head').style.display    = 'none';
  document.getElementById('back-overview').style.display  = 'none';
  document.getElementById('overview-panel').style.display = 'flex';
  document.getElementById('lm-list').style.display        = 'none';
  document.getElementById('nav-btns').style.display       = 'none';
  document.getElementById('km-bar').style.display         = 'none';
}

function showDetailPanel(ch) {
  const tradHTML = ch.traditions.map(t =>
    `<span class="dh-trad" style="color:${TRADITIONS[t].color};border-color:${TRADITIONS[t].color}">${TRADITIONS[t].icon} ${TRADITIONS[t].label}</span>`
  ).join('');
  document.getElementById('dh-trads').innerHTML    = tradHTML;
  document.getElementById('detail-title').textContent = ch.title;
  document.getElementById('detail-sub').textContent   = ch.subtitle;
  document.getElementById('detail-tag').textContent   = ch.tagline || '';
  document.getElementById('km-val').textContent =
    ch.gtKm === 0 ? 'Starting point — Delhi' : `${ch.gtKm} km from Delhi`;

  document.getElementById('detail-head').style.display    = 'block';
  document.getElementById('back-overview').style.display  = 'block';
  document.getElementById('overview-panel').style.display = 'none';
  document.getElementById('lm-list').style.display        = 'block';
  document.getElementById('nav-btns').style.display       = 'flex';
  document.getElementById('km-bar').style.display         = 'flex';
}

// ─── BUILD NAV ────────────────────────────────────────────────────────────────
function buildNav() {
  const list = document.getElementById('chap-list');
  CHAPTERS.forEach((ch, i) => {
    const el = document.createElement('div');
    el.className = 'ci'; el.id = `ci-${ch.id}`;
    el.onclick = () => select(i);
    const dots = ch.traditions.map(t =>
      `<div class="ci-dot" style="background:${TRADITIONS[t].color}"></div>`).join('');
    el.innerHTML = `
      <div class="ci-km">${ch.gtKm === 0 ? 'Start' : ch.gtKm + ' km'}</div>
      <div class="ci-name">${ch.title}</div>
      <div class="ci-sub">${ch.subtitle}</div>
      ${ch.isDetour ? '<span class="detour-tag">↗ Detour</span>' : ''}
      <div class="ci-dots">${dots}</div>`;
    list.appendChild(el);
  });
}

// ─── BUILD LANDMARK CARDS ─────────────────────────────────────────────────────
function buildLandmarkCards(ch) {
  const container = document.getElementById('lm-list');
  container.innerHTML = '';
  ch.landmarks.forEach((lm, i) => {
    const card = document.createElement('div');
    card.className = `lm-card ${lm.tradition}`;
    card.id = `lmc-${lm.id}`;
    const col = TRADITIONS[lm.tradition].color;
    card.innerHTML = `
      <div class="lm-row">
        <div class="lm-ico">${lm.icon}</div>
        <div class="lm-info">
          <div class="lm-name">${lm.name}</div>
          <div class="lm-era" style="color:${col}">${lm.era}</div>
        </div>
        <div class="lm-chev">▼</div>
      </div>
      <div class="lm-body">
        <div class="lm-story">${lm.story}</div>
        <div class="lm-detail">${lm.detail}</div>
        <div class="lm-influence">
          <div class="lm-inf-block tangible">
            <div class="inf-label tg">🏛️ Tangible Heritage</div>${lm.tangible}
          </div>
          <div class="lm-inf-block intangible">
            <div class="inf-label it">🌀 Intangible Heritage</div>${lm.intangible}
          </div>
        </div>
      </div>`;

    card.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');
      container.querySelectorAll('.lm-card.open').forEach(c => c.classList.remove('open'));
      if (!isOpen) {
        card.classList.add('open');
        map.panTo(LL(lm.latlng), { animate: true, duration: 600 });
        const m = lmMarkers[lm.id];
        if (m) setTimeout(() => m.togglePopup(), 680);
      }
    });
    if (i === 0) setTimeout(() => card.classList.add('open'), 220);
    container.appendChild(card);
  });
}

// ─── NAVIGATE ─────────────────────────────────────────────────────────────────
function go(dir) {
  const next = currentIdx + dir;
  if (next >= 0 && next < CHAPTERS.length) select(next);
}

document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') go(1);
  if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   go(-1);
  if (e.key === 'Escape') backToOverview();
});
