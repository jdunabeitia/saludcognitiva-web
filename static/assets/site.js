{
const root = document.body.dataset.root || "./";
const EXP = "explicit" in document.body.dataset;
const href = u => { const [p, h] = u.split("#"); return root + p + (EXP && (p === "" || p.endsWith("/")) ? "index.html" : "") + (h ? "#" + h : ""); };
const searchUrl = q => href("buscar/") + "?q=" + encodeURIComponent(q);
const fold = s => (s || "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const esc = s => (s ?? "").toString().replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const STOP = new Set("de la el los las y o en un una para por con que del al es como sobre mi mis tu su sus a se lo".split(" "));
const terms = q => fold(q).split(/[^a-z0-9ñ]+/).filter(t => t && !STOP.has(t));
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};

/* Menú móvil */
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
menuBtn?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

/* Índice de búsqueda: se carga una vez, cuando hace falta */
let indexPromise = null;
const loadIndex = () => indexPromise ||= fetch(root + "assets/search.json").then(r => r.json()).then(list => list.map(d => ({ ...d, _t: fold(d.title), _k: fold((d.kw || []).join(" ")), _x: fold(d.text + " " + (d.cat || "")) }))).catch(() => []);
const TYPE = { a: "Artículo", p: "Producto", s: "Recursos y apoyo", d: "Cerca de ti", e: "Evaluación", t: "Tema", g: "Página" };
function search(list, q, max = 40) {
  const ts = terms(q);
  if (!ts.length) return [];
  const out = [];
  for (const d of list) {
    let score = 0, all = true;
    for (const t of ts) {
      let s = 0;
      if (d._t.includes(t)) s += d._t.startsWith(t) ? 12 : 8;
      if (d._k.includes(t)) s += 6;
      if (d._x.includes(t)) s += 2;
      if (!s && t.length > 4 && (d._t + d._k + d._x).includes(t.slice(0, -1))) s = 1;
      if (!s) all = false;
      score += s;
    }
    if (score && (all || ts.length > 2)) out.push([score + (all ? 10 : 0) + (d.y === "t" ? 3 : 0), d]);
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, max).map(x => x[1]);
}
const resHtml = (d, i) => `<a class="res${i === 0 ? " sel" : ""}" href="${esc(href(d.url))}"><b><em>${TYPE[d.y] || ""}</em>${esc(d.title)}</b><span>${esc((d.text || "").slice(0, 140))}${(d.text || "").length > 140 ? "…" : ""}</span></a>`;

/* Buscador en capa (en todas las páginas) */
const sheet = document.getElementById("search-sheet");
const sheetInput = document.getElementById("sheet-q");
const sheetRes = document.getElementById("sheet-results");
function openSheet(q = "") {
  sheet.classList.add("on");
  sheetInput.value = q;
  sheetInput.focus();
  runSheet();
}
function closeSheet() { sheet.classList.remove("on"); }
async function runSheet() {
  const q = sheetInput.value.trim();
  if (!q) { sheetRes.innerHTML = `<p class="res"><span>Escribe un tema: memoria, sueño, alzhéimer, TDAH, estrés, test de memoria, psicólogo, apps…</span></p>`; return; }
  const list = await loadIndex();
  const r = search(list, q, 12);
  sheetRes.innerHTML = r.length ? r.map(resHtml).join("") + `<a class="res" href="${esc(searchUrl(q))}"><b>Ver todos los resultados de «${esc(q)}» →</b></a>` : `<p class="res"><span>Sin resultados para «${esc(q)}». Prueba con otra palabra o explora <a href="${href("temas/")}">todos los temas</a>.</span></p>`;
}
document.querySelectorAll("[data-open-search]").forEach(b => b.addEventListener("click", () => openSheet()));
sheetInput?.addEventListener("input", runSheet);
sheet?.addEventListener("click", e => { if (e.target === sheet) closeSheet(); });
document.addEventListener("keydown", e => {
  if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))) { e.preventDefault(); openSheet(); }
  if (e.key === "Escape") closeSheet();
  if (sheet?.classList.contains("on") && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter")) {
    const items = [...sheetRes.querySelectorAll("a.res")];
    if (!items.length) return;
    let i = items.findIndex(a => a.classList.contains("sel"));
    if (e.key === "Enter") { e.preventDefault(); (items[i] || items[0]).click(); return; }
    e.preventDefault();
    items[i]?.classList.remove("sel");
    i = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
    items[i].classList.add("sel");
    items[i].scrollIntoView({ block: "nearest" });
  }
});

