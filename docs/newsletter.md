# La newsletter semanal: el circuito completo

Responsable: **KOGNIZIO SL** (CIF B06789002). Proveedor de envíos: **Brevo** (Sendinblue SAS, Francia; datos en la UE),
plan gratuito (300 correos al día). Dominio `saludcognitiva.es` ya autentificado en Brevo (DKIM y marca).

## 1. El circuito, de un vistazo

```
 Persona en saludcognitiva.es
   │ 1. Rellena nombre + correo y marca la casilla de consentimiento (nunca premarcada)
   ▼
 Formulario de la web ──POST──▶ Brevo (formulario con doble confirmación)
   │ 2. Brevo le envía el correo «Confirma tu alta»
   ▼
 Bandeja de la persona
   │ 3. Pulsa «Confirmar» → Brevo la añade a la lista «Newsletter Salud Cognitiva» y guarda fecha, hora e IP
   │    (prueba del consentimiento) y la lleva a saludcognitiva.es/newsletter/confirmada/
   ▼
 Cada hora, GitHub Actions («Newsletter semanal», scripts/brevo-envios.mjs)
   │ 4. A quien acaba de confirmar: correo de BIENVENIDA (en menos de una hora)
   │ 5. A quien hace 7 días o más de su último envío: la SIGUIENTE EDICIÓN (semana 1, 2, 3…), desde las 8:00 de Madrid
   │ 6. Nunca más de 260 correos al día; lo que no cabe sale al día siguiente, empezando por quien más espera
   ▼
 Suscriptores
   │ 7. Cada correo lleva «Darme de baja» (un clic) y la versión web de Brevo
   ▼
 Baja → Brevo la bloquea al instante y el sistema deja de enviarle nada
```

**Cada persona va a su ritmo**: la semana 1 le llega 7 días después de su bienvenida, la semana 2 a los 14, etc.
Como las altas llegan en días distintos, los envíos se reparten solos entre los días de la semana.
Hay 52 ediciones distintas (un año); después vuelven a empezar.

**Dónde viven los datos:** solo en Brevo. La web es estática: no tiene base de datos. El repositorio de GitHub
tampoco guarda nombres ni correos. Nadie debe exportar la lista a hojas de cálculo ni a ordenadores personales.

**Cuánto da de sí el plan gratuito:** con una edición por persona y semana, unas **1.800 personas suscritas**
(260 × 7). Por encima, los envíos se retrasan algún día; entonces conviene pasar al plan Starter de Brevo
y subir `BREVO_DIARIO`.

## 2. Configuración inicial (lo que falta)

Ya hecho: cuenta de Brevo y dominio autentificado.

1. **Seguridad de la cuenta:** activar la verificación en dos pasos (Ajustes de la cuenta → Seguridad) y dar un
   usuario a cada persona que la use. Nada de cuentas compartidas.
2. **Contrato de encargado del tratamiento (DPA):** aceptarlo en la sección legal de la cuenta y guardar una copia
   en PDF con la fecha. Es el contrato que exige el art. 28 RGPD.
3. **Remitente:** Remitentes, dominios e IP dedicadas → Remitentes → añadir `info@saludcognitiva.es`
   con el nombre «Salud Cognitiva».
4. **DMARC (recomendado):** en IONOS, un registro TXT `_dmarc` con
   `v=DMARC1; p=none; rua=mailto:info@saludcognitiva.es`. Brevo avisa si falta.
5. **Lista:** Contactos → Listas → crear **«Newsletter Salud Cognitiva»** y apuntar su número (ID).
6. **Formulario:** Contactos → Formularios → crear un formulario de suscripción:
   - lista: la anterior;
   - campos: Email y Nombre (`NOMBRE`), los dos obligatorios, y la casilla de consentimiento (`OPT_IN`);
   - **doble confirmación activada**, con este correo de confirmación:
     - asunto: «Confirma tu alta en la newsletter de Salud Cognitiva»;
     - texto: «Hola, {{ contact.NOMBRE }}: pulsa el botón para empezar a recibir la newsletter semanal de
       Salud Cognitiva. Si no te has apuntado tú, ignora este correo y no volverás a saber de nosotros.»;
   - página tras confirmar: `https://saludcognitiva.es/newsletter/confirmada/`;
   - página tras enviar el formulario: `https://saludcognitiva.es/newsletter/revisa-tu-correo/`;
   - **«E-mail de confirmación final»** activado, con la plantilla de bienvenida (`docs/brevo/bienvenida.html`): así llega al instante.
