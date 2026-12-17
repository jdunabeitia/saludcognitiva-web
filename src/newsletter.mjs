// Newsletter semanal: cada suscriptor recibe un correo de bienvenida al darse de alta y, después, cada 7 días
// desde su último envío, la edición más reciente que aún no haya recibido.
// Las ediciones se escriben a mano cada semana en data/newsletter/AAAA-MM-DD.json (la fecha es el lunes desde el que
// pueden salir): estudio del mes, dos noticias, una idea y una prueba abierta. build.mjs las pasa a HTML en dist/newsletter/ediciones/ y scripts/brevo-envios.mjs las envía.

const esc = s => (s ?? "").toString().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slugify = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

// Fecha legible en español: «19 de noviembre de 2026».
const fecha = d => d ? new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d)) : "";

// Correo en HTML de tablas con estilos en línea, que es lo que entienden todos los clientes de correo.
// Las etiquetas {{ … }} y {% … %} las rellena Brevo al enviar (nombre, baja y versión web).
// ed es una edición de data/newsletter/AAAA-MM-DD.json (ver scripts/newsletter/validar.mjs).
export function emailHtml(ed, cfg, { forWeb = false, partner } = {}) {
  const base = cfg.baseUrl.replace(/\/$/, "");
  const utm = u => u.startsWith(base) ? `${u}${u.includes("?") ? "&" : "?"}utm_source=newsletter&utm_medium=email&utm_campaign=edicion-${ed.numero}` : u;
  const F = "Helvetica,Arial,sans-serif";
  const a = (href, text, style = "") => `<a href="${esc(utm(href))}" style="color:#0d6b63;font-weight:700;${style}">${text}</a>`;
  const btn = (href, text, bg = "#ff6a3d") => `<a href="${esc(utm(href))}" style="display:inline-block;background:${bg};color:#ffffff;font:700 15px ${F};text-decoration:none;padding:13px 22px;border-radius:999px">${text}</a>`;
  const hello = forWeb ? "Hola," : `Hola{% if contact.NOMBRE %} {{ contact.NOMBRE }}{% endif %},`;
  const unsubscribe = forWeb ? "#" : "{{ unsubscribe }}";
  const mirror = forWeb ? "" : `<a href="{{ mirror }}" style="color:#6b7a82">Ver en el navegador</a> · `;
  const row = (inner, pad = "0 28px 22px") => `<tr><td style="padding:${pad}">${inner}</td></tr>`;
  const label = (emoji, t, color = "#ff6a3d") => row(`<div style="font:800 12px/1 ${F};letter-spacing:.14em;text-transform:uppercase;color:${color};border-top:2px solid #eef2f1;padding-top:22px">${emoji}&nbsp; ${t}</div>`, "6px 28px 14px");
  const box = (inner, bg = "#f4f8f7", extra = "") => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${bg};border-radius:16px;${extra}"><tr><td style="padding:20px 22px">${inner}</td></tr></table>`;
  const p = t => `<p style="margin:0 0 12px;font:16px/1.6 ${F};color:#2e3e46">${esc(t)}</p>`;
  const paraTi = t => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 12px"><tr><td style="background:#e3f3f0;border-left:4px solid #0d6b63;border-radius:0 10px 10px 0;padding:11px 14px;font:15px/1.5 ${F};color:#0f3d39"><b>Para ti:</b> ${esc(t)}</td></tr></table>`;
  const e = ed.estudio, ev = ed.evalua;

  const estudio = e ? label("🔬", "El estudio del mes") + row(box(`
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:8px"><tr><td style="background:#13232b;color:#ffffff;border-radius:6px;padding:5px 9px;font:700 12px/1.2 ${F}">${esc(e.revista)}</td></tr></table>
<div style="font:700 12px/1.5 ${F};color:#6b7a82;margin-bottom:12px">${esc(e.editorial || "")} · ${esc(fecha(e.fecha))}</div>
<div style="font:800 23px/1.25 ${F};color:#13232b;margin-bottom:16px">${esc(e.tituloEs)}</div>
${e.dato ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:16px"><tr><td style="font:800 44px/1 ${F};color:#ff6a3d;padding-right:14px;white-space:nowrap">${esc(e.dato.cifra)}</td><td style="font:15px/1.4 ${F};color:#2e3e46">${esc(e.dato.texto)}</td></tr></table>` : ""}
${(e.resumen || []).map(p).join("")}
${e.paraTi ? paraTi(e.paraTi) : ""}
${e.limite ? `<p style="margin:0 0 16px;font:italic 14px/1.5 ${F};color:#6b7a82">Ojo: ${esc(e.limite)}</p>` : ""}
${btn(e.url, "Leer el estudio original →", "#13232b")}
<div style="font:12px/1.5 ${F};color:#6b7a82;margin-top:10px">«${esc(e.titulo)}». ${esc(e.revista)}, ${esc(fecha(e.fecha))}. DOI ${esc(e.doi)}</div>`, "#ffffff", "border:1px solid #e1eae8")) : "";

  const noticias = (ed.noticias || []).length ? label("📰", "Noticias que te interesan") + ed.noticias.map(n => row(box(`
<div style="font:700 12px ${F};color:#6b7a82;margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">${esc(n.medio)} · ${esc(fecha(n.fecha))}</div>
<div style="font:800 19px/1.3 ${F};color:#13232b;margin-bottom:10px">${esc(n.titulo)}</div>
${p(n.resumen)}${n.paraTi ? paraTi(n.paraTi) : ""}
<div style="font:15px ${F}">${a(n.url, `Leer la noticia en ${esc(n.medio)} →`)}</div>`))).join("") : "";


  const idea = ed.idea ? label("💡", "Una idea para esta semana") + row(box(`
<div style="font:800 19px/1.3 ${F};color:#13232b;margin-bottom:10px">${esc(ed.idea.titulo)}</div>${p(ed.idea.texto)}
<div style="font:14px ${F};color:#6b7a82">Fuente: ${a(ed.idea.fuente.url, esc(ed.idea.fuente.nombre))}</div>`, "#fffbea")) : "";

  const evalua = ev ? label("🧪", "Evalúate: una prueba abierta en español") + row(box(`
<div style="font:800 20px/1.3 ${F};color:#ffffff;margin-bottom:6px">${esc(ev.nombre)}</div>
<div style="font:14px ${F};color:#a9c9c4;margin-bottom:12px">${esc(ev.quien)} · ${esc(ev.coste)}${ev.duracion ? " · " + esc(ev.duracion) : ""}${ev.cognifit ? " · socio del portal" : ""}</div>
<p style="margin:0 0 16px;font:16px/1.6 ${F};color:#e6f1ef">${esc(ev.que)}</p>
${btn(ev.url, "Hacer la prueba →")}
${ev.aviso ? `<div style="font:13px/1.5 ${F};color:#a9c9c4;margin-top:14px">${esc(ev.aviso)}</div>` : ""}`, "#0f3d39")) : "";

  // Compartir: enlaces que funcionan en cualquier correo (sin JavaScript). Llevan a la versión web de esta edición,
  // que invita a apuntarse a quien la recibe reenviada.
  const shareUrl = medium => `${base}/newsletter/edicion/${ed.numero}/?utm_source=compartir&utm_medium=${medium}&utm_campaign=edicion-${ed.numero}`;
  const msg = `Te recomiendo la newsletter de Salud Cognitiva (${cfg.domain}): cada semana, un estudio y noticias sobre memoria y cerebro explicados en claro. Esta semana: «${ed.titular || ed.asunto}».`;
  const enc = encodeURIComponent;
  const shares = [
    ["WhatsApp", "#25D366", `https://wa.me/?text=${enc(`${msg} ${shareUrl("whatsapp")}`)}`],
    ["Correo", "#13232b", `mailto:?subject=${enc("Te recomiendo esta newsletter sobre salud cognitiva")}&body=${enc(`${msg}\n\nLéela aquí: ${shareUrl("email")}\n\nY si te gusta, te apuntas gratis en ${base}/newsletter/`)}`],
    ["Telegram", "#229ED9", `https://t.me/share/url?url=${enc(shareUrl("telegram"))}&text=${enc(msg)}`],
    ["Facebook", "#1877F2", `https://www.facebook.com/sharer/sharer.php?u=${enc(shareUrl("facebook"))}`],
    ["LinkedIn", "#0A66C2", `https://www.linkedin.com/sharing/share-offsite/?url=${enc(shareUrl("linkedin"))}`],
    ["X", "#000000", `https://x.com/intent/post?text=${enc(msg)}&url=${enc(shareUrl("x"))}`],
  ];
  const pill = ([name, bg, href]) => `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:#ffffff;font:700 14px ${F};text-decoration:none;padding:10px 16px;border-radius:999px;margin:0 6px 8px 0">${name}</a>`;
  const share = label("💌", "Compártela") + row(box(`
<div style="font:800 20px/1.3 ${F};color:#13232b;margin-bottom:8px">¿Conoces a alguien a quien le vendría bien?</div>
<p style="margin:0 0 16px;font:16px/1.6 ${F};color:#2e3e46">Tu madre, un amigo que cuida de un familiar, alguien que quiere cuidar su memoria… Mándasela en un clic: la recibirán en la web y podrán apuntarse gratis.</p>
<div>${shares.map(pill).join("")}</div>`, "#eef6ff"));
  const showPartner = partner && !ev?.cognifit;
  const partnerBox = showPartner ? row(box(`<div style="font:700 11px ${F};letter-spacing:.08em;text-transform:uppercase;color:#0d6b63;margin-bottom:6px">Contenido patrocinado · Socio destacado</div><div style="font:700 17px ${F};color:#13232b;margin-bottom:6px">CogniFit: entrena y evalúa tu mente</div><div style="font:15px/1.55 ${F};color:#33434b;margin-bottom:10px">${esc(partner.description || "")}</div><div style="font:15px ${F}">${a(partner.url, "Conocer CogniFit →")}</div>`, "#ffffff", "border:2px solid #0d6b63")) : "";

  const c = cfg.company;
  const companyLine = [c.name, c.nif && `CIF ${c.nif}`, c.address].filter(Boolean).map(esc).join(" · ");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(ed.asunto)}</title></head>
