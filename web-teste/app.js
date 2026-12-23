/* Senda Maps Web (test). Plain JavaScript on MapLibre GL; no build step. */
const ICONS = {"menu": "<path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />", "search": "<path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />", "route": "<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\" />\n  <circle cx=\"18\" cy=\"19\" r=\"3\" />\n  <circle cx=\"6\" cy=\"5\" r=\"3\" />", "download": "<path d=\"M12 15V3\" />\n  <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <path d=\"m7 10 5 5 5-5\" />", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "minus": "<path d=\"M5 12h14\" />", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />", "locate-fixed": "<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\" />\n  <line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\" />\n  <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />\n  <circle cx=\"12\" cy=\"12\" r=\"7\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "mountain": "<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />", "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" />\n  <path d=\"M15 5.764v15\" />\n  <path d=\"M9 3.236v15\" />", "bike": "<path d=\"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17\" />\n  <circle cx=\"16\" cy=\"5\" r=\"1\" fill=\"currentColor\" />\n  <circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\" />\n  <circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\" />", "scissors": "<circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M8.12 8.12 12 12\" />\n  <path d=\"M20 4 8.12 15.88\" />\n  <circle cx=\"6\" cy=\"18\" r=\"3\" />\n  <path d=\"M14.8 14.8 20 20\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" />\n  <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "trash-2": "<path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" />\n  <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" />\n  <path d=\"m7 22-4-4 4-4\" />\n  <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "save": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" />\n  <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" />\n  <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />", "sliders-horizontal": "<path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />"};
const BROUTER = 'https://brouter.de/brouter';
const ACTIVITIES = [
  { key: 'gravel_bike', label: 'Gravel bike', profile: 'gravel', kmh: 18 },
  { key: 'bike', label: 'Bike', profile: 'trekking', kmh: 18 },
  { key: 'racing_bike', label: 'Road bike', profile: 'fastbike', kmh: 25 },
  { key: 'mountain_bike', label: 'Mountain bike', profile: 'mtb', kmh: 14 },
  { key: 'foot', label: 'Hiking', profile: 'hiking-mountain', kmh: 4.5 },
];
const raster = (tiles, attribution, maxzoom = 19) => ({
  version: 8,
  sources: { base: { type: 'raster', tiles, tileSize: 256, maxzoom, attribution } },
  layers: [{ id: 'base', type: 'raster', source: 'base' }],
});
const ofm = (id) => `https://tiles.openfreemap.org/styles/${id}`;
const BASES = [
  { id: 'liberty', label: 'Liberty (OpenFreeMap)', style: ofm('liberty') },
  { id: 'fiord', label: 'Dark (OpenFreeMap)', style: ofm('fiord') },
  { id: 'osm', label: 'OpenStreetMap', style: raster(['a', 'b', 'c'].map((s) => `https://${s}.tile.openstreetmap.org/{z}/{x}/{y}.png`), '© OpenStreetMap contributors') },
  { id: 'otm', label: 'OpenTopoMap', style: raster(['https://tile.opentopomap.org/{z}/{x}/{y}.png'], '© OpenTopoMap © OpenStreetMap', 17) },
  { id: 'cyclosm', label: 'CyclOSM', style: raster(['a', 'b', 'c'].map((s) => `https://${s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png`), '© CyclOSM © OpenStreetMap', 20) },
  { id: 'gsat', label: 'Google Satellite', style: raster([0, 1, 2, 3].map((n) => `https://mt${n}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}`), '© Google', 20) },
];
const OVERLAYS = [
  { id: 'hillshade', label: 'Hillshade', sub: 'Mapterhorn relief' },
  { id: 'hiking', label: 'Hiking trails', sub: 'Waymarked Trails', tiles: ['https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png'], attr: '© waymarkedtrails.org' },
  { id: 'cycling', label: 'Cycling routes', sub: 'Waymarked Trails', tiles: ['https://tile.waymarkedtrails.org/cycling/{z}/{x}/{y}.png'], attr: '© waymarkedtrails.org' },
];

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = localStorage.getItem('senda.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('senda.' + k, JSON.stringify(v)); } catch {} },
};
document.querySelectorAll('[data-i]').forEach((e) => e.insertAdjacentHTML('afterbegin', `<svg class="i" viewBox="0 0 24 24">${ICONS[e.dataset.i]}</svg>`));

