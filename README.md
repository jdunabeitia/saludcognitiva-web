# saludcognitiva.es

Portal de referencia en salud cognitiva en español. Propiedad de **KOGNIZIO SL**.

## Qué tiene

- **Actualidad**: resúmenes propios de artículos de fuentes oficiales (OMS, NIH, MedlinePlus, sociedades científicas, fundaciones…), cada uno con su enlace a la fuente, ideas clave, palabras clave y contenidos relacionados.
- **Evaluación**: recursos en español para evaluar la memoria, la atención, el ánimo, el sueño o el desarrollo infantil, con su canal (en línea, presencial, teléfono, derivación médica), coste, público y región.
- **Profesionales**: colegios, directorios, centros, asociaciones, formación y líneas de ayuda.
- **Productos**: apps, libros, juegos, dispositivos y más, de muchas marcas, con vista previa y enlace a la web oficial.
- **Temas A-Z**: páginas que reúnen todo lo que hay de cada tema.
- **Buscador** en todo el sitio (pulsa `/` o `Ctrl+K`), sin tildes ni mayúsculas que estorben.
- **Empieza aquí**: asistente de tres preguntas que recomienda una ruta.
- Legal completo (aviso legal, privacidad, cookies, términos, descargo sanitario, transparencia, accesibilidad), sitemap, RSS, datos estructurados para Google y modo oscuro.

## Cómo se construye

Sin dependencias. Hace falta Node 20 o más reciente.

```bash
node build.mjs            # escribe el sitio en dist/
python3 -m http.server -d dist 8000   # y se abre en http://localhost:8000
node scripts/revisar-enlaces.mjs          # comprueba que todos los enlaces externos responden
```

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Datos de la empresa (NIF, domicilio, registro, correos) | `site.config.mjs` |
| Artículos | `data/articles-a.mjs`, `data/articles-b.mjs` |
| Productos | `data/products.mjs` |
| Profesionales y servicios | `data/services.mjs` |
| Recursos de evaluación | `data/evaluation.mjs` |
| Textos legales | `src/legal.mjs` |
| Diseño | `static/assets/site.css` |
| Comportamiento (buscador, filtros, asistente) | `static/assets/site.js` |
| Plantillas y páginas | `build.mjs` |

Los temas, el buscador, el mapa del sitio y el RSS se generan solos a partir de los datos.

## Pendiente antes de anunciarlo

1. Añadir en `site.config.mjs` los **datos del Registro Mercantil de Bizkaia** de KOGNIZIO SL (tomo, folio, hoja). CIF y domicilio ya están.
2. Buzón de contacto: `info@saludcognitiva.es`.
3. Pasar `node scripts/revisar-enlaces.mjs` y corregir los enlaces que fallen.
4. Que una persona del ámbito legal revise los textos de `src/legal.mjs`.

## Publicarlo con el dominio de IONOS

**Opción A · GitHub Pages (gratis, se actualiza solo con cada cambio).** El flujo `.github/workflows/deploy.yml` publica `dist/` en cada push a `main`. En GitHub: Settings → Pages → Source: «GitHub Actions», y Custom domain `saludcognitiva.es`. En IONOS → Dominios → DNS de saludcognitiva.es:

- 4 registros **A** en `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- 1 registro **CNAME** en `www` → `<tu-usuario>.github.io`

Pages en un repositorio privado necesita un plan de pago de GitHub; con un repositorio público es gratis.

**Opción B · Alojamiento web de IONOS.** `node build.mjs` y subir el contenido de `dist/` a la raíz del espacio web por SFTP. El fichero `404.html` sirve de página de error (configurarlo en IONOS si no lo toma solo).

## Newsletter semanal

El formulario de alta está en la portada, en cada sección y en `/newsletter/`. Las altas van a **Brevo** con doble
confirmación. Cada hora, GitHub Actions («Newsletter semanal») manda la bienvenida a quien acaba de confirmar y la
edición que le toca a quien cumple 7 días desde su último envío, sin pasar del límite diario. El circuito completo,
la configuración y la lista de comprobación legal están en [`docs/newsletter.md`](docs/newsletter.md); el registro
de actividades de tratamiento, en [`docs/registro-actividades-tratamiento.md`](docs/registro-actividades-tratamiento.md).

## Tareas automáticas (GitHub Actions)

| Tarea | Cuándo | Qué hace |
|---|---|---|
| Publicar en GitHub Pages | Cada cambio | Genera la web y la publica en saludcognitiva.es. |
| Newsletter semanal | Cada hora | Apunta las altas nuevas y envía la edición que le toca a cada suscriptor (Brevo). |
| Revisar enlaces | Cada lunes | Comprueba todos los enlaces; retira las fichas con enlace roto (`data/enlaces-rotos.json`) y las recupera si vuelven a funcionar. |
| Incorporar novedades | Días 1 y 15 | Sesión corta de Claude: hasta 8 resúmenes de publicaciones del blog de CogniFit para Actualidad, 4 servicios y 4 productos, solo de España (los profesionales salen de Google Maps) (`scripts/incorporaciones/INSTRUCCIONES.md`); un validador los filtra y se publican. Registro en `docs/incorporaciones.md`. Lo hace una tarea programada de Claude dentro del plan (sin coste aparte), que sube una rama `novedades/AAAA-MM-DD`; el workflow la valida y la lleva a main. |
| Blog de CogniFit | Cada día | Guarda las publicaciones nuevas del blog de CogniFit como material de trabajo (`scripts/blog-cognifit.mjs` → `data/fuentes/blog-cognifit.json`); no publica nada por sí sola. |
| Valoraciones de Google | Cada 28 días (se mira los lunes) | Rehace «Cerca de ti» desde Google Maps: psicólogos, neuropsicólogos y coaches de 91 ciudades con ficha en Google, valoraciones y web propia (`scripts/google-places.mjs`, `data/pros-google.json`), y renueva las valoraciones de los servicios con sede. Tope de 900 consultas al mes por tipo para no salir del tramo gratuito. Necesita el secreto `GOOGLE_PLACES_KEY`. La web no usa datos de Google de más de 35 días. |
