// Comprueba un enlace y lo clasifica: ok, roto (no existe: 404/410, dominio inexistente, conexión rechazada,
// certificado inválido) o dudoso (la web bloquea robots o falla de forma pasajera: 401/403/429/5xx, tiempo agotado).
// Solo «roto» retira una ficha: lo dudoso se queda, porque muchas webs buenas rechazan a los robots.
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
const HARD_NET = /ENOTFOUND|ECONNREFUSED|CERT|SSL|TLS|ERR_TLS|UNABLE_TO_VERIFY|SELF_SIGNED|DEPTH_ZERO/;

export async function checkUrl(url) {
  if (!/^https?:\/\//.test(url || "")) return { estado: "roto", motivo: "dirección no válida" };
  let last = null;
  for (const method of ["HEAD", "GET"]) {
    try {
      const r = await fetch(url, { method, redirect: "follow", signal: AbortSignal.timeout(20000), headers: { "user-agent": UA, accept: "text/html,*/*", "accept-language": "es-ES,es;q=0.9" } });
      if (r.status < 400) return { estado: "ok", motivo: String(r.status) };
      last = r.status;
      if (method === "HEAD" && (r.status === 405 || r.status === 403 || r.status === 404 || r.status >= 500)) continue;
    } catch (e) {
      const code = e.cause?.code || e.code || e.name || "error";
      if (method === "GET" || !/AbortError|TimeoutError/.test(code)) last = code;
      if (method === "GET") break;
    }
  }
  if (last === 404 || last === 410) return { estado: "roto", motivo: `HTTP ${last}` };
  if (typeof last === "string" && HARD_NET.test(last)) return { estado: "roto", motivo: last };
  return { estado: "dudoso", motivo: typeof last === "number" ? `HTTP ${last}` : String(last) };
}

export async function checkMany(urls, concurrency = 12) {
  const out = new Map(); let i = 0;
  await Promise.all(Array.from({ length: concurrency }, async () => { while (i < urls.length) { const u = urls[i++]; out.set(u, await checkUrl(u)); } }));
  return out;
}