/* ---------- state ---------- */
let base = store.get('base', 'liberty');
let overlays = store.get('overlays', { hillshade: false, hiking: false, cycling: false });
let actIdx = Math.min(store.get('act', 0), ACTIVITIES.length - 1);
let routingOn = true;
let planning = true;
let pts = store.get('pts', []);           // anchors [lng, lat]
let legs = [];                            // {c: [[lng,lat,z?], ...]} between anchor i and i+1
if (pts.length > 1) pts.slice(1).forEach((p, i) => legs.push({ c: [pts[i], p] }));
const view = store.get('view', { c: [-8.62, 41.15], z: 11 });

/* ---------- map ---------- */
const map = new maplibregl.Map({
  container: 'map',
  style: BASES.find((b) => b.id === base).style,
  center: view.c, zoom: view.z, attributionControl: { compact: true },
  maxPitch: 0, dragRotate: true,
});
map.touchZoomRotate.enableRotation();
let userMarker = null, profMarker = null;

function applyLayers() {
  if (!map.getSource('route')) {
    map.addSource('route', { type: 'geojson', data: empty() });
    map.addSource('anchors', { type: 'geojson', data: empty() });
  }
  OVERLAYS.forEach((o) => {
    const on = overlays[o.id];
    const lid = 'ov-' + o.id;
    if (map.getLayer(lid)) map.removeLayer(lid);
    if (map.getSource(lid)) map.removeSource(lid);
    if (!on) return;
    if (o.id === 'hillshade') {
      map.addSource(lid, { type: 'raster-dem', url: 'https://tiles.mapterhorn.com/tilejson.json' });
      map.addLayer({ id: lid, type: 'hillshade', source: lid, paint: { 'hillshade-exaggeration': 0.5 } });
    } else {
      map.addSource(lid, { type: 'raster', tiles: o.tiles, tileSize: 256, attribution: o.attr });
      map.addLayer({ id: lid, type: 'raster', source: lid, paint: { 'raster-opacity': 0.85 } });
    }
  });
  ['route-casing', 'route-line', 'anchors'].forEach((id) => map.getLayer(id) && map.removeLayer(id));
  map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#0A0B0E', 'line-width': 8 } });
  map.addLayer({ id: 'route-line', type: 'line', source: 'route', layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#FFDE00', 'line-width': 4 } });
  map.addLayer({
    id: 'anchors', type: 'circle', source: 'anchors',
    paint: {
      'circle-radius': ['case', ['get', 'end'], 9, 6],
      'circle-color': ['case', ['get', 'last'], '#FFDE00', '#0A0B0E'],
      'circle-stroke-color': ['case', ['get', 'last'], '#0A0B0E', '#FFDE00'],
      'circle-stroke-width': 3,
    },
  });
  drawRoute();
}
map.on('style.load', applyLayers);
const empty = () => ({ type: 'FeatureCollection', features: [] });

function allCoords() {
  const out = [];
  legs.forEach((l, i) => l.c.forEach((c, j) => { if (i === 0 || j > 0) out.push(c); }));
  return out;
}
function drawRoute() {
  const src = map.getSource('route');
  if (!src) return;
  const coords = allCoords();
  src.setData({ type: 'FeatureCollection', features: coords.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } }] : [] });
  map.getSource('anchors').setData({
    type: 'FeatureCollection',
    features: pts.map((p, i) => ({ type: 'Feature', properties: { i, end: i === 0 || i === pts.length - 1, last: i === pts.length - 1 && i > 0 }, geometry: { type: 'Point', coordinates: p } })),
  });
  updateStats();
  store.set('pts', pts);
}

