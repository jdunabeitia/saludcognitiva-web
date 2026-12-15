# La newsletter quincenal: el circuito completo

Qué es, cómo funciona de punta a punta, qué hay que configurar una sola vez y qué se hace cada quincena.
Responsable: **KOGNIZIO SL**. Proveedor de envíos: **Brevo** (Sendinblue SAS, Francia; datos en la UE).

## 1. El circuito, de un vistazo

```
 Persona en saludcognitiva.es
   │ 1. Rellena nombre + correo y marca la casilla de consentimiento (nunca premarcada)
   ▼
 Formulario de la web ──POST──▶ Brevo (formulario de alta con doble confirmación)
   │ 2. Brevo guarda el contacto como «pendiente» y le envía el correo de confirmación
   ▼
 Bandeja de la persona
   │ 3. Pulsa «Confirmar» → Brevo lo pasa a la lista «Newsletter» y guarda fecha, hora e IP (prueba del consentimiento)
   │    y le lleva a saludcognitiva.es/newsletter/confirmada/
   ▼
 Días 1 y 16, 06:00 UTC: GitHub Actions («Newsletter quincenal»)
   │ 4. Genera la edición con el contenido del portal (src/newsletter.mjs)
   │ 5. Crea la campaña en Brevo como BORRADOR y manda una prueba al equipo
   ▼
 Persona del equipo (editor)
   │ 6. Revisa la prueba y pulsa «Enviar» en Brevo  (o, si se activa el modo auto, sale sola)
   ▼
 Suscriptores
   │ 7. Reciben la newsletter. Cada correo lleva «Darme de baja» (un clic) y cabecera List-Unsubscribe
   ▼
 Baja → Brevo la marca como baja al instante, deja de enviar y la persona ve saludcognitiva.es/newsletter/baja/
```

**Dónde viven los datos:** solo en Brevo. La web es estática: no tiene base de datos ni guarda nombres ni correos.
El repositorio de GitHub tampoco. Nadie debe exportar la lista a hojas de cálculo ni a ordenadores personales.

## 2. Configuración inicial (una sola vez, unas 2 horas)

### 2.1 Cuenta de Brevo
1. Crear la cuenta en brevo.com **a nombre de KOGNIZIO SL** con un correo de la empresa (no personal).
2. Activar la **verificación en dos pasos** (Ajustes de la cuenta → Seguridad). Obligatorio para todo usuario.
3. Usuarios: solo las personas que editan la newsletter, cada una con su usuario. Nada de cuentas compartidas.
4. **Aceptar el contrato de encargado del tratamiento (DPA)** de Brevo, en la parte legal de la cuenta, y
   guardar una copia en PDF con la fecha. Es el contrato que exige el art. 28 RGPD.
5. Plan: el gratuito permite 300 correos al día; con más suscriptores, el plan Starter (de pago, por volumen de
   envíos al mes). Con más de 300 suscriptores hace falta el de pago para enviar todo el mismo día.

### 2.2 Dominio de envío (en IONOS, DNS)
Para que los correos no vayan a spam y nadie pueda suplantar el dominio:
1. En Brevo: Remitentes y dominios → añadir `saludcognitiva.es` → Brevo muestra los registros DNS.
2. En IONOS: Dominios → saludcognitiva.es → DNS, añadir los registros que indique Brevo:
   - el TXT de verificación de Brevo;
   - **DKIM** (los registros que dé Brevo);
   - **SPF**: si ya hay un TXT `v=spf1 …` (el del correo de IONOS), se añade `include:` de Brevo **al mismo registro**; nunca dos registros SPF;
   - **DMARC**: TXT en `_dmarc.saludcognitiva.es` con `v=DMARC1; p=none; rua=mailto:privacidad@saludcognitiva.es`
     (pasados unos meses sin problemas, `p=quarantine`).
3. Crear el remitente `newsletter@saludcognitiva.es` (o `hola@`) con nombre «Salud Cognitiva» y verificarlo.
   La dirección de respuesta debe ser un buzón que alguien lea.

