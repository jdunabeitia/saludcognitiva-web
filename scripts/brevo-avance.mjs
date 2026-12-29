// Avance de la newsletter: antes de que una edición salga por primera vez, manda una copia a la persona responsable
// (BREVO_AVANCE_EMAIL; si no está, al remitente BREVO_SENDER_EMAIL) para que pueda pedir cambios.
// Lo lanza GitHub Actions cada jueves («Newsletter: avance para revisar»). Cubre las ediciones que van a salir
// por primera vez entre el lunes y el domingo siguientes (días +4 a +10 desde hoy). Una edición que ya ha recibido
// alguien (porque está por debajo de la última enviada) no se vuelve a mandar como avance.
// Si no hay ninguna edición nueva esa semana, no manda nada.
// Uso: node build.mjs && node scripts/brevo-avance.mjs [--simular] [--todas]
//   --todas  manda como avance la próxima edición aunque no toque esa semana (para probar).
import fs from "node:fs";

const simulate = process.argv.includes("--simular");
const all = process.argv.includes("--todas");
const env = (k, d = "") => (process.env[k] || d).trim();
const API = env("BREVO_API_URL", "https://api.brevo.com/v3");
const LIST = Number(env("BREVO_LIST_ID"));
const TO = env("BREVO_AVANCE_EMAIL") || env("BREVO_SENDER_EMAIL");
const DIR = "dist/newsletter/ediciones";
const FOLDER = "Envíos automáticos"; // la misma carpeta que brevo-envios.mjs, que borra sus listas pasados 14 días
const index = JSON.parse(fs.readFileSync(`${DIR}/indice.json`, "utf8"));
const madrid = d => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const today = madrid(new Date(env("AHORA") || Date.now()));
const addDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const nice = d => new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(d));
const from = addDays(today, 4), to = addDays(today, 10);