/* ---------- routing ---------- */
async function fetchLeg(a, b) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 30000);
  try {
    const url = `${BROUTER}?lonlats=${a[0].toFixed(6)},${a[1].toFixed(6)}|${b[0].toFixed(6)},${b[1].toFixed(6)}&profile=${ACTIVITIES[actIdx].profile}&alternativeidx=0&format=geojson`;
    const r = await fetch(url, { signal: ctl.signal });
    const text = await r.text();
    if (!r.ok) throw new Error(text.slice(0, 120));
    const g = JSON.parse(text);
    return g.features[0].geometry.coordinates;
  } finally { clearTimeout(timer); }
}
async function computeLeg(leg, a, b) {
  if (!routingOn) { leg.c = [a, b]; return; }
  try {
    const c = await fetchLeg(a, b);
    if (legs.includes(leg)) { leg.c = c; drawRoute(); }
  } catch (e) {
    if (legs.includes(leg)) { leg.c = [a, b]; drawRoute(); }
    toast('Routing failed here, straight line used');
  }
}
function addPoint(p) {
  pts.push(p);
  if (pts.length > 1) {
    const leg = { c: [pts[pts.length - 2], p] };
    legs.push(leg);
    computeLeg(leg, pts[pts.length - 2], p);
  }
  drawRoute();
}
function recomputeAll() {
  legs = pts.slice(1).map((p, i) => ({ c: [pts[i], p] }));
  legs.forEach((l, i) => computeLeg(l, pts[i], pts[i + 1]));
  drawRoute();
}
map.on('click', (e) => {
  if (dragged || !planning) return;
  if (e.originalEvent.target.closest('.card')) return;
  addPoint([e.lngLat.lng, e.lngLat.lat]);
});

/* drag an anchor */
let drag = null, dragged = false;
const startDrag = (e) => {
  if (!planning || !e.features || !e.features.length) return;
  e.preventDefault();
  drag = e.features[0].properties.i;
  map.dragPan.disable();
};
map.on('mousedown', 'anchors', startDrag);
map.on('touchstart', 'anchors', startDrag);
const moveDrag = (e) => {
  if (drag === null) return;
  dragged = true;
  pts[drag] = [e.lngLat.lng, e.lngLat.lat];
  if (drag > 0) legs[drag - 1].c = [pts[drag - 1], pts[drag]];
  if (drag < legs.length) legs[drag].c = [pts[drag], pts[drag + 1]];
  drawRoute();
};
map.on('mousemove', moveDrag);
map.on('touchmove', moveDrag);
const endDrag = () => {
  if (drag === null) return;
  const i = drag; drag = null;
  map.dragPan.enable();
  if (i > 0) computeLeg(legs[i - 1], pts[i - 1], pts[i]);
  if (i < legs.length) computeLeg(legs[i], pts[i], pts[i + 1]);
  setTimeout(() => { dragged = false; }, 50);
};
map.on('mouseup', endDrag);
map.on('touchend', endDrag);
map.on('mouseenter', 'anchors', () => { map.getCanvas().style.cursor = 'grab'; });
map.on('mouseleave', 'anchors', () => { map.getCanvas().style.cursor = ''; });
map.on('contextmenu', 'anchors', (e) => { // right click deletes an anchor
  const i = e.features[0].properties.i;
  pts.splice(i, 1);
  recomputeAll();
});
map.on('moveend', () => store.set('view', { c: [map.getCenter().lng, map.getCenter().lat], z: map.getZoom() }));
map.on('rotate', () => { $('compass').firstChild.style.transform = `rotate(${-map.getBearing()}deg)`; });

