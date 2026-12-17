// Reglas de las ediciones de la newsletter (data/newsletter/AAAA-MM-DD.json). Las usa build.mjs, que no publica
// si alguna falla, y la rutina semanal antes de subir una edición nueva.
// Uso: node scripts/newsletter/validar.mjs [--enlaces]   (--enlaces abre cada enlace; solo funciona con internet libre)
import fs from "node:fs";
import { pathToFileURL } from "node:url";

// Revistas de impacto y en abierto que valen para «El estudio del mes».
export const OPEN_JOURNALS = ["PLOS ONE", "PLOS Medicine", "PLOS Biology", "Scientific Reports", "Nature Communications",
  "Communications Medicine", "Communications Biology", "npj Aging", "npj Dementia", "npj Science of Learning", "eLife",
  "BMJ Open", "JAMA Network Open", "eClinicalMedicine", "eBioMedicine", "The Lancet Healthy Longevity",
  "Alzheimer's & Dementia: Translational Research & Clinical Interventions", "Alzheimer's Research & Therapy",
  "BMC Medicine", "BMC Geriatrics", "BMC Public Health", "Frontiers in Aging Neuroscience", "Frontiers in Human Neuroscience",
  "Frontiers in Psychology", "Nutrients", "Brain Sciences", "Journal of Clinical Medicine", "International Journal of Environmental Research and Public Health",
  "Healthcare", "Geriatrics", "Behavioral Sciences", "Neurology International"];
const DAY = 864e5;
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / DAY);
// Un enlace «directo»: https, con ruta propia (no la portada ni una sección corta del medio).
export const isDeep = u => { try { const x = new URL(u); const segs = x.pathname.split("/").filter(Boolean); return x.protocol === "https:" && segs.length > 0 && (segs.at(-1).length >= 8 || /\d/.test(x.pathname)); } catch { return false; } };
export const editionUrls = ed => [ed.estudio?.url, ...(ed.noticias || []).map(n => n.url), ed.jon?.url, ed.evalua?.url, ed.idea?.fuente?.url].filter(Boolean);

export function editionProblems(ed, all = [ed]) {
  const out = [], need = (c, m) => { if (!c) out.push(m); };
  const sorted = [...all].sort((a, b) => a.semana.localeCompare(b.semana));
  const i = sorted.findIndex(x => x.semana === ed.semana);
  need(/^\d{4}-\d{2}-\d{2}$/.test(ed.semana) && new Date(ed.semana).getUTCDay() === 1, "semana tiene que ser un lunes AAAA-MM-DD");
  need(ed.numero === i + 1, `numero tiene que ser ${i + 1} (ediciones en orden, sin huecos)`);
  need(ed.asunto && ed.asunto.length <= 90, "asunto obligatorio, 90 caracteres como mucho");
  need(ed.preheader && ed.preheader.length <= 140, "preheader obligatorio, 140 caracteres como mucho");
  need(ed.titular && ed.intro, "titular e intro obligatorios");
  const e = ed.estudio || {};
  need(OPEN_JOURNALS.includes(e.revista), `estudio.revista tiene que ser una revista abierta de la lista (${e.revista})`);
  need(e.fecha && days(e.fecha, ed.semana) >= 0 && days(e.fecha, ed.semana) <= 35, "estudio.fecha: publicado en el mes anterior a la semana");
  need(/^10\.\d{4,}\//.test(e.doi || ""), "estudio.doi obligatorio");
  need(isDeep(e.url), "estudio.url: enlace directo al artículo");
  need(e.tituloEs && e.titulo && Array.isArray(e.resumen) && e.resumen.length >= 2 && e.resumen.length <= 4 && e.paraTi && e.limite, "estudio: tituloEs, titulo, resumen (2-4 párrafos), paraTi y limite");
  const ns = ed.noticias || [];
  need(ns.length === 2, "noticias: exactamente 2");
  ns.forEach((n, k) => {
    need(n.titulo && n.medio && n.resumen && n.paraTi, `noticia ${k + 1}: titulo, medio, resumen y paraTi`);
    need(n.fecha && days(n.fecha, ed.semana) >= 0 && days(n.fecha, ed.semana) <= 35, `noticia ${k + 1}: del mes anterior a la semana`);
    need(isDeep(n.url), `noticia ${k + 1}: enlace directo a la noticia`);
  });
  if (ed.jon) need(ed.jon.titulo && ed.jon.medio && ed.jon.resumen && isDeep(ed.jon.url), "jon: titulo, medio, resumen y enlace directo");
  const window = sorted.slice(Math.max(0, i - 2), i + 1);
  need(window.length < 3 || window.some(x => x.jon), "firma de Jon Andoni: al menos una en cada 3 ediciones seguidas");
  const ev = ed.evalua || {};
  need(ev.nombre && ev.quien && ev.que && ev.coste && isDeep(ev.url), "evalua: nombre, quien, que, coste y enlace directo a la prueba");
  const cog = /(^|\.)cognifit\.com$/.test((() => { try { return new URL(ev.url).hostname; } catch { return ""; } })());
  need(!!ev.cognifit === cog, "evalua.cognifit tiene que decir si la prueba es de CogniFit");
  need(!!ev.cognifit === (ed.numero % 2 === 1), `evalua: CogniFit va en las ediciones impares (esta es la ${ed.numero})`);
  need(ed.idea?.titulo && ed.idea?.texto && isDeep(ed.idea?.fuente?.url), "idea: titulo, texto y fuente con enlace directo");
  const before = sorted.slice(0, i).flatMap(editionUrls).filter(u => u !== ed.idea?.fuente?.url);
  for (const u of [e.url, ...ns.map(n => n.url), ed.jon?.url]) if (u && before.includes(u)) out.push(`enlace repetido de una edición anterior: ${u}`);
  return out;
}

// Comprueba que cada enlace abre de verdad su página (no un error ni la portada). 401/403/429: no se puede saber.
export async function checkLinks(urls) {
  const res = [];
  for (const url of urls) {
    try {
      const r = await fetch(url, { redirect: "follow", headers: { "user-agent": "Mozilla/5.0 (compatible; saludcognitiva-enlaces/1.0)", "accept-language": "es-ES,es;q=0.9" }, signal: AbortSignal.timeout(20000) });
      const home = new URL(r.url).pathname.replace(/\/$/, "") === "" && new URL(url).pathname.replace(/\/$/, "") !== "";
      res.push({ url, status: r.status, ok: r.ok && !home, unsure: [401, 403, 429].includes(r.status), note: home ? "redirige a la portada" : r.ok ? "" : `error ${r.status}` });
    } catch (err) { res.push({ url, status: 0, ok: false, unsure: false, note: err.message }); }
  }
  return res;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = fs.readdirSync("data/newsletter").filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
  const all = files.map(f => JSON.parse(fs.readFileSync(`data/newsletter/${f}`, "utf8")));
  let bad = 0;
  for (const ed of all) { const p = editionProblems(ed, all); bad += p.length; console.log(`${ed.semana} (nº ${ed.numero}): ${p.length ? "\n  - " + p.join("\n  - ") : "bien"}`); }
  if (process.argv.includes("--enlaces")) for (const r of await checkLinks(all.flatMap(editionUrls))) { console.log(`${r.ok ? "✓" : r.unsure ? "?" : "✗"} ${r.status} ${r.url} ${r.note}`); if (!r.ok && !r.unsure) bad++; }
  process.exit(bad ? 1 : 0);
}
