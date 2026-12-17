// Generador estático de saludcognitiva.es. Sin dependencias: `node build.mjs` escribe dist/.
// `node build.mjs --explicit` enlaza a .../index.html (para servir el sitio sin servidor web: vista previa, ficheros locales).
import { keepPlace, specialtiesOf, cityName } from "./scripts/lib/places-rules.mjs";
import fs from "node:fs";
import path from "node:path";
import cfg from "./site.config.mjs";
import { legalPages } from "./src/legal.mjs";
import { emailHtml, welcomeHtml, welcomeSubject } from "./src/newsletter.mjs";
import { editionProblems, editionUrls } from "./scripts/newsletter/validar.mjs";
import { partnerProducts, partnerServices, partnerEvaluation } from "./data/partner-cognifit.mjs";

const EXPLICIT = process.argv.includes("--explicit");
const OUT = path.resolve(process.argv.includes("--out") ? process.argv[process.argv.indexOf("--out") + 1] : "dist");
const load = async f => fs.existsSync(`./data/${f}`) ? (await import(`./data/${f}`)).default : [];

const loadAll = async prefix => { const out = []; for (const f of fs.readdirSync("data").filter(f => f.startsWith(prefix) && f.endsWith(".mjs")).sort()) out.push(...await load(f)); return out; };
const articles = await loadAll("articles");
const dedupe = (list, key) => { const seen = new Set(); return list.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };
const normName = x => (x.name || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const PRODUCT_TARGET = 1001;
// Fichas retiradas por decisión editorial (contenido sin respaldo científico, etc.)
const EXCLUDED = new Set(["w2a-gaia"]);
// Fichas cuyo enlace está roto (scripts/revisar-enlaces.mjs, cada semana): no se muestran mientras siga roto
const BROKEN = new Set(Object.entries(fs.existsSync("data/enlaces-rotos.json") ? JSON.parse(fs.readFileSync("data/enlaces-rotos.json", "utf8")).enlaces || {} : {}).filter(([, v]) => v.estado === "roto").map(([u]) => u));
const linkOk = x => x.partner || !BROKEN.has(x.url);
const products = dedupe(dedupe([...partnerProducts, ...await loadAll("products")], x => normName(x) + "/" + normName({ name: x.brand })), x => x.id).filter(x => !EXCLUDED.has(x.id) && linkOk(x) && (x.partner || !/^cognifit$/i.test(x.brand || "")));
const services = dedupe(dedupe([...partnerServices, ...await loadAll("services")], normName), x => x.id).filter(linkOk);
const MAX_TOPICS = process.argv.includes("--max-topics") ? +process.argv[process.argv.indexOf("--max-topics") + 1] : Infinity;
const evaluation = dedupe([...partnerEvaluation, ...await loadAll("evaluation")], x => x.id).filter(linkOk);
// Directorio de profesionales por comunidad autónoma, ordenado por valoración (Google si se ha descargado)
// Solo valoraciones de menos de 35 días: las condiciones de Google Places no permiten guardarlas más (se renuevan cada 28)
const googleRatings = fs.existsSync("data/ratings-google.json") ? JSON.parse(fs.readFileSync("data/ratings-google.json", "utf8")) : {};
const googleOf = id => { const g = googleRatings[id]; return g && g.rating && Date.now() - Date.parse(g.checked) < 35 * 864e5 ? g : null; };
for (const s of services) { const g = googleOf(s.id); if (g) Object.assign(s, { rating: g.rating, reviews: g.reviews, ratingSource: "Google", mapsUrl: g.mapsUrl }); }
// «Cerca de ti» sale de Google Maps (data/pros-google.json, lo rehace scripts/google-places.mjs cada 28 días): solo centros
// con ficha en Google, valoraciones y web propia. Mientras no exista, el listado antiguo sin fichas de directorios.
const googleDir = fs.existsSync("data/pros-google.json") ? JSON.parse(fs.readFileSync("data/pros-google.json", "utf8")) : null;
const DIRECTORY_HOSTS = /(^|\.)(doctoralia|topdoctors|psicologiaymente|masquemedicos|trustlocal|paxinasgalegas|cronoshare|psicologos|terapeutica|paginasamarillas|malt|infoisinfo|habitissimo|psiquiatria|psychologytoday|mallorca)\./;
const prosSource = googleDir && Date.now() - Date.parse(googleDir.checked) < 35 * 864e5
  ? googleDir.places.filter(keepPlace).map(x => ({ ...x, city: cityName(x.city), specialties: specialtiesOf(x), kind: "Centro", ratingSource: "Google" }))
  : (await loadAll("pros")).filter(x => !DIRECTORY_HOSTS.test(((() => { try { return new URL(x.url).hostname.replace(/^www\./, ""); } catch { return ""; } })()) + "."));
const pros = dedupe(prosSource.filter(linkOk), x => normName(x) + "/" + (x.city || "")).map(x => {
  const g = googleOf(x.id);
  if (g) Object.assign(x, { rating: g.rating, reviews: g.reviews, ratingSource: "Google", mapsUrl: g.mapsUrl });
  // Media bayesiana: una nota con muchas opiniones pesa más que un 5 con una sola
  x.score = x.rating ? (x.rating * (x.reviews || 1) + 4.2 * 10) / ((x.reviews || 1) + 10) : 0;
  return x;
}).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
const CCAA = ["Andalucía", "Aragón", "Asturias", "Illes Balears", "Canarias", "Cantabria", "Castilla-La Mancha", "Castilla y León", "Cataluña", "Comunitat Valenciana", "Extremadura", "Galicia", "La Rioja", "Comunidad de Madrid", "Región de Murcia", "Navarra", "País Vasco", "Ceuta", "Melilla"];

/* ---------- utilidades ---------- */
const stars = r => { const full = Math.round(r * 2) / 2; return `<span class="stars" aria-hidden="true">${[1, 2, 3, 4, 5].map(i => `<i class="${full >= i ? "f" : full >= i - .5 ? "h" : ""}"></i>`).join("")}</span>`; };
const esc = s => (s ?? "").toString().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fold = s => (s || "").toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const slug = s => fold(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const STOP = new Set("de la el los las y o en un una para por con que del al es como sobre sin mas tu su sus a se lo".split(" "));
const toks = s => fold(s).split(/[^a-z0-9]+/).filter(t => t.length > 2 && !STOP.has(t));
const uniq = a => [...new Set(a)];
const initials = s => { const w0 = s.split(/[\s(]/)[0]; if (/^[A-ZÁÉÍÓÚÑ]{2,5}$/.test(w0)) return w0.slice(0, 4); return initials0(s); };
const initials0 = s => s.replace(/[«»"'().,:]/g, "").split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚÑ0-9]/.test(w)).slice(0, 2).map(w => w[0]).join("") || s.slice(0, 2).toUpperCase();
const PALETTE = ["#0d6b63", "#c2410c", "#4338ca", "#0369a1", "#9d174d", "#4d7c0f", "#7c2d12", "#155e75", "#6d28d9", "#a16207", "#0f766e", "#be123c"];
const colorFor = (list, v) => PALETTE[Math.max(0, list.indexOf(v)) % PALETTE.length];
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };

let written = 0;
function write(p, content) {
  const f = path.join(OUT, p);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
  written++;
}
// Enlace interno desde una página de profundidad `depth`
const link = (depth, p) => "../".repeat(depth) + p + (EXPLICIT && (p === "" || p.endsWith("/")) ? "index.html" : "");

/* ---------- iconos (SVG de trazo) ---------- */
const I = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5a5 5 0 0 1 5.5 5"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  app: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 18h4"/>',
  watch: '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6V2.5h6V6M9 18v3.5h6V18M12 9.5V12l1.5 1.5"/>',
  home: '<path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10"/><circle cx="12" cy="14" r="2"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  pill: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="m9.5 8.5 5 7"/>',
  apple: '<path d="M12 7c-4-2-8 0-8 5s3 9 5 9c1.2 0 2-.6 3-.6s1.8.6 3 .6c2 0 5-4 5-9s-4-7-8-5z"/><path d="M12 7c0-2 1-4 3-4"/>',
  run: '<circle cx="14" cy="4.5" r="2"/><path d="M6 20l3.5-5 3 2 1.5-5 3 3h3M9.5 10l3-2 2 4"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v5"/>',
  dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1"/><circle cx="15.5" cy="15.5" r="1"/><circle cx="12" cy="12" r="1"/>',
  puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4v-4a2 2 0 1 0 0-4z"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
  child: '<circle cx="12" cy="5" r="2.5"/><path d="M8 21v-6l-2-4h12l-2 4v6M10 21v-4h4v4"/>',
};
const icon = (n, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const LOGO = `<svg width="38" height="38" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#0d6b63"/><path d="M24 11c-6.6 0-11 4.6-11 10.4 0 3 1.2 5.3 3 7.1V36h8.4v-3.6H28c3.3 0 5.6-2.3 5.6-5.3v-2.6l2.6-1-2.9-5.2C32.2 14 28.6 11 24 11z" fill="#fff"/><circle cx="22" cy="21" r="2.2" fill="#ff6a3d"/><circle cx="28" cy="18.5" r="1.6" fill="#0d6b63"/><circle cx="27.5" cy="25" r="1.6" fill="#0d6b63"/><path d="M22 21l6-2.5M22 21l5.5 4" stroke="#0d6b63" stroke-width="1.3"/></svg>`;

/* ---------- maqueta común ---------- */
const NAV = [
  ["actualidad/", "Actualidad"],
  ["cerca-de-ti/", "Cerca de ti"],
  ["evaluacion/", "Evaluación"],
  ["profesionales/", "Recursos y apoyo"],
  ["productos/", "Productos"],
  ["temas/", "Temas"],
  ["empieza-aqui/", "Empieza aquí"],
];
function layout({ depth, pathname, title, description, body, jsonld = [], active = "", type = "website" }) {
  const L = p => link(depth, p);
  const canonical = cfg.baseUrl + "/" + pathname;
  const fullTitle = pathname === "" ? title : `${title} · ${cfg.siteName}`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="claude:search" content="Portal en español sobre salud cognitiva: resúmenes de fuentes oficiales con buscador por temas, directorio de evaluación, profesionales y productos relacionados con la memoria, la atención y el cerebro. Diseño verde azulado con acentos coral.">
<meta name="description" content="${esc(description)}">${/^newsletter\/.+/.test(pathname) ? '\n<meta name="robots" content="noindex">' : '\n<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">'}
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:locale" content="es_ES">
<meta property="og:image" content="${cfg.baseUrl}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Salud Cognitiva: tu cerebro, explicado con claridad">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${cfg.baseUrl}/assets/og.jpg">
<meta name="theme-color" content="#0d6b63">
<link rel="icon" href="${L("assets/icons/favicon-32.png")}?v=2" type="image/png" sizes="32x32">
<link rel="icon" href="${L("assets/icons/favicon-48.png")}?v=2" type="image/png" sizes="48x48">
<link rel="icon" href="${L("assets/favicon.svg")}?v=2" type="image/svg+xml">
<link rel="shortcut icon" href="${L("favicon.ico")}?v=2">
<link rel="apple-touch-icon" sizes="180x180" href="${L("assets/icons/apple-touch-icon.png")}?v=2">
<link rel="mask-icon" href="${L("assets/favicon.svg")}?v=2" color="#0d6b63">
<link rel="manifest" href="${L("site.webmanifest")}">
<link rel="alternate" type="application/rss+xml" title="Actualidad · ${esc(cfg.siteName)}" href="${L("feed.xml")}">
<link rel="preload" href="${L("assets/fonts/inter.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${L("assets/fonts.css")}">
<link rel="stylesheet" href="${L("assets/site.css")}">
${jsonld.map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`).join("\n")}
<!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "bc91784c124e4b7b91eaf2bf7ee8e60b"}'></script><!-- End Cloudflare Web Analytics -->
</head>
<body data-root="${"../".repeat(depth) || "./"}"${EXPLICIT ? " data-explicit" : ""}>
<a class="skip" href="#main">Saltar al contenido</a>
<div class="alert"><div class="wrap"><span>¿Urgencia? <span class="long">Ante un posible ictus o una emergencia, </span>llama al <a href="tel:112">112</a>. <span class="long">Si tienes pensamientos de hacerte daño, llama al </span><span class="short-sep">Apoyo emocional: </span><a href="tel:024">024</a><span class="long"> (gratis, 24 h)</span>.</span></div></div>
<header class="top"><div class="wrap">
  <a class="logo" href="${L("")}">${LOGO}<span>Salud Cognitiva<small>saludcognitiva.es</small></span></a>
  <nav class="nav" id="nav" aria-label="Principal">${NAV.map(([p, t]) => `<a href="${L(p)}"${active === p ? ' aria-current="page"' : ""}${p === "cerca-de-ti/" ? ' class="nav-hot"' : ""}>${p === "cerca-de-ti/" ? '<span class="hot-dot" aria-hidden="true"></span>' : ""}${t}</a>`).join("")}</nav>
  <button class="icon-btn search-trigger" type="button" data-open-search aria-label="Buscar">${icon("search", 20)}<span>Buscar</span><kbd>/</kbd></button>
  <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-label="Menú" aria-expanded="false" aria-controls="nav">${icon("menu")}</button>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
  <div class="cols">
    <div>
      <a class="logo" href="${L("")}">${LOGO}<span>Salud Cognitiva<small>saludcognitiva.es</small></span></a>
      <p style="margin-top:14px">${esc(cfg.tagline)}. Información para cuidar la memoria, la atención y el cerebro en cada etapa de la vida, con enlace siempre a la fuente original.</p>
      <p style="font-size:13px">Un proyecto de ${esc(cfg.company.name)}.</p>
    </div>
    <div><h3>Explora</h3>${NAV.map(([p, t]) => `<a href="${L(p)}">${t}</a>`).join("")}<a href="${L("buscar/")}">Buscador</a></div>
    <div><h3>Sobre el portal</h3><a href="${L("sobre-nosotros/")}">Quiénes somos</a><a href="${L("metodologia/")}">Cómo seleccionamos</a><a href="${L("para-empresas/")}">Empresas y profesionales</a><a href="${L("contacto/")}">Contacto</a><a href="${L("newsletter/")}">Newsletter</a><a href="${L("feed.xml")}">RSS</a></div>
    <div><h3>Legal</h3>${legalPages(cfg).map(p => `<a href="${L(`legal/${p.slug}/`)}">${esc(p.short)}</a>`).join("")}</div>
  </div>
  <div class="legal"><span>© ${new Date(cfg.reviewed).getFullYear()} ${esc(cfg.company.name)}. Todos los derechos reservados.</span><span>La información de este sitio es divulgativa y no sustituye la consulta con un profesional sanitario.</span></div>
</div></footer>
<div class="sheet" id="search-sheet" role="dialog" aria-modal="true" aria-label="Buscador">
  <div class="box">
    <label class="field">${icon("search")}<input id="sheet-q" type="search" placeholder="Busca un tema, un test, un profesional…" autocomplete="off" aria-label="Buscar en el portal"></label>
    <div class="results" id="sheet-results" aria-live="polite"></div>
    <div class="hint">↑ ↓ para moverte · Intro para abrir · Esc para cerrar</div>
  </div>
</div>
<dialog id="preview" aria-label="Vista previa">
  <div class="dlg-top"><div class="cover"></div><div><h2 class="dlg-title" style="color:#fff;font-size:24px;margin:0"></h2><div class="dlg-sub" style="opacity:.85"></div></div><button class="icon-btn dlg-close" type="button" aria-label="Cerrar">${icon("x")}</button></div>
  <div class="dlg-body"><p class="dlg-desc"></p><ul class="dlg-list"></ul><p class="dlg-evidence note" hidden></p><div class="facts dlg-facts" style="margin:14px 0 20px"></div><a class="btn btn-primary dlg-go" target="_blank" rel="noopener nofollow">Ir a la web oficial</a> <span class="dlg-host" style="font-size:13px;color:var(--mute);margin-left:8px"></span><p class="note" style="margin-top:18px">Te llevamos a la web oficial. ${esc(cfg.siteName)} no vende este producto ni servicio ni recibe comisión por él, salvo lo indicado para el socio destacado.</p></div>
</dialog>
${/^(newsletter|legal)\//.test(pathname) ? "" : `<dialog id="nl-pop" class="nl-pop" aria-labelledby="nl-pop-t">
  <button class="icon-btn nl-pop-x" type="button" aria-label="Cerrar">${icon("x")}</button>
  <div class="nl-pop-in" tabindex="-1" autofocus style="outline:none"><span class="badge" style="position:static">Gratis · 1 correo a la semana</span>
  <h2 id="nl-pop-t">Cuida tu cerebro, una idea cada semana</h2>
  <p>Recibe lo más útil sobre memoria, atención, sueño y bienestar mental: resúmenes de fuentes fiables, un consejo práctico y recursos para evaluarte. Te das de baja con un clic.</p>
  ${newsForm(depth)}
  <button class="nl-pop-no" type="button">No, gracias</button></div>
</dialog>`}
<div class="cookie" id="cookie" role="region" aria-label="Aviso de cookies"><span><b>Sin cookies de seguimiento.</b> Solo recordamos que has leído este aviso. <a href="${L("legal/cookies/")}">Más información</a></span><div class="row"><button class="btn btn-primary btn-sm" type="button">Entendido</button></div></div>
<script src="${L("assets/site.js")}"></script>
</body>
</html>`;
}
const crumbs = (depth, items) => `<nav class="crumbs" aria-label="Migas de pan"><a href="${link(depth, "")}">Inicio</a>${items.map(([p, t]) => ` › ${p ? `<a href="${link(depth, p)}">${esc(t)}</a>` : esc(t)}`).join("")}</nav>`;
const breadcrumbLd = items => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["", "Inicio"], ...items].map(([p, t], i) => ({ "@type": "ListItem", position: i + 1, name: t, item: cfg.baseUrl + "/" + p })) });
const extraUrls = [];
const miles = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const orgLd = { "@context": "https://schema.org", "@type": "Organization", name: cfg.siteName, legalName: cfg.company.name, url: cfg.baseUrl, email: cfg.email, logo: cfg.baseUrl + "/assets/icons/icon-512.png", image: cfg.baseUrl + "/assets/og.jpg", description: cfg.tagline };

/* ---------- datos derivados ---------- */
articles.forEach(a => { a.catSlug = slug(a.category); a.tokens = uniq([...toks(a.title), ...(a.keywords || []).flatMap(toks)]); });
const articleCats = uniq(articles.map(a => a.category));
const PRODUCT_ORDER = ["Entrenamiento cognitivo (apps)", "Dispositivos y wearables", "Gadgets y hogar inteligente", "Sueño y descanso", "Meditación y bienestar mental", "Productividad y concentración", "Nutrición y suplementos", "Alimentación para el cerebro", "Ejercicio y movimiento", "Aprender algo nuevo", "Libros de divulgación", "Juegos de mesa y pasatiempos", "Puzles y pasatiempos de papel", "Audición y visión", "Ayudas para mayores y cuidadores", "Infancia y aprendizaje"];
const CAT_ICON = { "Entrenamiento cognitivo (apps)": "app", "Dispositivos y wearables": "watch", "Gadgets y hogar inteligente": "home", "Sueño y descanso": "moon", "Meditación y bienestar mental": "leaf", "Productividad y concentración": "target", "Nutrición y suplementos": "pill", "Alimentación para el cerebro": "apple", "Ejercicio y movimiento": "run", "Aprender algo nuevo": "cap", "Libros de divulgación": "book", "Juegos de mesa y pasatiempos": "dice", "Puzles y pasatiempos de papel": "puzzle", "Audición y visión": "ear", "Ayudas para mayores y cuidadores": "people", "Infancia y aprendizaje": "child" };
const byOrder = (order, list) => [...order.filter(c => list.includes(c)), ...list.filter(c => !order.includes(c))];
products.forEach(p => { p.sub ||= p.type; p.catSlug = slug(p.category); });
services.forEach(s => { s.catSlug = slug(s.category); });
const productCats = byOrder(PRODUCT_ORDER, uniq(products.map(p => p.category)));
const serviceCats = uniq(services.map(s => s.category));
const evalAreas = uniq(evaluation.map(e => e.area));
const itemTokens = x => uniq([...toks(x.name), ...(x.tags || []).flatMap(toks), ...toks(x.category || x.area || "")]);
[...products, ...services, ...evaluation].forEach(x => x.tokens = itemTokens(x));
const overlap = (a, b) => { const s = new Set(b); return a.filter(t => s.has(t)).length; };
const related = (tokens, list, n, skip) => list.filter(x => x !== skip).map(x => [overlap(tokens, x.tokens), x]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);

// Temas: palabras clave y etiquetas que reúnen contenido de al menos dos fichas
const topicMap = new Map();
const TOPIC_SKIP = new Set(["24-horas", "adultos", "apoyos", "acreditacion", "gratuito", "online", "web", "informacion", "espana", "app", "apps"]);
const addTopic = (label, kind, item) => {
  const k = slug(label);
  if (!k || k.length < 3 || /^\d+$/.test(k) && !["024", "112", "016"].includes(k) || TOPIC_SKIP.has(k)) return;
  if (!topicMap.has(k)) topicMap.set(k, { slug: k, labels: new Map(), a: new Set(), p: new Set(), s: new Set(), e: new Set() });
  const t = topicMap.get(k);
  t.labels.set(label, (t.labels.get(label) || 0) + 1);
  t[kind].add(item);
};
articles.forEach(a => (a.keywords || []).forEach(k => addTopic(k.toLowerCase(), "a", a)));
products.forEach(x => (x.tags || []).forEach(k => addTopic(k.toLowerCase(), "p", x)));
services.forEach(x => (x.tags || []).forEach(k => addTopic(k.toLowerCase(), "s", x)));
evaluation.forEach(x => (x.tags || []).forEach(k => addTopic(k.toLowerCase(), "e", x)));
const topics = [...topicMap.values()].map(t => ({ ...t, label: [...t.labels.entries()].sort((a, b) => b[1] - a[1])[0][0], total: t.a.size + t.p.size + t.s.size + t.e.size })).filter(t => t.total >= 2 && t.a.size + t.e.size >= 1).sort((a, b) => b.total - a.total).slice(0, MAX_TOPICS).sort((a, b) => fold(a.label).localeCompare(fold(b.label)));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- piezas de interfaz ---------- */
const articleCard = (a, depth) => `<article class="card" data-item data-cat="${esc(a.category)}" data-aud="${esc(a.audience)}" data-kw="${esc((a.keywords || []).join(" "))}">
  <div class="meta"><span class="tag">${esc(a.category)}</span><span>${esc(a.audience)}</span></div>
  <h3><a href="${link(depth, `actualidad/${a.slug}/`)}">${esc(a.title)}</a></h3>
  <p>${esc(a.summary.length > 170 ? a.summary.slice(0, 168).replace(/\s\S*$/, "") + "…" : a.summary)}</p>
  <div class="foot"><span>Fuente: ${esc(a.source.name)}</span></div>
</article>`;
const coverOf = (name, color) => `<div class="cover" style="background:${color}" aria-hidden="true">${esc(initials(name))}</div>`;
function productCard(p) {
  const color = colorFor(productCats, p.category);
  const data = { name: p.name, sub: `${p.brand} · ${p.sub}`, description: p.description, list: p.features, facts: [p.price, p.type, p.spanish ? "En español" : "En inglés", p.goodFor], evidence: p.evidence, url: p.url, color, initials: initials(p.name) };
  return `<article class="item${p.partner ? " partner" : p.highlight ? " hl" : ""}" id="${esc(p.id)}" data-item data-cat="${esc(p.category)}" data-sub="${esc(p.sub)}" data-type="${esc(p.type)}" data-price="${esc(p.price)}" data-lang="${p.spanish ? "En español" : "Solo en inglés"}" data-name="${esc(fold(p.name))}" data-hl="${p.partner ? 2 : p.highlight ? 1 : 0}" data-kw="${esc((p.tags || []).join(" ") + " " + p.brand + " " + p.sub)}">
  ${p.partner ? '<span class="badge partner-b">Socio destacado</span>' : p.highlight ? '<span class="badge">Selección</span>' : ""}
  <div class="row">${coverOf(p.name, color)}<div><h3>${esc(p.name)}</h3><div class="brand">${esc(p.brand)} · ${esc(p.sub)}</div></div></div>
  <p>${esc(p.description)}</p>
  <p class="good"><b>Ideal para:</b> ${esc(p.goodFor)}</p>
  <div class="facts"><span class="tag">${esc(p.price)}</span><span class="tag">${esc(p.type)}</span>${p.spanish ? '<span class="tag">En español</span>' : ""}</div>
  <div class="actions"><button class="btn btn-ghost btn-sm" type="button" data-preview>Vista previa</button><a class="btn btn-primary btn-sm" href="${esc(p.url)}" target="_blank" rel="noopener nofollow">Ver en su web ${icon("ext", 16)}</a></div>
  <script type="application/json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</article>`;
}
function serviceCard(s) {
  const color = colorFor(serviceCats, s.category);
  const data = { name: s.name, sub: `${s.kind} · ${s.scope}`, description: s.description, list: s.phone ? [`Teléfono: ${s.phone}`] : [], facts: [s.kind, s.scope, ...(s.tags || []).slice(0, 3)], url: s.url, color, initials: initials(s.name), cta: "Ir a su web" };
  return `<article class="item${s.partner ? " partner" : ""}" id="${esc(s.id)}" data-item data-hl="${s.partner ? 2 : 0}" data-cat="${esc(s.category)}" data-kind="${esc(s.kind)}" data-scope="${esc(s.scope)}" data-name="${esc(fold(s.name))}" data-kw="${esc((s.tags || []).join(" "))}">
  ${s.partner ? '<span class="badge partner-b">Socio destacado</span>' : ""}<div class="row">${coverOf(s.name, color)}<div><h3>${esc(s.name)}</h3><div class="brand">${esc(s.kind)} · ${esc(s.scope)}</div>${s.rating ? `<div class="rating">${stars(s.rating)}<b>${String(s.rating).replace(".", ",")}</b><span>${s.reviews} opiniones en ${s.mapsUrl ? `<a href="${esc(s.mapsUrl)}" rel="nofollow noopener" target="_blank">Google</a>` : "Google"}</span></div>` : ""}</div></div>
  <p>${esc(s.description)}</p>
  ${s.phone ? `<p><b>${icon("phone", 16)} <a href="tel:${esc(s.phone.replace(/\s/g, ""))}">${esc(s.phone)}</a></b></p>` : ""}
  <div class="facts"><span class="tag alt">${esc(s.category)}</span></div>
  <div class="actions"><button class="btn btn-ghost btn-sm" type="button" data-preview>Ver ficha</button><a class="btn btn-primary btn-sm" href="${esc(s.url)}" target="_blank" rel="noopener nofollow">Contactar ${icon("ext", 16)}</a></div>
  <script type="application/json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</article>`;
}
function evalCard(e) {
  const color = colorFor(evalAreas, e.area);
  const data = { name: e.name, sub: `${e.institution} · ${e.region}`, description: e.description, list: e.steps, facts: [e.channel, e.cost, e.audience], url: e.url, color, initials: initials(e.institution || e.name), cta: "Ir al recurso" };
  return `<article class="item${e.partner ? " partner" : ""}" id="${esc(e.id)}" data-item data-cat="${esc(e.area)}" data-channel="${esc(e.channel)}" data-cost="${esc(e.cost)}" data-audience="${esc(e.audience)}" data-region="${esc(e.region)}" data-kw="${esc((e.tags || []).join(" "))}">
  ${e.partner ? '<span class="badge partner-b">Socio destacado</span>' : ""}<div class="row">${coverOf(e.institution || e.name, color)}<div><h3>${esc(e.name)}</h3><div class="brand">${esc(e.institution)} · ${esc(e.region)}</div></div></div>
  <p>${esc(e.description)}</p>
  <div class="facts"><span class="tag">${esc(e.channel)}</span><span class="tag">${esc(e.cost)}</span><span class="tag alt">${esc(e.audience)}</span></div>
  <div class="actions"><button class="btn btn-ghost btn-sm" type="button" data-preview>Cómo acceder</button><a class="btn btn-primary btn-sm" href="${esc(e.url)}" target="_blank" rel="noopener nofollow">Ir al recurso ${icon("ext", 16)}</a></div>
  <script type="application/json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>
</article>`;
}
const select = (forId, key, label, values) => `<select data-for="${forId}" data-key="${key}" aria-label="${esc(label)}"><option value="">${esc(label)}: todos</option>${values.map(v => `<option>${esc(v)}</option>`).join("")}</select>`;
const sortSel = forId => `<select data-sort-for="${forId}" aria-label="Ordenar"><option value="hl">Orden: selección primero</option><option value="az">Orden: A-Z</option><option value="za">Orden: Z-A</option></select>`;
const chipRow = (forId, values) => `<div class="scroll" role="group" aria-label="Categorías">${values.map(v => `<button class="chip" type="button" data-chip-for="${forId}" data-val="${esc(v)}" data-slug="${slug(v)}" aria-pressed="false">${esc(v)}</button>`).join("")}</div>`;
function listPage({ id, placeholder, chips, selects, items, emptyText }) {
  return `<div class="toolbar"><div class="wrap">
  <label class="field">${icon("search")}<input id="${id}-q" type="search" placeholder="${esc(placeholder)}" autocomplete="off" aria-label="${esc(placeholder)}"></label>
  ${chips}
  <div class="selects">${selects}<span class="count" id="${id}-count" aria-live="polite" style="align-self:center;margin-left:auto"></span></div>
</div></div>
<div class="wrap"><div class="grid" id="${id}" data-filter-list data-input="${id}-q">${items}</div><div class="empty" id="${id}-empty" hidden>${emptyText}</div></div>`;
}
const NL = cfg.newsletter || {};
const newsForm = (depth, dark = false) => `<form class="news-form${dark ? " on-dark" : ""}" method="post" action="${esc(NL.formAction || "")}" data-news="${esc(cfg.email)}" data-consent="${esc(NL.consentVersion || "")}" novalidate>
  <div class="nf-row">
    <label class="nf-field"><span>Nombre</span><input name="NOMBRE" required autocomplete="given-name" maxlength="60" placeholder="Tu nombre"></label>
    <label class="nf-field"><span>Correo electrónico</span><input name="EMAIL" type="email" required autocomplete="email" maxlength="120" placeholder="tu@correo.com"></label>
  </div>
  <label class="nf-check"><input type="checkbox" name="OPT_IN" value="1" required><span>Quiero recibir un correo de bienvenida y la newsletter semanal de ${esc(cfg.siteName)}, que puede incluir contenido de nuestro socio destacado, siempre señalado como patrocinado. Tengo 14 años o más y he leído la <a href="${link(depth, "legal/privacidad/")}">política de privacidad</a>.</span></label>
  <input type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" class="nf-hp" aria-hidden="true">
  <input type="hidden" name="locale" value="es">
  <button class="btn btn-primary" type="submit">Quiero recibirla</button>
  <p class="news-msg" aria-live="polite"></p>
  <details class="nf-info"><summary>Información básica sobre protección de datos</summary><dl>
    <dt>Responsable</dt><dd>${esc(cfg.company.name)}</dd>
    <dt>Finalidad</dt><dd>Enviarte un correo de bienvenida y la newsletter semanal (${esc(NL.days)}) y gestionar tu alta y tu baja.</dd>
    <dt>Legitimación</dt><dd>Tu consentimiento, que confirmas desde tu correo y puedes retirar en cualquier momento.</dd>
    <dt>Destinatarios</dt><dd>${esc(NL.provider || "Nuestro proveedor de envío")}, como encargado del tratamiento. No cedemos ni vendemos tus datos.</dd>
    <dt>Derechos</dt><dd>Acceso, rectificación, supresión, oposición, limitación y portabilidad en ${esc(cfg.company.dpoEmail)}. Baja en un clic desde cada correo.</dd>
    <dt>Más información</dt><dd><a href="${link(depth, "legal/privacidad/")}">Política de privacidad</a>.</dd>
  </dl></details>
</form>`;
const ctaNews = depth => `<section class="band"><div class="wrap"><div class="cta">
  <div><h2>Tu semana de salud cognitiva</h2><p>Un correo cada semana, en cinco minutos: el estudio científico del mes explicado en claro, dos noticias recientes, una idea práctica y una prueba para evaluarte. Siempre con enlace a la fuente original.</p><p class="small">Gratis. Confirmas tu alta desde tu correo y te das de baja con un clic. <a style="color:#fff" href="${link(depth, "newsletter/")}">Qué recibirás</a>.</p></div>
  <div>${newsForm(depth, true)}</div>
</div></div></section>`;

/* ---------- socio destacado ---------- */
const partnerBanner = (depth, title, text) => `<div class="partner-banner"><div><span class="badge partner-b" style="position:static">Socio destacado</span><h2>${title}</h2><p>${text}</p></div><div class="pb-actions"><a class="btn btn-primary" href="https://www.cognifit.com/es" target="_blank" rel="noopener">Ir a CogniFit ${icon("ext", 18)}</a><a class="btn btn-ghost" href="${link(depth, "productos/entrenamiento-cognitivo-apps/")}">Ver sus soluciones</a></div><p class="pb-note">CogniFit es socio destacado de ${esc(cfg.siteName)}. <a href="${link(depth, "legal/transparencia/")}">Qué significa</a>.</p></div>`;

/* ---------- arte de la portada ---------- */
function heroArt() {
  const nodes = [[260, 120], [180, 160], [340, 165], [130, 240], [250, 230], [380, 250], [170, 330], [300, 320], [400, 340], [230, 400], [330, 410], [110, 320]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 6], [4, 6], [4, 7], [5, 7], [5, 8], [6, 9], [7, 9], [7, 10], [8, 10], [3, 11], [11, 6], [0, 4]];
  return `<svg class="hero-art" viewBox="0 0 520 520" role="img" aria-label="Ilustración de un cerebro como red de conexiones">
  <circle cx="260" cy="260" r="250" fill="#0f7a71"/><circle cx="260" cy="260" r="200" fill="#12877d"/>
  <path d="M258 70c-50-26-128 4-136 66-52 14-76 72-46 116-24 44 2 104 54 110 14 52 80 78 128 48 44 30 112 8 124-44 56-6 80-70 52-112 30-46 4-108-48-116-10-56-82-86-128-68z" fill="#f2fffd" opacity=".96"/>
  <path d="M258 74v368" stroke="#c9ece7" stroke-width="3"/>
  ${edges.map(([a, b]) => `<line x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}" stroke="#0d6b63" stroke-width="3" stroke-linecap="round" opacity=".55"/>`).join("")}
  ${nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 9 : 13}" fill="${i % 4 === 0 ? "#ff6a3d" : "#0d6b63"}"${i % 4 === 0 ? ' class="pulse"' : ""}/>`).join("")}
  <circle cx="455" cy="120" r="26" fill="#ff6a3d"/><circle cx="70" cy="420" r="16" fill="#ffd2c2"/>
</svg>`;
}

/* ---------- índice de búsqueda ---------- */
const searchIndex = [];
const sx = (y, title, url, text, kw, cat) => searchIndex.push({ y, title, url, text, kw, cat });

/* ---------- PORTADA ---------- */
{
  const featured = articleCats.map(c => articles.find(a => a.category === c)).filter(Boolean).slice(0, 6);
  const quick = ["pérdida de memoria", "olvidos", "alzhéimer", "demencia", "deterioro cognitivo", "test de memoria", "evaluación cognitiva", "neuropsicólogo", "psicólogo", "TDAH", "TDAH en adultos", "dislexia", "ansiedad", "estrés", "depresión", "insomnio", "sueño", "niebla mental", "concentración", "atención", "ictus", "párkinson", "esclerosis múltiple", "daño cerebral", "dieta mediterránea", "suplementos para la memoria", "ejercicio y cerebro", "envejecimiento activo", "cuidadores", "autismo", "estimulación cognitiva", "entrenamiento cerebral", "menopausia", "pantallas y niños", "COVID", "migraña", "meditación", "lectura y cerebro", "bilingüismo", "salud mental"];
  const pillars = [
    ["actualidad/", "book", articles.length, "Aprende", "Resúmenes claros de lo que dicen la OMS, el NIH, sociedades científicas y fundaciones, con enlace a la fuente."],
    ["cerca-de-ti/", "compass", pros.length, "Encuentra profesional", "Psicólogos, neuropsicólogos y coaches de toda España, ordenados por sus valoraciones en Google."],
    ["evaluacion/", "check", evaluation.length, "Evalúa", "Pruebas en línea, unidades de memoria y servicios públicos para valorar tu memoria, atención o ánimo."],
    ["profesionales/", "people", services.length, "Recursos y apoyo", "Colegios profesionales, asociaciones, unidades de memoria, formación y líneas de ayuda."],
    ["productos/", "bag", products.length, "Descubre", "Apps, libros, juegos y dispositivos de muchas marcas, ordenados para que elijas con criterio."],
  ];
  const body = `
<section class="hero"><div class="wrap">
  <div>
    <h1>Cuida tu cerebro con información en la que confiar</h1>
    <p class="lead">El portal de referencia en salud cognitiva en español: aprende, evalúate y encuentra a quién acudir, todo en un mismo sitio y siempre con la fuente oficial a un clic.</p>
    <form class="big-search" role="search" data-search-form><input type="search" placeholder="¿Qué te preocupa? Olvidos, sueño, concentración…" aria-label="Buscar en el portal"><button class="btn btn-primary" type="submit">${icon("search", 18)} Buscar</button></form>
    <div class="kw-rail" aria-label="Búsquedas frecuentes"><div class="kw-track">${[0, 1].map(k => `<div class="kw-set"${k ? ' aria-hidden="true"' : ""}>${quick.map(q => `<a class="chip" href="${link(0, "buscar/")}?q=${encodeURIComponent(q)}"${k ? ' tabindex="-1"' : ""}>${esc(q)}</a>`).join("")}</div>`).join("")}</div></div>
    <div class="stats"><span><b>${miles(articles.length)}</b>resúmenes</span><span><b>${miles(pros.length)}</b>profesionales cerca de ti</span><span><b>${miles(evaluation.length)}</b>recursos de evaluación</span><span><b>${miles(services.length)}</b>recursos y apoyo</span><span><b>${miles(products.length)}</b>productos</span></div>
  </div>
  ${heroArt()}
</div></section>
<section class="band"><div class="wrap">
  <div class="sec-head"><div><h2>Todo lo que necesitas, en cinco pasos</h2><p>Empieza por donde quieras. Si no sabes por dónde, el asistente te orienta en tres preguntas.</p></div><a class="btn btn-primary" href="${link(0, "empieza-aqui/")}">${icon("compass", 18)} Empieza aquí</a></div>
  <div class="grid-5">${pillars.map(([p, ic, n, t, d]) => `<a class="pillar" href="${link(0, p)}"><span class="ico">${icon(ic, 26)}</span><b>${miles(n)}</b><h3>${t}</h3><p style="color:var(--mute);margin:0">${d}</p><span class="more">Entrar →</span></a>`).join("")}</div>
</div></section>
<section class="band" style="padding-top:0"><div class="wrap">${partnerBanner(0, "Conoce tu mente en minutos con CogniFit", "Evalúa más de veinte habilidades cognitivas desde casa y entrena con un plan personalizado diseñado por neurocientíficos. En español, en el móvil o en el ordenador.")}</div></section>
<section class="band soft"><div class="wrap">
  <div class="sec-head"><div><h2>Lo último en actualidad</h2><p>Revisado por la redacción el ${fmtDate(cfg.reviewed)}. Cada resumen enlaza a su fuente original.</p></div><a class="btn btn-ghost" href="${link(0, "actualidad/")}">Ver los ${articles.length} resúmenes</a></div>
  <div class="grid">${featured.map(a => articleCard(a, 0)).join("")}</div>
</div></section>
<section class="band"><div class="wrap">
  <div class="sec-head"><div><h2>Explora por categoría</h2></div></div>
  <div class="grid">${articleCats.map((c, i) => `<a class="pillar" href="${link(0, `actualidad/${slug(c)}/`)}" style="padding:20px"><span class="ico" style="background:${PALETTE[i % PALETTE.length]};color:#fff">${icon("book", 22)}</span><h3 style="margin:0">${esc(c)}</h3><span style="color:var(--mute);font-size:14px">${articles.filter(a => a.category === c).length} resúmenes</span></a>`).join("")}</div>
</div></section>
<section class="band soft"><div class="wrap">
  <div class="cta" style="background:var(--brand)">
    <div><h2>¿Te preocupa tu memoria o la de un familiar?</h2><p>Olvidar dónde dejaste las llaves es normal; perderte en un lugar conocido, no tanto. Te explicamos las señales de alerta y dónde pedir una valoración en tu zona, gratis o por la sanidad pública.</p></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-light" href="${link(0, "evaluacion/")}">Ver recursos de evaluación</a><a class="btn btn-ghost" style="color:#fff" href="${link(0, "buscar/")}?q=${encodeURIComponent("señales de alarma")}">Señales de alerta</a></div>
  </div>
</div></section>
<section class="band"><div class="wrap">
  <div class="sec-head"><div><h2>Productos para entrenar y cuidar tu mente</h2><p>Seleccionados por su utilidad y su transparencia. Te llevamos directamente a la web de cada marca.</p></div><a class="btn btn-ghost" href="${link(0, "productos/")}">Ver los ${products.length} productos</a></div>
  <div class="grid">${(products.filter(p => p.highlight).length >= 6 ? productCats.map(c => products.find(p => p.highlight && p.category === c)).filter(Boolean) : productCats.map(c => products.find(p => p.category === c))).filter(Boolean).slice(0, 6).map(productCard).join("")}</div>
</div></section>
${ctaNews(0)}`;
  write("index.html", layout({ depth: 0, pathname: "", title: "Salud Cognitiva: memoria, atención y psicólogos cerca de ti", description: `Tu cerebro, explicado con claridad: guías de fuentes oficiales, ${miles(Math.floor(pros.length / 100) * 100)} psicólogos y neuropsicólogos con valoraciones cerca de ti y tests de memoria. Gratis.`, body, jsonld: [orgLd, { "@context": "https://schema.org", "@type": "WebSite", name: cfg.siteName, url: cfg.baseUrl, potentialAction: { "@type": "SearchAction", target: cfg.baseUrl + "/buscar/?q={q}", "query-input": "required name=q" } }] }));
}

/* ---------- ACTUALIDAD ---------- */
{
  const body = `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Actualidad"]])}<h1>Actualidad en salud cognitiva</h1><p>${articles.length} resúmenes de ${uniq(articles.map(a => a.source.name)).length} fuentes oficiales y científicas. Filtra por categoría o busca por palabra clave.</p></div></div>
${listPage({ id: "arts", placeholder: "Busca en los resúmenes: memoria, sueño, ictus…", chips: chipRow("arts", articleCats), selects: select("arts", "aud", "Público", uniq(articles.map(a => a.audience))), items: articles.map(a => articleCard(a, 1)).join(""), emptyText: "Ningún resumen coincide. Prueba con otra palabra o quita un filtro." })}
${ctaNews(1)}`;
  write("actualidad/index.html", layout({ depth: 1, pathname: "actualidad/", title: "Actualidad", description: `Resúmenes de ${articles.length} artículos sobre memoria, Alzheimer, sueño, nutrición, TDAH y salud mental, con enlace a la fuente oficial.`, body, active: "actualidad/", jsonld: [breadcrumbLd([["actualidad/", "Actualidad"]])] }));

  for (const c of articleCats) {
    const list = articles.filter(a => a.category === c);
    const p = `actualidad/${slug(c)}/`;
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["actualidad/", "Actualidad"], ["", c]])}<h1>${esc(c)}</h1><p>${list.length} resúmenes de fuentes oficiales sobre ${esc(c.toLowerCase())}.</p></div></div>
<div class="wrap" style="padding-block:30px"><div class="scroll" style="margin-bottom:22px">${articleCats.map(x => `<a class="chip" href="${link(2, `actualidad/${slug(x)}/`)}"${x === c ? ' aria-pressed="true"' : ""}>${esc(x)}</a>`).join("")}</div><div class="grid">${list.map(a => articleCard(a, 2)).join("")}</div></div>${ctaNews(2)}`;
    write(p + "index.html", layout({ depth: 2, pathname: p, title: c, description: `${c}: ${list.length} resúmenes divulgativos con enlace a la fuente oficial.`, body, active: "actualidad/", jsonld: [breadcrumbLd([["actualidad/", "Actualidad"], [p, c]])] }));
    sx("g", c, p, `Categoría de actualidad con ${list.length} resúmenes`, [c], "Actualidad");
  }

  for (const a of articles) {
    const p = `actualidad/${a.slug}/`;
    const rel = related(a.tokens, articles.map(x => ({ ...x, tokens: x.tokens })), 4, null).filter(x => x.slug !== a.slug).slice(0, 4);
    const ev = related(a.tokens, evaluation, 3);
    const sv = related(a.tokens, services, 3);
    const pr = related(a.tokens, products, 3);
    const box = (t, list, url, label) => list.length ? `<div class="panel"><h2>${t}</h2><ul>${list.map(x => `<li><a href="${link(2, typeof url === "function" ? url(x) : url)}#${esc(x.id)}">${esc(x.name)}</a><br><small style="color:var(--mute)">${esc(label(x))}</small></li>`).join("")}</ul></div>` : "";
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["actualidad/", "Actualidad"], [`actualidad/${a.catSlug}/`, a.category], ["", a.title]])}
  <div class="meta" style="margin-bottom:12px"><a class="tag" href="${link(2, `actualidad/${a.catSlug}/`)}" style="text-decoration:none">${esc(a.category)}</a><span>${esc(a.audience)}</span><span>Revisado el ${fmtDate(cfg.reviewed)}</span><span>Lectura de 2 minutos</span></div>
  <h1>${esc(a.title)}</h1></div></div>
