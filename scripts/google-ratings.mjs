// Trae la valoración de Google de cada centro del directorio «Cerca de ti» con la API oficial de Google Places.
// Uso: GOOGLE_PLACES_KEY=tu_clave node scripts/google-ratings.mjs
// Escribe data/ratings-google.json; el sitio lo usa en el siguiente `node build.mjs` y ordena por esa nota.
// La clave se crea en Google Cloud (API «Places API (New)»). Coste orientativo: unos céntimos por centro.
import fs from "node:fs";
const key = process.env.GOOGLE_PLACES_KEY;
if (!key) { console.error("Falta GOOGLE_PLACES_KEY"); process.exit(1); }
const pros = [];
for (const f of fs.readdirSync("data").filter(f => f.startsWith("pros") && f.endsWith(".mjs"))) pros.push(...(await import(`../data/${f}`)).default);
const out = fs.existsSync("data/ratings-google.json") ? JSON.parse(fs.readFileSync("data/ratings-google.json", "utf8")) : {};
let n = 0;
for (const x of pros) {
  const r = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Goog-Api-Key": key, "X-Goog-FieldMask": "places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.websiteUri,places.formattedAddress" },
    body: JSON.stringify({ textQuery: `${x.name} ${x.city}`, languageCode: "es", regionCode: "ES", maxResultCount: 1 }),
  });
  if (!r.ok) { console.error(x.id, r.status, await r.text()); continue; }
  const p = (await r.json()).places?.[0];
  if (p?.rating) { out[x.id] = { rating: p.rating, reviews: p.userRatingCount || 0, mapsUrl: p.googleMapsUri, address: p.formattedAddress, matched: p.displayName?.text, checked: new Date().toISOString().slice(0, 10) }; n++; }
  await new Promise(res => setTimeout(res, 120));
}
fs.writeFileSync("data/ratings-google.json", JSON.stringify(out, null, 1));
console.log(`${n} de ${pros.length} centros con valoración de Google. Revisa en data/ratings-google.json que «matched» es el centro correcto.`);