### 2.3 Lista y atributos
1. Contactos → Listas → crear la lista **«Newsletter Salud Cognitiva»** y apuntar su número (ID).
2. Comprobar que existen los atributos `FIRSTNAME` (nombre) y `EMAIL` (vienen de serie).

### 2.4 Formulario con doble confirmación
1. Contactos → Formularios → crear formulario de suscripción vinculado a la lista anterior.
2. Campos: Email (obligatorio) y Nombre (`FIRSTNAME`, obligatorio). Casilla de consentimiento
   (`OPT_IN`) obligatoria. El diseño da igual: la web usa su propio formulario y solo le envía los datos.
3. **Doble confirmación (double opt-in): activada**, con la plantilla de confirmación de Brevo en español.
   - Asunto: «Confirma tu alta en la newsletter de Salud Cognitiva».
   - Texto: «Hola, {{ contact.FIRSTNAME }}: pulsa el botón para empezar a recibir la newsletter quincenal de
     Salud Cognitiva. Si no te has apuntado tú, ignora este correo y no volverás a saber de nosotros.»
   - URL de redirección tras confirmar: `https://saludcognitiva.es/newsletter/confirmada/`.
4. URL tras enviar el formulario (sin JavaScript): `https://saludcognitiva.es/newsletter/revisa-tu-correo/`.
5. Página de baja: en Ajustes → la página de baja de Brevo, redirigir a `https://saludcognitiva.es/newsletter/baja/`
   (o dejar la de Brevo en español).
6. Compartir → «Código HTML»: copiar el valor de `action="…"` del `<form>` (del tipo
   `https://xxxx.sibforms.com/serve/MUIF…`) y pegarlo en `site.config.mjs` → `newsletter.formAction`.
   Subir el cambio a GitHub. Desde ese momento el formulario de la web da altas reales en Brevo.
   **Mientras ese campo esté vacío, el formulario prepara un correo de alta a hola@saludcognitiva.es.**

### 2.5 Seguimiento de aperturas
Brevo cuenta aperturas y clics. Está explicado en la política de privacidad y en las preguntas frecuentes.
Si se prefiere no medir, desactivarlo en la configuración de la campaña y quitar el apartado «Medición» de
`src/legal.mjs` y la pregunta correspondiente de la página `/newsletter/`.

### 2.6 GitHub (envío automático)
1. Brevo → SMTP y API → Claves API → crear una clave **solo para esta tarea** («github-newsletter»).
2. En el repositorio: Settings → Secrets and variables → Actions:
   - Secrets: `BREVO_API_KEY` (la clave), `BREVO_PRUEBAS` (correos del equipo que reciben la prueba, separados por comas).
   - Variables: `BREVO_LIST_ID` (el ID de la lista), `BREVO_SENDER_EMAIL` (el remitente verificado),
     `BREVO_SENDER_NAME` (Salud Cognitiva), `BREVO_ENVIO` (`borrador`, recomendado, o `auto`).
3. Si en Brevo está activada la restricción de claves por IP, hay que permitir las de GitHub Actions o la llamada fallará.
4. Probar a mano: Actions → «Newsletter quincenal» → Run workflow → `borrador`. Debe llegar la prueba.

### 2.7 Fecha de la primera edición
`site.config.mjs` → `newsletter.start` (hoy, `2027-01-01`). Antes de esa fecha la tarea no envía nada y la
web enseña una «edición de muestra» en `/newsletter/ultima/`.

## 3. Cada quincena (10 minutos)

1. Los días 1 y 16 por la mañana llega al equipo la **prueba** de la edición.
2. Leerla entera: enlaces, que ningún resumen haya quedado desfasado y que el bloque patrocinado salga marcado.
3. Si algo no vale, se corrige en el portal (datos de `data/`) y se relanza la tarea, o se edita el borrador en Brevo.
4. En Brevo → Campañas → el borrador «Newsletter n.º X» → **Enviar ahora** o programar.