7. **Conectar la web:** en el formulario, Compartir → «Código HTML» → copiar el valor de `action="…"`
   (empieza por `https://…sibforms.com/serve/`) y pegarlo en `site.config.mjs` → `newsletter.formAction`.
   Mientras esté vacío, el formulario prepara un correo de alta dirigido a info@saludcognitiva.es.
8. **Clave de la API:** SMTP y API → Claves API → crear una clave **solo para esto** («github-newsletter»).
   Si Brevo tiene activada la restricción por IP, desactivarla para esta clave (GitHub cambia de IP).
9. **GitHub** (repositorio → Settings → Secrets and variables → Actions):
   - Secret: `BREVO_API_KEY`.
   - Variables:
     - `BREVO_LIST_ID`: el número de la lista;
     - `BREVO_SENDER_EMAIL`: `info@saludcognitiva.es`;
     - `BREVO_SENDER_NAME`: `Salud Cognitiva`;
     - opcionales: `BREVO_DIARIO` (por defecto 260) y `BREVO_HORA` (por defecto 8).
10. **Probar:**
    - Actions → «Newsletter semanal» → Run workflow con «Solo mirar» marcado: dice a quién enviaría qué, sin enviar.
    - Después, apúntate tú desde la web: la bienvenida debe llegarte en menos de una hora.

## 3. El día a día

- **No hay que hacer nada cada semana**: las ediciones salen solas.
- Para ver qué recibe la gente: `/newsletter/ultima/` en la web enseña la semana 1. Todas las ediciones se
  generan en `dist/newsletter/ediciones/` al construir la web.
- Cada edición es un fichero `data/newsletter/AAAA-MM-DD.json` (el lunes desde el que puede salir) que prepara la
  rutina semanal: estudio del mes en revista abierta, 2 noticias en español del último mes, la firma de Jon Andoni
  Duñabeitia en al menos 1 de cada 3, una idea práctica y una prueba abierta en español (de CogniFit en las impares).
  Todo con enlace directo al original. Reglas: `scripts/newsletter/validar.mjs` (build.mjs no publica si fallan).
  Cada suscriptor recibe, a los 7 días de su último correo, la edición más reciente que no tenga; nunca se repite.
  Diseño y secciones: `src/newsletter.mjs`. Un cambio ahí se aplica desde la siguiente hora.
- En Brevo verás campañas con nombres como «Edición 3 · 2027-01-25 09h» y listas temporales en la carpeta
  «Envíos automáticos», que se borran solas a los 14 días. **No hay que tocarlas.**
- Atributos que el sistema guarda en cada contacto:
  - `NL_ALTA`: fecha de la bienvenida;
  - `NL_ENVIO`: fecha del último envío;
  - `NL_ULTIMA`: última semana recibida.
  Para reenviar a alguien una edición, se puede bajar su `NL_ULTIMA` o borrar su `NL_ENVIO`.

## 4. Cumplimiento normativo (lista de comprobación)