<div class="wrap article">
  <div class="body">
    <p class="lead">${esc(a.summary)}</p>
    <div class="keys"><h2>Ideas clave</h2><ul>${(a.keyPoints || []).map(k => `<li>${esc(k)}</li>`).join("")}</ul></div>
    <div class="source-box"><div><small style="color:var(--mute)">Fuente original</small><b>${esc(a.source.name)}</b><small style="color:var(--mute)">${esc(host(a.source.url))}</small></div><a class="btn btn-primary" href="${esc(a.source.url)}" target="_blank" rel="noopener">Leer en la fuente ${icon("ext", 18)}</a></div>
    <p class="note" style="margin-top:22px">Resumen elaborado por la redacción de ${esc(cfg.siteName)} con fines divulgativos a partir de la información de ${esc(a.source.name)}. No sustituye el consejo de un profesional sanitario. <a href="${link(2, "metodologia/")}">Cómo trabajamos</a>.</p>
    <div class="chips" style="margin:22px 0">${(a.keywords || []).map(k => `<a class="chip" href="${link(2, `temas/${slug(k)}/`)}">${esc(k)}</a>`).join("")}</div>
    <button class="btn btn-ghost btn-sm" type="button" data-copy="${esc(cfg.baseUrl + "/" + p)}">Copiar enlace para compartir</button>
    ${rel.length ? `<h2 style="margin-top:40px">Sigue leyendo</h2><div class="grid">${rel.map(x => articleCard(x, 2)).join("")}</div>` : ""}
  </div>
  <aside class="aside">
    ${box("Evalúa este aspecto", ev, "evaluacion/", x => `${x.institution} · ${x.channel}`)}
    ${box("Recursos y apoyo", sv, x => `profesionales/${x.catSlug}/`, x => `${x.kind} · ${x.scope}`)}
    ${box("Productos relacionados", pr, x => `productos/${x.catSlug}/`, x => `${x.brand} · ${x.type}`)}
    <div class="panel" style="background:var(--soft);border:0"><h2>¿No sabes por dónde seguir?</h2><p style="font-size:15px;color:var(--mute)">Tres preguntas y te proponemos lecturas, pruebas y profesionales.</p><a class="btn btn-primary btn-sm" href="${link(2, "empieza-aqui/")}">Empieza aquí</a></div>
  </aside>