/* ---------- stats & profile ---------- */
const R = 6371008.8;
const hav = (a, b) => {
  const r = Math.PI / 180, dLat = (b[1] - a[1]) * r, dLon = (b[0] - a[0]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};
const fmt = (n, d = 0) => n.toFixed(d).replace('.', ',');
let profData = null;
function updateStats() {
  const c = allCoords();
  if (c.length < 2) {
    ['d', 'u', 'dn', 'h', 't'].forEach((k) => ($('s-' + k).textContent = '–'));
    $('prof-svg').innerHTML = ''; $('prof-msg').style.display = 'flex'; profData = null;
    return;
  }
  let dist = 0; const xs = [0];
  for (let i = 1; i < c.length; i++) { dist += hav(c[i - 1], c[i]); xs.push(dist); }
  $('s-d').textContent = fmt(dist / 1000, 1) + ' km';
  const hasZ = c.every((p) => typeof p[2] === 'number');
  if (!hasZ) {
    ['u', 'dn', 'h'].forEach((k) => ($('s-' + k).textContent = '–'));
    $('s-t').textContent = time(dist / 1000 / ACTIVITIES[actIdx].kmh);
    $('prof-svg').innerHTML = ''; $('prof-msg').textContent = 'No elevation for straight lines'; $('prof-msg').style.display = 'flex'; profData = null;
    return;
  }
  const z = c.map((p) => p[2]);
  const sm = z.map((_, i) => { let s = 0, n = 0; for (let k = Math.max(0, i - 2); k <= Math.min(z.length - 1, i + 2); k++) { s += z[k]; n++; } return s / n; });
  let up = 0, dn = 0;
  for (let i = 1; i < sm.length; i++) { const d = sm[i] - sm[i - 1]; d > 0 ? (up += d) : (dn -= d); }
  const hi = Math.max(...z);
  $('s-u').textContent = '+' + fmt(up) + ' m';
  $('s-dn').textContent = '−' + fmt(dn) + ' m';
  $('s-h').textContent = fmt(hi) + ' m';
  const hours = dist / 1000 / ACTIVITIES[actIdx].kmh + up / 600;
  $('s-t').textContent = time(hours);
  const mn = Math.min(...z) - 10, mx = hi + 10, tot = xs[xs.length - 1] || 1;
  const pp = c.map((p, i) => `${(xs[i] / tot) * 1000},${108 - ((p[2] - mn) / (mx - mn)) * 100}`).join(' ');
  $('prof-svg').innerHTML = `<polygon points="0,112 ${pp} 1000,112" fill="#FFDE0033"/><polyline points="${pp}" fill="none" stroke="#FFDE00" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
  $('prof-msg').style.display = 'none';
  profData = { c, xs, tot, mn, mx };
}
const time = (h) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')} h`;
const profEl = $('prof');
function profMove(ev) {
  if (!profData) return;
  const r = profEl.getBoundingClientRect();
  const t = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width;
  const d = Math.max(0, Math.min(1, t)) * profData.tot;
  let i = profData.xs.findIndex((x) => x >= d); if (i < 0) i = profData.xs.length - 1;
  const p = profData.c[i];
  if (!profMarker) { const el = document.createElement('div'); el.className = 'pm'; profMarker = new maplibregl.Marker({ element: el }); }
  profMarker.setLngLat([p[0], p[1]]).addTo(map);
  const tip = $('prof-tip');
  tip.style.display = 'block'; tip.style.left = Math.min(r.width - 90, Math.max(0, t * r.width)) + 'px';
  tip.textContent = `${fmt(d / 1000, 1)} km · ${fmt(p[2])} m`;
}
function profLeave() { if (profMarker) profMarker.remove(); $('prof-tip').style.display = 'none'; }
profEl.addEventListener('mousemove', profMove);
profEl.addEventListener('touchmove', profMove, { passive: true });
profEl.addEventListener('touchstart', profMove, { passive: true });
profEl.addEventListener('mouseleave', profLeave);
profEl.addEventListener('touchend', profLeave);

/* ---------- UI ---------- */
function toast(msg) { const t = $('toast'); t.textContent = msg; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => (t.style.display = 'none'), 3500); }
function showPanel(id) {
  const open = $(id).classList.contains('show');
  document.querySelectorAll('.panel').forEach((p) => p.classList.remove('show'));
  $('tab-routes').classList.remove('on');
  if (!open) { $(id).classList.add('show'); if (id === 'p-routes') $('tab-routes').classList.add('on'); }
}
$('tab-routes').onclick = () => showPanel('p-routes');
$('b-menu').onclick = () => showPanel('p-menu');
$('lay').onclick = () => $('lp').classList.toggle('show');
$('plan').onclick = () => { planning = !planning; $('plan').classList.toggle('on', planning); $('planner').classList.toggle('hide', !planning); map.getCanvas().style.cursor = planning ? 'crosshair' : ''; };
$('fin').onclick = () => { if (planning) $('plan').onclick(); };
$('c-routing').onclick = () => {
  routingOn = !routingOn;
  $('c-routing').classList.toggle('on', routingOn); $('routing-v').textContent = routingOn ? 'On' : 'Straight line';
  recomputeAll();
};
function setActivity() { $('act-v').textContent = ACTIVITIES[actIdx].label; store.set('act', actIdx); }
$('c-act').onclick = () => { actIdx = (actIdx + 1) % ACTIVITIES.length; setActivity(); recomputeAll(); };
$('c-undo').onclick = () => { if (pts.length) { pts.pop(); legs.pop(); drawRoute(); } };
$('c-rev').onclick = () => { pts.reverse(); legs.reverse(); legs.forEach((l) => l.c.reverse()); drawRoute(); };
$('c-bts').onclick = () => { if (pts.length > 1) addPoint(pts[0].slice()); };
$('c-rnd').onclick = () => { if (pts.length > 1) { const back = pts.slice(0, -1).reverse(); const mine = legs.slice().reverse().map((l) => ({ c: l.c.slice().reverse() })); back.forEach((p) => pts.push(p.slice())); legs = legs.concat(mine); drawRoute(); } };
$('c-clr').onclick = () => { pts = []; legs = []; drawRoute(); };
$('c-fit').onclick = fitRoute;
function fitRoute() {
  const c = allCoords(); if (c.length < 2) return;
  const b = new maplibregl.LngLatBounds(c[0], c[0]); c.forEach((p) => b.extend([p[0], p[1]]));
  const mobile = innerWidth < 760;
  map.fitBounds(b, { padding: mobile ? { top: 120, bottom: 200, left: 30, right: 30 } : { top: 80, bottom: 260, left: 420, right: 90 }, duration: 600 });
}
$('zi').onclick = () => map.zoomIn(); $('zo').onclick = () => map.zoomOut();
$('compass').onclick = () => map.easeTo({ bearing: 0 });
$('locate').onclick = () => {
  if (!navigator.geolocation) return toast('Location is not available here');
  navigator.geolocation.getCurrentPosition((pos) => {
    const ll = [pos.coords.longitude, pos.coords.latitude];
    if (!userMarker) { const el = document.createElement('div'); el.className = 'dot'; userMarker = new maplibregl.Marker({ element: el }); }
    userMarker.setLngLat(ll).addTo(map);
    map.flyTo({ center: ll, zoom: Math.max(map.getZoom(), 14) });
  }, () => toast('Could not get your location'), { enableHighAccuracy: true, timeout: 15000 });
};
$('m-reset').onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith('senda.')).forEach((k) => localStorage.removeItem(k)); } catch {} pts = []; legs = []; drawRoute(); toast('Forgotten'); };

