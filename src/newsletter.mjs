// Newsletter semanal personal: cada suscriptor recibe un correo de bienvenida al darse de alta y, después,
// una edición cada 7 días contada desde SU alta (la semana 1, la 2…), en el mismo orden para todos.
// build.mjs escribe todas las ediciones en dist/newsletter/ediciones/ y scripts/brevo-envios.mjs las envía.
// Todo es determinista: la semana k es siempre la misma edición.

const esc = s => (s ?? "").toString().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Cuántas ediciones distintas hay antes de volver a empezar (un año).
export const EDITIONS = 52;

// Orden fijo y repartido: cada edición toma piezas nuevas hasta agotar la lista.
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rotate = (list, key, n, per) => {
  const sorted = [...list].sort((a, b) => hash(key(a)) - hash(key(b)));
  if (!sorted.length) return [];
  const start = ((n - 1) * per) % sorted.length;
  return Array.from({ length: Math.min(per, sorted.length) }, (_, i) => sorted[(start + i) % sorted.length]);
};

export function pickEdition({ articles, evaluation, products, ideas = [], number }) {
  const n = ((number - 1) % EDITIONS) + 1;
  const picks = rotate(articles, a => a.slug, n, 3);
  const habit = ideas.length ? ideas[(n - 1) % ideas.length] : null;
  const test = rotate(evaluation.filter(e => !e.partner), e => e.id, n, 1)[0];
  const prods = rotate(products.filter(p => !p.partner && p.url), p => p.id, n, 3);
  const partner = products.find(p => p.partner);
  return { number: n, label: `Semana ${n}`, articles: picks, habit, test, products: prods, partner };
}

