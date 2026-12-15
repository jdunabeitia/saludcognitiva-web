// Trae las publicaciones de salud cognitiva del blog de CogniFit (https://blog.cognifit.com/es/) desde su RSS y las
// guarda como MATERIAL DE TRABAJO en data/fuentes/blog-cognifit.json (no se publica tal cual). La selección y el
// resumen los hace la incorporación quincenal (scripts/incorporaciones/INSTRUCCIONES.md), que los mete en Actualidad
// como un resumen más, con el blog como fuente. Lo lanza GitHub Actions cada día («Blog de CogniFit»).
// Uso: node scripts/blog-cognifit.mjs [--paginas N]   (por defecto 2 páginas del RSS, unas 20 entradas; la primera vez, más)
import fs from "node:fs";

const FILE = "data/fuentes/blog-cognifit.json";
fs.mkdirSync("data/fuentes", { recursive: true });
const FEED = process.env.BLOG_FEED || "https://blog.cognifit.com/es/feed/";
const pages = process.argv.includes("--paginas") ? +process.argv[process.argv.indexOf("--paginas") + 1] : 2;
const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const ON_TOPIC = /memori|cerebr|cognit|atencion|concentra|alzheim|demencia|deterioro|tdah|dislex|aprendiz|neuro|sueno|dormir|estres|ansiedad|depres|salud mental|emocion|ictus|envejec|mayores|mente|mental|psicolog|inteligencia|razonamiento|percepcion|funciones ejecutivas|autismo|parkinson|esclerosis|epilepsia|lectura|lenguaje|ejercicio|nutricion|alimenta|habito|meditaci|mindfulness|bienestar|motivaci|creativ|personalidad|estimulacion|planificacion|velocidad de procesamiento|coordinacion/;
const decode = s => (s || "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&hellip;/g, "…");
const text = s => decode(s).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const tag = (x, t) => (x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1] || "";
const short = s => { s = s.replace(/\s*(The post|La entrada) .+? (appeared first on|se publicó primero en) .+$/i, "").replace(/\s*\[…\]\s*$/, "…"); return s.length > 260 ? s.slice(0, 258).replace(/\s\S*$/, "") + "…" : s; };
const slugOf = u => { try { return new URL(u).pathname.split("/").filter(Boolean).pop(); } catch { return ""; } };

const data = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { posts: [] };
const byLink = new Map(data.posts.map(p => [p.url, p]));
let fetched = 0, added = 0, offTopic = 0;
for (let page = 1; page <= pages; page++) {
  const r = await fetch(page === 1 ? FEED : `${FEED}?paged=${page}`, { headers: { "user-agent": "Mozilla/5.0 (compatible; saludcognitiva.es lector RSS)", accept: "application/rss+xml, application/xml" } });
  if (!r.ok) { if (page === 1) throw new Error(`RSS ${r.status}`); break; }
  const items = (await r.text()).split("<item>").slice(1).map(x => x.split("</item>")[0]);
  if (!items.length) break;
  for (const it of items) {
    fetched++;
    const url = text(tag(it, "link")).replace(/\?.*$/, "");
    const title = text(tag(it, "title"));
    const cats = [...it.matchAll(/<category>([\s\S]*?)<\/category>/g)].map(m => text(m[1]));
    const excerpt = short(text(tag(it, "description")));
    const html = decode(tag(it, "content:encoded"));
    const image = (it.match(/<media:content[^>]+url="(https:[^"]+)"/) || html.match(/<img[^>]+src="(https:[^"]+)"/) || [])[1] || "";
    if (!url.startsWith("https://blog.cognifit.com/") || !title) continue;
    if (!ON_TOPIC.test(fold(`${title} ${cats.join(" ")} ${excerpt}`))) { offTopic++; continue; }
    if (!byLink.has(url)) added++;
    const headings = [...html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)].map(m => text(m[1])).filter(Boolean).slice(0, 8);
    const body = text(html).slice(0, 2500);
    byLink.set(url, { id: "blog-" + slugOf(url), url, title, date: new Date(tag(it, "pubDate")).toISOString().slice(0, 10), categories: cats.slice(0, 4), excerpt, headings, body });
  }
}
const posts = [...byLink.values()].sort((a, b) => b.date.localeCompare(a.date));
fs.writeFileSync(FILE, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), source: FEED, posts }, null, 1) + "\n");
console.log(`Blog de CogniFit: ${fetched} entradas leídas · ${offTopic} fuera de tema · ${added} nuevas · ${posts.length} en total`);