</div>`;
    write(p + "index.html", layout({ depth: 2, pathname: p, title: a.title, description: a.summary.length > 158 ? a.summary.slice(0, 155).replace(/[\s,;:.]+\S*$/, "") + "…" : a.summary, body, active: "actualidad/", type: "article", jsonld: [breadcrumbLd([["actualidad/", "Actualidad"], [`actualidad/${a.catSlug}/`, a.category], [p, a.title]]), { "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.summary, inLanguage: "es", datePublished: cfg.reviewed, dateModified: cfg.reviewed, image: cfg.baseUrl + "/assets/og.jpg", author: { "@type": "Organization", name: cfg.siteName, url: cfg.baseUrl }, publisher: { "@type": "Organization", name: cfg.siteName, logo: { "@type": "ImageObject", url: cfg.baseUrl + "/assets/icons/icon-512.png" } }, isBasedOn: a.source.url, keywords: (a.keywords || []).join(", "), mainEntityOfPage: cfg.baseUrl + "/" + p }] }));
    sx("a", a.title, p, a.summary, a.keywords, a.category);
  }
}

/* ---------- PRODUCTOS ---------- */
{
  const tile = (c, depth, n, extra = "") => `<a class="pillar tile" href="${link(depth, `productos/${slug(c)}/`)}"><span class="ico" style="background:${colorFor(productCats, c)};color:#fff">${icon(CAT_ICON[c] || "bag", 22)}</span><h3 style="margin:0">${esc(c)}</h3><span style="color:var(--mute);font-size:14px">${n} productos${extra}</span></a>`;
  const subsOf = c => uniq(products.filter(p => p.category === c).map(p => p.sub));
  const prodNote = d => `<section class="band"><div class="wrap"><p class="note">CogniFit es nuestro socio destacado y aparece señalado como tal; ninguna otra marca paga por aparecer aquí y no cobramos comisiones. Los productos no sustituyen el diagnóstico ni el tratamiento de un profesional. Antes de tomar un suplemento, consulta con tu médico o farmacéutico, sobre todo si tomas otros medicamentos. <a href="${link(d, "legal/transparencia/")}">Política de transparencia</a>. ¿Eres una empresa? <a href="${link(d, "para-empresas/")}">Propón tu producto</a>.</p></div></section>`;
  const filters = (id, list) => select(id, "sub", "Subcategoría", uniq(list.map(p => p.sub)).sort()) + select(id, "type", "Tipo", uniq(list.map(p => p.type)).sort()) + select(id, "price", "Precio", uniq(list.map(p => p.price)).sort()) + select(id, "lang", "Idioma", ["En español", "Solo en inglés"]) + sortSel(id);
  const picks = [...products.filter(p => p.partner), ...products.filter(p => p.highlight && !p.partner)].slice(0, 12);
  const body = `<section class="hero shop"><div class="wrap" style="padding-block:48px 52px">
  <div><h1 style="max-width:20ch">El escaparate de la salud cognitiva</h1><p class="lead">${products.length} productos de ${uniq(products.map(p => p.brand)).length} marcas, en ${productCats.length} categorías: apps, gadgets, suplementos, libros, juegos y ayudas para cada etapa de la vida. Compara aquí y compra en la web oficial.</p>
  <form class="big-search" role="search" data-type-search="p" data-target="prod-results"><input type="search" placeholder="Busca: omega-3, anillo de sueño, ajedrez, audífonos…" aria-label="Buscar productos" autocomplete="off"><button class="btn btn-primary" type="submit">${icon("search", 18)} Buscar</button></form>
  <div class="results type-results" id="prod-results" aria-live="polite"></div></div>
  <div class="mosaic">${productCats.slice(0, 9).map(c => `<a href="${link(1, `productos/${slug(c)}/`)}" style="background:${colorFor(productCats, c)}">${icon(CAT_ICON[c] || "bag", 30)}<span>${esc(c.replace(/ \(apps\)/, ""))}</span></a>`).join("")}</div>
