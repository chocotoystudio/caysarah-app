// Lectura del sistema Victron del barco (VRM). El token vive solo en el servidor (VRM_TOKEN en Vercel).
// Solo responde a miembros del barco con sesión válida en Supabase.
import { resumir } from "./_vrm.js";

const VRM = "https://vrmapi.victronenergy.com/v2";
const SITE = process.env.VRM_SITE || "906190";

async function esMiembro(req) {
  const url = process.env.VITE_SUPABASE_URL, key = process.env.VITE_SUPABASE_ANON_KEY;
  const auth = req.headers.authorization || "";
  if (!url || !key || !auth.startsWith("Bearer ")) return false;
  const r = await fetch(`${url}/rest/v1/miembros?select=rol&limit=1`, { headers: { apikey: key, Authorization: auth } });
  if (!r.ok) return false;
  const rows = await r.json();
  return Array.isArray(rows) && rows.length > 0;
}

async function vrm(path, token) {
  const r = await fetch(VRM + path, { headers: { "X-Authorization": "Token " + token } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.success === false) throw Object.assign(new Error(j.errors || "VRM " + r.status), { status: r.status });
  return j;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  try {
    if (!(await esMiembro(req))) return res.status(401).json({ ok: false, error: "Sin acceso" });
    const token = process.env.VRM_TOKEN;
    if (!token) return res.status(503).json({ ok: false, error: "Falta configurar VRM_TOKEN en Vercel" });
    const me = await vrm("/users/me", token);
    const lista = await vrm(`/users/${me.user.id}/installations?extended=1&idSite=${encodeURIComponent(SITE)}`, token);
    const inst = (lista.records || [])[0];
    if (!inst) return res.status(404).json({ ok: false, error: "La instalación no está en esta cuenta de VRM" });
    return res.status(200).json({ ok: true, ...resumir(inst) });
  } catch (e) {
    return res.status(e.status === 401 || e.status === 403 ? 502 : 500).json({ ok: false, error: e.status === 401 ? "El token de VRM no es válido o fue revocado" : "No se pudo leer VRM" });
  }
}
