// Revisa todos los enlaces de productos, servicios, recursos de evaluación y profesionales.
// Los rotos (comprobados dos veces) se apuntan en data/enlaces-rotos.json y la web deja de mostrar esas fichas;
// si un enlace vuelve a funcionar, la ficha reaparece sola. Los de los artículos solo se informan.
// Uso: node scripts/revisar-enlaces.mjs   (lo lanza cada semana GitHub Actions, «Revisar enlaces»)
import fs from "node:fs";
import { checkMany, checkUrl } from "./lib/enlaces.mjs";

const groups = { products: "producto", services: "servicio", evaluation: "recurso de evaluación", pros: "profesional", articles: "artículo" };
const items = [];
for (const [prefix, label] of Object.entries(groups))
  for (const f of fs.readdirSync("data").filter(f => f.startsWith(prefix) && f.endsWith(".mjs")).sort())
    for (const x of (await import(`../data/${f}`)).default) {
      const url = x.url || x.source?.url;
      if (url && !x.partner) items.push({ url, label, removable: prefix !== "articles", name: x.name || x.title, file: f });
    }
const byUrl = new Map();
for (const it of items) { if (!byUrl.has(it.url)) byUrl.set(it.url, []); byUrl.get(it.url).push(it); }
const urls = [...byUrl.keys()];
console.log(`Comprobando ${urls.length} enlaces…`);
const res = await checkMany(urls);
// Segunda comprobación de los rotos, un minuto después, para no retirar nada por un fallo pasajero
const broken1 = urls.filter(u => res.get(u).estado === "roto");
if (broken1.length) { await new Promise(r => setTimeout(r, 60000)); for (const u of broken1) res.set(u, await checkUrl(u)); }

const file = "data/enlaces-rotos.json";
const prev = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).enlaces || {} : {};
const today = new Date().toISOString().slice(0, 10);
const enlaces = {};
for (const u of urls) {
  const r = res.get(u);
  if (r.estado === "ok") continue;
  const its = byUrl.get(u);
  const estado = r.estado === "roto" && its.some(i => i.removable) ? "roto" : r.estado === "roto" ? "roto-articulo" : "dudoso";
  enlaces[u] = { estado, motivo: r.motivo, desde: prev[u]?.estado === estado ? prev[u].desde : today, fichas: its.map(i => `${i.label}: ${i.name}`) };
}
const count = e => Object.values(enlaces).filter(x => x.estado === e).length;
fs.writeFileSync(file, JSON.stringify({ revisado: today, total: urls.length, enlaces }, null, 1) + "\n");
const restored = Object.keys(prev).filter(u => prev[u].estado === "roto" && !enlaces[u]);
const newly = Object.keys(enlaces).filter(u => enlaces[u].estado === "roto" && prev[u]?.estado !== "roto");
const lines = [
  `## Revisión de enlaces (${today})`,
  `- Enlaces comprobados: **${urls.length}**`,
  `- Rotos (fichas retiradas de la web): **${count("roto")}**${newly.length ? `, ${newly.length} nuevos` : ""}`,
  `- Rotos en artículos (se mantienen; revisar la fuente): **${count("roto-articulo")}**`,
  `- Dudosos (la web bloquea robots o falló un momento; se mantienen): **${count("dudoso")}**`,
  `- Recuperados (vuelven a mostrarse): **${restored.length}**`,
  "", "| Estado | Motivo | Ficha | Enlace |", "|---|---|---|---|",
  ...Object.entries(enlaces).filter(([, v]) => v.estado !== "dudoso").map(([u, v]) => `| ${v.estado} | ${v.motivo} | ${v.fichas.join("; ")} | ${u} |`),
];
console.log(lines.join("\n"));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