<body style="margin:0;padding:0;background:#e9efee">
<div style="display:none;max-height:0;overflow:hidden">${esc(ed.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9efee"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="padding:28px 28px 30px;background:#13232b;background-image:linear-gradient(135deg,#13232b 0%,#0d6b63 100%)">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="font:800 15px ${F};color:#ffffff;letter-spacing:.02em">🧠 Salud Cognitiva</td><td align="right" style="font:700 12px ${F};color:#9fd3cb;text-transform:uppercase;letter-spacing:.1em">Edición nº ${ed.numero} · ${esc(fecha(ed.semana))}</td></tr></table>
<div style="font:800 30px/1.18 ${F};color:#ffffff;margin-top:22px">${esc(ed.titular || ed.asunto)}</div>
<div style="width:56px;height:5px;background:#ff6a3d;border-radius:3px;margin-top:16px"></div>
</td></tr>
${forWeb ? `<tr><td style="padding:14px 28px;background:#fff1ea;font:15px/1.5 ${F};color:#13232b;text-align:center">¿Te la han reenviado? Recíbela cada semana, gratis: ${a(`${base}/newsletter/#alta`, "apúntate aquí →", "color:#c2410c")}</td></tr>` : ""}
<tr><td style="padding:24px 28px 18px;font:16px/1.6 ${F};color:#13232b">${hello}<br><br>${esc(ed.intro)}</td></tr>
${estudio}${noticias}${idea}${evalua}${share}${partnerBox}
<tr><td style="padding:6px 28px 22px;font:13px/1.6 ${F};color:#6b7a82">Todo lo que enlazamos lleva a su fuente original. Esta información es divulgativa y no sustituye la consulta con un profesional sanitario. Quien la reciba de tu parte puede apuntarse gratis en ${a(`${base}/newsletter/`, esc(cfg.domain), "font-weight:400;color:#6b7a82")}.</td></tr>
<tr><td style="padding:18px 28px 26px;border-top:1px solid #e1eae8;font:12px/1.6 ${F};color:#6b7a82">Recibes este correo porque te suscribiste y confirmaste tu alta en ${esc(cfg.domain)}. ${mirror}<a href="${unsubscribe}" style="color:#6b7a82">Darme de baja</a> (un clic, sin preguntas).<br>${companyLine}. Privacidad: <a href="${base}/legal/privacidad/" style="color:#6b7a82">política de privacidad</a> · ${esc(c.dpoEmail)}</td></tr>
</table></td></tr></table></body></html>`;
}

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
<tr><td style="padding:24px 28px 8px;font:16px/1.6 Arial,sans-serif;color:#13232b">Hola{% if contact.NOMBRE %} {{ contact.NOMBRE }}{% endif %}:<br><br>Gracias por confirmar tu alta. <b>Dentro de 7 días</b> recibirás tu primera newsletter, y después una cada semana: un estudio científico reciente explicado en claro, dos noticias del último mes, una idea práctica y una prueba abierta para evaluarte. Siempre con enlace a la fuente original y en cinco minutos de lectura.<br><br>Mientras tanto, tres buenos sitios para empezar:</td></tr>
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
