/* Senda Maps Web (test). Plain JavaScript on MapLibre GL; no build step. */
const ICONS = {"menu": "<path d=\"M4 5h16\" />\n  <path d=\"M4 12h16\" />\n  <path d=\"M4 19h16\" />", "search": "<path d=\"m21 21-4.34-4.34\" />\n  <circle cx=\"11\" cy=\"11\" r=\"8\" />", "route": "<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\" />\n  <circle cx=\"18\" cy=\"19\" r=\"3\" />\n  <circle cx=\"6\" cy=\"5\" r=\"3\" />", "download": "<path d=\"M12 15V3\" />\n  <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <path d=\"m7 10 5 5 5-5\" />", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "minus": "<path d=\"M5 12h14\" />", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" />", "locate-fixed": "<line x1=\"2\" x2=\"5\" y1=\"12\" y2=\"12\" />\n  <line x1=\"19\" x2=\"22\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"5\" />\n  <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />\n  <circle cx=\"12\" cy=\"12\" r=\"7\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "mountain": "<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />", "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" />\n  <path d=\"M15 5.764v15\" />\n  <path d=\"M9 3.236v15\" />", "bike": "<path d=\"M12 17.5v-2.672a2 2 0 0 0-.586-1.414l-2.006-2.006a.5.5 0 0 1 .053-.754l3.116-2.337a.5.5 0 0 1 .716.123l1.113 1.67a2 2 0 0 0 1.664.89H17\" />\n  <circle cx=\"16\" cy=\"5\" r=\"1\" fill=\"currentColor\" />\n  <circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\" />\n  <circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\" />", "scissors": "<circle cx=\"6\" cy=\"6\" r=\"3\" />\n  <path d=\"M8.12 8.12 12 12\" />\n  <path d=\"M20 4 8.12 15.88\" />\n  <circle cx=\"6\" cy=\"18\" r=\"3\" />\n  <path d=\"M14.8 14.8 20 20\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" />\n  <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "trash-2": "<path d=\"M10 11v6\" />\n  <path d=\"M14 11v6\" />\n  <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" />\n  <path d=\"M3 6h18\" />\n  <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" />\n  <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" />\n  <path d=\"m7 22-4-4 4-4\" />\n  <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "save": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\" />\n  <path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\" />\n  <path d=\"M7 3v4a1 1 0 0 0 1 1h7\" />", "sliders-horizontal": "<path d=\"M10 5H3\" />\n  <path d=\"M12 19H3\" />\n  <path d=\"M14 3v4\" />\n  <path d=\"M16 17v4\" />\n  <path d=\"M21 12h-9\" />\n  <path d=\"M21 19h-5\" />\n  <path d=\"M21 5h-7\" />\n  <path d=\"M8 10v4\" />\n  <path d=\"M8 12H3\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M12 16v-4\" />\n  <path d=\"M12 8h.01\" />", "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" />\n  <path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" />\n  <path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" />\n  <path d=\"m2 2 20 20\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" />\n  <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" />\n  <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" />\n  <circle cx=\"9\" cy=\"7\" r=\"4\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M12 2v2\" />\n  <path d=\"M12 20v2\" />\n  <path d=\"m4.93 4.93 1.41 1.41\" />\n  <path d=\"m17.66 17.66 1.41 1.41\" />\n  <path d=\"M2 12h2\" />\n  <path d=\"M20 12h2\" />\n  <path d=\"m6.34 17.66-1.41 1.41\" />\n  <path d=\"m19.07 4.93-1.41 1.41\" />", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" />\n  <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" />\n  <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "link": "<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" />\n  <path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" />\n  <path d=\"m9 15 6-6\" />"};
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

/* ---------- theme and colour ---------- */
const ACCENTS = ['#FFDE00', '#00D1FF', '#FF3EA5', '#3DDC84', '#FF8A00', '#A78BFF'];
let themePref = store.get('theme', 'auto');   // auto | light | dark
let accent = store.get('accent', ACCENTS[0]);
const dark = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (themePref === 'auto' ? dark.matches : themePref === 'dark');
function applyTheme() {
  const root = document.documentElement;
  root.dataset.theme = isDark() ? 'dark' : 'light';
  root.style.setProperty('--y', accent);
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(accent.slice(i, i + 2), 16));
  root.style.setProperty('--on-y', 0.299 * r + 0.587 * g + 0.114 * b > 150 ? '#0A0B0E' : '#fff');
  const el = document.getElementById('theme-v'); if (el) el.textContent = { auto: 'Auto (follows the device)', light: 'Light', dark: 'Dark' }[themePref];
  document.querySelector('meta[name=theme-color]').content = isDark() ? '#0A0B0E' : '#ffffff';
}
applyTheme();
dark.addEventListener('change', () => { if (themePref === 'auto') { applyTheme(); syncBaseToTheme(); } });
function syncBaseToTheme() {   // the OpenFreeMap light/dark pair follows the theme
  const want = isDark() ? 'fiord' : 'liberty';
  if ((base === 'liberty' || base === 'fiord') && base !== want) { base = want; store.set('base', base); map.setStyle(BASES.find((b) => b.id === base).style); renderLayers(); }
}

