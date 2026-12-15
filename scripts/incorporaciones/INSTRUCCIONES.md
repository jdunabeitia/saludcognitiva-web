# Incorporación semanal (sesión corta, cada lunes)

Añade **unas pocas fichas nuevas y verdaderas, solo de España**, a saludcognitiva.es (KOGNIZIO SL). Gasta lo mínimo:
no leas ficheros de `data/`, no abras webs salvo que la búsqueda no baste y no repitas búsquedas. Mejor menos que dudoso.

## Pasos
0. **Blog de CogniFit → Actualidad (lo primero).** `node scripts/incorporaciones/blog-pendientes.mjs 10` enseña las
   publicaciones del blog que aún no tienen resumen. Elige **hasta 8** de salud cognitiva (nada de noticias de la empresa,
   anuncios ni estudios de fármacos) y escribe su resumen en `data/articles-auto-AAAA-MM-DD.mjs` (campos abajo). Usa solo
   lo que muestra el script: no abras el blog.
1. Los profesionales de «Cerca de ti» NO se añaden aquí: salen solos de Google Maps cada mes.
2. Con pocas búsquedas web, reúne como máximo:
   - **4 servicios** de España (asociación, centro especializado, unidad de memoria, rehabilitación, línea de ayuda…);
   - **4 productos** relacionados con la salud cognitiva que se vendan o usen en España.
3. Comprueba de una vez que no están: `node scripts/incorporaciones/existe.mjs "Nombre 1" https://web1 "Nombre 2" …`.
   Descarta los que digan «YA ESTÁ».
4. Escribe solo estos ficheros (fecha de hoy) con la forma `export default [ { … } ];`:
   `data/articles-auto-AAAA-MM-DD.mjs`, `data/services-auto-AAAA-MM-DD.mjs`, `data/products-auto-AAAA-MM-DD.mjs`.
5. `node scripts/incorporaciones/validar.mjs AAAA-MM-DD --solo-formato` y corrige lo que diga. Nada más: no hace falta
   `node build.mjs` (lo hace GitHub).
6. Commit solo de esos ficheros en la rama `novedades/AAAA-MM-DD` y súbela (nunca a main). GitHub comprueba que cada
   enlace funciona, descarta lo que falle y publica.

## Campos
**Resumen del blog:** `slug` (título corto en minúsculas con guiones), `title` (propio, claro), `category` (una de: Alzheimer
y demencias | Envejecimiento saludable | Prevención y estilo de vida | Sueño y cerebro | Nutrición y cerebro | Ejercicio físico
y mental | Memoria y aprendizaje | Salud mental y emociones | Estrés, ansiedad y bienestar | Infancia, TDAH y aprendizaje |
Ictus y daño cerebral | Párkinson y otras enfermedades | Tecnología, pantallas y cerebro | Cuidadores y familia | Neurociencia
para todos | Mujer, hormonas y cerebro), `source: { name: "Blog de CogniFit", url: "<la URL que da el script>" }`, `summary`
(3-4 frases con palabras propias, que incluyan «El blog de CogniFit explica…»; prudente con los estudios: «se asoció», «sugiere»,
nunca «demuestra» ni «cura»), `keyPoints` (exactamente 3), `keywords` (5-7), `audience` (Público general | Personas mayores |
Cuidadores y familias | Familias con niños | Profesionales). Ejemplos reales en `data/articles-blog.mjs` (mira solo uno).

**Servicio:** `id` («au-» + nombre), `name`, `category` (Psicología y psicoterapia | Neuropsicología | Neurología y
unidades de memoria | Logopedia y terapia ocupacional | Coaching y desarrollo personal | Formación y cursos |
Asociaciones y apoyo | Cuidados y atención a domicilio | Líneas de ayuda | Directorios de profesionales | Centros de día
y residencias | Rehabilitación y daño cerebral | Infancia y atención temprana), `kind` (Centro especializado |
Asociación | Empresa de servicios | Colegio profesional | Formación | Línea de ayuda | Directorio), `description`
(2-3 frases), `scope` («España», «Online» o la comunidad autónoma), `url` (https), `tags` (3-5). Línea de ayuda: `phone`.

**Producto:** `id` («au-» + nombre), `name`, `brand`, `category` (Entrenamiento cognitivo (apps) | Dispositivos y
wearables | Gadgets y hogar inteligente | Sueño y descanso | Meditación y bienestar mental | Productividad y
concentración | Nutrición y suplementos | Alimentación para el cerebro | Ejercicio y movimiento | Aprender algo nuevo |
Libros de divulgación | Juegos de mesa y pasatiempos | Puzles y pasatiempos de papel | Audición y visión | Ayudas para
mayores y cuidadores | Infancia y aprendizaje), `sub`, `type` (App | Juego | Plataforma web | Servicio | Dispositivo |
Accesorio | Suplemento | Alimento | Libro | Curso), `price` («Gratis», «Desde 29 €»… o «Consultar»), `spanish` (true),
`description` (2-3 frases), `features` (3), `goodFor`, `url` (https, oficial), `tags` (4-6). Suplementos y alimentos
funcionales: `evidence` con lo que dice de verdad la evidencia.

## Reglas
- **Solo España** y **nada inventado**: cada ficha sale de un resultado de búsqueda real, con su web oficial.
- **Sin CogniFit**, sin pseudociencia (homeopatía, flores de Bach, biodescodificación, constelaciones, reiki, PNL como
  terapia) y sin promesas de salud («cura», «garantiza», «previene el alzhéimer»).
- Textos propios, en español, descriptivos y prudentes. Enlaces siempre https.