// Correo en HTML de tablas con estilos en línea, que es lo que entienden todos los clientes de correo.
// Las etiquetas {{ … }} y {% … %} las rellena Brevo al enviar (nombre, baja y versión web).
export function emailHtml(ed, cfg, { forWeb = false } = {}) {
  const base = cfg.baseUrl.replace(/\/$/, "");
  const utm = u => u.startsWith(base) ? `${u}${u.includes("?") ? "&" : "?"}utm_source=newsletter&utm_medium=email&utm_campaign=${ed.number ? `semana-${ed.number}` : "bienvenida"}` : u;
  const a = (href, text, style = "") => `<a href="${esc(utm(href))}" style="color:#0d6b63;${style}">${text}</a>`;
  const hello = forWeb ? "Hola," : `Hola{% if contact.NOMBRE %} {{ contact.NOMBRE }}{% endif %},`;
  const unsubscribe = forWeb ? "#" : "{{ unsubscribe }}";
  const mirror = forWeb ? "" : `<a href="{{ mirror }}" style="color:#5b6b75">Ver en el navegador</a> · `;
  const card = inner => `<tr><td style="padding:0 28px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8f7;border-radius:14px"><tr><td style="padding:18px 20px">${inner}</td></tr></table></td></tr>`;
  const h2 = t => `<tr><td style="padding:22px 28px 10px;font:700 13px/1.3 Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ff6a3d">${t}</td></tr>`;
  const arts = ed.articles.map(x => card(`<div style="font:12px Arial,sans-serif;color:#5b6b75;margin-bottom:6px">${esc(x.category)} · ${esc(x.source.name)}</div>
<div style="font:700 18px/1.35 Arial,sans-serif;color:#13232b;margin-bottom:8px">${esc(x.title)}</div>
<div style="font:15px/1.55 Arial,sans-serif;color:#33434b;margin-bottom:10px">${esc(x.summary.length > 260 ? x.summary.slice(0, 257).replace(/\s\S*$/, "").replace(/[.,;:]$/, "") + "…" : x.summary)}</div>
<div style="font:600 14px Arial,sans-serif">${a(`${base}/actualidad/${x.slug}/`, "Leer el resumen →")} &nbsp; ${a(x.source.url, "Fuente original", "color:#5b6b75;font-weight:400")}</div>`)).join("");
  const habit = ed.habit ? card(`<div style="font:16px/1.55 Arial,sans-serif;color:#13232b">${esc(ed.habit.tip)}</div><div style="font:13px Arial,sans-serif;color:#5b6b75;margin-top:8px">Más en ${a(`${base}/actualidad/${slugify(ed.habit.cat)}/`, esc(ed.habit.cat))}</div>`) : "";
  const test = ed.test ? card(`<div style="font:700 17px Arial,sans-serif;color:#13232b;margin-bottom:6px">${esc(ed.test.name)}</div><div style="font:14px Arial,sans-serif;color:#5b6b75;margin-bottom:8px">${esc(ed.test.institution)} · ${esc(ed.test.cost || "")}</div><div style="font:15px/1.55 Arial,sans-serif;color:#33434b;margin-bottom:10px">${esc(ed.test.description)}</div><div style="font:600 14px Arial,sans-serif">${a(ed.test.url, "Ir al recurso →")} &nbsp; ${a(`${base}/evaluacion/`, "Ver todos", "color:#5b6b75;font-weight:400")}</div>`) : "";
  const prods = ed.products.length ? card(ed.products.map(p => `<div style="padding:8px 0;border-bottom:1px solid #e1eae8"><div style="font:700 15px Arial,sans-serif;color:#13232b">${a(p.url, esc(p.name), "color:#13232b;text-decoration:none")}</div><div style="font:14px/1.5 Arial,sans-serif;color:#5b6b75">${esc(p.brand || "")}${p.category ? " · " + esc(p.category) : ""}</div></div>`).join("") + `<div style="font:13px/1.5 Arial,sans-serif;color:#5b6b75;margin-top:10px">Selección editorial: no cobramos por aparecer ni comisiones. ${a(`${base}/productos/`, "Ver el escaparate completo")}</div>`) : "";
  const partner = ed.partner ? `<tr><td style="padding:0 28px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #0d6b63;border-radius:14px"><tr><td style="padding:18px 20px"><div style="font:700 11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#0d6b63;margin-bottom:6px">Contenido patrocinado · Socio destacado</div><div style="font:700 17px Arial,sans-serif;color:#13232b;margin-bottom:6px">CogniFit: entrena y evalúa tu mente</div><div style="font:15px/1.55 Arial,sans-serif;color:#33434b;margin-bottom:10px">${esc(ed.partner.description || "")}</div><div style="font:600 14px Arial,sans-serif">${a(ed.partner.url, "Conocer CogniFit →")}</div></td></tr></table></td></tr>` : "";
  const c = cfg.company;
  const companyLine = [c.name, c.nif && `CIF ${c.nif}`, c.address].filter(Boolean).map(esc).join(" · ");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subjectFor(ed))}</title></head>