</div></section>
<section class="band" style="padding-bottom:20px"><div class="wrap"><div class="sec-head"><div><h2>Compra por categoría</h2><p>Cada categoría tiene su propia página con filtros por subcategoría.</p></div></div>
<div class="grid tiles">${productCats.map(c => tile(c, 1, products.filter(p => p.category === c).length, ` · ${subsOf(c).length} tipos`)).join("")}</div></div></section>
${picks.length ? `<section class="band soft"><div class="wrap"><div class="sec-head"><div><h2>Selección de la redacción</h2><p>Opciones destacadas por su utilidad, su transparencia y su disponibilidad en español.</p></div></div><div class="grid">${picks.map(productCard).join("")}</div></div></section>` : ""}
<section class="band"><div class="wrap"><div class="sec-head"><div><h2>Lo mejor de cada categoría</h2><p>Tres propuestas por categoría. Entra en cada una para ver todas, con filtros.</p></div></div>
${productCats.map(c => { const l = products.filter(p => p.category === c); const top = [...l.filter(p => p.partner), ...l.filter(p => p.highlight && !p.partner), ...l.filter(p => !p.highlight && !p.partner)].slice(0, 3); return `<div class="cat-row"><div class="sec-head" style="margin:34px 0 14px"><h3 style="font-size:22px;margin:0;display:flex;gap:10px;align-items:center"><span class="ico-s" style="background:${colorFor(productCats, c)}">${icon(CAT_ICON[c] || "bag", 18)}</span>${esc(c)}</h3><a class="btn btn-ghost btn-sm" href="${link(1, `productos/${slug(c)}/`)}">Ver los ${l.length} →</a></div><div class="grid">${top.map(productCard).join("")}</div></div>`; }).join("")}
</div></section>
${prodNote(1)}`;
  write("productos/index.html", layout({ depth: 1, pathname: "productos/", title: "Productos", description: `Escaparate de ${products.length} productos para la salud cognitiva: apps, gadgets, wearables, suplementos, libros, juegos y ayudas para mayores, con enlace a la web oficial.`, body, active: "productos/", jsonld: [breadcrumbLd([["productos/", "Productos"]])] }));
  for (const c of productCats) {
    const list = products.filter(p => p.category === c).sort((a, b) => (b.partner ? 2 : b.highlight ? 1 : 0) - (a.partner ? 2 : a.highlight ? 1 : 0));
    const p = `productos/${slug(c)}/`;
    const id = "pc";
    const toks2 = uniq([...toks(c), ...list.flatMap(x => x.tokens)]);
    const rel = related(toks2, articles, 3);
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["productos/", "Productos"], ["", c]])}<h1>${esc(c)}</h1><p>${list.length} productos de ${uniq(list.map(x => x.brand)).length} marcas. Filtra por tipo y abre la vista previa de cada uno.</p></div></div>
<div class="wrap" style="padding-top:22px"><div class="scroll">${productCats.map(x => `<a class="chip" href="${link(2, `productos/${slug(x)}/`)}"${x === c ? ' aria-pressed="true"' : ""}>${esc(x)}</a>`).join("")}</div></div>
${list.some(x => x.highlight) ? `<section class="band" style="padding-block:30px 10px"><div class="wrap"><h2 style="font-size:24px">Lo más destacado</h2><div class="grid">${list.filter(x => x.highlight).slice(0, 6).map(productCard).join("")}</div></div></section>` : ""}
<div style="height:20px"></div>
${listPage({ id, placeholder: `Busca en ${c.toLowerCase()}…`, chips: `<div class="scroll" role="group" aria-label="Subcategorías">${uniq(list.map(x => x.sub)).sort().map(v => `<button class="chip" type="button" data-chip-for="${id}" data-chip-key="sub" data-val="${esc(v)}" aria-pressed="false">${esc(v)}</button>`).join("")}</div>`, selects: select(id, "type", "Tipo", uniq(list.map(x => x.type)).sort()) + select(id, "price", "Precio", uniq(list.map(x => x.price)).sort()) + select(id, "lang", "Idioma", ["En español", "Solo en inglés"]) + sortSel(id), items: list.map(productCard).join(""), emptyText: "Ningún producto coincide." })}
${rel.length ? `<section class="band soft"><div class="wrap"><h2>Para elegir con criterio</h2><div class="grid">${rel.map(a => articleCard(a, 2)).join("")}</div></div></section>` : ""}
${prodNote(2)}`;
    write(p + "index.html", layout({ depth: 2, pathname: p, title: `${c} · Productos`, description: `${list.length} productos de ${c.toLowerCase()} para la salud cognitiva, con vista previa y enlace a la web oficial de cada marca.`, body, active: "productos/", jsonld: [breadcrumbLd([["productos/", "Productos"], [p, c]])] }));
    sx("g", `${c} (productos)`, p, `${list.length} productos de ${c.toLowerCase()}`, [c, ...uniq(list.map(x => x.sub))], "Productos");
  }
  products.forEach(p => sx("p", fold(p.name).includes(fold(p.brand)) ? p.name : `${p.name} · ${p.brand}`, `productos/${p.catSlug}/#${p.id}`, `${p.brand} · ${p.sub}. ${p.description}`, [...(p.tags || []), p.sub], p.category));
}

