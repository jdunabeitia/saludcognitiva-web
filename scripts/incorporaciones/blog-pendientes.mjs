// Publicaciones del blog de CogniFit que aún no tienen resumen en Actualidad, de la más reciente a la más antigua.
// Uso: node scripts/incorporaciones/blog-pendientes.mjs [N]   (por defecto 12; muestra apartados y el comienzo del texto)
import fs from "node:fs";
const n = +(process.argv[2] || 12);
const posts = JSON.parse(fs.readFileSync("data/fuentes/blog-cognifit.json", "utf8")).posts;
const used = new Set();
for (const f of fs.readdirSync("data").filter(f => f.startsWith("articles") && f.endsWith(".mjs")))
  for (const a of (await import(`../../data/${f}`)).default) used.add(a.source?.url);
// Fuera noticias de la empresa y estudios de fármacos: no son material para Actualidad
const SKIP = /cognifit (en|participa|seleccionad|presenta)|healthnology|demo day|semaglutid|retatrutid|glp-1|péptidos/i;
const pending = posts.filter(p => !used.has(p.url) && !SKIP.test(p.title));
console.log(`${pending.length} publicaciones pendientes. Las ${Math.min(n, pending.length)} más recientes:\n`);
for (const p of pending.slice(0, n)) console.log(`## ${p.title}\nURL: ${p.url}\nFecha: ${p.date} · Etiquetas: ${p.categories.join(", ")}\nApartados: ${(p.headings || []).slice(0, 6).join(" / ")}\n${(p.body || p.excerpt).slice(0, 600)}\n`);
