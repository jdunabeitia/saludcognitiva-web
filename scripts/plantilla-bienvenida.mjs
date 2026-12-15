// Escribe docs/brevo/bienvenida.html: la plantilla del correo de bienvenida para pegar en Brevo
// (Marketing → Plantillas), que Brevo envía al instante al confirmar el alta. Volver a ejecutar si cambia el texto.
import fs from "node:fs";
import cfg from "../site.config.mjs";
import { welcomeHtml } from "../src/newsletter.mjs";
import { partnerProducts } from "../data/partner-cognifit.mjs";
fs.mkdirSync("docs/brevo", { recursive: true });
fs.writeFileSync("docs/brevo/bienvenida.html", welcomeHtml(cfg, { partner: partnerProducts.find(p => p.partner) }));
console.log("docs/brevo/bienvenida.html escrito.");
