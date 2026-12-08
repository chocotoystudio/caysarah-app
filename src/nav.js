// Navegación: mapa náutico (Leaflet), rutas de viaje desde GPX y cálculos de millas/tiempos.
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export const PUERTO = [10.2246, -64.6406]; // Puerto La Cruz
const NM = 1852;

/* ---------- capas ---------- */
const CAPAS = {
  oceano: () => L.layerGroup([
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, maxNativeZoom: 10, attribution: "Esri, GEBCO, NOAA" }),
    L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, maxNativeZoom: 10 }),
  ]),
  profundidad: () => L.tileLayer("https://tiles.emodnet-bathymetry.eu/2020/baselayer/web_mercator/{z}/{x}/{y}.png", { maxZoom: 16, maxNativeZoom: 12, attribution: "EMODnet Bathymetry" }),
  calles: () => L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "© OpenStreetMap" }),
};
const isobatas = () => L.tileLayer("https://tiles.arcgis.com/tiles/C8EMgrsFcRFL6LrL/arcgis/rest/services/GEBCO_contours/MapServer/tile/{z}/{y}/{x}", { maxZoom: 16, maxNativeZoom: 10, opacity: 0.85, attribution: "GEBCO" });
const marcas = () => L.tileLayer("https://tiles.openseamap.org/seamark/{z}/{x}/{y}.png", { maxZoom: 18, attribution: "OpenSeaMap" });

/* ---------- mapa persistente (se reubica en cada render, como el video del hero) ---------- */
let M = null, base = null, baseId = "", capaIso = null, capaMarcas = null, capaRutas = null, marcaBarco = null, ultimoEncuadre = "";
const caja = document.createElement("div");
caja.className = "navmap-in";

function asegurar() {
  if (M) return;
  M = L.map(caja, { zoomControl: true, attributionControl: true, worldCopyJump: true }).setView(PUERTO, 10);
  capaRutas = L.layerGroup().addTo(M);
}
export function mapaCapas({ fondo = "oceano", iso = true, sea = true } = {}) {
  asegurar();
  if (baseId !== fondo) { if (base) M.removeLayer(base); base = CAPAS[fondo]().addTo(M); base.bringToBack?.(); baseId = fondo; }
  if (iso && !capaIso) capaIso = isobatas().addTo(M); else if (!iso && capaIso) { M.removeLayer(capaIso); capaIso = null; }
  if (sea && !capaMarcas) capaMarcas = marcas().addTo(M); else if (!sea && capaMarcas) { M.removeLayer(capaMarcas); capaMarcas = null; }
}
/* Monta el mapa en el contenedor #navmap y dibuja rutas y barco */
export function montarMapa({ rutas = [], seleccion = null, barco = null, opciones = {} }) {
  const host = document.getElementById("navmap");
  if (!host) return;
  asegurar(); mapaCapas(opciones);
  if (caja.parentNode !== host) host.appendChild(caja);
  M.invalidateSize();
  capaRutas.clearLayers();
  let foco = null;
  for (const r of rutas) {
    if (!r.pts || r.pts.length < 2) continue;
    const sel = r.id === seleccion;
    const ll = r.pts.map((p) => [p[0], p[1]]);
    const linea = L.polyline(ll, { color: sel ? "#e8c58c" : "#5fb3c4", weight: sel ? 4 : 2.5, opacity: sel ? 1 : 0.55 }).addTo(capaRutas);
    linea.on("click", () => document.dispatchEvent(new CustomEvent("nav:ruta", { detail: r.id })));
    if (sel) {
      foco = linea.getBounds();
      L.circleMarker(ll[0], { radius: 6, color: "#fff", weight: 2, fillColor: "#2f8f6b", fillOpacity: 1 }).bindTooltip("Zarpe").addTo(capaRutas);
      L.circleMarker(ll[ll.length - 1], { radius: 6, color: "#fff", weight: 2, fillColor: "#c0392b", fillOpacity: 1 }).bindTooltip("Llegada").addTo(capaRutas);
    }
  }
  if (barco && isFinite(barco.lat) && isFinite(barco.lon)) {
    const icono = L.divIcon({ className: "barco-ic", html: `<span style="transform:rotate(${+barco.rumbo || 0}deg)"></span>`, iconSize: [26, 26] });
    if (!marcaBarco) marcaBarco = L.marker([barco.lat, barco.lon], { icon: icono, zIndexOffset: 1000 }).addTo(M);
    else marcaBarco.setLatLng([barco.lat, barco.lon]).setIcon(icono);
    marcaBarco.bindTooltip(barco.texto || "Cay Sarah");
  } else if (marcaBarco) { M.removeLayer(marcaBarco); marcaBarco = null; }
  // Encuadrar solo cuando cambia la selección, para no mover el mapa en cada sincronización
  const clave = String(seleccion || "") + "|" + (barco ? "b" : "");
  if (clave !== ultimoEncuadre) {
    ultimoEncuadre = clave;
    if (foco) M.fitBounds(foco, { padding: [30, 30], maxZoom: 12 });
    else if (barco && isFinite(barco.lat)) M.setView([barco.lat, barco.lon], 12);
    else { const todas = rutas.filter((r) => r.pts?.length > 1).flatMap((r) => r.pts.map((p) => [p[0], p[1]])); if (todas.length) M.fitBounds(L.latLngBounds(todas), { padding: [30, 30], maxZoom: 12 }); }
  }
}

