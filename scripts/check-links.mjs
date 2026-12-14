// Comprueba que todos los enlaces externos del portal responden. Uso: node scripts/check-links.mjs
// Necesita conexión a internet. Lista los que fallan para corregirlos en data/.
const files = ["articles-a", "articles-b", "products", "services", "evaluation"];
const urls = new Map();
for (const f of files) {
  let list = [];
  try { list = (await import(`../data/${f}.mjs`)).default; } catch { continue; }
  for (const x of list) { const u = x.url || x.source?.url; if (u) urls.set(u, `${f}: ${x.name || x.title}`); }
}
const bad = [];
let i = 0;
const check = async u => {
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(u, { method, redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "user-agent": "Mozilla/5.0 saludcognitiva-linkcheck" } });
      if (r.status < 400 || r.status === 403 || r.status === 429) return null;
      if (method === "GET") return r.status;
    } catch (e) { if (method === "GET") return e.cause?.code || e.name; }
  }
};
const list = [...urls.keys()];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (i < list.length) { const u = list[i++]; const err = await check(u); if (err) bad.push([err, u, urls.get(u)]); }
}));
console.log(`${list.length} enlaces comprobados, ${bad.length} con problemas`);
for (const [e, u, w] of bad) console.log(`${e}\t${u}\t${w}`);
process.exit(bad.length ? 1 : 0);