/* layers panel */
function renderLayers() {
  $('bases').innerHTML = BASES.map((b) => `<div class="row ${b.id === base ? 'sel' : ''}" data-b="${b.id}"><span data-i="map"></span><div>${b.label}</div></div>`).join('');
  $('overlays').innerHTML = OVERLAYS.map((o) => `<div class="row ${overlays[o.id] ? 'sel' : ''}" data-o="${o.id}"><span data-i="mountain"></span><div>${o.label}<small>${o.sub}</small></div></div>`).join('');
  document.querySelectorAll('#lp [data-i]').forEach((e) => e.insertAdjacentHTML('afterbegin', `<svg class="i" viewBox="0 0 24 24">${ICONS[e.dataset.i]}</svg>`));
  document.querySelectorAll('[data-b]').forEach((e) => (e.onclick = () => { base = e.dataset.b; store.set('base', base); map.setStyle(BASES.find((b) => b.id === base).style); renderLayers(); }));
  document.querySelectorAll('[data-o]').forEach((e) => (e.onclick = () => { overlays[e.dataset.o] = !overlays[e.dataset.o]; store.set('overlays', overlays); applyLayers(); renderLayers(); }));
}

/* search */
async function search() {
  const q = $('q').value.trim(); if (!q) return;
  const m = q.match(/^\s*(-?\d+(?:[.,]\d+)?)\s*[, ;]\s*(-?\d+(?:[.,]\d+)?)\s*$/);
  if (m) { const lat = parseFloat(m[1].replace(',', '.')), lon = parseFloat(m[2].replace(',', '.')); map.flyTo({ center: [lon, lat], zoom: 14 }); return; }
  try {
    const r = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=6&q=' + encodeURIComponent(q));
    const res = await r.json();
    const box = $('results');
    if (!res.length) { box.innerHTML = '<div class="row noclick"><div>No results</div></div>'; box.classList.add('show'); return; }
    box.innerHTML = res.map((x, i) => `<div class="row" data-r="${i}"><div>${x.display_name.split(',').slice(0, 2).join(',')}<small>${x.display_name}</small></div></div>`).join('');
    box.classList.add('show');
    box.querySelectorAll('[data-r]').forEach((e) => (e.onclick = () => { const x = res[+e.dataset.r]; map.flyTo({ center: [+x.lon, +x.lat], zoom: 14 }); box.classList.remove('show'); }));
  } catch { toast('Search failed'); }
}
$('b-search').onclick = search;
$('q').addEventListener('keydown', (e) => { if (e.key === 'Enter') search(); if (e.key === 'Escape') $('results').classList.remove('show'); });