/* Formularios de búsqueda de la portada */
document.querySelectorAll("form[data-search-form]").forEach(f => f.addEventListener("submit", e => {
  e.preventDefault();
  const q = f.querySelector("input").value.trim();
  if (q) location.href = searchUrl(q);
}));

/* Buscador instantáneo dentro de una sección (p. ej. productos) */
document.querySelectorAll("form[data-type-search]").forEach(f => {
  const out = document.getElementById(f.dataset.target);
  const input = f.querySelector("input");
  const run = async () => {
    const q = input.value.trim();
    if (!q) { out.innerHTML = ""; return; }
    const list = (await loadIndex()).filter(d => d.y === f.dataset.typeSearch);
    const r = search(list, q, 8);
    out.innerHTML = r.length ? r.map((d, i) => resHtml(d, i + 1)).join("") : `<p class="res"><span>Nada con «${esc(q)}». Prueba otra palabra o el <a href="${searchUrl(q)}">buscador general</a>.</span></p>`;
  };
  input.addEventListener("input", run);
  f.addEventListener("submit", e => { e.preventDefault(); run(); });
});

/* Página de resultados */
const searchPage = document.getElementById("search-page");
if (searchPage) {
  const input = document.getElementById("sp-q");
  const out = document.getElementById("sp-results");
  const info = document.getElementById("sp-count");
  let type = "";
  const run = async () => {
    const q = input.value.trim();
    const list = await loadIndex();
    let r = q ? search(list, q, 400) : [];
    if (type) r = r.filter(d => d.y === type);
    info.textContent = q ? `${r.length} resultado${r.length === 1 ? "" : "s"} para «${q}»` : "Escribe qué buscas.";
    out.innerHTML = r.length ? r.map(resHtml).join("") : (q ? `<div class="empty">No hemos encontrado nada con «${esc(q)}». Prueba con un sinónimo o explora <a href="${href("temas/")}">los temas de la A a la Z</a>.</div>` : "");
    try { history.replaceState(null, "", "?q=" + encodeURIComponent(q)); } catch {}
  };
  input.value = new URLSearchParams(location.search).get("q") || "";
  input.addEventListener("input", run);
  document.querySelectorAll("[data-type]").forEach(b => b.addEventListener("click", () => {
    type = b.dataset.type;
    document.querySelectorAll("[data-type]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    run();
  }));
  run();
}

/* Listas filtrables: artículos, productos, profesionales, evaluación */
document.querySelectorAll("[data-filter-list]").forEach(box => {
  const items = [...box.querySelectorAll("[data-item]")];
  const q = document.getElementById(box.dataset.input);
  const selects = [...document.querySelectorAll(`select[data-for="${box.id}"]`)];
  const chips = [...document.querySelectorAll(`[data-chip-for="${box.id}"]`)];
  const count = document.getElementById(box.id + "-count");
  const empty = document.getElementById(box.id + "-empty");
  items.forEach(it => it._x = fold(it.textContent + " " + (it.dataset.kw || "")));
  let chipVal = "";
  const chipKey = chips[0]?.dataset.chipKey || "cat";
  const chipMode = chips[0]?.dataset.chipMode || "eq";
  items.forEach((it, i) => it._i = i);
  const sorter = document.querySelector(`select[data-sort-for="${box.id}"]`);
  const sortNow = () => {
    const v = sorter.value;
    const cmp = { hl: (a, b) => (+b.dataset.hl || 0) - (+a.dataset.hl || 0) || a._i - b._i, az: (a, b) => (a.dataset.name || "").localeCompare(b.dataset.name || ""), za: (a, b) => (b.dataset.name || "").localeCompare(a.dataset.name || "") }[v];
    [...items].sort(cmp).forEach(it => box.appendChild(it));
  };
  sorter?.addEventListener("change", sortNow);
  const run = () => {
    const ts = terms(q?.value || "");
    let n = 0;
    for (const it of items) {
      let ok = ts.every(t => it._x.includes(t));
      for (const s of selects) if (s.value && it.dataset[s.dataset.key] !== s.value) ok = false;
      if (chipVal && (chipMode === "has" ? !(it.dataset[chipKey] || "").split(" ").includes(chipVal) : it.dataset[chipKey] !== chipVal)) ok = false;
      it.hidden = !ok;
      if (ok) n++;
    }
    if (count) count.textContent = `${n} de ${items.length}`;
    if (empty) empty.hidden = n > 0;
  };
  q?.addEventListener("input", run);
  selects.forEach(s => s.addEventListener("change", run));
  chips.forEach(c => c.addEventListener("click", () => {
    chipVal = chipVal === c.dataset.val ? "" : c.dataset.val;
    chips.forEach(x => x.setAttribute("aria-pressed", String(x.dataset.val === chipVal && !!chipVal)));
    run();
  }));
  const params = new URLSearchParams(location.search);
  if (params.get("q") && q) q.value = params.get("q");
  const pre = params.get("cat") || (location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : "");
  if (pre) { const c = chips.find(x => x.dataset.val === pre || x.dataset.slug === pre); if (c) c.click(); }
  if (sorter) sortNow();
  run();
});

/* Vista previa de fichas */
const dlg = document.getElementById("preview");
document.addEventListener("click", e => {
  const b = e.target.closest("[data-preview]");
  if (!b || !dlg) return;
  const d = JSON.parse(b.closest("[data-item]").querySelector("script[type='application/json']").textContent);
  dlg.querySelector(".dlg-top").style.background = d.color;
  dlg.querySelector(".dlg-top .cover").textContent = d.initials;
  dlg.querySelector(".dlg-title").textContent = d.name;
  dlg.querySelector(".dlg-sub").textContent = d.sub;
  dlg.querySelector(".dlg-desc").textContent = d.description;
  dlg.querySelector(".dlg-list").innerHTML = (d.list || []).map(x => `<li>${esc(x)}</li>`).join("");
  const ev = dlg.querySelector(".dlg-evidence");
  ev.hidden = !d.evidence;
  ev.textContent = d.evidence ? "Qué dice la evidencia: " + d.evidence : "";
  dlg.querySelector(".dlg-facts").innerHTML = (d.facts || []).map(x => `<span class="tag">${esc(x)}</span>`).join("");
  const go = dlg.querySelector(".dlg-go");
  go.href = d.url;
  go.textContent = d.cta || "Ir a la web oficial";
  dlg.querySelector(".dlg-host").textContent = (() => { try { return new URL(d.url).hostname.replace(/^www\./, ""); } catch { return ""; } })();
  dlg.showModal();
});
dlg?.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".dlg-close")) dlg.close(); });

