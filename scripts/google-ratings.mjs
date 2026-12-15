// Valoraciones de Google de los centros del directorio «Cerca de ti» y de los servicios con sede física,
// con la API oficial de Google Places (New). Lo lanza GitHub Actions («Valoraciones de Google»).
//
// Pensado para no salir nunca del tramo gratuito (1.000 consultas al mes por tipo de consulta):
//   - Solo actualiza cada 28 días (si se lanza antes, no hace nada salvo --forzar).
//   - Primera vez de cada centro: una búsqueda (Text Search) para encontrarlo y guardar su identificador de Google.
//     Después, una consulta directa por identificador (Place Details), sin volver a buscar.
//   - Tope de LIMITE_MES consultas por mes natural (900 por defecto), contadas en el propio fichero.
//   - Si Google devuelve otro sitio con nombre parecido, no se usa: se apunta «sin coincidencia» y no se vuelve a
//     buscar hasta pasados 6 meses.
// La web solo enseña valoraciones de menos de 35 días (las condiciones de Google no permiten guardarlas más).
// Uso: GOOGLE_PLACES_KEY=… node scripts/google-ratings.mjs [--forzar] [--simular]
import fs from "node:fs";

const key = process.env.GOOGLE_PLACES_KEY;
const force = process.argv.includes("--forzar"), simulate = process.argv.includes("--simular");
const LIMIT = Number(process.env.LIMITE_MES || 900);
const FILE = "data/ratings-google.json";
const today = new Date().toISOString().slice(0, 10), month = today.slice(0, 7);
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

const loadAll = async p => { const a = []; for (const f of fs.readdirSync("data").filter(f => f.startsWith(p) && f.endsWith(".mjs"))) a.push(...(await import(`../data/${f}`)).default); return a; };
const PHYSICAL = new Set(["Centro especializado", "Asociación", "Empresa de servicios"]);
const targets = [
  ...(await loadAll("pros")).map(x => ({ id: x.id, name: x.name, city: x.city || "", region: x.ccaa })),
  ...(await loadAll("services")).filter(x => PHYSICAL.has(x.kind) && !["España", "Online"].includes(x.scope)).map(x => ({ id: x.id, name: x.name, city: "", region: x.scope })),
];

const data = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : {};
const meta = data._meta ||= { lastRun: null, calls: {} };
if (!force && meta.lastRun && days(meta.lastRun, today) < 28) { console.log(`Última actualización ${meta.lastRun}: aún no toca (cada 28 días).`); process.exit(0); }
if (!key) { console.log("::warning::Falta el secreto GOOGLE_PLACES_KEY; no se actualizan las valoraciones."); process.exit(0); }

const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ç·]+/g, " ").trim();
const STOP = new Set(["de", "la", "el", "los", "las", "del", "y", "i", "en", "centro", "centre", "clinica", "gabinete", "psicologia", "psicologos", "psicologo", "s", "l", "sl", "slp"]);
const words = s => fold(s).split(" ").filter(w => w.length > 1 && !STOP.has(w));
const similar = (a, b) => { const A = words(a), B = new Set(words(b)); if (!A.length) return fold(b).includes(fold(a)) ? 1 : 0; return A.filter(w => B.has(w)).length / A.length; };

let used = meta.calls[month] || 0, updated = 0, nomatch = 0, skipped = 0;
const call = async (url, opts) => {
  if (used >= LIMIT) return null;
  used++;
  if (simulate) return { places: [{}] };
  const r = await fetch(url, opts);
  if (!r.ok) { console.error(`Google ${r.status}: ${(await r.text()).slice(0, 200)}`); return undefined; }
  return r.json();
};
const headers = mask => ({ "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": mask });

for (const t of targets) {
  const prev = data[t.id];
  if (prev?.noMatch && days(prev.checked, today) < 180) { skipped++; continue; }
  if (used >= LIMIT) break;
  let p;
  if (prev?.placeId) {
    p = await call(`https://places.googleapis.com/v1/places/${prev.placeId}`, { headers: headers("id,displayName,rating,userRatingCount,googleMapsUri") });
  } else {
    const res = await call("https://places.googleapis.com/v1/places:searchText", { method: "POST", headers: headers("places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.formattedAddress"),
      body: JSON.stringify({ textQuery: [t.name, t.city, t.region].filter(Boolean).join(", "), languageCode: "es", regionCode: "ES", maxResultCount: 1 }) });
    p = res?.places?.[0] ?? (res === undefined ? undefined : null);
    if (p && !simulate) {
      const sim = similar(t.name, p.displayName?.text), cityOk = !t.city || fold(p.formattedAddress).includes(fold(t.city));
      if (!(sim >= 0.5 && (cityOk || sim >= 0.8))) { data[t.id] = { noMatch: true, matched: p.displayName?.text, checked: today }; nomatch++; continue; }
    }
  }
  if (p === undefined) continue;            // error de Google: se conserva lo que hubiera
  if (p === null) { data[t.id] = { noMatch: true, checked: today }; nomatch++; continue; }
  if (simulate) { updated++; continue; }
  data[t.id] = { placeId: p.id, rating: p.rating || null, reviews: p.userRatingCount || 0, mapsUrl: p.googleMapsUri, matched: p.displayName?.text, checked: today };
  updated++;
  await new Promise(res => setTimeout(res, 100));
}
meta.calls[month] = used; meta.lastRun = today;
for (const m of Object.keys(meta.calls)) if (m < new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 7)) delete meta.calls[m];
if (!simulate) fs.writeFileSync(FILE, JSON.stringify(data, null, 1) + "\n");
console.log(`${targets.length} fichas · ${updated} actualizadas · ${nomatch} sin coincidencia · ${skipped} saltadas (sin coincidencia reciente) · ${used} consultas este mes (tope ${LIMIT})${used >= LIMIT ? " · TOPE ALCANZADO, el resto en la próxima" : ""}${simulate ? " · SIMULACIÓN" : ""}`);