| Requisito | Cómo se cumple |
|---|---|
| Consentimiento libre, específico, informado e inequívoco (art. 4.11 y 7 RGPD) | Casilla no premarcada, obligatoria, con el texto de lo que se recibe (bienvenida y newsletter semanal); separada de cualquier otra aceptación |
| Consentimiento previo y expreso para comunicaciones comerciales (art. 21 LSSI) | El texto de la casilla menciona el contenido patrocinado del socio destacado |
| Prueba del consentimiento (art. 7.1 RGPD) | Doble confirmación: Brevo guarda fecha, hora e IP del alta y de la confirmación. El texto exacto de cada versión queda en el historial de Git (`consentVersion` en `site.config.mjs`) |
| Información en dos capas (art. 13 RGPD, art. 11 LOPDGDD) | Primera capa junto al formulario («Información básica sobre protección de datos»); segunda en la política de privacidad, apartado 3 bis |
| Edad mínima 14 años (art. 7 LOPDGDD) | Declarada en la casilla |
| Minimización (art. 5.1.c RGPD) | Solo nombre y correo, más las fechas de alta y envío que hacen falta para el ritmo semanal |
| Encargado del tratamiento (art. 28 RGPD) | DPA de Brevo aceptado y archivado |
| Datos en la UE | Brevo es una empresa francesa con alojamiento en la UE; comprobar en su DPA la lista de subencargados |
| Comunicación comercial identificable (art. 20 LSSI) | Bloque de CogniFit con «Contenido patrocinado · Socio destacado»; remitente y empresa identificados en el pie |
| Baja sencilla y gratuita (art. 22 LSSI, art. 21 RGPD) | Enlace «Darme de baja» de un clic en cada correo, y por correo a info@ |
| Seguridad (art. 32 RGPD) | Datos solo en Brevo, cifrado, verificación en dos pasos, usuarios nominales, clave API dedicada y guardada como secreto |
| Registro de actividades (art. 30 RGPD) | `docs/registro-actividades-tratamiento.md` |
| Derechos ARSOPL | info@saludcognitiva.es; plazo de respuesta, un mes |
| Brechas de seguridad (art. 33 RGPD) | Ver apartado 5 |
| Sin cookies nuevas | El formulario es propio y envía los datos a Brevo sin instalar cookies en la web |

**Antes de lanzar:** añadir los datos del Registro Mercantil de Bizkaia (tomo, folio, hoja) en `site.config.mjs` → `company.registry`: la ley (art. 10 LSSI) obliga a publicarlos en el aviso legal.

## 5. Si algo va mal

- **Acceso indebido o pérdida de la lista:** quien lo detecte avisa de inmediato al responsable de privacidad.
  Se cambia la contraseña y la clave API, se revisa el registro de accesos de Brevo y, si hay riesgo para las
  personas, se notifica a la AEPD **en 72 horas** (sede.aepd.gob.es) y, si el riesgo es alto, a los afectados.
  Se apunta lo ocurrido aunque no haya que notificarlo.
- **La tarea de GitHub falla:** Actions → «Newsletter semanal» → ver el error (normalmente la clave API o el ID de
  la lista). La siguiente hora vuelve a intentarlo; nadie recibe dos veces la misma edición porque cada envío se
  apunta en el contacto.
- **Muchos correos rebotados o quejas de spam:** revisar DKIM, SPF y DMARC y no importar nunca listas compradas
  ni contactos que no hayan confirmado.
- **Una persona pide sus datos o su borrado:** buscarla en Brevo, exportar su ficha o borrarla (Brevo conserva
  solo la marca de baja si se quiere evitar volver a escribirle) y contestar en menos de un mes.

## Avance para revisar y pausa

- **Cada jueves** («Newsletter: avance para revisar», `scripts/brevo-avance.mjs`), la persona responsable recibe una copia
  de cada edición que sale **por primera vez** entre el lunes y el domingo siguientes, con un aviso arriba que dice qué
  día sale y a cuántas personas. Va a la variable `BREVO_AVANCE_EMAIL` (si no existe, al remitente). Si esa semana no
  sale ninguna edición nueva, no llega nada.
- **Si no hace falta cambiar nada, no se hace nada**: la edición sale sola.
- **Para cambiar algo**, se le pide a Claude en una sesión de este proyecto; el cambio se publica y sale ya corregido.
- **Para parar los envíos** mientras tanto: variable `NEWSLETTER_PAUSA` = `1` en GitHub (Settings → Secrets and
  variables → Actions → Variables). Las altas se siguen apuntando. Al borrarla, lo pendiente sale en la siguiente hora.
- Para ver un avance en cualquier momento: Actions → «Newsletter: avance para revisar» → Run workflow, con «todas»
  marcado.