El contenido sale solo del portal, rotando sin repetir hasta agotar cada lista:
4 resúmenes, 1 idea práctica (`data/newsletter-ideas.mjs`, 24 = un año), 1 recurso de evaluación,
3 productos y el espacio de CogniFit marcado como «Contenido patrocinado · Socio destacado».
El código está en `src/newsletter.mjs`; para cambiar el diseño o las secciones se cambia ahí.

## 4. Cumplimiento normativo (lista de comprobación)

| Requisito | Cómo se cumple |
|---|---|
| Consentimiento libre, específico, informado e inequívoco (art. 4.11 y 7 RGPD) | Casilla no premarcada, obligatoria, con el texto de lo que se recibe; separada de cualquier otra aceptación |
| Consentimiento previo y expreso para comunicaciones comerciales (art. 21 LSSI) | El texto de la casilla menciona el contenido patrocinado del socio destacado |
| Prueba del consentimiento (art. 7.1 RGPD) | Doble confirmación: Brevo guarda fecha, hora e IP del alta y de la confirmación. El texto exacto de cada versión queda en el historial de Git (`consentVersion` en `site.config.mjs`) |
| Información en dos capas (art. 13 RGPD, art. 11 LOPDGDD) | Primera capa junto al formulario («Información básica sobre protección de datos»); segunda en la política de privacidad, apartado 3 bis |
| Edad mínima 14 años (art. 7 LOPDGDD) | Declarada en la casilla |
| Minimización (art. 5.1.c RGPD) | Solo nombre y correo |
| Encargado del tratamiento (art. 28 RGPD) | DPA de Brevo aceptado y archivado |
| Datos en la UE | Brevo es una empresa francesa con alojamiento en la UE; comprobar en su DPA la lista de subencargados |
| Comunicación comercial identificable (art. 20 LSSI) | Bloque de CogniFit con «Contenido patrocinado · Socio destacado»; remitente y empresa identificados en el pie |
| Baja sencilla y gratuita (art. 22 LSSI, art. 21 RGPD) | Enlace «Darme de baja» de un clic en cada correo, y por correo a privacidad@ |
| Seguridad (art. 32 RGPD) | Datos solo en Brevo, cifrado, verificación en dos pasos, usuarios nominales, clave API dedicada y guardada como secreto |
| Registro de actividades (art. 30 RGPD) | `docs/registro-actividades-tratamiento.md` |
| Derechos ARSOPL | privacidad@saludcognitiva.es; plazo de respuesta, un mes |
| Brechas de seguridad (art. 33 RGPD) | Ver apartado 5 |
| Sin cookies nuevas | El formulario es propio y envía los datos a Brevo sin instalar cookies en la web |

**Antes de lanzar:** completar NIF y domicilio de KOGNIZIO SL en `site.config.mjs` (salen en el pie de cada
correo y en el aviso legal) y crear los buzones `hola@` y `privacidad@`.

## 5. Si algo va mal

- **Acceso indebido o pérdida de la lista:** quien lo detecte avisa de inmediato al responsable de privacidad.
  Se cambia la contraseña y la clave API, se revisa el registro de accesos de Brevo y, si hay riesgo para las
  personas, se notifica a la AEPD **en 72 horas** (sede.aepd.gob.es) y, si el riesgo es alto, a los afectados.
  Se apunta lo ocurrido aunque no haya que notificarlo.
- **La tarea de GitHub falla:** Actions → «Newsletter quincenal» → ver el error (normalmente la clave API o el
  ID de la lista). Se puede relanzar: no duplica la campaña de la misma edición.
- **Muchos correos rebotados o quejas de spam:** revisar DKIM, SPF y DMARC y no importar nunca listas compradas
  ni contactos que no hayan confirmado.
- **Una persona pide sus datos o su borrado:** buscarla en Brevo, exportar su ficha o borrarla (Brevo conserva
  solo la marca de baja si se quiere evitar volver a escribirle) y contestar en menos de un mes.
