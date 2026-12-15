// Textos legales. Los datos de la empresa salen de site.config.mjs.
const esc = s => (s ?? "").toString().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const or = (v, label) => v ? esc(v) : `<i>${label}: pendiente de publicar</i>`;

export function legalPages(cfg) {
  const c = cfg.company;
  const owner = `<ul>
<li><b>Titular:</b> ${esc(c.name)}</li>
<li><b>CIF:</b> ${or(c.nif, "CIF")}</li>
<li><b>Domicilio social:</b> ${or(c.address, "Domicilio")}</li>
<li><b>Datos registrales:</b> ${or(c.registry, "Inscripción en el Registro Mercantil")}</li>
<li><b>Correo electrónico:</b> ${esc(cfg.email)}</li>
<li><b>Sitio web:</b> ${esc(cfg.domain)}</li>
</ul>`;
  return [
    {
      slug: "aviso-legal", short: "Aviso legal", title: "Aviso legal",
      intro: `Información sobre el titular de ${cfg.domain} y las condiciones de uso del sitio.`,
      html: `<h2>1. Titular del sitio web</h2><p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa:</p>${owner}
<h2>2. Objeto</h2><p>${esc(cfg.domain)} es un portal informativo y de orientación sobre salud cognitiva. Ofrece resúmenes divulgativos de información publicada por terceros, con enlace a la fuente original, y directorios de recursos, servicios profesionales y productos de terceros.</p>
<h2>3. Naturaleza de la información</h2><p>Los contenidos son divulgativos y generales. <b>No constituyen consejo médico, psicológico ni de ningún otro tipo profesional, ni sustituyen el diagnóstico o tratamiento de un profesional sanitario.</b> Consulta el <a href="../descargo-salud/">descargo de responsabilidad sanitaria</a>.</p>
<h2>4. Propiedad intelectual e industrial</h2><p>El diseño, la marca, los textos propios, el código y la selección y ordenación de los contenidos son titularidad de ${esc(c.name)} o de sus licenciantes. Las marcas, nombres comerciales y logotipos de terceros que se mencionan pertenecen a sus titulares y se citan únicamente para identificar sus productos o servicios, sin que ello implique relación, patrocinio ni respaldo.</p><p>Los resúmenes se redactan con palabras propias y citan su fuente, conforme al derecho de cita del artículo 32 del Real Decreto Legislativo 1/1996 (Ley de Propiedad Intelectual). Si eres titular de un contenido y consideras que algún uso no es adecuado, escríbenos a ${esc(cfg.email)} y lo revisaremos de inmediato.</p>
<h2>5. Enlaces a terceros</h2><p>El portal contiene enlaces a sitios de terceros. ${esc(c.name)} no controla esos sitios ni responde de sus contenidos, políticas o prácticas, y retirará con diligencia cualquier enlace del que tenga conocimiento efectivo de que remite a contenidos ilícitos (art. 17 LSSI-CE).</p>
<h2>6. Responsabilidad</h2><p>${esc(c.name)} procura que la información sea exacta y esté actualizada, pero no garantiza la ausencia de errores ni la disponibilidad ininterrumpida del sitio, y no será responsable de los daños derivados del uso de la información fuera de su finalidad divulgativa.</p>
<h2>7. Legislación y jurisdicción</h2><p>Estas condiciones se rigen por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa aplicable, incluida, cuando el usuario sea consumidor, la de su domicilio.</p>`,
    },
    {
      slug: "privacidad", short: "Privacidad", title: "Política de privacidad",
      intro: "Cómo tratamos tus datos personales, conforme al RGPD y a la LOPDGDD.",
      html: `<h2>1. Responsable del tratamiento</h2>${owner}<p>Contacto para protección de datos: <b>${esc(c.dpoEmail)}</b>.</p>
<h2>2. Qué datos tratamos y para qué</h2><ul>
<li><b>Navegar por el portal:</b> no pedimos registro, no usamos cookies de analítica ni publicidad y no creamos perfiles. Para saber cuántas visitas recibe el portal usamos Cloudflare Web Analytics, que no instala cookies ni identifica a quien nos visita: cuenta páginas vistas de forma agregada y anónima. El servidor de alojamiento puede registrar datos técnicos (dirección IP, navegador, fecha) por seguridad, durante el tiempo mínimo necesario.</li>
<li><b>Contacto por correo:</b> los datos que nos envíes (nombre, correo, mensaje) para responderte. Base jurídica: tu consentimiento y nuestro interés legítimo en atender consultas (art. 6.1.a y f RGPD).</li>
<li><b>Newsletter semanal:</b> tu nombre y tu correo, la fecha, la hora y la dirección IP de tu alta y de tu confirmación (para poder demostrar tu consentimiento) y, si no lo bloqueas, si abres el correo y qué enlaces pulsas (para saber qué contenidos interesan, de forma agregada). Base jurídica: tu consentimiento (art. 6.1.a RGPD y art. 21 LSSI-CE), que das al marcar la casilla y confirmas desde tu correo (doble confirmación), y que puedes retirar en cualquier momento con el enlace de baja de cada envío. Detalle en el apartado 3 bis.</li>
<li><b>Alta de empresas y profesionales:</b> los datos profesionales que nos facilites para valorar su inclusión en el directorio. Base jurídica: aplicación de medidas precontractuales y nuestro interés legítimo.</li>
<li><b>Asistente «Empieza aquí» y buscador:</b> funcionan en tu navegador; no recibimos ni guardamos tus respuestas ni tus búsquedas.</li></ul>
<p>No solicitamos datos de salud. Por favor, no nos envíes información sobre tu salud por correo: no podemos dar consejo médico personal.</p>
<h2>3. Conservación</h2><p>Conservamos los datos mientras sean necesarios para la finalidad para la que se recogieron y, después, durante los plazos legales de prescripción. Los de la newsletter, como se explica a continuación.</p>
<h2>3 bis. La newsletter, en detalle</h2><ul>
<li><b>Qué recibirás:</b> un correo de bienvenida al confirmar el alta y, después, un correo cada 7 días contados desde tu alta, con resúmenes de información publicada por fuentes oficiales y científicas, un recurso de evaluación, una idea práctica, productos seleccionados por criterio editorial y un espacio de nuestro socio destacado, CogniFit, identificado siempre como contenido patrocinado (art. 20 LSSI-CE). No incluimos publicidad de nadie más ni enviamos otros correos.</li>
<li><b>Doble confirmación:</b> tras rellenar el formulario te enviamos un correo con un botón de confirmación. Sin ese clic no quedas dado de alta y tus datos se eliminan.</li>
<li><b>Dónde se guardan:</b> en la plataforma de envíos ${esc(cfg.newsletter?.provider || "de nuestro proveedor")}, que actúa como encargada del tratamiento con contrato conforme al art. 28 RGPD, aplica cifrado en tránsito y en reposo y está certificada en seguridad de la información. El acceso está limitado al personal autorizado de ${esc(c.name)}, con autenticación en dos pasos. No guardamos copias en otros sistemas.</li>
<li><b>Cuánto tiempo:</b> mientras sigas suscrito. Si no confirmas el alta, se elimina. Al darte de baja dejamos de enviarte correos de inmediato y solo conservamos tu dirección en una lista de exclusión, para no volver a escribirte por error; si quieres que la borremos también, escríbenos. Las pruebas del consentimiento se conservan mientras dure la suscripción y, después, el plazo necesario para atender posibles reclamaciones.</li>
<li><b>Fecha de alta y envíos:</b> guardamos la fecha de tu alta, la de tu último envío y el número de la última edición recibida, solo para enviarte cada semana la que te toca.</li>
<li><b>Medición:</b> el proveedor incluye en los correos una imagen y enlaces de seguimiento para contar aperturas y clics. Puedes evitarlo bloqueando la carga de imágenes en tu programa de correo, sin que afecte a la recepción.</li>
<li><b>Sin cesiones:</b> no vendemos ni cedemos tu nombre ni tu correo a nadie, tampoco al socio destacado. Si pulsas un enlace de la newsletter, la web de destino se rige por su propia política.</li>
<li><b>Edad:</b> la suscripción es para personas de 14 años o más (art. 7 LOPDGDD).</li></ul>
<h2>4. Destinatarios</h2><p>No cedemos tus datos a terceros salvo obligación legal. Pueden acceder a ellos proveedores que nos prestan servicios (alojamiento web, medición anónima de visitas (Cloudflare), correo electrónico y envío de la newsletter, que realiza ${esc(cfg.newsletter?.provider || "nuestro proveedor")}) como encargados del tratamiento, con contrato conforme al art. 28 RGPD. Si alguno está fuera del Espacio Económico Europeo, la transferencia se ampara en decisiones de adecuación o cláusulas contractuales tipo.</p>
<h2>5. Tus derechos</h2><p>Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, y retirar tu consentimiento, escribiendo a <b>${esc(c.dpoEmail)}</b>. Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>).</p>
<h2>6. Menores</h2><p>El portal se dirige a personas mayores de 14 años. Los menores de esa edad no deben facilitarnos datos personales.</p>
<h2>7. Cambios</h2><p>Podemos actualizar esta política para adaptarla a cambios legales o del servicio. La fecha de la última revisión es el ${esc(cfg.reviewed)}.</p>`,
    },
    {
      slug: "cookies", short: "Cookies", title: "Política de cookies",
      intro: "Este sitio no usa cookies de analítica, publicidad ni seguimiento.",
      html: `<h2>Qué usamos</h2><p>${esc(cfg.domain)} no instala cookies propias ni de terceros con fines analíticos, publicitarios o de seguimiento. Las tipografías se sirven desde nuestro propio servidor, sin llamadas a terceros.</p>
<h2>Medición de visitas</h2><p>Para contar las visitas usamos Cloudflare Web Analytics. Su script se descarga desde static.cloudflareinsights.com, no instala cookies ni usa el almacenamiento de tu navegador, no te identifica entre visitas ni entre sitios y solo nos da cifras agregadas (páginas vistas, país, tipo de dispositivo, página de origen). Por eso no requiere tu consentimiento.</p>
<p>Solo guardamos en el almacenamiento local de tu navegador un dato técnico: <b>sc-cookie-ok</b>, que recuerda que has cerrado el aviso de cookies. Es necesario para no volver a mostrártelo, no se envía a ningún servidor y no te identifica. Está exento de consentimiento conforme al artículo 22.2 de la LSSI-CE.</p>
<h2>Cómo borrarlo</h2><p>Puedes borrarlo en cualquier momento desde la configuración de tu navegador (borrar datos de sitios). Consulta la ayuda de Chrome, Safari, Firefox o Edge.</p>
<h2>Enlaces a otros sitios</h2><p>Al pulsar un enlace a una web externa, ese sitio puede usar sus propias cookies, regidas por su política.</p>
<h2>Cambios</h2><p>Si en el futuro incorporamos cookies que requieran consentimiento, lo pediremos antes de instalarlas y actualizaremos esta política.</p>`,
    },
    {
      slug: "terminos", short: "Términos de uso", title: "Términos y condiciones de uso",
      intro: "Las reglas para usar el portal.",
      html: `<h2>1. Aceptación</h2><p>El acceso a ${esc(cfg.domain)} es gratuito y supone la aceptación de estos términos, del <a href="../aviso-legal/">aviso legal</a> y de la <a href="../privacidad/">política de privacidad</a>.</p>
<h2>2. Uso correcto</h2><p>Te comprometes a usar el portal de forma lícita, a no dañar su funcionamiento, a no extraer masivamente sus contenidos de forma automatizada con fines comerciales y a no suplantar a terceros en las comunicaciones que nos envíes.</p>
<h2>3. Contenidos</h2><p>Los resúmenes y directorios tienen carácter orientativo. Las fichas de productos, servicios y recursos describen ofertas de terceros, cuyas condiciones, precios y disponibilidad dependen exclusivamente de ellos y pueden cambiar sin aviso.</p>
<h2>4. Relación con terceros</h2><p>Cualquier contratación o relación que establezcas con una empresa, profesional o institución a la que llegues desde el portal es ajena a ${esc(cfg.company.name)}, que no interviene en ella ni la garantiza.</p>
<h2>5. Directorio</h2><p>La inclusión en el directorio es decisión editorial de ${esc(cfg.company.name)}, conforme a su <a href="../../metodologia/">metodología</a>. Cualquier entidad listada puede pedir la corrección o retirada de su ficha escribiendo a ${esc(cfg.email)}.</p>
<h2>6. Modificaciones</h2><p>Podemos modificar estos términos y el contenido del portal en cualquier momento. La versión vigente es la publicada en esta página.</p>`,
    },
    {
      slug: "descargo-salud", short: "Descargo sanitario", title: "Descargo de responsabilidad sanitaria",
      intro: "La información de este portal es divulgativa y no sustituye la atención profesional.",
      html: `<p>${esc(cfg.siteName)} no es un servicio sanitario ni presta asistencia médica o psicológica. Los contenidos <b>no sirven para diagnosticar ni tratar</b> ninguna enfermedad y no sustituyen la consulta con un profesional sanitario cualificado.</p>
<ul><li>Ante cualquier síntoma o preocupación sobre tu memoria, tu atención o tu estado de ánimo, consulta con tu médico de atención primaria.</li>
<li>Las pruebas en línea que enlazamos pueden orientar, pero sus resultados no son un diagnóstico.</li>
<li>No empieces, cambies ni abandones un tratamiento por lo que leas aquí.</li>
<li>Los suplementos nutricionales no sustituyen una dieta equilibrada; consulta con tu médico o farmacéutico antes de tomarlos.</li></ul>
<h2>En caso de urgencia</h2><ul><li><b>112:</b> emergencias, incluido un posible ictus (cara torcida, debilidad en un lado del cuerpo, dificultad para hablar).</li><li><b>024:</b> línea de atención a la conducta suicida, gratuita, confidencial y disponible las 24 horas.</li></ul>`,
    },
    {
      slug: "transparencia", short: "Transparencia", title: "Política de transparencia y de directorio",
      intro: "Cómo decidimos qué aparece en el portal y cómo nos financiamos.",
      html: `<h2>Socio destacado: CogniFit</h2><p><b>CogniFit es socio destacado de ${esc(cfg.siteName)}.</b> Por esa relación, sus productos y servicios aparecen en posiciones preferentes (primeros en sus categorías, en la portada y en las secciones de evaluación y de profesionales) y siempre señalados con la etiqueta «Socio destacado», para que puedas distinguirlos del resto.</p>
<h2>El resto del portal</h2><p>Fuera del socio destacado, ninguna empresa, centro ni profesional paga por aparecer ni por su posición, y no recibimos comisiones por los enlaces. Seleccionamos y ordenamos los contenidos con criterios editoriales (<a href="../../metodologia/">metodología</a>). En el directorio «Cerca de ti», el orden lo marca la valoración pública ponderada por el número de opiniones, y cada ficha dice de dónde sale su nota.</p>
<h2>Si esto cambia</h2><p>Si en el futuro incorporamos otros socios, enlaces de afiliación o patrocinios, lo señalaremos de forma visible junto al contenido afectado (por ejemplo, «Patrocinado» o «Enlace de afiliado») y lo explicaremos aquí, conforme a la Ley 34/2002 y a la normativa de publicidad. Ningún acuerdo comercial modificará los resúmenes de fuentes oficiales.</p>
<h2>Salud y publicidad</h2><p>No publicamos mensajes que atribuyan a productos propiedades curativas o preventivas de enfermedades sin respaldo, de acuerdo con el Real Decreto 1907/1996 sobre publicidad con pretendida finalidad sanitaria.</p>
<h2>Errores y retiradas</h2><p>Si una ficha contiene un error, o una entidad desea corregir o retirar su presencia, escribe a ${esc(cfg.email)}.</p>`,
    },
    {
      slug: "accesibilidad", short: "Accesibilidad", title: "Accesibilidad",
      intro: "Queremos que cualquier persona pueda usar el portal.",
      html: `<p>${esc(cfg.siteName)} se ha diseñado siguiendo las pautas WCAG 2.2 nivel AA: contraste suficiente, navegación completa con teclado (pulsa «/» para buscar), estructura de encabezados, textos alternativos, enlace para saltar al contenido, tamaño de letra legible, modo oscuro automático y respeto por la preferencia de reducir movimiento.</p>
<p>Si encuentras una barrera de accesibilidad, escríbenos a ${esc(cfg.email)} indicando la página y el problema, y la corregiremos.</p>`,
    },
  ];
}