/* ---------- slope colours (same as gpx-works and the app) ---------- */
const SLOPE_STOPS = [[18, 0x3b1f0e], [15, 0x8b0000], [8, 0xff0000], [7.5, 0xff8000], [3, 0xffb000], [0, 0xffff00], [-1, 0x00ffff], [-5, 0x00d0ff], [-10, 0x00a0ff], [-15, 0x0060ff], [-20, 0x0030ff], [-25, 0x0000ff]];
function slopeColor(sl) {
  if (!Number.isFinite(sl)) sl = 0;
  if (sl <= 0 && sl >= -1) return '#00d000';
  const st = SLOPE_STOPS;
  const hex = (n) => '#' + n.toString(16).padStart(6, '0');
  if (sl >= st[0][0]) return hex(st[0][1]);
  if (sl <= st[st.length - 1][0]) return hex(st[st.length - 1][1]);
  const i = st.findIndex(([v]) => sl >= v);
  const [hi, hc] = st[i - 1], [lo, lc] = st[i];
  const t = (sl - lo) / (hi - lo);
  const ch = (col, k) => (col >> (16 - 8 * k)) & 255;
  return 'rgb(' + [0, 1, 2].map((k) => Math.round(ch(lc, k) + (ch(hc, k) - ch(lc, k)) * t)).join(',') + ')';
}
/* Ramer-Douglas-Peucker on (distance, elevation); returns the slope (%) between the points kept */
function slopeSegments(xs, z, tol) {
  const n = xs.length; if (n < 2) return [];
  const keep = new Set([0, n - 1]); const stack = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const dx = xs[b] - xs[a], dy = z[b] - z[a], norm = Math.hypot(dx, dy);
    let far = -1, max = tol;
    for (let i = a + 1; i < b; i++) {
      const d = norm > 0 ? Math.abs(dy * (xs[i] - xs[a]) - dx * (z[i] - z[a])) / norm : Math.hypot(xs[i] - xs[a], z[i] - z[a]);
      if (d > max) { max = d; far = i; }
    }
    if (far >= 0) { keep.add(far); stack.push([a, far], [far, b]); }
  }
  const k = [...keep].sort((p, q) => p - q);
  const out = [];
  for (let j = 0; j + 1 < k.length; j++) {
    const a = k[j], b = k[j + 1], d = xs[b] - xs[a];
    out.push({ a, b, slope: d > 0 ? ((z[b] - z[a]) / d) * 100 : 0 });
  }
  return out;
}
const SLOPE_TOLS = [5, 10, 20, 40];

/* ---------- state ---------- */
let base = store.get('base', isDark() ? 'fiord' : 'liberty');
let overlays = store.get('overlays', { hillshade: false, hiking: false, cycling: false });
let actIdx = Math.min(store.get('act', 0), ACTIVITIES.length - 1);
let routingOn = true;
let planning = false;
let opts = Object.assign({ markers: true, arrows: true, slope: true, tol: 10 }, store.get('opts', {}));
const COLORS = ['#FFDE00', '#00D1FF', '#FF3EA5', '#3DDC84', '#FF8A00', '#A78BFF'];
// A route: anchors pts [lng, lat] and legs {c: [[lng,lat,z?], ...]} between anchor i and i+1
const newRoute = (n) => ({ id: Date.now() + Math.random(), name: 'Route ' + n, color: COLORS[(n - 1) % COLORS.length], visible: true, pts: [], legs: [] });
let routes = store.get('routes', []).map((r) => ({ ...r, legs: (r.legs || []).map((c) => ({ c })) }));
routes = routes.filter((r) => r.pts && r.pts.length);
if (!routes.length) routes = [newRoute(1)];
let active = Math.min(store.get('active', 0), routes.length - 1);
let pts = routes[active].pts;   // the active route's arrays; kept in step by drawRoute
let legs = routes[active].legs;
if (pts.length > 1 && legs.length !== pts.length - 1) legs = routes[active].legs = pts.slice(1).map((p, i) => ({ c: [pts[i], p] }));
const R = () => routes[active];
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
    map.addSource('others', { type: 'geojson', data: empty() });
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
  if (!map.hasImage('arrow')) map.addImage('arrow', arrowImage());
  ['others-casing', 'others-line', 'others-arrows', 'route-casing', 'route-line', 'route-arrows', 'anchors'].forEach((id) => map.getLayer(id) && map.removeLayer(id));
  const lay = { 'line-join': 'round', 'line-cap': 'round' };
  map.addLayer({ id: 'others-casing', type: 'line', source: 'others', layout: lay, paint: { 'line-color': '#0A0B0E', 'line-width': 6, 'line-opacity': 0.8 } });
  map.addLayer({ id: 'others-line', type: 'line', source: 'others', layout: lay, paint: { 'line-color': ['get', 'c'], 'line-width': 3 } });
  map.addLayer({ id: 'route-casing', type: 'line', source: 'route', layout: lay, paint: { 'line-color': '#0A0B0E', 'line-width': 8 } });
  map.addLayer({ id: 'route-line', type: 'line', source: 'route', layout: lay, paint: { 'line-color': ['get', 'c'], 'line-width': 4 } });
  const arrows = (id, source) => map.addLayer({ id, type: 'symbol', source, layout: { 'symbol-placement': 'line', 'symbol-spacing': 90, 'icon-image': 'arrow', 'icon-size': 0.6, 'icon-allow-overlap': true, 'icon-ignore-placement': true, 'icon-rotation-alignment': 'map', visibility: opts.arrows ? 'visible' : 'none' } });
  arrows('others-arrows', 'others');
  arrows('route-arrows', 'route');
  map.addLayer({
    id: 'anchors', type: 'circle', source: 'anchors',
    paint: {
      'circle-radius': ['case', ['get', 'end'], 9, 6],
      'circle-color': ['case', ['get', 'last'], ['get', 'c'], '#0A0B0E'],
      'circle-stroke-color': ['case', ['get', 'last'], '#0A0B0E', ['get', 'c']],
      'circle-stroke-width': 3,
    },
  });
  drawRoute();
}
map.on('style.load', applyLayers);
function arrowImage() {
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const x = c.getContext('2d');
  x.lineCap = x.lineJoin = 'round';
  x.beginPath(); x.moveTo(10, 8); x.lineTo(22, 16); x.lineTo(10, 24);
  x.strokeStyle = '#0A0B0E'; x.lineWidth = 7; x.stroke();
  x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke();
  return x.getImageData(0, 0, 32, 32);
}
const empty = () => ({ type: 'FeatureCollection', features: [] });

