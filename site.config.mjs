// Datos de la empresa y del sitio. Todo lo legal sale de aquí: se cambia en un solo sitio.
export default {
  siteName: "Salud Cognitiva",
  domain: "saludcognitiva.es",
  baseUrl: "https://saludcognitiva.es",
  tagline: "El portal de referencia en salud cognitiva en español",
  email: "info@saludcognitiva.es",
  company: {
    name: "KOGNIZIO SL",
    // Falta: datos de inscripción en el Registro Mercantil de Bizkaia (tomo, folio, hoja BI-…).
    nif: "B06789002",
    address: "C/ Doctor Areilza 57, 2.º D, 48010 Bilbao (Bizkaia)",
    registry: "",
    dpoEmail: "info@saludcognitiva.es",
  },
  reviewed: "2026-12-15",
  // Newsletter semanal: bienvenida al confirmar el alta y una edición cada 7 días desde el alta de cada persona.
  // El circuito completo está en docs/newsletter.md.
  newsletter: {
    // Dirección del formulario de Brevo (Contactos → Formularios → Compartir → «Código HTML», el atributo action
    // del <form>, del estilo https://xxxx.sibforms.com/serve/MUIF…). Mientras esté vacía, el alta se hace por correo.
    formAction: "https://dbe0ebc6.sibforms.com/serve/MUIFAK72mtRhgaM8JbOIlL2FlBBS3-oQy2Bcq4lET0prijzowmQiZ2HIbR3xVa1csNxczVMBtFyWhzJ4p8BMVoWG0PjFyP9LTIZyR0OFhS-D3p6QqyE2uzyjHIs75hnr_OWRTSucgmOjC1kISFoO-3oi-TZ8r9133e-EjsRyCwna76r0VnZX-jQTxj0qP-cw_FJFkBVh8k46pQo_BQ==",
    provider: "Brevo (Sendinblue SAS, París, Francia), con servidores en la Unión Europea",
    days: "cada 7 días desde tu alta",
    consentVersion: "2026-12-15b",
  },
};
