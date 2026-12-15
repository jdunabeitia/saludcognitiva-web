// Socio destacado: CogniFit. Se marca con `partner: true` y se muestra con la etiqueta «Socio destacado»
// (ver legal/transparencia). Estas fichas se cargan con los productos (nombre de fichero «products-…» no;
// las carga build.mjs aparte) y van primero en sus categorías.
const url = "https://www.cognifit.com/es";
export const partnerProducts = [
  {
    id: "cognifit", name: "CogniFit · Entrenamiento cerebral", brand: "CogniFit", category: "Entrenamiento cognitivo (apps)", sub: "Entrenamiento personalizado",
    type: "Plataforma web", price: "Freemium", spanish: true, partner: true, highlight: true,
    description: "Programa de entrenamiento cognitivo con juegos diseñados por neurocientíficos que se adapta a tu perfil tras una evaluación inicial. Disponible en web, iOS y Android, en español.",
    features: ["Evaluación inicial y plan personalizado", "Juegos para memoria, atención y razonamiento", "Seguimiento de tu evolución"],
    goodFor: "Adultos que quieren conocer y entrenar sus capacidades cognitivas", url,
    evidence: "El entrenamiento cognitivo mejora sobre todo las tareas entrenadas; su efecto en la vida diaria se sigue investigando.",
    tags: ["entrenamiento cognitivo", "memoria", "atencion", "juegos mentales", "app", "cognifit"],
  },
  {
    id: "cognifit-evaluacion", name: "CogniFit · Evaluación cognitiva online", brand: "CogniFit", category: "Entrenamiento cognitivo (apps)", sub: "Evaluación cognitiva",
    type: "Plataforma web", price: "Freemium", spanish: true, partner: true, highlight: true,
    description: "Batería de pruebas en línea que mide más de veinte habilidades cognitivas, como memoria, atención, percepción o planificación, y devuelve un informe comprensible. Orienta, pero no sustituye una valoración clínica.",
    features: ["Más de veinte habilidades medidas", "Informe de resultados en español", "Se hace desde casa en unos minutos"],
    goodFor: "Personas que quieren conocer su punto de partida cognitivo", url,
    tags: ["evaluacion cognitiva", "test de memoria", "test online", "memoria", "atencion", "cognifit"],
  },
  {
    id: "cognifit-profesionales", name: "CogniFit para profesionales de la salud", brand: "CogniFit", category: "Ayudas para mayores y cuidadores", sub: "Herramientas profesionales",
    type: "Plataforma web", price: "Suscripción", spanish: true, partner: true, highlight: true,
    description: "Plataforma para psicólogos, neuropsicólogos, médicos y terapeutas que permite evaluar y entrenar a sus pacientes y seguir su evolución desde un panel propio.",
    features: ["Evaluación y estimulación de pacientes", "Panel de seguimiento profesional", "Informes para la consulta"],
    goodFor: "Profesionales sanitarios y centros que trabajan la cognición", url,
    tags: ["profesionales", "neuropsicologia", "estimulacion cognitiva", "rehabilitacion", "cognifit"],
  },
  {
    id: "cognifit-educacion", name: "CogniFit para centros educativos", brand: "CogniFit", category: "Infancia y aprendizaje", sub: "Plataformas educativas",
    type: "Plataforma web", price: "Suscripción", spanish: true, partner: true, highlight: true,
    description: "Versión para colegios y docentes con actividades de estimulación cognitiva para alumnos y un panel para seguir el progreso del grupo y de cada estudiante.",
    features: ["Actividades por edades", "Panel para docentes", "Seguimiento individual y de grupo"],
    goodFor: "Colegios y docentes que trabajan atención, memoria y aprendizaje", url,
    tags: ["escuela", "aprendizaje", "atencion", "ninos", "cognifit"],
  },
  {
    id: "cognifit-familias", name: "CogniFit para familias", brand: "CogniFit", category: "Ayudas para mayores y cuidadores", sub: "Entrenamiento en familia",
    type: "Plataforma web", price: "Suscripción", spanish: true, partner: true,
    description: "Permite que varios miembros de la familia, de distintas edades, tengan su propio perfil de evaluación y entrenamiento cognitivo en una misma cuenta.",
    features: ["Perfiles para varios familiares", "Actividades según la edad", "Seguimiento de cada perfil"],
    goodFor: "Familias que quieren cuidar la mente de pequeños y mayores", url,
    tags: ["familia", "mayores", "ninos", "entrenamiento cognitivo", "cognifit"],
  },
  {
    id: "cognifit-investigacion", name: "CogniFit para investigación", brand: "CogniFit", category: "Aprender algo nuevo", sub: "Investigación",
    type: "Plataforma web", price: "Suscripción", spanish: true, partner: true,
    description: "Herramientas de evaluación y entrenamiento cognitivo pensadas para universidades y equipos de investigación que estudian la cognición en distintas poblaciones.",
    features: ["Pruebas cognitivas en línea", "Gestión de participantes", "Exportación de datos"],
    goodFor: "Universidades e investigadores en neurociencia y psicología", url,
    tags: ["investigacion", "neurociencia", "universidad", "cognifit"],
  },
];
export const partnerServices = [
  {
    id: "cognifit-plataforma-profesional", name: "CogniFit · Plataforma para profesionales", category: "Neuropsicología", kind: "Plataforma online", scope: "Online", partner: true,
    description: "Plataforma de evaluación y estimulación cognitiva que usan psicólogos, neuropsicólogos y centros para valorar a sus pacientes, asignarles entrenamiento y seguir su evolución.",
    url, tags: ["neuropsicologia", "evaluacion cognitiva", "estimulacion cognitiva", "profesionales", "cognifit"],
  },
];
export const partnerEvaluation = [
  {
    id: "cognifit-evaluacion-cognitiva", name: "Evaluación cognitiva online de CogniFit", institution: "CogniFit", area: "Evaluación cognitiva general",
    channel: "Online", cost: "Mixto", region: "Internacional", audience: "Adultos", partner: true,
    description: "Prueba en línea en español que mide habilidades como la memoria, la atención, la coordinación o el razonamiento y ofrece un informe. Sirve para orientarse; no es un diagnóstico clínico.",
    steps: ["Crea tu cuenta en la web de CogniFit", "Haz la evaluación desde el ordenador o el móvil", "Consulta tu informe y compártelo con tu profesional si quieres"],
    url, tags: ["evaluacion cognitiva", "test online", "memoria", "atencion", "cognifit"],
  },
];