/* Enlace directo a una ficha (#id): se muestra aunque haya filtros, se resalta y se abre su vista previa */
const openFromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const it = id && document.getElementById(id);
  if (!it || !it.matches("[data-item]")) return;
  it.hidden = false;
  it.scrollIntoView({ block: "center" });
  it.classList.add("flash");
  setTimeout(() => it.classList.remove("flash"), 2500);
  it.querySelector("[data-preview]")?.click();
};
addEventListener("hashchange", openFromHash);
openFromHash();

/* Copiar enlace */
document.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy || location.href); b.textContent = "Enlace copiado"; } catch { b.textContent = "Copia la dirección del navegador"; }
}));

/* Newsletter: alta con doble confirmación en Brevo. Sin Brevo configurado, el alta se pide por correo. */
document.querySelectorAll("form[data-news]").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault();
  const msg = f.querySelector(".news-msg");
  const name = f.elements.NOMBRE.value.trim();
  const mail = f.elements.EMAIL.value.trim();
  const ok = f.elements.OPT_IN.checked;
  const say = (t, bad) => { msg.textContent = t; msg.classList.toggle("bad", !!bad); };
  if (f.elements.email_address_check.value) return;                 // robot: se ignora en silencio
  if (!name) { say("Escribe tu nombre.", 1); f.elements.NOMBRE.focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) { say("Escribe un correo válido.", 1); f.elements.EMAIL.focus(); return; }
  if (!ok) { say("Para apuntarte tienes que marcar la casilla de consentimiento.", 1); f.elements.OPT_IN.focus(); return; }
  const action = f.getAttribute("action");
  if (!action) {
    const to = f.dataset.news;
    const body = `Quiero recibir la newsletter semanal.\nNombre: ${name}\nCorreo: ${mail}\nHe leído la política de privacidad y doy mi consentimiento (versión ${f.dataset.consent}).`;
    say(`Para completar el alta, envíanos el correo que se acaba de preparar. Si no se abre, escribe a ${to} con el asunto «Alta newsletter».`);
    location.href = `mailto:${to}?subject=${encodeURIComponent("Alta en la newsletter")}&body=${encodeURIComponent(body)}`;
    return;
  }
  const btn = f.querySelector("button[type=submit]");
  btn.disabled = true; say("Enviando…");
  try {
    await fetch(action, { method: "POST", body: new FormData(f), mode: "no-cors" });
    f.classList.add("sent");
    store.set("sc-nl", "1");
    f.innerHTML = `<div class="nf-sent"><b>¡Casi está, ${esc(name)}!</b><p>Te hemos enviado un correo a <b>${esc(mail)}</b>. Pulsa el botón de confirmación que contiene para completar el alta. Si no lo ves en unos minutos, mira en spam o en promociones.</p></div>`;
  } catch {
    btn.disabled = false;
    say("No hemos podido conectar. Comprueba tu conexión e inténtalo de nuevo.", 1);
  }
}));

