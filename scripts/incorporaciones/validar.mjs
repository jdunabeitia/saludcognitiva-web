// Valida las fichas que añadió la incorporación quincenal y quita las que no cumplen, antes de publicar.
// Uso: node scripts/incorporaciones/validar.mjs AAAA-MM-DD [--solo-formato]
// Comprueba: campos obligatorios y valores permitidos, https, ids únicos, que no esté ya en el portal y que su enlace
// funcione. Reescribe los ficheros con lo válido y deja un resumen en docs/incorporaciones.md.
import fs from "node:fs";
import { checkMany } from "../lib/enlaces.mjs";

const date = process.argv[2];
const onlyFormat = process.argv.includes("--solo-formato");
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) { console.error("Uso: validar.mjs AAAA-MM-DD"); process.exit(1); }
const norm = s => (s || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const PRODUCT_CATS = ["Entrenamiento cognitivo (apps)", "Dispositivos y wearables", "Gadgets y hogar inteligente", "Sueño y descanso", "Meditación y bienestar mental", "Productividad y concentración", "Nutrición y suplementos", "Alimentación para el cerebro", "Ejercicio y movimiento", "Aprender algo nuevo", "Libros de divulgación", "Juegos de mesa y pasatiempos", "Puzles y pasatiempos de papel", "Audición y visión", "Ayudas para mayores y cuidadores", "Infancia y aprendizaje"];
const SERVICE_CATS = ["Psicología y psicoterapia", "Neuropsicología", "Neurología y unidades de memoria", "Logopedia y terapia ocupacional", "Coaching y desarrollo personal", "Formación y cursos", "Asociaciones y apoyo", "Cuidados y atención a domicilio", "Líneas de ayuda", "Directorios de profesionales", "Centros de día y residencias", "Rehabilitación y daño cerebral", "Infancia y atención temprana"];
const CCAA = ["Andalucía", "Aragón", "Asturias", "Illes Balears", "Canarias", "Cantabria", "Castilla-La Mancha", "Castilla y León", "Cataluña", "Comunitat Valenciana", "Extremadura", "Galicia", "La Rioja", "Comunidad de Madrid", "Región de Murcia", "Navarra", "País Vasco", "Ceuta", "Melilla"];
const BANNED = /\b(cura|curar|milagro|garantiza|garantizado|elimina el deterioro|previene el alzheimer|aumenta(r)? (el|tu) (ci|coeficiente)|homeopat|flores de bach|biodescodific|constelaciones familiares|reiki)\b/i;
const str = (x, k, min = 2) => typeof x[k] === "string" && x[k].trim().length >= min;
const rules = {
  products: x => [str(x, "id"), str(x, "name"), str(x, "brand"), PRODUCT_CATS.includes(x.category), str(x, "type"), str(x, "description", 60), Array.isArray(x.features) && x.features.length >= 2, Array.isArray(x.tags), !/cognifit/i.test(`${x.name} ${x.brand} ${x.url}`), !(x.type === "Suplemento" && !str(x, "evidence", 20))],
  services: x => [str(x, "id"), str(x, "name"), SERVICE_CATS.includes(x.category), str(x, "description", 60), ["España", "Online", ...CCAA].includes(x.scope), Array.isArray(x.tags), !/cognifit/i.test(`${x.name} ${x.url}`)],
  articles: x => [str(x, "slug"), str(x, "title"), ARTICLE_CATS.includes(x.category), x.source?.name === "Blog de CogniFit", /^https:\/\/blog\.cognifit\.com\/es\//.test(x.source?.url || ""), str(x, "summary", 120), Array.isArray(x.keyPoints) && x.keyPoints.length === 3, Array.isArray(x.keywords) && x.keywords.length >= 3, AUDIENCES.includes(x.audience)],
  pros: x => [str(x, "id"), str(x, "name"), ["Centro", "Consulta", "Profesional"].includes(x.kind), Array.isArray(x.specialties) && x.specialties.length && x.specialties.every(s => ["Psicología", "Neuropsicología", "Coaching"].includes(s)), CCAA.includes(x.ccaa), str(x, "city"), str(x, "summary", 60), Array.isArray(x.services), ["Presencial", "Online", "Presencial y online"].includes(x.modality), !(x.rating && !(x.rating <= 5 && x.reviews > 0 && str(x, "ratingSource")))],
};

const existing = { products: [], services: [], pros: [], articles: [] };
const files = {};
for (const kind of Object.keys(existing))
  for (const f of fs.readdirSync("data").filter(f => f.startsWith(kind) && f.endsWith(".mjs"))) {
    const list = (await import(`../../data/${f}?v=${Date.now()}`)).default;
    if (f === `${kind}-auto-${date}.mjs`) files[kind] = list; else existing[kind].push(...list);
  }
const ARTICLE_CATS = [...new Set(existing.articles.map(a => a.category))];
const AUDIENCES = [...new Set(existing.articles.map(a => a.audience))];
const urlOf = x => x.url || x.source?.url || "";
const nameOf = x => x.name || x.title || x.id || x.slug;
const ids = new Set(Object.values(existing).flat().map(x => x.id || "slug:" + x.slug));
const keyOf = (kind, x) => kind === "articles" ? urlOf(x) : kind === "products" ? norm(x.name) + "/" + norm(x.brand) : kind === "pros" ? norm(x.name) + "/" + norm(x.city) : norm(x.name);
const seen = { products: new Set(existing.products.map(x => keyOf("products", x))), services: new Set(existing.services.map(x => keyOf("services", x))), pros: new Set(existing.pros.map(x => keyOf("pros", x))), articles: new Set(existing.articles.map(x => keyOf("articles", x))) };
const hosts = new Set([...existing.products, ...existing.services, ...existing.pros].filter(x => !/doctoralia|topdoctors|psicologiaymente|amazon\.|psychologytoday|masquemedicos|paginasamarillas/.test(x.url || "")).map(x => host(x.url)));

const report = [];
const kept = {};
for (const [kind, list] of Object.entries(files)) {
  kept[kind] = [];
  for (const x of list || []) {
    const why = [];
    if (!rules[kind](x).every(Boolean)) why.push("faltan campos o valores no permitidos");
    if (!/^https:\/\//.test(urlOf(x))) why.push("enlace no https");
    if (BANNED.test(JSON.stringify(x))) why.push("promesas de salud o pseudociencia");
    if (ids.has(x.id || "slug:" + x.slug)) why.push("id repetido");
    if (seen[kind].has(keyOf(kind, x))) why.push("ya estaba en el portal");
    if (["services", "pros"].includes(kind) && hosts.has(host(x.url))) why.push("su web ya está en el portal");
    if (why.length) { report.push(`- Descartado (${kind}): ${nameOf(x)} — ${why.join(", ")}`); continue; }
    ids.add(x.id || "slug:" + x.slug); seen[kind].add(keyOf(kind, x)); if (["services", "pros"].includes(kind)) hosts.add(host(x.url));
    kept[kind].push(x);
  }
}
if (!onlyFormat) {
  const urls = [...new Set(Object.values(kept).flat().map(urlOf))];
  const res = await checkMany(urls, 8);
  for (const kind of Object.keys(kept)) kept[kind] = kept[kind].filter(x => {
    const r = res.get(urlOf(x));
    if (r.estado === "roto") { report.push(`- Descartado (${kind}): ${nameOf(x)} — enlace roto (${r.motivo})`); return false; }
    return true;
  });
}
for (const [kind, list] of Object.entries(kept)) {
  const f = `data/${kind}-auto-${date}.mjs`;
  if (!list.length) { if (fs.existsSync(f)) fs.unlinkSync(f); continue; }
  fs.writeFileSync(f, `// Incorporación automática del ${date}, validada por scripts/incorporaciones/validar.mjs\nexport default ${JSON.stringify(list, null, 1)};\n`);
}
const total = Object.values(kept).flat().length;
const summary = [`## ${date}`, `Incorporados: ${kept.articles?.length || 0} resúmenes del blog de CogniFit, ${kept.products?.length || 0} productos, ${kept.services?.length || 0} servicios, ${kept.pros?.length || 0} profesionales.`,
  ...Object.entries(kept).flatMap(([k, l]) => l.map(x => `- ${{ products: "Producto", services: "Servicio", pros: "Profesional", articles: "Resumen" }[k]}: ${nameOf(x)}${x.city ? ` (${x.city})` : ""} — ${urlOf(x)}`)), ...report, ""];
console.log(summary.join("\n"));
if (!onlyFormat) {
  const log = "docs/incorporaciones.md";
  const head = "# Registro de incorporaciones automáticas\n\nCada 15 días, «Incorporar novedades» (GitHub Actions) añade fichas nuevas. Para retirar una, borra su entrada del fichero `data/*-auto-*.mjs` correspondiente.\n\n";
  const prev = fs.existsSync(log) ? fs.readFileSync(log, "utf8").replace(head, "") : "";
  fs.writeFileSync(log, head + summary.join("\n") + "\n" + prev);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join("\n") + "\n");
}
console.log(`${total} fichas válidas.`);
