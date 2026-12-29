// Envíos de la newsletter en Brevo. Lo lanza GitHub Actions cada hora («Newsletter semanal»).
//
// Cada suscriptor de la lista recibe:
//   - la bienvenida, que manda Brevo al instante al confirmar el alta («E-mail de confirmación final» del formulario,
//     plantilla docs/brevo/bienvenida.html). Este script solo apunta su fecha de alta. Con BREVO_BIENVENIDA=script
//     la manda este script (edición 0), en la primera pasada tras el alta;
//   - cada 7 días desde su último envío, la edición más reciente que aún no haya recibido (data/newsletter/,
//     solo las que ya han llegado a su lunes), a partir de la hora BREVO_HORA (hora de Madrid, por defecto las 8).
//     Si no hay ninguna nueva, espera a la siguiente: nunca repite.
// No pasa nunca de BREVO_DIARIO correos al día (por defecto 260; el plan gratuito permite 300 y se dejan 40 para
// los correos de confirmación de alta). Lo que no cabe sale al día siguiente, empezando por quien más espera.
//
// Cómo lo sabe: guarda en cada contacto de Brevo tres atributos que crea solo si no existen:
//   NL_ALTA (fecha en que recibió la bienvenida), NL_ENVIO (fecha del último envío), NL_ULTIMA (última edición).
// Cómo envía: agrupa a quienes reciben la misma edición en una lista temporal (carpeta «Envíos automáticos») y le manda
// una campaña de marketing, para que cada correo lleve el enlace de baja y la versión web de Brevo. Las listas
// temporales de más de 14 días se borran.
//
// Antes hay que ejecutar `node build.mjs`, que escribe las ediciones en dist/newsletter/ediciones/.
// Uso: node scripts/brevo-envios.mjs [--simular]   (--simular lee Brevo pero no envía ni cambia nada)
// Pausa: con la variable NEWSLETTER_PAUSA=1 no sale ninguna edición (las altas se siguen apuntando).
// Variables: BREVO_API_KEY (secreto), BREVO_LIST_ID, BREVO_SENDER_EMAIL, BREVO_SENDER_NAME, BREVO_DIARIO, BREVO_HORA.
import fs from "node:fs";

const simulate = process.argv.includes("--simular");
const env = (k, d = "") => (process.env[k] || d).trim();
const API = env("BREVO_API_URL", "https://api.brevo.com/v3");
const LIST = Number(env("BREVO_LIST_ID"));
const DAILY = Number(env("BREVO_DIARIO", "260"));
const HOUR = Number(env("BREVO_HORA", "8"));
const FOLDER = "Envíos automáticos";
const DIR = "dist/newsletter/ediciones";

for (const k of ["BREVO_API_KEY", "BREVO_LIST_ID", "BREVO_SENDER_EMAIL"]) if (!env(k)) { console.error(`Falta ${k}. Ver docs/newsletter.md.`); process.exit(1); }
const index = JSON.parse(fs.readFileSync(`${DIR}/indice.json`, "utf8"));

// Fecha y hora de Madrid, para que «hoy» y «a las 8» sean los de España.
const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date(env("AHORA") || Date.now())).map(p => [p.type, p.value]));
const today = `${parts.year}-${parts.month}-${parts.day}`;
const hour = Number(parts.hour);
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