/* Aviso de cookies: el sitio no usa cookies de seguimiento */
const cookie = document.getElementById("cookie");
if (cookie && !store.get("sc-cookie-ok")) cookie.classList.add("on");
cookie?.querySelector("button")?.addEventListener("click", () => { store.set("sc-cookie-ok", "1"); cookie.classList.remove("on"); });

/* Asistente «Empieza aquí» */
const wiz = document.getElementById("wizard");
if (wiz) {
  const steps = [...wiz.querySelectorAll(".step")];
  const bar = wiz.querySelector(".progress i");
  const pick = {};
  let at = 0;
  const show = i => {
    at = i;
    steps.forEach((s, j) => s.classList.toggle("on", j === i));
    bar.style.width = `${Math.round((i / (steps.length - 1)) * 100)}%`;
    wiz.scrollIntoView({ block: "start", behavior: "smooth" });
  };
  wiz.querySelectorAll(".opt").forEach(o => o.addEventListener("click", () => {
    const k = o.dataset.k;
    pick[k] = o.dataset.v;
    o.parentElement.querySelectorAll(".opt").forEach(x => x.setAttribute("aria-pressed", String(x === o)));
    if (at < steps.length - 2) setTimeout(() => show(at + 1), 180);
    else finish();
  }));
  wiz.querySelectorAll("[data-back]").forEach(b => b.addEventListener("click", () => show(Math.max(0, at - 1))));
  async function finish() {
    show(steps.length - 1);
    const list = await loadIndex();
    const q = [pick.topic, pick.who].join(" ");
    const want = pick.goal;
    const byType = y => search(list.filter(d => d.y === y), q, 4);
    const groups = [
      ["Lee primero", "a", byType("a")],
      ["Evalúate o pide una valoración", "e", byType("e")],
      ["Profesionales que pueden ayudarte", "s", byType("s")],
      ["Productos relacionados", "p", byType("p")],
    ].sort((a, b) => (b[1] === want) - (a[1] === want));
    wiz.querySelector("#wiz-out").innerHTML = groups.map(([t, , r]) => r.length ? `<h3>${t}</h3><div class="results" style="padding:0;margin-bottom:18px">${r.map((d, i) => resHtml(d, i + 1)).join("")}</div>` : "").join("");
  }
  show(0);
}

/* Invitación a la newsletter: una vez, a los 45 s de lectura (sumando páginas) o al ir a salir de la página en ordenador.
   No sale a quien ya se apuntó, a quien la cerró hace menos de 30 días ni en las páginas de la newsletter o legales. */
const pop = document.getElementById("nl-pop");
if (location.pathname.includes("/newsletter/confirmada")) store.set("sc-nl", "1");
if (pop && !store.get("sc-nl") && !(+store.get("sc-nl-no") > Date.now() - 30 * 864e5) && !document.querySelector(".news-form.sent")) {
  let shown = false;
  const show = () => {
    if (shown || document.querySelector("dialog[open]")) return;
    shown = true; store.set("sc-nl-no", String(Date.now()));   // cuenta como vista: no vuelve a salir en 30 días
    pop.showModal();
  };
  const close = () => pop.close();
  pop.querySelector(".nl-pop-x").addEventListener("click", close);
  pop.querySelector(".nl-pop-no").addEventListener("click", close);
  pop.addEventListener("click", e => { if (e.target === pop) close(); });
  // Tiempo de lectura acumulado entre páginas (solo con la pestaña visible)
  let spent = +(sessionStorage.getItem("sc-nl-t") || 0);
  const tick = setInterval(() => {
    if (document.hidden) return;
    spent += 1; try { sessionStorage.setItem("sc-nl-t", String(spent)); } catch {}
    if (spent >= 45) { clearInterval(tick); show(); }
  }, 1000);
  // En ordenador, al llevar el ratón fuera de la ventana por arriba (intención de salir), tras 15 s de lectura
  if (matchMedia("(pointer:fine)").matches) document.addEventListener("mouseout", e => { if (!e.relatedTarget && e.clientY <= 0 && spent >= 15) show(); });
}
}
