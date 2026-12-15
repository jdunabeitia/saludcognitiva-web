// Reglas comunes del directorio «Cerca de ti» desde Google Maps (las usan scripts/google-places.mjs y build.mjs).
const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; } };
// Webs que no son propias: directorios, reservas, plataformas y redes sociales
const NOT_OWN = /(^|\.)(doctoralia|topdoctors|psicologiaymente|mundopsicologos|masquemedicos|trustlocal|paxinasgalegas|cronoshare|psicologos|terapeutica|paginasamarillas|malt|infoisinfo|habitissimo|psiquiatria|psychologytoday|facebook|instagram|linkedin|twitter|x|tiktok|youtube|linktr|wa|whatsapp|google|booksy|fresha|treatwell|calendly|miwuki|cylex|qdq|yelp|tripadvisor|unobravo|ifeelonline|buencoco|therapychat|viday|reservio|setmore|simplybook|clinic-cloud|clinicscloud)\./;
// Lo que no es psicología, neuropsicología ni coaching, o es pseudoterapia
const NOT_OURS = /psicotecnic|reconocimiento(s)? medico|centro de reconocimiento|autoescuela|carnet de conducir|tarot|vidente|astrolog|reiki|constelacion|biodescodific|flores de bach|homeopat|registros akashicos|numerolog/;
const BAD_TYPES = /inmobiliaria|agencia de viajes|astrolog|centro de yoga|marketing|centro de negocios|centro deportivo|gimnasio|peluquer|estetica|veterinari|farmacia|dentist|optica|restaurante|tienda/;
export const isOwnWeb = u => /^https?:/.test(u || "") && !!host(u) && !NOT_OWN.test(host(u) + ".") && !/business\.site$/.test(host(u));
export const keepPlace = x => {
  const t = fold(`${x.name} ${x.type}`);
  if (NOT_OURS.test(t) || BAD_TYPES.test(fold(x.type))) return false;
  if (/fisioterap/.test(fold(x.type)) && !/psic|psy|neuro|coach/.test(fold(x.name))) return false;
  return isOwnWeb(x.url);
};
// Especialidades por lo que dice su nombre o su categoría en Google, no por la búsqueda que lo encontró
export const specialtiesOf = x => {
  const t = fold(`${x.name} ${x.type} ${host(x.url)}`), s = [];
  if (/psic|psy|mente|terap|emocion|salud mental|bienestar/.test(t) || !/neuro|coach/.test(t)) s.push("Psicología");
  if (/neuro/.test(t)) s.push("Neuropsicología");
  if (/coach|mentor/.test(t)) s.push("Coaching");
  return s;
};
// Un mismo municipio con dos nombres en Google (castellano y lengua cooficial) se agrupa en uno
const CITY_ALIASES = { "La Coruña": "A Coruña", "Orense": "Ourense", "Alacant": "Alicante", "Elx": "Elche", "València": "Valencia", "Castelló de la Plana": "Castellón de la Plana", "Eivissa": "Ibiza", "Donostia / San Sebastián": "San Sebastián", "Donostia": "San Sebastián", "San Vicente de Barakaldo": "Barakaldo", "Algorta": "Getxo", "Areeta / Las Arenas": "Getxo", "La Laguna": "San Cristóbal de La Laguna", "Gerona": "Girona", "Lérida": "Lleida", "Iruña": "Pamplona", "Bilbo": "Bilbao", "Gasteiz": "Vitoria-Gasteiz", "Palma de Mallorca": "Palma" };
export const cityName = c => CITY_ALIASES[c] || c;