/* ---------- PROFESIONALES ---------- */
{
  const help = services.filter(s => s.phone && s.scope === "España");
  const note = d => `<section class="band"><div class="wrap"><p class="note">Solo incluimos centros y profesionales con ficha en Google Maps y web propia. Ordenamos por valoración ponderada: una nota con muchas opiniones pesa más que un 5 con pocas. Las valoraciones son de Google Maps y se actualizan cada mes. Antes de pedir cita, comprueba que el profesional está colegiado. ¿Eres profesional y no apareces, o quieres corregir tu ficha? <a href="${link(d, "para-empresas/")}">Escríbenos</a>.</p></div></section>`;
  const fl = (id, list) => select(id, "kind", "Tipo", uniq(list.map(s => s.kind)).sort()) + select(id, "scope", "Ámbito", uniq(list.map(s => s.scope)).sort()) + sortSel(id);
  const body = `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Recursos y apoyo"]])}<h1>Recursos y apoyo</h1><p>${services.length} organizaciones de referencia en España: colegios profesionales, asociaciones de pacientes y familias, centros especializados, formación y líneas de ayuda. Para encontrar un profesional que te atienda, ve a <a href="${link(1, "cerca-de-ti/")}">Cerca de ti</a>.</p></div></div>
${help.length ? `<div class="wrap" style="padding-top:26px"><div class="cta" style="background:var(--soft);color:var(--ink)"><div><h2 style="color:var(--ink);font-size:24px">Si lo necesitas ahora</h2><p style="color:var(--mute)">Líneas gratuitas y confidenciales.</p></div><div class="chips">${help.map(s => `<a class="chip" href="tel:${esc(s.phone.replace(/\s/g, ""))}">${icon("phone", 16)} ${esc(s.phone)} · ${esc(s.name)}</a>`).join("")}</div></div></div>` : ""}
<section class="band" style="padding-bottom:20px"><div class="wrap"><h2>Por especialidad</h2><div class="grid tiles">${serviceCats.map(c => `<a class="pillar tile" href="${link(1, `profesionales/${slug(c)}/`)}"><span class="ico" style="background:${colorFor(serviceCats, c)};color:#fff">${icon("people", 22)}</span><h3 style="margin:0">${esc(c)}</h3><span style="color:var(--mute);font-size:14px">${services.filter(s => s.category === c).length} servicios</span></a>`).join("")}</div></div></section>
${listPage({ id: "servs", placeholder: "Busca: neuropsicólogo, logopeda, coach, asociación, Valencia…", chips: chipRow("servs", serviceCats), selects: fl("servs", services), items: services.map(serviceCard).join(""), emptyText: "Ningún servicio coincide con tu búsqueda." })}
${note(1)}`;
  write("profesionales/index.html", layout({ depth: 1, pathname: "profesionales/", title: "Recursos y apoyo", description: "Organizaciones de referencia en España: psicología, neuropsicología, neurología, logopedia, coaching, formación, asociaciones, centros y líneas de ayuda en salud cognitiva.", body, active: "profesionales/", jsonld: [breadcrumbLd([["profesionales/", "Recursos y apoyo"]])] }));
  for (const c of serviceCats) {
    const list = services.filter(s => s.category === c);
    const p = `profesionales/${slug(c)}/`;
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["profesionales/", "Recursos y apoyo"], ["", c]])}<h1>${esc(c)}</h1><p>${list.length} servicios y entidades. Filtra por tipo y ámbito.</p></div></div>
<div class="wrap" style="padding-block:22px 10px"><div class="scroll">${serviceCats.map(x => `<a class="chip" href="${link(2, `profesionales/${slug(x)}/`)}"${x === c ? ' aria-pressed="true"' : ""}>${esc(x)}</a>`).join("")}</div></div>
${listPage({ id: "sc", placeholder: `Busca en ${c.toLowerCase()}…`, chips: "", selects: fl("sc", list), items: list.map(serviceCard).join(""), emptyText: "Ningún servicio coincide." })}
${note(2)}`;
    write(p + "index.html", layout({ depth: 2, pathname: p, title: `${c} · Recursos y apoyo`, description: `${c}: ${list.length} servicios, centros y entidades de salud cognitiva con enlace a su web.`, body, active: "profesionales/", jsonld: [breadcrumbLd([["profesionales/", "Recursos y apoyo"], [p, c]])] }));
    sx("g", `${c} (recursos y apoyo)`, p, `${list.length} entidades de ${c.toLowerCase()}`, [c], "Recursos y apoyo");
  }
  services.forEach(s => sx("s", s.name, `profesionales/${s.catSlug}/#${s.id}`, `${s.kind} · ${s.scope}. ${s.description}`, s.tags, s.category));
}

/* ---------- EVALUACIÓN ---------- */
{
  const body = `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Evaluación"]])}<h1>Evalúa tu salud cognitiva</h1><p>${evaluation.length} recursos en español de ${uniq(evaluation.map(e => e.institution)).length} instituciones: pruebas en línea, unidades de memoria, servicios públicos y asociaciones, ordenados por área y por canal.</p></div></div>
<div class="wrap" style="padding-top:26px"><div class="grid-4">
  ${[["1", "Observa", "Anota qué te preocupa, desde cuándo y en qué situaciones pasa."], ["2", "Orienta", "Una prueba en línea o un cuestionario te ayudan a ordenar las dudas; no diagnostican."], ["3", "Consulta", "Tu médico de familia valora el caso y, si hace falta, te deriva a neurología o neuropsicología."], ["4", "Acompaña", "Asociaciones y servicios públicos apoyan a la persona y a su familia en todo el proceso."]].map(([n, t, d]) => `<div class="pillar"><b>${n}</b><h3>${t}</h3><p style="color:var(--mute);margin:0">${d}</p></div>`).join("")}
</div>
${partnerBanner(1, "Empieza por una evaluación cognitiva online", "CogniFit mide en unos minutos tu memoria, atención, razonamiento y coordinación y te entrega un informe en español. Te ayuda a orientarte y a hablar con tu profesional; no es un diagnóstico.")}</div>
<div style="height:26px"></div>
${listPage({ id: "evals", placeholder: "Busca: memoria, TDAH, test en línea, unidad de memoria, Madrid…", chips: chipRow("evals", evalAreas), selects: select("evals", "channel", "Canal", uniq(evaluation.map(e => e.channel)).sort()) + select("evals", "cost", "Coste", uniq(evaluation.map(e => e.cost)).sort()) + select("evals", "audience", "Para", uniq(evaluation.map(e => e.audience)).sort()) + select("evals", "region", "Dónde", uniq(evaluation.map(e => e.region)).sort()), items: evaluation.map(evalCard).join(""), emptyText: "Ningún recurso coincide. Quita algún filtro." })}
<section class="band"><div class="wrap"><p class="note">Ninguna prueba en línea sustituye una evaluación clínica. Si notas cambios bruscos (confusión repentina, dificultad para hablar, pérdida de fuerza en un lado del cuerpo) llama al 112 de inmediato.</p></div></section>`;
  write("evaluacion/index.html", layout({ depth: 1, pathname: "evaluacion/", title: "Evaluación", description: "Recursos en español para evaluar la memoria, la atención, el ánimo, el sueño y el desarrollo infantil: pruebas en línea, unidades de memoria y servicios públicos.", body, active: "evaluacion/", jsonld: [breadcrumbLd([["evaluacion/", "Evaluación"]])] }));
  evaluation.forEach(e => sx("e", e.name, `evaluacion/#${e.id}`, `${e.institution} · ${e.channel} · ${e.cost}. ${e.description}`, e.tags, e.area));
}

