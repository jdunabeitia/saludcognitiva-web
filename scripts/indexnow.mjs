// Avisa a Bing, Yandex, Seznam, Naver… (protocolo IndexNow) de las páginas nuevas o cambiadas tras cada publicación.
// Compara una huella de cada página con la de la publicación anterior (guardada en .indexnow-cache.json, que GitHub
// conserva entre ejecuciones) y solo envía las que han cambiado. Google no usa IndexNow: lo descubre por el sitemap.
// Uso: node build.mjs && node scripts/indexnow.mjs [--simular]
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const KEY = "3b358c4417528e4b7222e5c8e43c69b6";
const HOST = "saludcognitiva.es";
const CACHE = ".indexnow-cache.json";
const simulate = process.argv.includes("--simular");
const prev = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {};
const now = {};
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === "index.html" ? [path.join(d, e.name)] : []);
for (const f of walk("dist")) {
  const html = fs.readFileSync(f, "utf8");
  if (/<meta name="robots" content="noindex/.test(html)) continue;
  const rel = path.relative("dist", path.dirname(f)).split(path.sep).join("/");
  // Sin las fechas de generación, para no reenviar páginas que no han cambiado de verdad
  now["https://" + HOST + "/" + (rel ? rel + "/" : "")] = crypto.createHash("sha1").update(html.replace(/\d{4}-\d{2}-\d{2}/g, "")).digest("hex");
}
const changed = Object.keys(now).filter(u => prev[u] !== now[u]);
console.log(`${Object.keys(now).length} páginas · ${changed.length} nuevas o cambiadas${simulate ? " · SIMULACIÓN" : ""}`);
if (changed.length && !simulate) {
  for (let i = 0; i < changed.length; i += 10000) {
    // Tras publicar, la clave tarda unos minutos en verse en la web: se reintenta si el buscador aún no la encuentra
    for (let attempt = 1; ; attempt++) {
      const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: changed.slice(i, i + 10000) }) });
      console.log(`IndexNow (intento ${attempt}): ${r.status} ${r.statusText}`);
      if (r.ok) break;
      if ([403, 429].includes(r.status) && attempt < 5) { await new Promise(s => setTimeout(s, 90000)); continue; }
      console.log((await r.text()).slice(0, 300)); process.exit(0);
    }
  }
}
if (!simulate) fs.writeFileSync(CACHE, JSON.stringify(now));
