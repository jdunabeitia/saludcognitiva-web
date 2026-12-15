// Datos de la empresa y del sitio. Todo lo legal sale de aquí: se cambia en un solo sitio.
export default {
  siteName: "Salud Cognitiva",
  domain: "saludcognitiva.es",
  baseUrl: "https://saludcognitiva.es",
  tagline: "El portal de referencia en salud cognitiva en español",
  email: "hola@saludcognitiva.es",
  company: {
    name: "KOGNIZIO SL",
    // Completar con los datos registrales reales antes de dar el sitio por publicado.
    nif: "",
    address: "",
    registry: "",
    dpoEmail: "privacidad@saludcognitiva.es",
  },
  reviewed: "2026-12-15",
  // Newsletter quincenal (días 1 y 16). El circuito completo está en docs/newsletter.md.
  newsletter: {
    // Dirección del formulario de Brevo (Contactos → Formularios → Compartir → «Código HTML», el atributo action
    // del <form>, del estilo https://xxxx.sibforms.com/serve/MUIF…). Mientras esté vacía, el alta se hace por correo.
    formAction: "",
    provider: "Brevo (Sendinblue SAS, París, Francia), con servidores en la Unión Europea",
    days: "los días 1 y 16 de cada mes",
    start: "2027-01-01", // primera edición que se envía; antes, la edición es «de muestra» y no se manda
    consentVersion: "2026-12-15",
  },
};