/* ---------- CERCA DE TI: directorio por comunidad ---------- */
{
  const SPECS = ["Psicología", "Neuropsicología", "Coaching"];
  const DIRS = { "doctoralia.es": "Doctoralia", "topdoctors.es": "Topdoctors", "psicologiaymente.com": "Psicología y Mente", "masquemedicos.com": "Masquemedicos", "trustlocal.es": "TrustLocal", "paxinasgalegas.es": "Páxinas Galegas", "cronoshare.com": "Cronoshare", "psicologos.com": "Psicologos.com", "terapeutica.es": "Terapeutica", "paginasamarillas.es": "Páginas Amarillas", "malt.es": "Malt", "mallorca.com": "Mallorca.com", "infoisinfo.es": "Infoisinfo", "habitissimo.es": "Habitissimo", "psiquiatria.com": "Psiquiatria.com", "psychologytoday.com": "Psychology Today" };
  const urlCount = {}; pros.forEach(x => urlCount[x.url] = (urlCount[x.url] || 0) + 1);
  const ctaFor = x => { const h = host(x.url); const d = Object.keys(DIRS).find(k => h.endsWith(k)); if (urlCount[x.url] > 1) return d ? `Ver en ${DIRS[d]}` : "Ver el listado"; return d ? `Ver ficha en ${DIRS[d]}` : "Visitar su web"; };
  const proCard = x => {
    const specs = x.specialties || [];
    return `<article class="item pro" id="${esc(x.id)}" data-item data-cat="${esc(specs[0] || "")}" data-spec="${esc(specs.join(" "))}" data-city="${esc(x.city || "")}" data-name="${esc(fold(x.name))}" data-hl="${x.score.toFixed(3)}" data-kw="${esc(specs.join(" ") + " " + (x.services || []).join(" ") + " " + x.city + " " + (x.address || ""))}">
  <div class="row">${coverOf(x.name, colorFor(SPECS, specs[0]))}<div><h3>${esc(x.name)}</h3><div class="brand">${esc(x.kind || "")} · ${esc(x.city || "")}</div></div></div>
  ${x.rating ? `<div class="rating">${stars(x.rating)}<b>${String(x.rating).replace(".", ",")}</b><span>${x.reviews ? `${x.reviews} opiniones` : "opiniones"} en ${x.mapsUrl ? `<a href="${esc(x.mapsUrl)}" rel="nofollow noopener" target="_blank">${x.ratingSource === "Google" ? "Google Maps" : esc(x.ratingSource)}</a>` : esc(x.ratingSource || "")}</span></div>` : `<div class="rating none">Sin valoraciones públicas recogidas</div>`}
  ${x.summary ? `<p>${esc(x.summary)}</p>` : ""}
  ${x.address ? `<p class="addr">${icon("compass", 16)} ${esc(x.address)}${x.phone ? ` · <a href="tel:${esc(x.phone.replace(/\s/g, ""))}">${esc(x.phone)}</a>` : ""}</p>` : ""}
  ${(x.services || []).length ? `<ul>${x.services.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
  <div class="facts">${specs.map(t => `<span class="tag alt">${esc(t)}</span>`).join("")}</div>
  <div class="actions"><a class="btn btn-primary btn-sm" href="${esc(x.url)}" target="_blank" rel="noopener nofollow">Visitar su web ${icon("ext", 16)}</a>${x.mapsUrl ? `<a class="btn btn-ghost btn-sm" href="${esc(x.mapsUrl)}" target="_blank" rel="noopener nofollow">Ver en Google Maps</a>` : ""}</div>
</article>`;
  };
  const present = CCAA.filter(c => pros.some(x => x.ccaa === c));
  const en = c => ({ "Comunidad de Madrid": "la Comunidad de Madrid", "Comunitat Valenciana": "la Comunitat Valenciana", "Región de Murcia": "la Región de Murcia", "Illes Balears": "las Illes Balears" })[c] || c;
  const note = d => `<section class="band"><div class="wrap"><p class="note">Ordenamos por valoración ponderada: una nota con muchas opiniones pesa más que un 5 con pocas. Indicamos siempre de dónde sale cada nota (Google, Doctoralia, Topdoctors…). Los resúmenes se basan en la información pública de cada centro. Antes de pedir cita, comprueba que el profesional está colegiado. ¿Eres profesional y no apareces, o quieres corregir tu ficha? <a href="${link(d, "para-empresas/")}">Escríbenos</a>.</p></div></section>`;
  const sortSelPro = id => `<select data-sort-for="${id}" aria-label="Ordenar"><option value="hl">Orden: mejor valorados</option><option value="az">Orden: A-Z</option></select>`;
  const hub = `<section class="hero shop"><div class="wrap" style="padding-block:44px 48px"><div>${crumbs(1, [["", "Cerca de ti"]]).replace('class="crumbs"', 'class="crumbs" style="color:#bfe9e2"')}<h1 style="max-width:18ch">Psicología, neuropsicología y coaching cerca de ti</h1><p class="lead">${pros.length} centros y profesionales en ${present.length} comunidades autónomas, con ficha en Google Maps y web propia, ordenados por valoración y con enlace directo para contactar.</p>
  <form class="big-search" role="search" data-type-search="d" data-target="pro-results"><input type="search" placeholder="Busca: neuropsicólogo infantil Sevilla, coach Bilbao…" aria-label="Buscar profesionales" autocomplete="off"><button class="btn btn-primary" type="submit">${icon("search", 18)} Buscar</button></form><div class="results type-results" id="pro-results" aria-live="polite"></div></div>
  <div class="mosaic">${SPECS.map((sp, i) => `<a href="#todas" style="background:${PALETTE[i]}">${icon(["people", "compass", "target"][i], 30)}<span>${sp}<br><small>${pros.filter(x => (x.specialties || []).includes(sp)).length} fichas</small></span></a>`).join("")}${present.slice(0, 6).map((c, i) => `<a href="${link(1, `cerca-de-ti/${slug(c)}/`)}" style="background:${PALETTE[(i + 3) % PALETTE.length]}">${icon("compass", 26)}<span>${esc(c)}</span></a>`).join("")}</div>
</div></section>
<section class="band" id="todas"><div class="wrap"><div class="sec-head"><div><h2>Elige tu comunidad autónoma</h2><p>Cada comunidad tiene su página, con filtros por especialidad y ciudad.</p></div></div>
<div class="grid tiles">${CCAA.map(c => { const n = pros.filter(x => x.ccaa === c).length; return n ? `<a class="pillar tile" href="${link(1, `cerca-de-ti/${slug(c)}/`)}"><span class="ico" style="background:${colorFor(CCAA, c)};color:#fff">${icon("compass", 22)}</span><h3 style="margin:0">${esc(c)}</h3><span style="color:var(--mute);font-size:14px">${n} centros y profesionales</span></a>` : ""; }).join("")}</div></div></section>
<section class="band soft"><div class="wrap"><div class="sec-head"><div><h2>Mejor valorados</h2><p>Los centros con mejor valoración ponderada de toda España.</p></div></div><div class="grid">${pros.filter(x => x.rating).slice(0, 9).map(proCard).join("")}</div></div></section>
<section class="band"><div class="wrap">${partnerBanner(1, "¿Eres profesional? Evalúa y estimula a tus pacientes con CogniFit", "La plataforma de CogniFit para psicólogos y neuropsicólogos permite evaluar más de veinte habilidades cognitivas, asignar entrenamiento personalizado y seguir la evolución de cada paciente.")}</div></section>
${note(1)}`;
  write("cerca-de-ti/index.html", layout({ depth: 1, pathname: "cerca-de-ti/", title: "Psicólogos, neuropsicólogos y coaches cerca de ti", description: `Directorio de ${pros.length} centros de psicología, neuropsicología y coaching en España por comunidad autónoma, ordenados por valoración.`, body: hub, active: "cerca-de-ti/", jsonld: [breadcrumbLd([["cerca-de-ti/", "Cerca de ti"]])] }));
  sx("g", "Cerca de ti: psicólogos, neuropsicólogos y coaches por comunidad", "cerca-de-ti/", "Directorio por comunidad autónoma", ["psicologo", "neuropsicologo", "coach", "cerca de mi"], "Directorio");
  for (const c of present) {
    const list = pros.filter(x => x.ccaa === c);
    const p = `cerca-de-ti/${slug(c)}/`;
    const id = "dir";
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["cerca-de-ti/", "Cerca de ti"], ["", c]])}<h1>Psicología, neuropsicología y coaching en ${esc(en(c))}</h1><p>${list.length} centros y profesionales en ${uniq(list.map(x => x.city)).length} localidades, ordenados por valoración.</p></div></div>
<div class="wrap" style="padding-block:22px 0"><div class="scroll">${present.map(x => `<a class="chip" href="${link(2, `cerca-de-ti/${slug(x)}/`)}"${x === c ? ' aria-pressed="true"' : ""}>${esc(x)}</a>`).join("")}</div></div>
${uniq(list.map(x => x.city)).map(ct => [ct, list.filter(x => x.city === ct).length]).filter(([, n]) => n >= 5).sort((a, b) => b[1] - a[1]).length ? `<div class="wrap" style="padding-block:14px 0"><div class="scroll" aria-label="Por ciudad">${uniq(list.map(x => x.city)).map(ct => [ct, list.filter(x => x.city === ct).length]).filter(([, n]) => n >= 5).sort((a, b) => b[1] - a[1]).map(([ct, n]) => `<a class="chip" href="${link(2, `cerca-de-ti/${slug(c)}/${slug(ct)}/`)}">${esc(ct)} · ${n}</a>`).join("")}</div></div>` : ""}
<div style="height:16px"></div>
${listPage({ id, placeholder: `Busca en ${c}: ciudad, especialidad, servicio…`, chips: `<div class="scroll" role="group" aria-label="Especialidad">${SPECS.filter(sp => list.some(x => (x.specialties || []).includes(sp))).map(sp => `<button class="chip" type="button" data-chip-for="${id}" data-chip-key="spec" data-chip-mode="has" data-val="${sp}" aria-pressed="false">${sp}</button>`).join("")}</div>`, selects: select(id, "city", "Ciudad", uniq(list.map(x => x.city)).sort()) + sortSelPro(id), items: list.map(proCard).join(""), emptyText: "Ningún centro coincide. Quita algún filtro." })}
${note(2)}`;
    const bigCities = uniq(list.map(x => x.city)).map(ct => [ct, list.filter(x => x.city === ct).length]).filter(([, n]) => n >= 5).sort((a, b) => b[1] - a[1]);
    write(p + "index.html", layout({ depth: 2, pathname: p, title: `Psicólogos y neuropsicólogos en ${en(c)}: los ${list.length} mejor valorados`, description: `Los ${list.length} centros de psicología, neuropsicología y coaching de ${en(c)} con mejores valoraciones en Google, con web, teléfono y dirección${bigCities.length ? `. En ${bigCities.slice(0, 3).map(x => x[0]).join(", ")} y más` : ""}.`, body, active: "cerca-de-ti/", jsonld: [breadcrumbLd([["cerca-de-ti/", "Cerca de ti"], [p, c]]), ...list.slice(0, 40).map(x => ({ "@context": "https://schema.org", "@type": "MedicalBusiness", name: x.name, url: x.url, address: { "@type": "PostalAddress", addressLocality: x.city, addressRegion: c, addressCountry: "ES" }, ...(x.rating && x.ratingSource === "Google" ? {} : {}) }))] }));
    sx("g", `Psicólogos y neuropsicólogos en ${c}`, p, `${list.length} centros y profesionales en ${c}`, [c, ...uniq(list.map(x => x.city))], "Directorio");
    for (const [ct] of bigCities) {
      const cl = list.filter(x => x.city === ct);
      const cp = `${p}${slug(ct)}/`;
      const cbody = `<div class="page-head"><div class="wrap">${crumbs(3, [["cerca-de-ti/", "Cerca de ti"], [p, c], ["", ct]])}<h1>Psicólogos y neuropsicólogos en ${esc(ct)}</h1><p>Los ${cl.length} centros de psicología, neuropsicología y coaching de ${esc(ct)} con ficha en Google Maps y web propia, ordenados por valoración.</p></div></div>
<div class="wrap" style="padding-block:22px 0"><div class="scroll">${bigCities.map(([x, n]) => `<a class="chip" href="${link(3, `cerca-de-ti/${slug(c)}/${slug(x)}/`)}"${x === ct ? ' aria-pressed="true"' : ""}>${esc(x)} · ${n}</a>`).join("")}<a class="chip" href="${link(3, p)}">Toda ${esc(c)}</a></div></div>
<div style="height:16px"></div>
${listPage({ id, placeholder: `Busca en ${ct}: especialidad, nombre, barrio…`, chips: `<div class="scroll" role="group" aria-label="Especialidad">${SPECS.filter(sp => cl.some(x => (x.specialties || []).includes(sp))).map(sp => `<button class="chip" type="button" data-chip-for="${id}" data-chip-key="spec" data-chip-mode="has" data-val="${sp}" aria-pressed="false">${sp}</button>`).join("")}</div>`, selects: sortSelPro(id), items: cl.map(proCard).join(""), emptyText: "Ningún centro coincide. Quita algún filtro." })}
${note(3)}`;
      write(cp + "index.html", layout({ depth: 3, pathname: cp, title: `Psicólogos en ${ct}: los ${cl.length} mejor valorados`, description: `Psicólogos, neuropsicólogos y coaches en ${ct} ordenados por sus valoraciones en Google. ${cl.length} centros con web, teléfono y dirección para pedir cita.`, body: cbody, active: "cerca-de-ti/", jsonld: [breadcrumbLd([["cerca-de-ti/", "Cerca de ti"], [p, c], [cp, ct]])] }));
      sx("g", `Psicólogos en ${ct}`, cp, `${cl.length} centros de psicología y neuropsicología en ${ct}`, [ct, c, "psicólogo", "neuropsicólogo"], "Directorio");
      extraUrls.push(cp);
    }
  }
  pros.forEach(x => sx("d", `${x.name} · ${x.city}`, `cerca-de-ti/${slug(x.ccaa)}/#${x.id}`, `${(x.specialties || []).join(", ")} · ${x.city}. ${x.summary || x.address || ""}`, [...(x.specialties || []), x.city, x.ccaa, ...(x.services || [])], x.ccaa));
}

/* ---------- TEMAS ---------- */
{
  const byLetter = new Map();
  for (const t of topics) { const l = fold(t.label)[0].toUpperCase(); if (!byLetter.has(l)) byLetter.set(l, []); byLetter.get(l).push(t); }
  const letters = [...byLetter.keys()];
  const body = `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Temas A-Z"]])}<h1>Temas de la A a la Z</h1><p>${topics.length} temas que reúnen resúmenes, recursos de evaluación, profesionales y productos.</p></div></div>
<div class="toolbar"><div class="wrap"><div class="scroll">${letters.map(l => `<a class="chip" href="#l-${l}">${l}</a>`).join("")}</div></div></div>
<div class="wrap"><div class="az">${letters.map(l => `<div id="l-${l}"><h2>${l}</h2>${byLetter.get(l).map(t => `<a href="${link(1, `temas/${t.slug}/`)}">${esc(cap(t.label))} <small>${t.total}</small></a>`).join("")}</div>`).join("")}</div></div>`;
  write("temas/index.html", layout({ depth: 1, pathname: "temas/", title: "Temas A-Z", description: `Índice de ${topics.length} temas de salud cognitiva: memoria, demencias, sueño, nutrición, TDAH, estrés y más.`, body, active: "temas/", jsonld: [breadcrumbLd([["temas/", "Temas A-Z"]])] }));
  for (const t of topics) {
    const p = `temas/${t.slug}/`;
    const label = cap(t.label);
    const mini = (list, url, sub) => list.length ? `<div class="grid">${list.map(x => `<a class="card" href="${link(2, url(x))}#${esc(x.id)}" style="text-decoration:none"><span class="tag alt">${esc(x.category || x.area)}</span><h3 style="color:var(--ink)">${esc(x.name)}</h3><p>${esc(sub(x))}</p></a>`).join("")}</div>` : "";
    const sec = (h, inner) => inner ? `<h2 style="margin-top:38px">${h}</h2>${inner}` : "";
    const body = `<div class="page-head"><div class="wrap">${crumbs(2, [["temas/", "Temas A-Z"], ["", label]])}<h1>${esc(label)}</h1><p>Todo lo que tenemos sobre ${esc(t.label)}: ${t.a.size} resúmenes, ${t.e.size} recursos de evaluación, ${t.s.size} profesionales y ${t.p.size} productos.</p></div></div>
<div class="wrap" style="padding-block:20px 10px">
${sec("Para entenderlo", t.a.size ? `<div class="grid">${[...t.a].map(a => articleCard(a, 2)).join("")}</div>` : "")}
${sec("Para evaluarlo", mini([...t.e], () => "evaluacion/", x => `${x.institution} · ${x.channel} · ${x.cost}`))}
${sec("Recursos y apoyo", mini([...t.s], x => `profesionales/${x.catSlug}/`, x => `${x.kind} · ${x.scope}`))}
${sec("Productos relacionados", mini([...t.p], x => `productos/${x.catSlug}/`, x => `${x.brand} · ${x.sub}`))}
</div>${ctaNews(2)}`;
    write(p + "index.html", layout({ depth: 2, pathname: p, title: label, description: `${label}: resúmenes de fuentes oficiales, recursos para evaluarlo, profesionales y productos relacionados.`, body, active: "temas/", jsonld: [breadcrumbLd([["temas/", "Temas A-Z"], [p, label]])] }));
    sx("t", label, p, `Tema con ${t.total} contenidos: resúmenes, evaluación, profesionales y productos.`, [t.label], "Tema");
  }
}

/* ---------- BUSCADOR ---------- */
write("buscar/index.html", layout({ depth: 1, pathname: "buscar/", title: "Buscar", description: "Busca en todo el portal de salud cognitiva: artículos, temas, recursos de evaluación, profesionales y productos.", active: "", body: `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Buscar"]])}<h1>Buscar en el portal</h1>
<label class="field" style="max-width:720px;margin-top:18px">${icon("search")}<input id="sp-q" type="search" placeholder="Escribe un tema, un síntoma, una institución…" autocomplete="off" aria-label="Buscar" autofocus></label>
<div class="chips" style="margin-top:14px">${[["", "Todo"], ["a", "Artículos"], ["t", "Temas"], ["e", "Evaluación"], ["s", "Recursos y apoyo"], ["p", "Productos"]].map(([v, t], i) => `<button class="chip" type="button" data-type="${v}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div></div></div>
<div class="wrap" id="search-page" style="padding-block:26px"><p class="count" id="sp-count" aria-live="polite"></p><div class="results" id="sp-results" style="padding:0;max-width:820px"></div></div>` }));

/* ---------- EMPIEZA AQUÍ ---------- */
{
  const opt = (k, v, b, s) => `<button class="opt" type="button" data-k="${k}" data-v="${esc(v)}" aria-pressed="false"><b>${b}</b><span>${s}</span></button>`;
  const back = `<button class="btn btn-ghost btn-sm" type="button" data-back>← Atrás</button>`;
  const body = `<div class="page-head"><div class="wrap">${crumbs(1, [["", "Empieza aquí"]])}<h1>Empieza aquí</h1><p>Tres preguntas y te proponemos qué leer, cómo evaluarte y a quién acudir. No guardamos tus respuestas.</p></div></div>
<div class="wrap"><div class="wizard" id="wizard"><div class="progress"><i></i></div>
  <div class="step"><h2>¿Para quién buscas información?</h2><div class="opts">${opt("who", "adultos", "Para mí", "Quiero cuidar o entender mi cerebro")}${opt("who", "mayores familiares cuidadores", "Para un familiar mayor", "Me preocupa un padre, madre o abuelo")}${opt("who", "niños infancia aprendizaje", "Para un niño o adolescente", "Atención, aprendizaje, desarrollo")}${opt("who", "profesionales", "Soy profesional", "Busco recursos y formación")}</div></div>
  <div class="step"><h2>¿Qué te preocupa o te interesa más?</h2><div class="opts">${opt("topic", "memoria olvidos", "Memoria y olvidos", "")}${opt("topic", "alzheimer demencia", "Alzheimer y demencias", "")}${opt("topic", "atencion concentracion tdah", "Atención y concentración", "")}${opt("topic", "estres ansiedad", "Estrés y ansiedad", "")}${opt("topic", "animo depresion", "Ánimo y emociones", "")}${opt("topic", "sueño insomnio", "Sueño", "")}${opt("topic", "prevencion estilo vida", "Prevenir y mantenerme en forma", "")}${opt("topic", "ictus daño cerebral", "Ictus o daño cerebral", "")}${opt("topic", "aprendizaje lectura", "Aprendizaje y lectura", "")}</div>${back}</div>
  <div class="step"><h2>¿Qué quieres hacer ahora?</h2><div class="opts">${opt("goal", "a", "Informarme", "Leer lo que dicen las fuentes fiables")}${opt("goal", "e", "Evaluarme", "Hacer una prueba o pedir una valoración")}${opt("goal", "s", "Encontrar un profesional", "Psicología, neurología, asociaciones")}${opt("goal", "p", "Ver productos", "Apps, libros, juegos y dispositivos")}</div>${back}</div>
  <div class="step"><h2>Tu ruta recomendada</h2><p style="color:var(--mute)">Basada en tus respuestas. Puedes volver atrás y cambiarlas.</p><div id="wiz-out" aria-live="polite"></div>${back} <a class="btn btn-primary btn-sm" href="${link(1, "buscar/")}">Buscar otra cosa</a></div>
</div></div>`;
  write("empieza-aqui/index.html", layout({ depth: 1, pathname: "empieza-aqui/", title: "Empieza aquí", description: "Asistente de tres preguntas que te recomienda lecturas, pruebas de evaluación y profesionales de salud cognitiva.", body, active: "empieza-aqui/" }));
  sx("g", "Empieza aquí: asistente", "empieza-aqui/", "Tres preguntas y te proponemos lecturas, evaluación y profesionales", ["asistente", "orientacion", "por donde empiezo"], "Página");
}

/* ---------- PÁGINAS INSTITUCIONALES ---------- */
const prosePage = (p, title, description, html, extraCrumbs = []) => write(p + "index.html", layout({ depth: p.split("/").length - 1, pathname: p, title, description, body: `<div class="page-head"><div class="wrap">${crumbs(p.split("/").length - 1, [...extraCrumbs, ["", title]])}<h1>${esc(title)}</h1><p>${esc(description)}</p></div></div><div class="wrap" style="padding-block:36px"><div class="prose">${html}</div></div>` }));
const sourcesCount = uniq(articles.map(a => a.source.name)).length;
prosePage("sobre-nosotros/", "Quiénes somos", `${cfg.siteName} es un proyecto de ${cfg.company.name} para que cualquier persona encuentre, en español y en un solo sitio, información fiable y recursos útiles sobre la salud de su cerebro.`, `
<h2>Nuestra misión</h2><p>La información sobre memoria, demencias, atención o sueño está repartida entre cientos de organismos, hospitales, sociedades científicas y empresas. Nosotros la ordenamos: resumimos lo esencial en lenguaje claro, te llevamos siempre a la fuente original y te ayudamos a dar el siguiente paso, ya sea evaluarte, pedir ayuda o elegir una herramienta.</p>
<h2>Qué encontrarás</h2><ul><li><b>${articles.length} resúmenes</b> de ${sourcesCount} fuentes oficiales y científicas.</li><li><b>${evaluation.length} recursos de evaluación</b> en español, con su canal de acceso y su coste.</li><li><b>${services.length} servicios profesionales</b> y de apoyo.</li><li><b>${products.length} productos</b> de ${uniq(products.map(p => p.brand)).length} marcas.</li><li><b>${topics.length} temas</b> que lo conectan todo.</li></ul>
<h2>Lo que no somos</h2><p>No somos un servicio sanitario ni diagnosticamos. No vendemos productos. CogniFit es nuestro socio destacado y aparece señalado como tal; nadie más paga por aparecer. Lo explicamos en nuestra <a href="${link(1, "legal/transparencia/")}">política de transparencia</a>.</p>
<h2>Quién está detrás</h2><p>${esc(cfg.siteName)} es propiedad de <b>${esc(cfg.company.name)}</b>. Puedes escribirnos a <b>${esc(cfg.email)}</b>.</p>
<p><a class="btn btn-primary" href="${link(1, "contacto/")}">Contactar</a></p>`);
prosePage("metodologia/", "Cómo seleccionamos y resumimos", "Criterios editoriales para que lo que lees aquí sea fiable, útil y transparente.", `
<h2>Fuentes</h2><p>Solo resumimos información de organismos públicos (OMS, Ministerio de Sanidad, NIH, CDC), sociedades científicas, hospitales, universidades, revistas con revisión por pares y fundaciones reconocidas. Cada resumen enlaza a su fuente para que puedas contrastarlo.</p>
<h2>Resúmenes propios</h2><p>No copiamos textos: escribimos un resumen breve con nuestras palabras, con las ideas clave y sin exagerar resultados. Indicamos siempre la fecha de revisión.</p>
<h2>Recursos de evaluación</h2><p>Incluimos servicios públicos, unidades especializadas, asociaciones y herramientas en línea en español. Señalamos el canal (en línea, presencial, teléfono, derivación médica) y el coste, y recordamos que una prueba en línea orienta pero no diagnostica.</p>
<h2>Productos y profesionales</h2><p>Elegimos productos y servicios reales, de empresas y entidades diversas, por su relación con la salud cognitiva y su transparencia. Su presencia no implica respaldo clínico. Nadie paga por aparecer ni por su posición.</p>
<h2>Correcciones</h2><p>Si ves un error, un enlace roto o un recurso que falta, escríbenos a <b>${esc(cfg.email)}</b>. Revisamos cada aviso.</p>`);
prosePage("para-empresas/", "Empresas, centros y profesionales", "¿Ofreces un producto, un servicio o un recurso de evaluación relacionado con la salud cognitiva? Cuéntanoslo.", `
<p>${esc(cfg.siteName)} conecta a las personas que buscan cuidar su cerebro con quienes pueden ayudarlas. Si tu empresa, centro, asociación o consulta encaja, podemos incluirla en el directorio tras revisarla con nuestros <a href="${link(1, "metodologia/")}">criterios editoriales</a>.</p>
<h2>Qué necesitamos</h2><ul><li>Nombre y web oficial.</li><li>Qué ofreces y para quién, en dos o tres frases.</li><li>Si está disponible en español y en qué zonas.</li><li>Para profesionales sanitarios: número de colegiación o registro del centro.</li></ul>
<h2>Cómo enviarlo</h2><p>Escribe a <b>${esc(cfg.email)}</b> con el asunto «Alta en el directorio». Te responderemos en un plazo razonable.</p>
<p><a class="btn btn-primary" href="mailto:${esc(cfg.email)}?subject=${encodeURIComponent("Alta en el directorio")}">Escribir ahora</a></p>`);
prosePage("contacto/", "Contacto", "Dudas, sugerencias, correcciones o colaboraciones: te leemos.", `
<p>Escríbenos a <b>${esc(cfg.email)}</b>. Si tu consulta es sobre tu salud, no podemos darte un consejo médico personal: habla con tu médico de atención primaria.</p>
<ul><li><b>Correcciones y enlaces rotos:</b> asunto «Corrección».</li><li><b>Aparecer en el directorio:</b> <a href="${link(1, "para-empresas/")}">consulta los requisitos</a>.</li><li><b>Protección de datos:</b> ${esc(cfg.company.dpoEmail)}.</li><li><b>Prensa y colaboraciones:</b> asunto «Colaboración».</li></ul>
<p><a class="btn btn-primary" href="mailto:${esc(cfg.email)}">Escribir un correo</a></p>
<p class="note">Ante una emergencia, llama al 112. Si tienes pensamientos de hacerte daño, llama al 024 (gratuito y disponible las 24 horas).</p>`);
for (const lp of legalPages(cfg)) prosePage(`legal/${lp.slug}/`, lp.title, lp.intro, lp.html);

/* ---------- newsletter ---------- */
{
  const partner = products.find(p => p.partner);
  const eds = fs.existsSync("data/newsletter") ? fs.readdirSync("data/newsletter").filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().map(f => JSON.parse(fs.readFileSync(`data/newsletter/${f}`, "utf8"))) : [];
  const bad = eds.flatMap(ed => editionProblems(ed, eds).map(x => `${ed.semana}: ${x}`));
  if (bad.length) { console.error("Ediciones de la newsletter con problemas:\n" + bad.join("\n")); process.exit(1); }
  const todayMadrid = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
  const shown = [...eds].reverse().find(ed => ed.semana <= todayMadrid) || eds[0];
  if (shown) write("newsletter/ultima/index.html", emailHtml(shown, cfg, { forWeb: true, partner }));
  write("newsletter/bienvenida/index.html", welcomeHtml(cfg, { partner }).replace("Hola{% if contact.NOMBRE %} {{ contact.NOMBRE }}{% endif %}:", "Hola:").replace("{{ unsubscribe }}", "#"));
  if (!EXPLICIT) {
    write("newsletter/ediciones/0.html", welcomeHtml(cfg, { partner }));
    eds.forEach(ed => write(`newsletter/ediciones/${ed.numero}.html`, emailHtml(ed, cfg, { partner })));
    write("newsletter/ediciones/indice.json", JSON.stringify([{ number: 0, subject: welcomeSubject, preheader: "Qué recibirás cada semana y por dónde empezar." }, ...eds.map(ed => ({ number: ed.numero, semana: ed.semana, subject: ed.asunto, preheader: ed.preheader, urls: editionUrls(ed) }))], null, 2));
  }
  const d = 1;
  const what = [
    ["book", "El estudio del mes", "Un artículo científico reciente de una revista de impacto y en abierto, explicado en claro y con enlace al original."],
    ["search", "Dos noticias del último mes", "Lo más útil que ha salido en medios en español sobre memoria, atención y cerebro, con qué significa para ti."],
    ["user", "La firma de Jon Andoni Duñabeitia", "Cada pocas semanas, un artículo divulgativo del científico cognitivo de la Universidad Nebrija."],
    ["leaf", "Una idea práctica", "Un hábito concreto para esta semana, con su fuente."],
    ["check", "Una prueba para evaluarte", "Un cuestionario o test abierto en español que puedes hacer en el momento."],
  ];
  const body = `<div class="page-head"><div class="wrap">${crumbs(d, [["", "Newsletter"]])}<h1>La newsletter de ${esc(cfg.siteName)}</h1><p>Lo que necesitas saber sobre salud cognitiva, una vez por semana, en cinco minutos de lectura. Gratis y sin letra pequeña.</p></div></div>
<div class="wrap nl-page">
  <div class="nl-grid">
    <div>
      <h2>Qué recibirás</h2>
      <div class="nl-what">${what.map(([ic, t, x]) => `<div class="nl-item"><span class="ico">${icon(I[ic] ? ic : "book", 20)}</span><div><h3>${t}</h3><p>${x}</p></div></div>`).join("")}</div>
      <h2>Cómo funciona</h2>
      <ol class="nl-steps"><li><b>Te apuntas</b> con tu nombre y tu correo.</li><li><b>Confirmas</b> pulsando el botón del correo que te enviamos. Sin ese clic no te escribiremos nunca.</li><li><b>Te damos la bienvenida</b> con un correo para empezar a sacar partido al portal.</li><li><b>La recibes cada 7 días</b>, contados desde tu alta, por la mañana.</li><li><b>Te vas cuando quieras</b>: cada correo trae un enlace de baja de un clic.</li></ol>
      <p><a class="btn btn-ghost" href="${link(d, "newsletter/ultima/")}" target="_blank" rel="noopener">Ver un ejemplo de la newsletter ${icon("ext", 16)}</a> <a class="btn btn-ghost" href="${link(d, "newsletter/bienvenida/")}" target="_blank" rel="noopener">Ver el correo de bienvenida ${icon("ext", 16)}</a></p>
    </div>
    <div class="nl-card" id="alta"><h2>Apúntate</h2>${newsForm(d)}</div>
  </div>
  <h2>Preguntas frecuentes</h2>
  <div class="faq">
    <details><summary>¿Cuánto cuesta?</summary><p>Nada. La newsletter es gratuita.</p></details>
    <details><summary>¿Qué hacéis con mis datos?</summary><p>Solo usamos tu nombre y tu correo para enviarte la newsletter. Se guardan en ${esc(NL.provider || "nuestro proveedor de envío")}, que actúa por cuenta de ${esc(cfg.company.name)} con contrato de encargado del tratamiento. No los cedemos ni los vendemos a nadie, tampoco a nuestro socio destacado.</p></details>
    <details><summary>¿Por qué tengo que confirmar el alta?</summary><p>Para asegurarnos de que el correo es tuyo y de que nadie te apunta sin permiso. Si no confirmas, tus datos se borran.</p></details>
    <details><summary>¿Medís si abro los correos?</summary><p>Nuestro proveedor registra si se abre el correo y qué enlaces se pulsan, solo para saber qué contenidos interesan. Puedes evitarlo bloqueando las imágenes en tu programa de correo. Lo explicamos en la política de privacidad.</p></details>
    <details><summary>¿Cómo me doy de baja?</summary><p>Con el enlace «Darme de baja» que aparece al final de cada correo, o escribiendo a ${esc(cfg.company.dpoEmail)}. La baja es inmediata.</p></details>
    <details><summary>¿Me daréis consejo médico?</summary><p>No. La newsletter es divulgativa y no sustituye la consulta con un profesional sanitario. Por favor, no nos envíes información sobre tu salud.</p></details>
  </div>
</div>`;
  write("newsletter/index.html", layout({ depth: d, pathname: "newsletter/", title: "Newsletter semanal", description: `Apúntate gratis a la newsletter de ${cfg.siteName}: lo más importante sobre memoria y salud del cerebro, cada semana.`, body }));
  const small = (p, title, text, extra = "") => write(p + "index.html", layout({ depth: 2, pathname: p, title, description: text, body: `<div class="wrap nl-done"><span class="nl-done-ico">${icon("check", 34)}</span><h1>${esc(title)}</h1><p>${text}</p>${extra}<p><a class="btn btn-primary" href="${link(2, "actualidad/")}">Ir a la actualidad</a> <a class="btn btn-ghost" href="${link(2, "")}">Volver al inicio</a></p></div>` }));
  small("newsletter/revisa-tu-correo/", "Revisa tu correo", "Te hemos enviado un mensaje para confirmar tu alta. Pulsa el botón que contiene y listo. Si no lo ves en unos minutos, mira en la carpeta de spam o de promociones.");
  small("newsletter/confirmada/", "¡Alta confirmada!", `Ya formas parte de la newsletter de ${cfg.siteName}. En unos minutos te llegará un correo de bienvenida y, después, la newsletter cada 7 días. Gracias por tu confianza.`, `<p class="small">Puedes darte de baja cuando quieras desde cualquier correo.</p>`);
  small("newsletter/baja/", "Te has dado de baja", "No volverás a recibir la newsletter. Solo conservamos tu correo en una lista de exclusión, para asegurarnos de no escribirte por error. Si quieres que lo borremos también, escríbenos.", `<p class="small">¿Te has equivocado? Puedes <a href="${link(2, "newsletter/")}#alta">volver a apuntarte</a>.</p>`);
}

/* ---------- 404, buscador, mapa, RSS ---------- */
write("404.html", layout({ depth: 0, pathname: "404.html", title: "Página no encontrada", description: "La página que buscas no existe.", body: `<div class="wrap" style="padding-block:80px;text-align:center"><h1>No encontramos esta página</h1><p style="color:var(--mute)">Puede que se haya movido. Prueba con el buscador o vuelve al inicio.</p><p><button class="btn btn-primary" type="button" data-open-search>${icon("search", 18)} Buscar</button> <a class="btn btn-ghost" href="/">Ir al inicio</a></p></div>` }).replace(/data-root="\.\/"/, 'data-root="/"').replace(/(href|src)="(assets|feed\.xml|actualidad|evaluacion|profesionales|productos|temas|empieza-aqui|buscar|sobre-nosotros|metodologia|para-empresas|contacto|newsletter|legal)/g, '$1="/$2'));
[["Actualidad", "actualidad/"], ["Productos", "productos/"], ["Recursos y apoyo", "profesionales/"], ["Evaluación", "evaluacion/"], ["Temas de la A a la Z", "temas/"], ["Quiénes somos", "sobre-nosotros/"], ["Contacto", "contacto/"], ["Newsletter semanal", "newsletter/"], ["Para empresas y profesionales", "para-empresas/"]].forEach(([t, u]) => sx("g", t, u, "Sección del portal", [t], "Página"));
write("assets/search.json", JSON.stringify(searchIndex));
const urls = [...extraUrls, "", "actualidad/", "productos/", "profesionales/", "evaluacion/", "temas/", "buscar/", "empieza-aqui/", "sobre-nosotros/", "metodologia/", "para-empresas/", "contacto/", "newsletter/", ...articleCats.map(c => `actualidad/${slug(c)}/`), ...productCats.map(c => `productos/${slug(c)}/`), ...serviceCats.map(c => `profesionales/${slug(c)}/`), ...articles.map(a => `actualidad/${a.slug}/`), ...topics.map(t => `temas/${t.slug}/`), ...legalPages(cfg).map(l => `legal/${l.slug}/`), "cerca-de-ti/", ...CCAA.filter(c => pros.some(x => x.ccaa === c)).map(c => `cerca-de-ti/${slug(c)}/`)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${cfg.baseUrl}/${u}</loc><lastmod>${cfg.reviewed}</lastmod></url>`).join("\n")}\n</urlset>\n`);
write("site.webmanifest", JSON.stringify({ name: cfg.siteName, short_name: "Salud Cognitiva", description: cfg.tagline, lang: "es", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#0d6b63", icons: [{ src: "/assets/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/assets/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] }, null, 1));
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${cfg.baseUrl}/sitemap.xml\n`);
write("CNAME", cfg.domain + "\n");
write("feed.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(cfg.siteName)} · Actualidad</title><link>${cfg.baseUrl}/actualidad/</link><description>${esc(cfg.tagline)}</description><language>es</language>\n${articles.slice(0, 60).map(a => `<item><title>${esc(a.title)}</title><link>${cfg.baseUrl}/actualidad/${a.slug}/</link><guid>${cfg.baseUrl}/actualidad/${a.slug}/</guid><category>${esc(a.category)}</category><description>${esc(a.summary)}</description></item>`).join("\n")}\n</channel></rss>\n`);

/* ---------- estáticos ---------- */
const copyDir = (from, to) => { for (const e of fs.readdirSync(from, { withFileTypes: true })) { const a = path.join(from, e.name), b = path.join(to, e.name); if (e.isDirectory()) { fs.mkdirSync(b, { recursive: true }); copyDir(a, b); } else { fs.copyFileSync(a, b); written++; } } };
copyDir("static", OUT);
write("assets/favicon.svg", LOGO.replace('width="38" height="38" ', 'xmlns="http://www.w3.org/2000/svg" ').replace(' aria-hidden="true"', ""));

console.log(`${written} ficheros en ${OUT} · ${articles.length} artículos, ${products.length} productos, ${services.length} servicios, ${evaluation.length} recursos, ${topics.length} temas`);
