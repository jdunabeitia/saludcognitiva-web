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
const EDITIONS = index.length - 1;
const madrid = d => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
const today = madrid(new Date(env("AHORA") || Date.now()));
const addDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const nice = d => new Intl.DateTimeFormat("es-ES", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(d));
const from = addDays(today, 4), to = addDays(today, 10);

const api = async (path, method = "GET", body) => {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${API}${path}`, { method, headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if (r.status === 429 && attempt < 5) { await new Promise(s => setTimeout(s, 2000 * attempt)); continue; }
    const text = await r.text();
    if (!r.ok) throw new Error(`Brevo ${method} ${path}: ${r.status} ${text}`);
    return text ? JSON.parse(text) : {};
  }
};

const contacts = [];
for (let offset = 0; ; offset += 500) {
  const page = await api(`/contacts/lists/${LIST}/contacts?limit=500&offset=${offset}`);
  contacts.push(...(page.contacts || []));
  if (!page.contacts?.length || contacts.length >= (page.count ?? 0)) break;
}
const active = contacts.filter(c => !c.emailBlacklisted && c.attributes?.NL_ENVIO);
const last = Math.max(0, ...active.map(c => Number(c.attributes.NL_ULTIMA || 0)));

// Primera fecha y número de personas de cada edición nueva que toca en la ventana
const coming = new Map();
for (const c of active) {
  const number = Number(c.attributes.NL_ULTIMA || 0) + 1;
  const due = [addDays(c.attributes.NL_ENVIO, 7), today].sort()[1];
  if (number <= last && !all) continue;
  if (!all && (due < from || due > to)) continue;
  const e = coming.get(number) || { number, due, people: 0 };
  e.people++; if (due < e.due) e.due = due;
  coming.set(number, e);
}
if (all && !coming.size) coming.set(last + 1, { number: last + 1, due: addDays(today, 7), people: 0 });
console.log(`${today} · avance para ${TO ? TO.replace(/^(.).*@/, "$1…@") : "(sin destinatario)"} · ventana ${from} a ${to} · última edición enviada ${last} · ediciones nuevas: ${[...coming.keys()].join(", ") || "ninguna"}${simulate ? " · SIMULACIÓN" : ""}`);
if (!coming.size) process.exit(0);
if (!TO) throw new Error("Falta BREVO_AVANCE_EMAIL o BREVO_SENDER_EMAIL.");

for (const e of [...coming.values()].sort((a, b) => a.number - b.number)) {
  const file = ((e.number - 1) % EDITIONS) + 1;
  const meta = index.find(x => x.number === file);
  const banner = `<div style="background:#fff7e0;border:2px solid #e0a800;border-radius:10px;padding:14px 18px;margin:12px auto;max-width:600px;font:15px/1.5 Arial,sans-serif;color:#222">
<b>AVANCE PARA REVISAR · no es el envío real</b><br>
Semana ${e.number}. Saldrá por primera vez el <b>${nice(e.due)}</b>${e.people ? ` a ${e.people} persona${e.people > 1 ? "s" : ""}` : ""}, y después a cada nueva persona cuando le toque.<br>
¿Quieres cambiar algo? Pídeselo a Claude en una sesión de este proyecto («cambia la semana ${e.number}: …»). Si no hace falta nada, no hagas nada: saldrá sola.<br>
¿Prefieres pararla mientras tanto? En GitHub → Settings → Secrets and variables → Actions → Variables, crea <b>NEWSLETTER_PAUSA</b> = 1 (y bórrala para reanudar).</div>`;
  const html = fs.readFileSync(`${DIR}/${file}.html`, "utf8")
    .replace(/\{%\s*if contact\.NOMBRE\s*%\}([\s\S]*?)\{%\s*endif\s*%\}/g, "$1")
    .replace(/\{\{\s*contact\.NOMBRE\s*\}\}/g, "[nombre]")
    .replace(/\{\{\s*(unsubscribe|mirror)\s*\}\}/g, "#")
    .replace(/<body([^>]*)>/i, `<body$1>${banner}`);
  console.log(`Semana ${e.number}: «${meta.subject}» · sale el ${e.due} · ${e.people} persona(s)`);
  if (simulate) continue;
  const sender = { name: env("BREVO_SENDER_NAME", "Salud Cognitiva"), email: env("BREVO_SENDER_EMAIL") };
  const subject = `[Avance] Semana ${e.number} · ${meta.subject}`;
  try {
    await api("/smtp/email", "POST", { sender, to: [{ email: TO }], subject, htmlContent: html, tags: ["avance-newsletter"] });
    console.log("  avance enviado (transaccional).");
  } catch (err) {
    // La llave de GitHub sólo tiene permiso de campañas y contactos: se manda como campaña a una lista temporal
    // con sólo la persona responsable, igual que las ediciones normales.
    if (!/ 40[13] /.test(err.message)) throw err;
    await api("/contacts", "POST", { email: TO, updateEnabled: true });
    let folder = ((await api("/contacts/folders?limit=50&offset=0")).folders || []).find(f => f.name === FOLDER);
    if (!folder) folder = { id: (await api("/contacts/folders", "POST", { name: FOLDER })).id };
    const list = (await api("/contacts/lists", "POST", { name: `auto ${today} · Avance semana ${e.number}`, folderId: folder.id })).id;
    await api(`/contacts/lists/${list}/contacts/add`, "POST", { emails: [TO] });
    const campaign = (await api("/emailCampaigns", "POST", {
      name: `Avance semana ${e.number} · ${today}`, subject, previewText: meta.preheader, sender,
      htmlContent: html, recipients: { listIds: [list] },
    })).id;
    await api(`/emailCampaigns/${campaign}/sendNow`, "POST");
    console.log(`  avance enviado como campaña ${campaign} (lista temporal ${list}).`);
  }
}