const api = async (path, method = "GET", body) => {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${API}${path}`, { method, headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if ((r.status === 429 || r.status >= 500) && attempt < 5) { await new Promise(s => setTimeout(s, (r.status >= 500 ? 15000 : 2000) * attempt)); continue; }
    const text = await r.text();
    if (!r.ok) throw new Error(`Brevo ${method} ${path}: ${r.status} ${text}`);
    return text ? JSON.parse(text) : {};
  }
};

// Manda un correo a la persona responsable. La llave de GitHub solo tiene permiso de campañas y contactos, así que si el
// envío transaccional no está permitido va como campaña a una lista temporal con solo esa persona.
async function sendToOwner(subject, html, preheader, label) {
  const sender = { name: env("BREVO_SENDER_NAME", "Salud Cognitiva"), email: env("BREVO_SENDER_EMAIL") };
  try {
    await api("/smtp/email", "POST", { sender, to: [{ email: TO }], subject, htmlContent: html, tags: ["avance-newsletter"] });
    console.log("  enviado (transaccional).");
  } catch (err) {
    if (!/ 40[13] /.test(err.message)) throw err;
    await api("/contacts", "POST", { email: TO, updateEnabled: true });
    let folder = ((await api("/contacts/folders?limit=50&offset=0")).folders || []).find(f => f.name === FOLDER);
    if (!folder) folder = { id: (await api("/contacts/folders", "POST", { name: FOLDER })).id };
    const list = (await api("/contacts/lists", "POST", { name: `auto ${today} · ${label}`, folderId: folder.id })).id;
    await api(`/contacts/lists/${list}/contacts/add`, "POST", { emails: [TO] });
    const campaign = (await api("/emailCampaigns", "POST", { name: `${label} · ${today}`, subject, previewText: preheader || subject, sender, htmlContent: html, recipients: { listIds: [list] } })).id;
    await api(`/emailCampaigns/${campaign}/sendNow`, "POST");
    console.log(`  enviado como campaña ${campaign} (lista temporal ${list}).`);
  }
}

const contacts = [];
for (let offset = 0; ; offset += 500) {
  const page = await api(`/contacts/lists/${LIST}/contacts?limit=500&offset=${offset}`);
  contacts.push(...(page.contacts || []));
  if (!page.contacts?.length || contacts.length >= (page.count ?? 0)) break;
}
const active = contacts.filter(c => !c.emailBlacklisted && c.attributes?.NL_ENVIO);
const last = Math.max(0, ...active.map(c => Number(c.attributes.NL_ULTIMA || 0)));

// Ediciones que pueden salir por primera vez entre el lunes y el domingo siguientes (o la última, con --todas).
const eds = index.filter(e => e.number > 0);
let coming = eds.filter(e => e.number > last && e.semana >= from && e.semana <= to);
if (all && !coming.length && eds.length) coming = [eds.at(-1)];
console.log(`${today} · avance para ${TO ? TO.replace(/^(.).*@/, "$1…@") : "(sin destinatario)"} · ventana ${from} a ${to} · última edición enviada ${last} · ediciones nuevas: ${coming.map(e => e.number).join(", ") || "ninguna"}${simulate ? " · SIMULACIÓN" : ""}`);
if (!coming.length) {
  // Red de seguridad: si la rutina del lunes no ha dejado edición para la semana que viene, se avisa por correo.
  if (!eds.some(e => e.semana >= from) && !all) {
    console.log("AVISO: no hay ninguna edición preparada para la semana que viene.");
    if (TO && !simulate) await sendToOwner("⚠️ Newsletter: falta la edición de la semana que viene",
      `<div style="font:16px/1.6 Arial,sans-serif;color:#13232b;max-width:560px;margin:24px auto">La rutina semanal no ha dejado preparada la edición de la newsletter que debería empezar a salir el <b>${nice(from)}</b>.<br><br>Mientras no haya una nueva, nadie recibe nada (la newsletter nunca repite una edición). Pídeselo a Claude en una sesión de este proyecto: «prepara la edición de la newsletter de la semana que viene».</div>`,
      "Pide a Claude que prepare la edición.", "Aviso: falta edición");
  }
  process.exit(0);
}
if (!TO) throw new Error("Falta BREVO_AVANCE_EMAIL o BREVO_SENDER_EMAIL.");
const { checkLinks } = await import("./newsletter/validar.mjs");

for (const meta of coming) {
  const file = meta.number;
  const links = await checkLinks(meta.urls || []);
  const broken = links.filter(l => !l.ok);
  const banner = `<div style="background:#fff7e0;border:2px solid #e0a800;border-radius:10px;padding:14px 18px;margin:12px auto;max-width:600px;font:15px/1.5 Arial,sans-serif;color:#222">
<b>AVANCE PARA REVISAR · no es el envío real</b><br>
Edición nº ${meta.number}. Empieza a salir el <b>${nice(meta.semana)}</b>: cada persona la recibe cuando se cumplen 7 días de su último correo.<br>
Enlaces comprobados: ${links.length - broken.length} de ${links.length} abren bien.${broken.length ? `<br><b style="color:#b3261e">Revisar:</b> ${broken.map(l => `${l.url} (${l.unsure ? "la web no deja comprobarlo" : l.note})`).join("; ")}` : ""}<br>
¿Quieres cambiar algo? Pídeselo a Claude en una sesión de este proyecto («cambia la edición ${meta.number}: …»). Si no hace falta nada, no hagas nada: saldrá sola.<br>
¿Prefieres pararla mientras tanto? En GitHub → Settings → Secrets and variables → Actions → Variables, crea <b>NEWSLETTER_PAUSA</b> = 1 (y bórrala para reanudar).</div>`;
  const html = fs.readFileSync(`${DIR}/${file}.html`, "utf8")
    .replace(/\{%\s*if contact\.NOMBRE\s*%\}([\s\S]*?)\{%\s*endif\s*%\}/g, "$1")
    .replace(/\{\{\s*contact\.NOMBRE\s*\}\}/g, "[nombre]")
    .replace(/\{\{\s*(unsubscribe|mirror)\s*\}\}/g, "#")
    .replace(/<body([^>]*)>/i, `<body$1>${banner}`);
  console.log(`Edición ${meta.number}: «${meta.subject}» · desde el ${meta.semana}`);
  for (const l of links) console.log(`  ${l.ok ? "✓" : l.unsure ? "?" : "✗"} ${l.status} ${l.url} ${l.note}`);
  if (simulate) continue;
  await sendToOwner(`[Avance] Edición ${meta.number} · ${meta.subject}`, html, meta.preheader, `Avance edición ${meta.number}`);
}