<body style="margin:0;padding:0;background:#eef3f2">
<div style="display:none;max-height:0;overflow:hidden">${esc(preheaderFor(ed))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f2"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:18px">
<tr><td style="padding:26px 28px 6px;background:#0d6b63;border-radius:18px 18px 0 0"><div style="font:700 22px Arial,sans-serif;color:#ffffff">Salud Cognitiva</div><div style="font:14px Arial,sans-serif;color:#cfe7e3;padding-bottom:18px">Tu newsletter semanal · ${esc(ed.label)}</div></td></tr>
<tr><td style="padding:24px 28px 4px;font:16px/1.6 Arial,sans-serif;color:#13232b">${hello}<br><br>Aquí tienes lo más útil de la semana sobre memoria, atención y salud del cerebro, resumido en cinco minutos y con enlace siempre a la fuente oficial.</td></tr>
${h2("Lo más importante de la semana")}${arts}
${h2("Una idea para llevar a la práctica")}${habit}
${h2("Evalúate: un recurso en español")}${test}
${h2("Del escaparate")}${prods}
${partner}
<tr><td style="padding:10px 28px 24px;font:13px/1.6 Arial,sans-serif;color:#5b6b75">Esta información es divulgativa y no sustituye la consulta con un profesional sanitario. Si te preocupa tu memoria o la de alguien cercano, habla con tu médico de familia.</td></tr>
<tr><td style="padding:18px 28px 26px;border-top:1px solid #e1eae8;font:12px/1.6 Arial,sans-serif;color:#5b6b75">Recibes este correo porque te suscribiste y confirmaste tu alta en ${esc(cfg.domain)}. ${mirror}<a href="${unsubscribe}" style="color:#5b6b75">Darme de baja</a> (un clic, sin preguntas).<br>${companyLine}. Privacidad: ${a(`${base}/legal/privacidad/`, "política de privacidad", "color:#5b6b75")} · ${esc(c.dpoEmail)}</td></tr>
</table></td></tr></table></body></html>`;
}

export const subjectFor = ed => `🧠 ${ed.articles[0]?.title || "Tu semana de salud cognitiva"}`.slice(0, 120);
export const preheaderFor = ed => `Semana ${ed.number}: ${ed.articles.slice(1, 3).map(a => a.title).join(" · ")}`.slice(0, 140);

// Correo de bienvenida: sale en cuanto se confirma el alta.
export const welcomeSubject = "Te damos la bienvenida a Salud Cognitiva";
export function welcomeHtml(cfg, { partner } = {}) {
  const base = cfg.baseUrl.replace(/\/$/, "");
  const u = p => `${base}/${p}?utm_source=newsletter&utm_medium=email&utm_campaign=bienvenida`;
  const step = (n, t, x, href, cta) => `<tr><td style="padding:0 28px 14px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f8f7;border-radius:14px"><tr><td style="padding:16px 20px"><div style="font:700 13px Arial,sans-serif;color:#ff6a3d;margin-bottom:4px">${n}</div><div style="font:700 17px Arial,sans-serif;color:#13232b;margin-bottom:6px">${t}</div><div style="font:15px/1.55 Arial,sans-serif;color:#33434b;margin-bottom:8px">${x}</div><div style="font:600 14px Arial,sans-serif"><a href="${esc(href)}" style="color:#0d6b63">${cta} →</a></div></td></tr></table></td></tr>`;
  const c = cfg.company;
  const companyLine = [c.name, c.nif && `CIF ${c.nif}`, c.address].filter(Boolean).map(esc).join(" · ");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(welcomeSubject)}</title></head>
<body style="margin:0;padding:0;background:#eef3f2">
<div style="display:none;max-height:0;overflow:hidden">Qué recibirás cada semana y por dónde empezar en el portal.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f2"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:18px">
<tr><td style="padding:26px 28px 6px;background:#0d6b63;border-radius:18px 18px 0 0"><div style="font:700 22px Arial,sans-serif;color:#ffffff">Salud Cognitiva</div><div style="font:14px Arial,sans-serif;color:#cfe7e3;padding-bottom:18px">Te damos la bienvenida</div></td></tr>
<tr><td style="padding:24px 28px 8px;font:16px/1.6 Arial,sans-serif;color:#13232b">Hola{% if contact.NOMBRE %} {{ contact.NOMBRE }}{% endif %}:<br><br>Gracias por confirmar tu alta. <b>Dentro de 7 días</b> recibirás tu primera newsletter, y después una cada semana: tres resúmenes de fuentes oficiales, una idea práctica, un recurso para evaluarte y una selección del escaparate. Cinco minutos de lectura.<br><br>Mientras tanto, tres buenos sitios para empezar:</td></tr>
${step("1", "Empieza aquí", "Un asistente de tres preguntas te lleva a lo que más te interesa: memoria, sueño, cuidar a un familiar…", u("empieza-aqui/"), "Probar el asistente")}
${step("2", "Evalúate en español", "Tests, cuestionarios y servicios de instituciones, con quién los ofrece, cuánto cuestan y cómo acceder.", u("evaluacion/"), "Ver los recursos")}
${step("3", "Profesionales cerca de ti", "Psicología, neuropsicología y coaching en tu comunidad autónoma.", u("cerca-de-ti/"), "Buscar en tu zona")}
${partner ? `<tr><td style="padding:0 28px 18px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #0d6b63;border-radius:14px"><tr><td style="padding:16px 20px"><div style="font:700 11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#0d6b63;margin-bottom:6px">Contenido patrocinado · Socio destacado</div><div style="font:700 17px Arial,sans-serif;color:#13232b;margin-bottom:6px">CogniFit: entrena y evalúa tu mente</div><div style="font:15px/1.55 Arial,sans-serif;color:#33434b;margin-bottom:8px">${esc(partner.description || "")}</div><div style="font:600 14px Arial,sans-serif"><a href="${esc(partner.url)}" style="color:#0d6b63">Conocer CogniFit →</a></div></td></tr></table></td></tr>` : ""}
<tr><td style="padding:6px 28px 22px;font:13px/1.6 Arial,sans-serif;color:#5b6b75">Un consejo: añade ${esc(cfg.email)} a tus contactos para que la newsletter no acabe en spam. La información es divulgativa y no sustituye la consulta con un profesional sanitario.</td></tr>
<tr><td style="padding:18px 28px 26px;border-top:1px solid #e1eae8;font:12px/1.6 Arial,sans-serif;color:#5b6b75">Recibes este correo porque te suscribiste y confirmaste tu alta en ${esc(cfg.domain)}. <a href="{{ unsubscribe }}" style="color:#5b6b75">Darme de baja</a> (un clic, sin preguntas).<br>${companyLine}. Privacidad: <a href="${base}/legal/privacidad/" style="color:#5b6b75">política de privacidad</a> · ${esc(c.dpoEmail)}</td></tr>
</table></td></tr></table></body></html>`;
}


