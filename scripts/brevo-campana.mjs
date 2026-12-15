// Crea en Brevo la campaña de la edición de hoy de la newsletter y, según BREVO_ENVIO:
//   borrador (por defecto): la deja preparada y manda una prueba a BREVO_PRUEBAS; una persona la revisa y pulsa «Enviar» en Brevo.
//   auto: la envía a la lista en el acto.
// Antes hay que ejecutar `node build.mjs`, que escribe dist/newsletter/edicion-email.html y edicion.json.
// Uso: node scripts/brevo-campana.mjs [--simular]
// Variables: BREVO_API_KEY (secreto), BREVO_LIST_ID, BREVO_SENDER_EMAIL, BREVO_SENDER_NAME, BREVO_ENVIO, BREVO_PRUEBAS.
import fs from "node:fs";

const simulate = process.argv.includes("--simular");
const env = k => (process.env[k] || "").trim();
const ed = JSON.parse(fs.readFileSync("dist/newsletter/edicion.json", "utf8"));
const html = fs.readFileSync("dist/newsletter/edicion-email.html", "utf8");
const name = `Newsletter n.º ${ed.number} · ${ed.date}`;
const mode = env("BREVO_ENVIO") === "auto" ? "auto" : "borrador";
const tests = env("BREVO_PRUEBAS").split(",").map(s => s.trim()).filter(Boolean);
const campaign = {
  name,
  subject: ed.subject,
  previewText: ed.preheader,
  sender: { name: env("BREVO_SENDER_NAME") || "Salud Cognitiva", email: env("BREVO_SENDER_EMAIL") },
  htmlContent: html,
  recipients: { listIds: [Number(env("BREVO_LIST_ID"))] },
  mirrorActive: true,
};

if (!ed.number && !simulate) { console.log(`Hoy (${ed.date}) es anterior a la primera edición (newsletter.start en site.config.mjs). No se envía nada.`); process.exit(0); }
if (simulate) {
  console.log(JSON.stringify({ ...campaign, htmlContent: `${html.length} caracteres` }, null, 2));
  console.log(`Modo: ${mode}. Pruebas a: ${tests.length} dirección(es).`);
  process.exit(0);
}
for (const k of ["BREVO_API_KEY", "BREVO_LIST_ID", "BREVO_SENDER_EMAIL"]) if (!env(k)) { console.error(`Falta ${k}. Ver docs/newsletter.md.`); process.exit(1); }

const api = async (path, method = "GET", body) => {
  const r = await fetch(`https://api.brevo.com/v3${path}`, { method, headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" }, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  if (!r.ok) throw new Error(`Brevo ${method} ${path}: ${r.status} ${text}`);
  return text ? JSON.parse(text) : {};
};

// No crear dos veces la misma edición (si la tarea se repite, se reutiliza la campaña).
const list = await api("/emailCampaigns?limit=100&sort=desc");
const existing = (list.campaigns || []).find(c => c.name === name);
if (existing && existing.status !== "draft") { console.log(`La edición ${ed.number} ya está ${existing.status} (campaña ${existing.id}). Nada que hacer.`); process.exit(0); }
const id = existing ? existing.id : (await api("/emailCampaigns", "POST", campaign)).id;
if (existing) await api(`/emailCampaigns/${id}`, "PUT", campaign);
console.log(`Campaña ${id}: «${ed.subject}».`);

if (mode === "auto") {
  await api(`/emailCampaigns/${id}/sendNow`, "POST");
  console.log("Enviada a la lista.");
} else {
  if (tests.length) { await api(`/emailCampaigns/${id}/sendTest`, "POST", { emailTo: tests }); console.log(`Prueba enviada a ${tests.length} dirección(es).`); }
  console.log("Queda como borrador en Brevo: revisarla y pulsar «Enviar».");
}
