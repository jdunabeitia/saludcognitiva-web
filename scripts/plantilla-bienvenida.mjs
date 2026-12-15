// Escribe docs/brevo/confirmacion.html (doble confirmación) y docs/brevo/bienvenida.html: las plantillas para pegar en Brevo
// (Marketing → Plantillas), que Brevo envía al instante al confirmar el alta. Volver a ejecutar si cambia el texto.
import fs from "node:fs";
import cfg from "../site.config.mjs";
import { welcomeHtml, confirmHtml } from "../src/newsletter.mjs";
import { partnerProducts } from "../data/partner-cognifit.mjs";
fs.mkdirSync("docs/brevo", { recursive: true });
fs.writeFileSync("docs/brevo/bienvenida.html", welcomeHtml(cfg, { partner: partnerProducts.find(p => p.partner) }));
fs.writeFileSync("docs/brevo/confirmacion.html", confirmHtml(cfg));
console.log("docs/brevo/bienvenida.html y docs/brevo/confirmacion.html escritos.");