// Correo de confirmación del alta (doble opt-in). Lo envía Brevo al instante desde el formulario.
// {{ doubleoptin }} es el enlace de confirmación que pone Brevo.
export const confirmSubject = "Confirma tu alta en la newsletter de Salud Cognitiva";
export function confirmHtml(cfg) {
  const base = cfg.baseUrl.replace(/\/$/, "");
  const c = cfg.company;
  const companyLine = [c.name, c.nif && `CIF ${c.nif}`, c.address].filter(Boolean).map(esc).join(" · ");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(confirmSubject)}</title></head>
<body style="margin:0;padding:0;background:#eef3f2">
<div style="display:none;max-height:0;overflow:hidden">Un clic y empezarás a recibir la newsletter semanal sobre memoria y salud del cerebro.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3f2"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;background:#ffffff;border-radius:18px">
<tr><td style="padding:26px 28px 6px;background:#0d6b63;border-radius:18px 18px 0 0"><div style="font:700 22px Arial,sans-serif;color:#ffffff">Salud Cognitiva</div><div style="font:14px Arial,sans-serif;color:#cfe7e3;padding-bottom:18px">El portal de referencia en salud cognitiva en español</div></td></tr>
<tr><td style="padding:28px 28px 8px;font:16px/1.6 Arial,sans-serif;color:#13232b">Hola:<br><br>Acabas de pedir que te enviemos la <b>newsletter semanal de Salud Cognitiva</b> (${esc(cfg.domain)}): cada semana, en cinco minutos, lo más útil sobre memoria, atención y salud del cerebro, con enlace siempre a la fuente oficial.<br><br><b>Para empezar a recibirla, confirma tu correo:</b></td></tr>
<tr><td align="center" style="padding:18px 28px 22px"><a href="{{ doubleoptin }}" style="display:inline-block;background:#ff6a3d;color:#ffffff;font:700 17px Arial,sans-serif;text-decoration:none;padding:15px 30px;border-radius:999px">Sí, quiero recibirla</a></td></tr>
<tr><td style="padding:0 28px 24px;font:14px/1.6 Arial,sans-serif;color:#5b6b75">Al confirmar te llegará un correo de bienvenida y, después, la newsletter cada 7 días. Puedes darte de baja con un clic desde cualquier correo.<br><br>Si no te has apuntado tú, ignora este mensaje: sin tu confirmación no te escribiremos nunca y tus datos se eliminarán.</td></tr>
<tr><td style="padding:18px 28px 26px;border-top:1px solid #e1eae8;font:12px/1.6 Arial,sans-serif;color:#5b6b75">${companyLine}. Responsable del tratamiento de tus datos. Más información en nuestra <a href="${base}/legal/privacidad/" style="color:#5b6b75">política de privacidad</a> · ${esc(c.dpoEmail)}</td></tr>
</table></td></tr></table></body></html>`;
}
