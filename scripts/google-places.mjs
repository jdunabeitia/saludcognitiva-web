// Google Places (New) para saludcognitiva.es. Lo lanza GitHub Actions («Valoraciones de Google»).
//
// 1. Directorio «Cerca de ti»: busca en Google Maps psicólogos, neuropsicólogos y coaches en las principales ciudades
//    de cada comunidad autónoma y se queda solo con los que tienen ficha activa en Google, valoraciones y WEB PROPIA
//    (fuera Doctoralia, Topdoctors, redes sociales…). Escribe data/pros-google.json.
// 2. Valoraciones de los servicios con sede física (Place Details por su identificador). data/ratings-google.json.
//
// Para no salir del tramo gratuito (1.000 consultas al mes por tipo) ni de las cuotas diarias (500):
//   - Solo se ejecuta cada 28 días (salvo --forzar). Así además se cumple que Google no permite guardar más de 30 días.
//   - Tope de LIMITE_MES consultas por tipo y mes natural (900 por defecto), contado en data/ratings-google.json.
// Uso: GOOGLE_PLACES_KEY=… node scripts/google-places.mjs [--forzar] [--simular]
import fs from "node:fs";
import { keepPlace, specialtiesOf } from "./lib/places-rules.mjs";

const key = process.env.GOOGLE_PLACES_KEY;
const force = process.argv.includes("--forzar"), simulate = process.argv.includes("--simular");
const LIMIT = Number(process.env.LIMITE_MES || 900);
const RFILE = "data/ratings-google.json", DFILE = "data/pros-google.json";
const today = new Date().toISOString().slice(0, 10), month = today.slice(0, 7);
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

const ratings = fs.existsSync(RFILE) ? JSON.parse(fs.readFileSync(RFILE, "utf8")) : {};
const meta = ratings._meta ||= { lastRun: null, calls: {} };
if (!force && meta.lastRun && days(meta.lastRun, today) < 28) { console.log(`Última actualización ${meta.lastRun}: aún no toca (cada 28 días).`); process.exit(0); }
if (!key && !simulate) { console.log("::warning::Falta el secreto GOOGLE_PLACES_KEY; no se actualiza nada."); process.exit(0); }
const used = meta.calls[month] = typeof meta.calls[month] === "object" ? meta.calls[month] : { search: 0, details: 0 };

const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
const api = async (kind, url, opts) => {
  if (used[kind] >= LIMIT) return null;
  used[kind]++;
  if (simulate) return kind === "search" ? { places: [] } : {};
  for (let attempt = 1; attempt <= 3; attempt++) {
    const r = await fetch(url, opts);
    if (r.ok) return r.json();
    if (r.status === 429 && attempt < 3) { await new Promise(s => setTimeout(s, 3000 * attempt)); continue; }
    console.error(`Google ${r.status}: ${(await r.text()).slice(0, 200)}`); return undefined;
  }
};
const headers = mask => ({ "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": mask });

