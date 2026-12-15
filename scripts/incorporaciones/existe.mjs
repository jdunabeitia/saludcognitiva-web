// Ayuda barata para la incorporación quincenal: evita tener que leer los ficheros de data/.
//   node scripts/incorporaciones/existe.mjs                 → fichas por comunidad autónoma y por qué empezar
//   node scripts/incorporaciones/existe.mjs "Nombre" url…   → dice si cada nombre o dominio ya está en el portal
import fs from "node:fs";
const norm = s => (s || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const all = [];
for (const f of fs.readdirSync("data").filter(f => /^(products|services|pros|evaluation)/.test(f) && f.endsWith(".mjs")))
  all.push(...(await import(`../../data/${f}`)).default.map(x => ({ ...x, tipo: f.split(/[-.]/)[0] })));
const args = process.argv.slice(2);
if (!args.length) {
  const c = {}; for (const x of all.filter(x => x.tipo === "pros")) c[x.ccaa] = (c[x.ccaa] || 0) + 1;
  const ccaa = ["Andalucía", "Aragón", "Asturias", "Illes Balears", "Canarias", "Cantabria", "Castilla-La Mancha", "Castilla y León", "Cataluña", "Comunitat Valenciana", "Extremadura", "Galicia", "La Rioja", "Comunidad de Madrid", "Región de Murcia", "Navarra", "País Vasco", "Ceuta", "Melilla"].sort((a, b) => (c[a] || 0) - (c[b] || 0));
  console.log(`Profesionales por comunidad (de menos a más): ${ccaa.map(k => `${k} ${c[k] || 0}`).join(", ")}`);
  console.log(`Esta vez, profesionales de: ${ccaa.filter(k => !["Ceuta", "Melilla"].includes(k)).slice(0, 3).join(", ")}`);
  console.log(`Totales: ${["products", "services", "pros"].map(t => `${t} ${all.filter(x => x.tipo === t).length}`).join(", ")}`);
} else for (const a of args) {
  const h = host(a), n = norm(a);
  const hit = all.find(x => (h && host(x.url) === h) || (!h && n.length > 3 && (norm(x.name) === n || norm(x.name).includes(n))));
  console.log(`${hit ? "YA ESTÁ" : "nuevo  "} ${a}${hit ? ` → ${hit.name} (${hit.tipo})` : ""}`);
}