let kmMarkers = [];
function drawMarkers() {
  kmMarkers.forEach((m) => m.remove()); kmMarkers = [];
  if (!opts.markers) return;
  routes.forEach((r, ri) => {
    if (!r.visible) return;
    const c = allCoords(r.legs); if (c.length < 2) return;
    let total = 0; const xs = [0];
    for (let i = 1; i < c.length; i++) { total += hav(c[i - 1], c[i]); xs.push(total); }
    const km = total / 1000;
    const step = km > 120 ? 20 : km > 50 ? 10 : km > 20 ? 5 : km > 8 ? 2 : 1;
    let k = 1, i = 1;
    for (let d = step * 1000; d < total - 200; d += step * 1000, k++) {
      while (xs[i] < d) i++;
      const f = (d - xs[i - 1]) / ((xs[i] - xs[i - 1]) || 1);
      const p = [c[i - 1][0] + (c[i][0] - c[i - 1][0]) * f, c[i - 1][1] + (c[i][1] - c[i - 1][1]) * f];
      const el = document.createElement('div'); el.className = 'km'; el.textContent = k * step; el.style.borderColor = r.color;
      kmMarkers.push(new maplibregl.Marker({ element: el }).setLngLat(p).addTo(map));
    }
  });
}
function allCoords(rl = legs) {
  const out = [];
  rl.forEach((l, i) => l.c.forEach((c, j) => { if (i === 0 || j > 0) out.push(c); }));
  return out;
}
function drawRoute() {
  const src = map.getSource('route');
  if (!src) return;
  const coords = allCoords();
  const col = R().color;
  R().pts = pts; R().legs = legs;
  const M = metrics(coords);
  let feats = [];
  if (coords.length > 1 && R().visible) {
    if (opts.slope && M && M.hasZ) {
      feats = slopeSegments(M.xs, coords.map((p) => p[2]), opts.tol).map((g) => ({ type: 'Feature', properties: { c: slopeColor(g.slope) }, geometry: { type: 'LineString', coordinates: coords.slice(g.a, g.b + 1) } }));
    } else feats = [{ type: 'Feature', properties: { c: col }, geometry: { type: 'LineString', coordinates: coords } }];
  }
  src.setData({ type: 'FeatureCollection', features: feats });
  map.getSource('others').setData({
    type: 'FeatureCollection',
    features: routes.map((r, i) => [r, i]).filter(([r, i]) => i !== active && r.visible && r.legs.length).map(([r, i]) => ({ type: 'Feature', properties: { c: r.color, i }, geometry: { type: 'LineString', coordinates: allCoords(r.legs) } })),
  });
  map.getSource('anchors').setData({
    type: 'FeatureCollection',
    features: pts.map((p, i) => ({ type: 'Feature', properties: { i, c: col, end: i === 0 || i === pts.length - 1, last: i === pts.length - 1 && i > 0 }, geometry: { type: 'Point', coordinates: p } })),
  });
  updateStats(M);
  renderRoutes();
  saveRoutes();
  drawMarkers();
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
const alive = (leg) => routes.some((r) => r.legs.includes(leg));
async function computeLeg(leg, a, b) {
  if (!routingOn) { leg.c = [a, b]; return; }
  try {
    const c = await fetchLeg(a, b);
    if (alive(leg)) { leg.c = c; drawRoute(); }
  } catch (e) {
    if (alive(leg)) { leg.c = [a, b]; drawRoute(); }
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
function routeAt(pt) {   // another visible route under the point (8 px around it)
  if (!map.getLayer('others-line')) return -1;
  const hit = map.queryRenderedFeatures([[pt.x - 8, pt.y - 8], [pt.x + 8, pt.y + 8]], { layers: ['others-line'] });
  return hit.length ? hit[0].properties.i : -1;
}
map.on('click', (e) => {
  if (dragged) return;
  if (e.originalEvent.target.closest('.card')) return;
  const other = routeAt(e.point);
  if (other >= 0) { selectRoute(other); return; }   // tap another route: select it, the profile follows
  if (!planning) return;
  addPoint([e.lngLat.lng, e.lngLat.lat]);
  if (innerWidth < 760 && $('p-routes').classList.contains('show')) showPanel('p-routes');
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
map.on('mousemove', (e) => { if (drag === null && !planning) map.getCanvas().style.cursor = routeAt(e.point) >= 0 ? 'pointer' : ''; });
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
const EARTH = 6371008.8;
const hav = (a, b) => {
  const r = Math.PI / 180, dLat = (b[1] - a[1]) * r, dLon = (b[0] - a[0]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH * Math.asin(Math.sqrt(h));
};
const fmt = (n, d = 0) => n.toFixed(d).replace('.', ',');
let profData = null, profSegs = [];
/* distance, climb, descent and highest point of a list of coordinates [lng, lat, z?] */
function metrics(c) {
  if (c.length < 2) return null;
  let dist = 0; const xs = [0];
  for (let i = 1; i < c.length; i++) { dist += hav(c[i - 1], c[i]); xs.push(dist); }
  const hasZ = c.every((p) => typeof p[2] === 'number');
  const m = { c, xs, dist, hasZ, up: 0, dn: 0, hi: 0 };
  if (hasZ) {
    const z = c.map((p) => p[2]);
    const sm = z.map((_, i) => { let s = 0, n = 0; for (let k = Math.max(0, i - 2); k <= Math.min(z.length - 1, i + 2); k++) { s += z[k]; n++; } return s / n; });
    for (let i = 1; i < sm.length; i++) { const d = sm[i] - sm[i - 1]; d > 0 ? (m.up += d) : (m.dn -= d); }
    m.hi = Math.max(...z);
  }
  m.hours = dist / 1000 / ACTIVITIES[actIdx].kmh + m.up / 600;
  return m;
}
function updateStats(m = metrics(allCoords())) {
  const box = $('prof-svg');
  if (!m) {
    ['d', 'u', 'dn', 'h', 't'].forEach((k) => ($('s-' + k).textContent = '–'));
    box.innerHTML = ''; $('prof-msg').textContent = 'Add two points to see the profile'; $('prof-msg').style.display = 'flex'; profData = null;
    return;
  }
  $('s-d').textContent = fmt(m.dist / 1000, 1) + ' km';
  if (!m.hasZ) {
    ['u', 'dn', 'h'].forEach((k) => ($('s-' + k).textContent = '–'));
    $('s-t').textContent = time(m.dist / 1000 / ACTIVITIES[actIdx].kmh);
    box.innerHTML = ''; $('prof-msg').textContent = 'No elevation for straight lines'; $('prof-msg').style.display = 'flex'; profData = null;
    return;
  }
  $('s-u').textContent = '+' + fmt(m.up) + ' m';
  $('s-dn').textContent = '−' + fmt(m.dn) + ' m';
  $('s-h').textContent = fmt(m.hi) + ' m';
  $('s-t').textContent = time(m.hours);
  // profile of the selected route only
  const tot = m.dist || 1;
  const zs = m.c.map((p) => p[2]);
  const mn = Math.min(...zs) - 10, mx = Math.max(...zs) + 10;
  const pt = (k) => `${(m.xs[k] / tot) * 1000},${108 - ((m.c[k][2] - mn) / (mx - mn)) * 100}`;
  let svg = '';
  if (opts.slope) {
    profSegs = slopeSegments(m.xs, zs, opts.tol);
    profSegs.forEach((g) => {
      const idx = []; for (let k = g.a; k <= g.b; k++) idx.push(k);
      const line = idx.map(pt).join(' ');
      const col = slopeColor(g.slope);
      svg += `<polygon points="${(m.xs[g.a] / tot) * 1000},112 ${line} ${(m.xs[g.b] / tot) * 1000},112" fill="${col}" fill-opacity=".45"/><polyline points="${line}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    });
  } else {
    profSegs = [];
    const pp = m.c.map((p, k) => pt(k)).join(' ');
    svg = `<polygon points="0,112 ${pp} 1000,112" fill="${R().color}33"/><polyline points="${pp}" fill="none" stroke="${R().color}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
  }
  box.innerHTML = svg; $('prof-msg').style.display = 'none';
  profData = { c: m.c, xs: m.xs, tot };
  profData.scale = tot; profData.own = m.dist;
}
const time = (h) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, '0')} h`;
const profEl = $('prof');
function profMove(ev) {
  if (!profData) return;
  const r = profEl.getBoundingClientRect();
  const t = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) / r.width;
  const d = Math.min(profData.own, Math.max(0, Math.min(1, t)) * profData.scale);
  let i = profData.xs.findIndex((x) => x >= d); if (i < 0) i = profData.xs.length - 1;
  const p = profData.c[i];
  if (!profMarker) { const el = document.createElement('div'); el.className = 'pm'; profMarker = new maplibregl.Marker({ element: el }); }
  profMarker.setLngLat([p[0], p[1]]).addTo(map);
  const tip = $('prof-tip');
  tip.style.display = 'block'; tip.style.left = Math.min(r.width - 90, Math.max(0, t * r.width)) + 'px';
  const sg = profSegs.find((g) => g.a <= i && i <= g.b);
  tip.textContent = `${fmt(d / 1000, 1)} km · ${fmt(p[2])} m` + (sg ? ` · ${fmt(sg.slope, 1)} %` : '');
}
function profLeave() { if (profMarker) profMarker.remove(); $('prof-tip').style.display = 'none'; }
profEl.addEventListener('mousemove', profMove);
profEl.addEventListener('touchmove', profMove, { passive: true });
profEl.addEventListener('touchstart', profMove, { passive: true });
profEl.addEventListener('mouseleave', profLeave);
profEl.addEventListener('touchend', profLeave);

/* ---------- collapsible panels (the ▲ / ▼ triangles of the app) ---------- */
let folded = store.get('folded', {});
const CHIP_ICON = { 'p-routes': 'route', 'p-projects': 'users', bot: 'mountain' };
function makeChip(el, id) {
  const b = document.createElement('button');
  b.className = 'card chip ' + (id === 'bot' ? 'chip-bot' : 'chip-panel'); b.dataset.for = id; b.setAttribute('aria-label', 'Open');
  b.innerHTML = `<svg class="i" viewBox="0 0 24 24">${ICONS[CHIP_ICON[id]]}</svg>`;
  b.onclick = () => setFold(el, id, false);
  document.body.appendChild(b);
}
function syncChips() {
  document.querySelectorAll('.chip').forEach((b) => {
    const el = b.dataset.for === 'bot' ? $('bot') : $(b.dataset.for);
    b.style.display = el.classList.contains('collapsed') && (b.dataset.for === 'bot' || el.classList.contains('show')) ? 'flex' : 'none';
  });
}
function setFold(el, id, on, keep = true) {
  el.classList.toggle('collapsed', on);
  if (keep) { folded[id] = on; store.set('folded', folded); }
  sizeUi(); syncChips();
}
document.querySelectorAll('.panel').forEach((p) => {
  const h = p.querySelector('h3'); if (!h || p.id === 'p-menu' || p.id === 'p-routes' || p.id === 'p-projects' || p.id === 'p-layers') return;
  h.classList.add('cap'); h.insertAdjacentHTML('beforeend', '<span class="tri">▼</span>'); makeChip(p, p.id);
  h.onclick = () => setFold(p, p.id, !p.classList.contains('collapsed'));
  if (folded[p.id]) setFold(p, p.id, true);
});
$('bhead').insertAdjacentHTML('beforeend', '<span class="tri">▼</span>'); makeChip($('bot'), 'bot');
$('bhead').onclick = () => setFold($('bot'), 'bot', !$('bot').classList.contains('collapsed'));
if (folded.bot) setFold($('bot'), 'bot', true);
function sizeUi() { document.documentElement.style.setProperty('--bh', ($('bot').classList.contains('collapsed') ? 44 : $('bot').offsetHeight) + 'px'); }
new ResizeObserver(sizeUi).observe($('bot'));
sizeUi();

/* ---------- UI ---------- */
function toast(msg) { const t = $('toast'); t.textContent = msg; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => (t.style.display = 'none'), 3500); }
function showPanel(id) {
  const open = $(id).classList.contains('show');
  document.querySelectorAll('.panel').forEach((p) => p.classList.remove('show'));
  document.querySelectorAll('.tab').forEach((t) => { t.classList.remove('on'); const tri = t.querySelector('.tri'); if (tri) tri.textContent = '▲'; });
  if (!open) { $(id).classList.add('show'); const t = document.querySelector(`.tab[data-p=${id}]`); if (t) { t.classList.add('on'); t.querySelector('.tri').textContent = '▼'; } }
  if (id !== 'p-menu') store.set('tab', open ? '' : id);
  syncChips();
}
document.querySelectorAll('.tab').forEach((t) => { t.insertAdjacentHTML('beforeend', '<span class="tri">▲</span>'); t.onclick = () => showPanel(t.dataset.p); });
$('b-menu').onclick = () => showPanel('p-menu');
function setPlanning(on) {
  planning = on;
  $('plan').classList.toggle('on', planning); $('planner').classList.toggle('hide', !planning);
  map.getCanvas().style.cursor = planning ? 'crosshair' : '';
  planLabels();
}
function planLabels() {
  $('plan-t').textContent = planning ? (pts.length ? 'Editing route' : 'Plan route') : pts.length ? 'Edit route' : 'Plan route';
  $('plan-s').textContent = planning ? 'Tap the map to add points, drag a point to move it' : pts.length ? 'Add or move points' : 'Tap the map to add points';
  $('sel-title').firstChild.textContent = R().name + (R().author ? ' · by ' + R().author : '');
  $('bhead-t').textContent = R().name;
}
$('plan').onclick = () => setPlanning(!planning);
$('fin').onclick = () => setPlanning(false);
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
$('m-theme').onclick = () => { themePref = { auto: 'light', light: 'dark', dark: 'auto' }[themePref]; store.set('theme', themePref); applyTheme(); syncBaseToTheme(); };
$('accents').innerHTML = ACCENTS.map((c) => `<button class="sw round" data-a="${c}" style="background:${c}" aria-label="Colour ${c}"></button>`).join('');
function markAccent() { document.querySelectorAll('[data-a]').forEach((e) => e.classList.toggle('on', e.dataset.a === accent)); }
document.querySelectorAll('[data-a]').forEach((e) => (e.onclick = () => { accent = e.dataset.a; store.set('accent', accent); applyTheme(); markAccent(); }));
markAccent();
$('m-reset').onclick = () => { try { Object.keys(localStorage).filter((k) => k.startsWith('senda.')).forEach((k) => localStorage.removeItem(k)); } catch {} routes = [newRoute(1)]; selectRoute(0); toast('Forgotten'); };

/* several routes: select, colour, show/hide, delete, compare */
function saveRoutes() {
  const round = (c) => c.map((p) => p.map((v, k) => (k < 2 ? Math.round(v * 1e5) / 1e5 : Math.round(v))));
  const data = routes.filter((r) => !r.project).map((r) => ({ name: r.name, color: r.color, visible: r.visible, pts: r.pts, legs: r.legs.map((l) => round(l.c)) }));
  store.set('active', Math.max(0, routes.filter((r) => !r.project).indexOf(R())));
  store.set('routes', data);
}
function addRoute(name) {
  const n = routes.length + 1;
  const r = newRoute(n);
  if (name) r.name = name;
  const used = new Set(routes.map((x) => x.color));
  r.color = COLORS.find((c) => !used.has(c)) || r.color;
  routes.push(r);
  selectRoute(routes.length - 1);
}
function selectRoute(i) {
  active = i; pts = routes[i].pts; legs = routes[i].legs;
  if (pts.length > 1 && legs.length !== pts.length - 1) legs = routes[i].legs = pts.slice(1).map((p, k) => ({ c: [pts[k], p] }));
  setPlanning(!routes[i].author && !pts.length);
  drawRoute();
}
function renderRoutes() {
  planLabels();
  const box = $('routes-list');
  box.innerHTML = routes.map((r, i) => {
    const m = metrics(allCoords(r.legs));
    const info = m ? `${fmt(m.dist / 1000, 1)} km${m.hasZ ? ` · +${fmt(m.up)} m · ${time(m.hours)}` : ''}` : 'Empty';
    return `<div class="row rr ${i === active ? 'sel' : ''}" data-r="${i}"><button class="sw" data-c="${i}" style="background:${r.color}" aria-label="Colour"></button><div class="rn">${r.name}<small>${r.author ? 'by ' + r.author + ' · ' : ''}${info}</small></div><button class="bare" data-v="${i}" aria-label="Show or hide"><svg class="i" viewBox="0 0 24 24" style="opacity:${r.visible ? 1 : .35}">${ICONS[r.visible ? 'eye' : 'eye-off']}</svg></button><button class="bare" data-x="${i}" aria-label="Delete"><svg class="i" viewBox="0 0 24 24">${ICONS['x']}</svg></button></div>`;
  }).join('');
  box.querySelectorAll('[data-r]').forEach((e) => (e.onclick = (ev) => {
    const t = ev.target.closest('button');
    const i = +e.dataset.r;
    if (t && t.dataset.c !== undefined) { routes[i].color = COLORS[(COLORS.indexOf(routes[i].color) + 1) % COLORS.length]; drawRoute(); return; }
    if (t && t.dataset.v !== undefined) { routes[i].visible = !routes[i].visible; drawRoute(); return; }
    if (t && t.dataset.x !== undefined) { routes.splice(i, 1); if (!routes.length) routes.push(newRoute(1)); selectRoute(Math.min(active > i ? active - 1 : active, routes.length - 1)); return; }
    if (i !== active) { selectRoute(i); return; }
    if (ev.target.closest('.rn') && !routes[i].author) rename(e, i);
  }));
}
function rename(row, i) {
  const rn = row.querySelector('.rn');
  rn.innerHTML = `<input class="rname" value="${routes[i].name.replace(/"/g, '&quot;')}" maxlength="40">`;
  const inp = rn.firstChild; inp.focus(); inp.select();
  const done = () => { routes[i].name = inp.value.trim() || routes[i].name; drawRoute(); };
  inp.onblur = done; inp.onkeydown = (e) => { if (e.key === 'Enter') inp.blur(); if (e.key === 'Escape') { inp.value = routes[i].name; inp.blur(); } };
  inp.onclick = (e) => e.stopPropagation();
}
$('r-new').onclick = () => addRoute();

/* projects: a shared space with the routes of several people (test mode: kept on this device) */
let projects = store.get('projects', []);
let openProject = null;
const myName = () => store.get('me', 'Me');
const saveProjects = () => store.set('projects', projects);
function renderProjects() {
  const list = $('proj-list'), one = $('proj-open');
  if (openProject === null) {
    one.classList.add('hide'); list.classList.remove('hide');
    list.innerHTML = projects.map((p, i) => `<div class="row" data-p="${i}"><span data-i="users"></span><div>${p.name}<small>${p.routes.length} route${p.routes.length === 1 ? '' : 's'}</small></div></div>`).join('') +
      `<div class="row" id="p-new"><span data-i="route"></span><div>New project<small>A space to plan routes with friends</small></div></div>
       <div class="row hide" id="p-new-box"><input id="p-name" placeholder="Project name"><button class="tab" id="p-create" style="height:36px">Create</button></div>`;
    list.querySelectorAll('[data-i]').forEach((e) => e.insertAdjacentHTML('afterbegin', `<svg class="i" viewBox="0 0 24 24">${ICONS[e.dataset.i]}</svg>`));
    list.querySelectorAll('[data-p]').forEach((e) => (e.onclick = () => enterProject(+e.dataset.p)));
    $('p-new').onclick = () => { $('p-new-box').classList.toggle('hide'); $('p-name').focus(); };
    $('p-create').onclick = () => {
      const name = $('p-name').value.trim() || 'New project';
      projects.push({ id: Math.random().toString(36).slice(2, 10), name, routes: [] }); saveProjects(); enterProject(projects.length - 1);
    };
    return;
  }
  const p = projects[openProject];
  list.classList.add('hide'); one.classList.remove('hide');
  const link = `${location.origin}${location.pathname}?espaco=${p.id}`;
  one.innerHTML = `<div class="row" id="p-back"><span data-i="chevron-left"></span><div>${p.name}<small>Back to all projects</small></div></div>
    <div class="row" id="p-add"><span data-i="route"></span><div>Add my route here<small>The selected route: ${R().name}</small></div></div>
    <div class="row" id="p-copy"><span data-i="link"></span><div>Copy link<small>Send it to friends so they add theirs</small></div></div>
    <h3>Routes in this project</h3>` +
    (p.routes.length ? p.routes.map((r, i) => `<div class="row" data-d="${i}"><span class="sw" style="background:${r.color}"></span><div>${r.name}<small>by ${r.author}</small></div>${r.author === myName() ? `<svg class="i" viewBox="0 0 24 24">${ICONS['x']}</svg>` : ''}</div>`).join('') : '<div class="badge">No routes yet</div>') +
    `<div class="row" id="p-del"><span data-i="trash-2"></span><div>Delete project</div></div>`;
  one.querySelectorAll('[data-i]').forEach((e) => e.insertAdjacentHTML('afterbegin', `<svg class="i" viewBox="0 0 24 24">${ICONS[e.dataset.i]}</svg>`));
  $('p-back').onclick = leaveProject;
  $('p-add').onclick = () => {
    const r = R(); if (!r.legs.length) return toast('Draw or open a route first');
    p.routes.push({ name: r.name, author: myName(), color: r.color, pts: r.pts, legs: r.legs.map((l) => l.c) }); saveProjects(); enterProject(openProject);
  };
  $('p-copy').onclick = async () => { try { await navigator.clipboard.writeText(link); toast('Link copied'); } catch { toast(link); } };
  $('p-del').onclick = () => { leaveProject(); projects.splice(projects.indexOf(p), 1); saveProjects(); renderProjects(); };
  one.querySelectorAll('[data-d]').forEach((e) => (e.onclick = (ev) => {
    if (!ev.target.closest('svg')) return;
    p.routes.splice(+e.dataset.d, 1); saveProjects(); enterProject(openProject);
  }));
}
function projectRoutesOnMap(on) {
  const cur = R();
  routes = routes.filter((r) => !r.project);
  if (on) projects[openProject].routes.filter((r) => r.author !== myName()).forEach((r) => routes.push({ id: Math.random(), name: r.name, color: r.color, visible: true, project: true, author: r.author, pts: r.pts, legs: r.legs.map((c) => ({ c })) }));
  active = Math.max(0, routes.indexOf(cur)); pts = routes[active].pts; legs = routes[active].legs;
  drawRoute();
}
function enterProject(i) { openProject = i; projectRoutesOnMap(true); renderProjects(); }
function leaveProject() { openProject = null; projectRoutesOnMap(false); renderProjects(); }

/* layers panel */
function renderLayers() {
  $('bases').innerHTML = BASES.map((b) => `<div class="row ${b.id === base ? 'sel' : ''}" data-b="${b.id}"><span data-i="map"></span><div>${b.label}</div></div>`).join('');
  $('overlays').innerHTML = OVERLAYS.map((o) => `<div class="row ${overlays[o.id] ? 'sel' : ''}" data-o="${o.id}"><span data-i="mountain"></span><div>${o.label}<small>${o.sub}</small></div></div>`).join('');
  $('viewopts').innerHTML = [['markers', 'Distance markers', 'A number every few km'], ['arrows', 'Direction arrows', 'Along the route'], ['slope', 'Slope colours', 'On the route and the profile']].map(([k, l, sub]) => `<div class="row ${opts[k] ? 'sel' : ''}" data-v="${k}"><span data-i="route"></span><div>${l}<small>${sub}</small></div></div>`).join('');
  document.querySelectorAll('#p-layers [data-i]').forEach((e) => !e.querySelector(':scope > svg') && e.insertAdjacentHTML('afterbegin', `<svg class="i" viewBox="0 0 24 24">${ICONS[e.dataset.i]}</svg>`));
  $('tolrow').onclick = () => { opts.tol = SLOPE_TOLS[(SLOPE_TOLS.indexOf(opts.tol) + 1) % SLOPE_TOLS.length]; store.set('opts', opts); drawRoute(); renderLayers(); };
  $('tolv').textContent = opts.tol + ' m';
  document.querySelectorAll('[data-v]').forEach((e) => (e.onclick = () => {
    const k = e.dataset.v; opts[k] = !opts[k]; store.set('opts', opts);
    if (k === 'slope') drawRoute();
    else if (k === 'arrows') ['route-arrows', 'others-arrows'].forEach((id) => map.getLayer(id) && map.setLayoutProperty(id, 'visibility', opts.arrows ? 'visible' : 'none'));
    else drawMarkers();
    renderLayers();
  }));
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
function fitAll() {
  const b = new maplibregl.LngLatBounds(); let any = false;
  routes.forEach((r) => r.legs.forEach((l) => l.c.forEach((p) => { b.extend([p[0], p[1]]); any = true; })));
  if (any) map.fitBounds(b, { padding: 80, duration: 600 });
}
async function loadGpxFiles(files) {
  let n = 0, last = 0;
  for (const f of files) {
    const doc = new DOMParser().parseFromString(await f.text(), 'text/xml');
    let nodes = [...doc.getElementsByTagName('trkpt')];
    if (!nodes.length) nodes = [...doc.getElementsByTagName('rtept')];
    const c = nodes.map((nd) => { const ele = nd.getElementsByTagName('ele')[0]; const p = [parseFloat(nd.getAttribute('lon')), parseFloat(nd.getAttribute('lat'))]; if (ele) p.push(parseFloat(ele.textContent)); return p; }).filter((p) => !isNaN(p[0]) && !isNaN(p[1]));
    if (c.length < 2) { toast('No track points in ' + f.name); continue; }
    const nm = f.name.replace(/\.gpx$/i, '') || undefined;
    if (routes[active] && !routes[active].legs.length && !routes[active].pts.length) { if (nm) routes[active].name = nm; } else addRoute(nm);
    pts = [c[0].slice(0, 2), c[c.length - 1].slice(0, 2)]; legs = [{ c }];
    setPlanning(false); drawRoute(); n++;
  }
  if (!n) return;
  if (n > 1) fitAll(); else fitRoute();
  showPanel('p-routes');
  toast(n === 1 ? 'Route loaded' : n + ' routes loaded');
}
$('file').multiple = true;
$('file').onchange = async (e) => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) await loadGpxFiles(fs); };
let dragN = 0;
addEventListener('dragenter', (e) => { e.preventDefault(); dragN++; document.body.classList.add('dropping'); });
addEventListener('dragover', (e) => e.preventDefault());
addEventListener('dragleave', () => { if (--dragN <= 0) { dragN = 0; document.body.classList.remove('dropping'); } });
addEventListener('drop', async (e) => {
  e.preventDefault(); dragN = 0; document.body.classList.remove('dropping');
  const fs = [...e.dataTransfer.files].filter((f) => /\.gpx$/i.test(f.name));
  if (!fs.length) return toast('Drop .gpx files');
  await loadGpxFiles(fs);
});
$('r-save').onclick = () => {
  const c = allCoords(); if (c.length < 2) return toast('Nothing to save yet');
  const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Senda Maps" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Senda route</name><trkseg>\n` +
    c.map((p) => `<trkpt lat="${p[1].toFixed(6)}" lon="${p[0].toFixed(6)}">${typeof p[2] === 'number' ? `<ele>${p[2]}</ele>` : ''}</trkpt>`).join('\n') + `\n</trkseg></trk></gpx>`;
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' })); a.download = 'senda-route.gpx'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};

/* start */
setActivity(); renderLayers(); renderRoutes(); renderProjects();
document.querySelectorAll('.panel').forEach((p) => p.classList.remove('show'));
document.querySelectorAll('.tab').forEach((t) => t.classList.remove('on'));
{ const t = innerWidth < 760 ? '' : store.get('tab', 'p-routes'); if (t) showPanel(t); }
setPlanning(!pts.length);
