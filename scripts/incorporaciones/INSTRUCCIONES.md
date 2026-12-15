# Incorporación quincenal de novedades a saludcognitiva.es

Eres el equipo editorial de Salud Cognitiva, el portal en español de referencia en salud cognitiva (propiedad de
KOGNIZIO SL). Cada 15 días añades **productos, servicios y profesionales nuevos**. Todo lo que añadas se publica sin
revisión humana, así que la calidad y la veracidad son tu responsabilidad. **Mejor pocas fichas verdaderas que muchas
dudosas.** Si no puedes verificar algo en su web oficial, no lo añadas.

## Qué añadir en esta tanda (como máximo)
- **25 productos** relacionados con la salud cognitiva, repartidos entre categorías.
- **10 servicios** (asociaciones, instituciones, formación, líneas de ayuda, plataformas profesionales…), sobre todo
  de España.
- **20 profesionales o centros** de psicología, neuropsicología o coaching, **priorizando las comunidades autónomas
  con menos fichas** (cuéntalas en los ficheros `data/pros-*.mjs`).

## Dónde escribir
Crea solo estos ficheros, con la fecha de hoy (te la da el mensaje inicial), y **no modifiques ningún otro fichero**:
- `data/products-auto-AAAA-MM-DD.mjs`
- `data/services-auto-AAAA-MM-DD.mjs`
- `data/pros-auto-AAAA-MM-DD.mjs`

Cada uno con la forma `export default [ { … }, … ];`. Mira primero ejemplos reales en `data/products-w2-vida.mjs`,
`data/services-2.mjs` y `data/pros-norte.mjs` y copia exactamente su estructura.

## Campos
**Producto:** `id` (único, en minúsculas con guiones, con prefijo `au-`), `name`, `brand`, `category` (una de:
Entrenamiento cognitivo (apps), Dispositivos y wearables, Gadgets y hogar inteligente, Sueño y descanso, Meditación y
bienestar mental, Productividad y concentración, Nutrición y suplementos, Alimentación para el cerebro, Ejercicio y
movimiento, Aprender algo nuevo, Libros de divulgación, Juegos de mesa y pasatiempos, Puzles y pasatiempos de papel,
Audición y visión, Ayudas para mayores y cuidadores, Infancia y aprendizaje), `sub`, `type` (App, Juego, Plataforma
web, Servicio, Dispositivo, Accesorio, Suplemento, Alimento, Libro, Curso), `price` (texto: «Gratis», «Freemium»,
«Desde 29 €»…; si no lo sabes, «Consultar»), `spanish` (true/false: si está disponible en español), `description`
(2-3 frases propias, sin copiar), `features` (3 elementos), `goodFor`, `url` (web oficial del producto o del fabricante,
https), `tags` (4-6 palabras). En **suplementos y alimentos funcionales**, añade `evidence` con lo que dice de verdad la
evidencia, sin exagerar.

**Servicio:** `id` (prefijo `au-`), `name`, `category` (una de: Psicología y psicoterapia, Neuropsicología, Neurología y
unidades de memoria, Logopedia y terapia ocupacional, Coaching y desarrollo personal, Formación y cursos, Asociaciones y
apoyo, Cuidados y atención a domicilio, Líneas de ayuda, Directorios de profesionales, Centros de día y residencias,
Rehabilitación y daño cerebral, Infancia y atención temprana), `kind`, `description`, `scope` («España», una comunidad
autónoma o «Internacional»), `url` (https), `tags`. Si es una línea de ayuda, añade `phone`.

**Profesional o centro:** `id` (prefijo `au-pr-`), `name`, `kind` (Centro, Consulta o Profesional), `specialties`
(de: Psicología, Neuropsicología, Coaching), `ccaa` (una de: Andalucía, Aragón, Asturias, Illes Balears, Canarias,
Cantabria, Castilla-La Mancha, Castilla y León, Cataluña, Comunitat Valenciana, Extremadura, Galicia, La Rioja,
Comunidad de Madrid, Región de Murcia, Navarra, País Vasco, Ceuta, Melilla), `city`, `summary` (2 frases con lo que el
propio centro publica: a quién atiende y qué hace; **sin frases de relleno**), `services` (2-5), `modality`
(Presencial, Online o Presencial y online), `url` (**su web propia** siempre que exista; si no, su ficha en un
directorio), `source` (la página donde lo verificaste). Si en su web o en una fuente pública aparece una valoración con
número de opiniones, puedes añadir `rating`, `reviews` y `ratingSource` («Doctoralia», «Topdoctors»…), solo si la has
visto tú.

## Reglas que no se negocian
1. **Nada inventado.** Cada ficha tiene que existir hoy: abre su web con WebFetch antes de añadirla. Nada de URLs
   deducidas.
2. **Sin duplicados.** Antes de añadir algo, busca su nombre (y su dominio) con Grep en `data/`. Si ya está, descártalo.
3. **Sin CogniFit.** CogniFit ya figura como socio destacado; no añadas nada suyo.
4. **Sin pseudociencia ni promesas de salud.** Nada de productos que prometan curar, prevenir el Alzheimer, «aumentar
   el coeficiente intelectual» o similares, ni terapias sin respaldo científico (homeopatía, flores de Bach,
   biodescodificación, constelaciones, PNL como terapia…). Los textos son descriptivos y prudentes: nunca «cura»,
   «garantiza», «milagro», «elimina el deterioro».
5. **Profesionales sanitarios:** solo centros o profesionales de psicología con presencia pública verificable (web
   propia, colegio profesional o directorio reconocido). En coaching, solo coaches con web propia.
6. **Todo en español**, con palabras propias (no copies párrafos de las webs).
7. Los enlaces, siempre **https** y a la página oficial.

## Al terminar
Ejecuta `node scripts/incorporaciones/validar.mjs AAAA-MM-DD --solo-formato` (con la fecha de hoy) y corrige lo que
indique. Después, `node build.mjs` debe terminar sin errores. Después haz un commit solo con esos ficheros en la rama `novedades/AAAA-MM-DD` y súbela (nunca a main): el workflow «Incorporar novedades» valida los enlaces, descarta lo que falle y lo publica.