const api = async (path, method = "GET", body) => {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${API}${path}`, { method, headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if ((r.status === 429 || r.status >= 500) && attempt < 5) { await new Promise(s => setTimeout(s, (r.status >= 500 ? 15000 : 2000) * attempt)); continue; }
    const text = await r.text();
    if (!r.ok) throw new Error(`Brevo ${method} ${path}: ${r.status} ${text}`);
    return text ? JSON.parse(text) : {};
  }
};
const write = async (...a) => simulate ? {} : api(...a);

// 1. Atributos
const attrs = new Set(((await api("/contacts/attributes")).attributes || []).map(a => a.name));
for (const [name, type] of [["NL_ALTA", "date"], ["NL_ENVIO", "date"], ["NL_ULTIMA", "float"]])
  if (!attrs.has(name)) { await write(`/contacts/attributes/normal/${name}`, "POST", { type }); console.log(simulate ? `Atributo ${name}: se crearía.` : `Atributo ${name} creado.`); }

// 2. Contactos de la lista
const contacts = [];
for (let offset = 0; ; offset += 500) {
  const page = await api(`/contacts/lists/${LIST}/contacts?limit=500&offset=${offset}`);
  contacts.push(...(page.contacts || []));
  if (!page.contacts?.length || contacts.length >= (page.count ?? 0)) break;
}
const active = contacts.filter(c => !c.emailBlacklisted);
const at = (c, k) => c.attributes?.[k];
const sentToday = active.filter(c => at(c, "NL_ENVIO") === today).length;
let budget = Math.max(0, DAILY - sentToday);

// 3. Quién recibe qué
const fresh = active.filter(c => !at(c, "NL_ALTA"));
const welcomeByScript = env("BREVO_BIENVENIDA") === "script";
if (!welcomeByScript && fresh.length) {
  // La bienvenida ya la mandó Brevo al confirmar: solo se apunta el alta para empezar a contar los 7 días.
  for (const c of fresh) await write(`/contacts/${encodeURIComponent(c.email)}`, "PUT", { attributes: { NL_ALTA: today, NL_ENVIO: today, NL_ULTIMA: 0 } });
  console.log(`${fresh.length} alta(s) nueva(s) apuntada(s); su bienvenida la envió Brevo al confirmar.`);
}
const welcomes = welcomeByScript ? fresh.map(c => ({ c, number: 0 })) : [];
const paused = env("NEWSLETTER_PAUSA") === "1";
if (paused) console.log("NEWSLETTER_PAUSA=1: las ediciones semanales están en pausa (las altas se siguen apuntando).");
// La edición más reciente que ya puede salir (su lunes ha llegado). Quien no la tiene y lleva 7 días sin correo la recibe.
const latest = Math.max(0, ...index.filter(e => e.number > 0 && e.semana <= today).map(e => e.number));
if (!latest) console.log("Todavía no hay ninguna edición que pueda salir (data/newsletter/).");
const due = hour < HOUR || paused || !latest ? [] : active
  .filter(c => at(c, "NL_ALTA") && at(c, "NL_ENVIO") && days(at(c, "NL_ENVIO"), today) >= 7 && Number(at(c, "NL_ULTIMA") || 0) < latest)
  .sort((a, b) => at(a, "NL_ENVIO").localeCompare(at(b, "NL_ENVIO")))
  .map(c => ({ c, number: latest }));
const queue = [...welcomes, ...due];
const go = queue.slice(0, budget);
console.log(`${today} ${hour}h · ${active.length} suscriptores activos · ${sentToday} envíos hoy · cupo ${budget} · bienvenidas ${welcomes.length} · ediciones pendientes ${due.length}${hour < HOUR ? ` (salen a partir de las ${HOUR}h)` : ""} · ahora ${go.length}${queue.length > go.length ? ` · ${queue.length - go.length} quedan para mañana` : ""}${simulate ? " · SIMULACIÓN" : ""}`);
if (!go.length) process.exit(0);

// 4. Carpeta de listas temporales
let folder = ((await api("/contacts/folders?limit=50&offset=0")).folders || []).find(f => f.name === FOLDER);
if (!folder) folder = simulate ? { id: 0 } : { id: (await api("/contacts/folders", "POST", { name: FOLDER })).id };

// 5. Una campaña por edición
const groups = new Map();
for (const g of go) { const k = g.number; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(g.c); }
for (const [number, people] of groups) {
  const file = number;
  const meta = index.find(e => e.number === file);
  const html = fs.readFileSync(`${DIR}/${file}.html`, "utf8");
  const label = number === 0 ? "Bienvenida" : `Edición ${number}`;
  const stamp = `${today} ${String(hour).padStart(2, "0")}h`;
  console.log(`${label}: ${people.length} persona(s) · «${meta.subject}»`);
  if (simulate) continue;
  const list = (await api("/contacts/lists", "POST", { name: `auto ${stamp} · ${label}`, folderId: folder.id })).id;
  for (let i = 0; i < people.length; i += 150) await api(`/contacts/lists/${list}/contacts/add`, "POST", { emails: people.slice(i, i + 150).map(c => c.email) });
  const campaign = (await api("/emailCampaigns", "POST", {
    name: `${label} · ${stamp}`, subject: meta.subject, previewText: meta.preheader,
    sender: { name: env("BREVO_SENDER_NAME", "Salud Cognitiva"), email: env("BREVO_SENDER_EMAIL") },
    htmlContent: html, recipients: { listIds: [list] }, mirrorActive: true,
  })).id;
  await api(`/emailCampaigns/${campaign}/sendNow`, "POST");
  for (const c of people) {
    const attributes = { NL_ENVIO: today, NL_ULTIMA: number };
    if (number === 0) attributes.NL_ALTA = today;
    await api(`/contacts/${encodeURIComponent(c.email)}`, "PUT", { attributes });
  }
  console.log(`  enviada (campaña ${campaign}, lista ${list}).`);
}

// 6. Limpieza de listas temporales antiguas
if (!simulate && folder.id) {
  const lists = (await api(`/contacts/folders/${folder.id}/lists?limit=50&offset=0`)).lists || [];
  for (const l of lists) {
    const d = /^auto (\d{4}-\d{2}-\d{2})/.exec(l.name)?.[1];
    if (d && days(d, today) > 14) { await api(`/contacts/lists/${l.id}`, "DELETE"); console.log(`Lista temporal borrada: ${l.name}`); }
  }
}