/* GPX */
$('r-open').onclick = () => $('file').click();
$('file').onchange = async (e) => {
  const f = e.target.files[0]; if (!f) return;
  const doc = new DOMParser().parseFromString(await f.text(), 'text/xml');
  let nodes = [...doc.getElementsByTagName('trkpt')];
  if (!nodes.length) nodes = [...doc.getElementsByTagName('rtept')];
  const c = nodes.map((n) => { const ele = n.getElementsByTagName('ele')[0]; const p = [parseFloat(n.getAttribute('lon')), parseFloat(n.getAttribute('lat'))]; if (ele) p.push(parseFloat(ele.textContent)); return p; }).filter((p) => !isNaN(p[0]) && !isNaN(p[1]));
  if (c.length < 2) return toast('No track points found in this file');
  pts = [c[0].slice(0, 2), c[c.length - 1].slice(0, 2)]; legs = [{ c }];
  if (planning) $('plan').onclick();
  drawRoute(); fitRoute(); showPanel('p-routes'); e.target.value = '';
};
$('r-save').onclick = () => {
  const c = allCoords(); if (c.length < 2) return toast('Nothing to save yet');
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Senda Maps" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Senda route</name><trkseg>\n` +
    c.map((p) => `<trkpt lat="${p[1].toFixed(6)}" lon="${p[0].toFixed(6)}">${typeof p[2] === 'number' ? `<ele>${p[2]}</ele>` : ''}</trkpt>`).join('\n') + `\n</trkseg></trk></gpx>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' })); a.download = 'senda-route.gpx'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

/* start */
setActivity(); renderLayers();
if (innerWidth < 760) { document.querySelectorAll('.panel').forEach((p) => p.classList.remove('show')); $('tab-routes').classList.remove('on'); }
map.getCanvas().style.cursor = 'crosshair';