/* ---------- 1. Directorio ---------- */
const CITIES = {
  "Andalucía": ["Sevilla", "Málaga", "Granada", "Córdoba", "Almería", "Cádiz", "Jerez de la Frontera", "Huelva", "Jaén", "Marbella"],
  "Aragón": ["Zaragoza", "Huesca", "Teruel"],
  "Asturias": ["Oviedo", "Gijón", "Avilés"],
  "Illes Balears": ["Palma", "Ibiza", "Manacor"],
  "Canarias": ["Las Palmas de Gran Canaria", "Santa Cruz de Tenerife", "San Cristóbal de La Laguna"],
  "Cantabria": ["Santander", "Torrelavega"],
  "Castilla-La Mancha": ["Toledo", "Albacete", "Ciudad Real", "Guadalajara", "Cuenca", "Talavera de la Reina"],
  "Castilla y León": ["Valladolid", "Burgos", "León", "Salamanca", "Palencia", "Zamora", "Segovia", "Ávila", "Soria"],
  "Cataluña": ["Barcelona", "L'Hospitalet de Llobregat", "Badalona", "Sabadell", "Terrassa", "Girona", "Lleida", "Tarragona", "Reus", "Mataró"],
  "Comunitat Valenciana": ["Valencia", "Alicante", "Elche", "Castellón de la Plana", "Torrevieja", "Gandia", "Benidorm"],
  "Extremadura": ["Badajoz", "Cáceres", "Mérida", "Plasencia"],
  "Galicia": ["A Coruña", "Vigo", "Santiago de Compostela", "Ourense", "Lugo", "Pontevedra", "Ferrol"],
  "La Rioja": ["Logroño", "Calahorra"],
  "Comunidad de Madrid": ["Madrid", "Alcalá de Henares", "Móstoles", "Getafe", "Alcorcón", "Leganés", "Fuenlabrada", "Las Rozas de Madrid", "Pozuelo de Alarcón", "Alcobendas"],
  "Región de Murcia": ["Murcia", "Cartagena", "Lorca"],
  "Navarra": ["Pamplona", "Tudela"],
  "País Vasco": ["Bilbao", "Vitoria-Gasteiz", "San Sebastián", "Getxo", "Barakaldo"],
  "Ceuta": ["Ceuta"], "Melilla": ["Melilla"],
};
const BIG = new Set(["Madrid", "Barcelona", "Valencia", "Sevilla", "Málaga", "Zaragoza", "Bilbao"]); // 2 páginas de resultados
const QUERIES = [
  { q: "psicólogo", spec: "Psicología", ok: /psic|psy|terap|mente|emoci|bienestar|neuro|salud mental|counsel/ },
  { q: "neuropsicólogo", spec: "Neuropsicología", ok: /neuro|psic|psy|cerebr|cognit|rehabilit|memoria/ },
  { q: "coaching", spec: "Coaching", ok: /coach|mentor|desarrollo personal|liderazgo/ },
];
// Comunidad autónoma según la dirección de Google (administrative_area_level_1)
const REGION = [["asturi", "Asturias"], ["galiz", "Galicia"], ["illes", "Illes Balears"], ["nafarroa", "Navarra"], ["andaluc", "Andalucía"], ["aragon", "Aragón"], ["asturias", "Asturias"], ["balear", "Illes Balears"], ["canari", "Canarias"], ["cantabria", "Cantabria"], ["castilla la mancha", "Castilla-La Mancha"], ["castilla y leon", "Castilla y León"], ["catalu", "Cataluña"], ["valencia", "Comunitat Valenciana"], ["extremadura", "Extremadura"], ["galicia", "Galicia"], ["rioja", "La Rioja"], ["madrid", "Comunidad de Madrid"], ["murcia", "Región de Murcia"], ["navarra", "Navarra"], ["pais vasco", "País Vasco"], ["euskadi", "País Vasco"], ["ceuta", "Ceuta"], ["melilla", "Melilla"]];
const regionOf = comps => { const a = fold(comps?.find(c => c.types?.includes("administrative_area_level_1"))?.longText); return REGION.find(([k]) => a.includes(k))?.[1]; };
const localityOf = comps => (comps?.find(c => c.types?.includes("locality")) || comps?.find(c => c.types?.includes("administrative_area_level_2")))?.longText || "";
// Webs que no son propias: directorios, plataformas y redes sociales
const NOT_OWN = /(^|\.)(doctoralia|topdoctors|psicologiaymente|masquemedicos|trustlocal|paxinasgalegas|cronoshare|psicologos|terapeutica|paginasamarillas|malt|infoisinfo|habitissimo|psiquiatria|psychologytoday|facebook|instagram|linkedin|twitter|x|tiktok|youtube|linktr|wa|whatsapp|google|booksy|fresha|treatwell|calendly|miwuki|cylex|qdq|yelp|tripadvisor|unobravo|ifeelonline|buencoco|therapychat)\./;
const MASK = "places.id,places.displayName,places.formattedAddress,places.addressComponents,places.rating,places.userRatingCount,places.websiteUri,places.googleMapsUri,places.nationalPhoneNumber,places.businessStatus,places.primaryTypeDisplayName,nextPageToken";