/* ---------- GPX ---------- */
export function leerGPX(texto) {
  const doc = new DOMParser().parseFromString(texto, "application/xml");
  if (doc.querySelector("parsererror")) throw new Error("El archivo no es un GPX válido");
  let nodos = [...doc.getElementsByTagName("trkpt")];
  if (!nodos.length) nodos = [...doc.getElementsByTagName("rtept")];
  if (!nodos.length) throw new Error("El GPX no trae puntos de recorrido");
  const pts = nodos.map((n) => {
    const t = n.getElementsByTagName("time")[0]?.textContent;
    return [+n.getAttribute("lat"), +n.getAttribute("lon"), t ? Date.parse(t) : null];
  }).filter((p) => isFinite(p[0]) && isFinite(p[1]));
  const nombre = doc.getElementsByTagName("name")[0]?.textContent || "";
  return { pts, nombre };
}
const hav = (a, b) => { const R = 6371000, r = Math.PI / 180, dLa = (b[0] - a[0]) * r, dLo = (b[1] - a[1]) * r, x = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
/* Simplificación Douglas-Peucker aproximada (en grados) para guardar pocas posiciones */
function simplificar(pts, tol) {
  if (pts.length <= 2) return pts;
  const d = (p, a, b) => { const dx = b[1] - a[1], dy = b[0] - a[0]; if (!dx && !dy) return Math.hypot(p[1] - a[1], p[0] - a[0]); const t = Math.max(0, Math.min(1, ((p[1] - a[1]) * dx + (p[0] - a[0]) * dy) / (dx * dx + dy * dy))); return Math.hypot(p[1] - (a[1] + t * dx), p[0] - (a[0] + t * dy)); };
  let max = 0, idx = 0;
  for (let i = 1; i < pts.length - 1; i++) { const v = d(pts[i], pts[0], pts[pts.length - 1]); if (v > max) { max = v; idx = i; } }
  if (max <= tol) return [pts[0], pts[pts.length - 1]];
  return [...simplificar(pts.slice(0, idx + 1), tol).slice(0, -1), ...simplificar(pts.slice(idx), tol)];
}
/* Estadísticas de un recorrido: millas náuticas, duración, velocidades */
export function calcularRuta(pts, fuente = "GPX") {
  let m = 0, vmax = 0;
  for (let i = 1; i < pts.length; i++) {
    const seg = hav(pts[i - 1], pts[i]); m += seg;
    const dt = (pts[i][2] - pts[i - 1][2]) / 1000;
    if (dt >= 20) { const kn = seg / dt * 3600 / NM; if (kn < 45) vmax = Math.max(vmax, kn); }
  }
  const t0 = pts.find((p) => p[2])?.[2], t1 = [...pts].reverse().find((p) => p[2])?.[2];
  const dur = t0 && t1 && t1 > t0 ? (t1 - t0) / 1000 : null;
  let pocos = simplificar(pts, 0.00008);
  while (pocos.length > 1500) pocos = simplificar(pocos, 0.0004);
  return { pts: pocos.map((p) => [+p[0].toFixed(5), +p[1].toFixed(5), p[2] || null]), nm: m / NM, dur, vavg: dur ? (m / NM) / (dur / 3600) : null, vmax: vmax || null, inicio: t0 || null, fin: t1 || null, fuente };
}
export const fmtDur = (s) => { if (!s) return "—"; const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return h ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min`; };
