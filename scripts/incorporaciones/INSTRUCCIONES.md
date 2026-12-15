# Incorporación quincenal (sesión corta)

Añade **unas pocas fichas nuevas y verdaderas, solo de España**, a saludcognitiva.es (KOGNIZIO SL). Gasta lo mínimo:
no leas ficheros de `data/`, no abras webs salvo que la búsqueda no baste y no repitas búsquedas. Mejor menos que dudoso.

## Pasos
1. `node scripts/incorporaciones/existe.mjs` → te dice las 3 comunidades donde buscar profesionales.
2. Con pocas búsquedas web, reúne como máximo:
   - **6 profesionales o centros** de psicología, neuropsicología o coaching de esas 3 comunidades (2 por comunidad);
   - **3 servicios** de España (asociación, centro especializado, unidad de memoria, rehabilitación, línea de ayuda…);
   - **3 productos** relacionados con la salud cognitiva que se vendan o usen en España.
3. Comprueba de una vez que no están: `node scripts/incorporaciones/existe.mjs "Nombre 1" https://web1 "Nombre 2" …`.
   Descarta los que digan «YA ESTÁ».
4. Escribe solo estos ficheros (fecha de hoy) con la forma `export default [ { … } ];`:
   `data/pros-auto-AAAA-MM-DD.mjs`, `data/services-auto-AAAA-MM-DD.mjs`, `data/products-auto-AAAA-MM-DD.mjs`.
5. `node scripts/incorporaciones/validar.mjs AAAA-MM-DD --solo-formato` y corrige lo que diga. Nada más: no hace falta
   `node build.mjs` (lo hace GitHub).
6. Commit solo de esos ficheros en la rama `novedades/AAAA-MM-DD` y súbela (nunca a main). GitHub comprueba que cada
   enlace funciona, descarta lo que falle y publica.

## Campos
**Profesional:** `id` («au-pr-» + nombre en minúsculas con guiones), `name`, `kind` (Centro | Consulta | Profesional),
`specialties` (de: Psicología, Neuropsicología, Coaching), `ccaa` (como la escribe `existe.mjs`), `city`, `summary`
(2 frases: a quién atiende y qué hace, según su web), `services` (2-5), `modality` (Presencial | Online | Presencial y
online), `url` (su web propia, https; si no tiene, su ficha en un directorio), `source` (página donde lo viste).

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