const only = process.argv.includes("--solo") ? process.argv[process.argv.indexOf("--solo") + 1].split(",").map(x => x.trim()) : null;
const unknownRegions = new Set();
const found = new Map();
if (only && fs.existsSync(DFILE)) for (const x of JSON.parse(fs.readFileSync(DFILE, "utf8")).places) if (!only.includes(x.ccaa)) found.set(x.placeId, x);
let searched = 0, raw = 0, capped = false;
outer: for (const [ccaa, cities] of Object.entries(CITIES).filter(([c]) => !only || only.includes(c))) for (const city of cities) for (const Q of QUERIES) {
  let token;
  for (let page = 0; page < (BIG.has(city) ? 2 : 1); page++) {
    if (used.search >= LIMIT) { capped = true; break outer; }
    const res = await api("search", "https://places.googleapis.com/v1/places:searchText", { method: "POST", headers: headers(MASK),
      body: JSON.stringify({ textQuery: `${Q.q} en ${city}`, languageCode: "es", regionCode: "ES", pageSize: 20, ...(token ? { pageToken: token } : {}) }) });
    searched++;
    if (!res) break;
    for (const p of res.places || []) {
      raw++;
      const region = regionOf(p.addressComponents) || (fold(p.formattedAddress).includes(fold(city)) ? ccaa : undefined);
      if (!regionOf(p.addressComponents)) unknownRegions.add(p.addressComponents?.find(c => c.types?.includes("administrative_area_level_1"))?.longText || "(sin dato)");
      const text = fold(`${p.displayName?.text} ${p.primaryTypeDisplayName?.text} ${host(p.websiteUri)}`);
      if (p.businessStatus && p.businessStatus !== "OPERATIONAL") continue;
      if (!p.websiteUri || !/^https?:/.test(p.websiteUri) || NOT_OWN.test(host(p.websiteUri) + ".") || /business\.site$/.test(host(p.websiteUri))) continue;
      if (!p.rating || !p.userRatingCount || !region || !Q.ok.test(text)) continue;
      const prev = found.get(p.id);
      const specs = new Set(prev?.specialties || []);
      specs.add(Q.spec); if (/neuro/.test(text)) specs.add("Neuropsicología"); if (/coach/.test(text)) specs.add("Coaching"); if (/psic|psy/.test(text)) specs.add("Psicología");
      found.set(p.id, { id: `g-${p.id}`, placeId: p.id, name: p.displayName?.text, ccaa: region, city: localityOf(p.addressComponents) || city,
        address: p.formattedAddress?.replace(/, España$/, ""), phone: p.nationalPhoneNumber || "", url: p.websiteUri, mapsUrl: p.googleMapsUri,
        rating: p.rating, reviews: p.userRatingCount, type: p.primaryTypeDisplayName?.text || "", specialties: ["Psicología", "Neuropsicología", "Coaching"].filter(s => specs.has(s)) });
    }
    token = res.nextPageToken; if (!token) break;
    await new Promise(s => setTimeout(s, 150));
  }
}
const list = [...found.values()].filter(keepPlace).map(x => ({ ...x, specialties: specialtiesOf(x) })).sort((a, b) => a.ccaa.localeCompare(b.ccaa) || b.reviews - a.reviews);
const perCcaa = {}; for (const x of list) perCcaa[x.ccaa] = (perCcaa[x.ccaa] || 0) + 1;
console.log(`Directorio: ${searched} búsquedas · ${raw} resultados · ${list.length} centros con web propia y valoraciones${capped ? " · TOPE MENSUAL ALCANZADO" : ""}`);
console.log(Object.entries(perCcaa).map(([k, v]) => `${k} ${v}`).join(", "));
if (unknownRegions.size) console.log(`Comunidades con otro nombre en Google: ${[...unknownRegions].join(", ")}`);
// Se guarda solo si la búsqueda fue completa (si no, se conserva el directorio anterior)
if (!simulate && !capped && list.length > 50) fs.writeFileSync(DFILE, JSON.stringify({ checked: today, source: "Google Maps", places: list }, null, 1) + "\n");

/* ---------- 2. Servicios con sede física ---------- */
const loadAll = async p => { const a = []; for (const f of fs.readdirSync("data").filter(f => f.startsWith(p) && f.endsWith(".mjs"))) a.push(...(await import(`../data/${f}`)).default); return a; };
const PHYSICAL = new Set(["Centro especializado", "Asociación", "Empresa de servicios"]);
const STOP = new Set(["de", "la", "el", "los", "las", "del", "y", "i", "en", "centro", "centre", "clinica", "fundacion", "s", "l"]);
const words = s => fold(s).split(" ").filter(w => w.length > 1 && !STOP.has(w));
const similar = (a, b) => { const A = words(a), B = new Set(words(b)); return A.length ? A.filter(w => B.has(w)).length / A.length : 0; };
let updated = 0, nomatch = 0;
for (const t of only ? [] : (await loadAll("services")).filter(x => PHYSICAL.has(x.kind) && !["España", "Online"].includes(x.scope))) {
  const prev = ratings[t.id];
  if (prev?.noMatch && days(prev.checked, today) < 180) continue;
  let p;
  if (prev?.placeId) p = await api("details", `https://places.googleapis.com/v1/places/${prev.placeId}`, { headers: headers("id,displayName,rating,userRatingCount,googleMapsUri") });
  else {
    const res = await api("search", "https://places.googleapis.com/v1/places:searchText", { method: "POST", headers: headers("places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri"),
      body: JSON.stringify({ textQuery: `${t.name}, ${t.scope}`, languageCode: "es", regionCode: "ES", pageSize: 1 }) });
    p = res === undefined ? undefined : res?.places?.[0] || null;
    if (p && !simulate && similar(t.name, p.displayName?.text) < 0.5) p = null;
  }
  if (p === undefined || simulate) continue;
  if (p === null) { ratings[t.id] = { noMatch: true, checked: today }; nomatch++; continue; }
  ratings[t.id] = { placeId: p.id, rating: p.rating || null, reviews: p.userRatingCount || 0, mapsUrl: p.googleMapsUri, matched: p.displayName?.text, checked: today };
  updated++;
}
console.log(`Servicios: ${updated} con valoración · ${nomatch} sin coincidencia · consultas este mes: ${used.search} búsquedas, ${used.details} fichas (tope ${LIMIT} cada una)`);
meta.lastRun = today;
if (!simulate) fs.writeFileSync(RFILE, JSON.stringify(ratings, null, 1) + "\n");
