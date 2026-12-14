// Pokédex principal: busca los módulos en modulos/<carpeta>/modulo.js y los muestra como apartados.
// Una página abierta desde la PC no puede ver qué carpetas hay, así que prueba las del catálogo y las que agregaste tú.
"use strict";

const EXTRAS = "pokedexprofemike.extras";
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const enLinea = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const valida = c => /^[\w.-]{1,60}$/.test(c) && !c.startsWith(".");

const modulos = {};     // carpeta del catálogo (o extra) -> datos del módulo
let registrado = null;  // lo que pasó el último modulo.js a Pokedex.registrar

// Lo que llama cada modulo.js:  Pokedex.registrar({ nombre, icono, descripcion, abrir: "index.html", version })
window.Pokedex = { registrar(def) { registrado = def && typeof def === "object" ? def : {}; } };

// Carga modulos/<carpeta>/modulo.js. Devuelve la carpeta real donde lo encontró, o null.
function probar(carpeta) {
  return new Promise(listo => {
    registrado = null;
    const s = document.createElement("script");
    s.src = `modulos/${encodeURIComponent(carpeta)}/modulo.js?r=${Date.now()}`;
    s.onload = () => { s.remove(); listo(registrado || {}); };
    s.onerror = () => { s.remove(); listo(null); };
    document.head.appendChild(s);
  });
}
async function buscar(carpeta) {
  for (const c of [carpeta, carpeta + "-main", carpeta + "-master"]) {
    const def = await probar(c);   // uno por uno: así cada registrar() se queda con su carpeta
    if (def) return { def, ruta: `modulos/${c}/` };
  }
  return null;
}

function extras() {
  try { return (JSON.parse(localStorage.getItem(EXTRAS)) || []).filter(valida); } catch (e) { return []; }
}

async function cargar() {
  const lista = [...CATALOGO.map(m => ({ ...m, oficial: true })),
    ...extras().filter(c => !CATALOGO.some(m => m.carpeta === c)).map(c => ({ carpeta: c, nombre: c, icono: "🧩" }))];
  for (const m of lista) {
    const hallado = location.protocol === "file:" || !enLinea ? await buscar(m.carpeta) : null;
    const d = hallado ? hallado.def : {};
    modulos[m.carpeta] = {
      ...m,
      nombre: String(d.nombre || m.nombre).slice(0, 40),
      icono: String(d.icono || m.icono || "🧩").slice(0, 4),
      descripcion: String(d.descripcion || m.descripcion || "").slice(0, 200),
      version: d.version ? String(d.version).slice(0, 12) : "",
      instalado: !!hallado,
      abrir: hallado ? hallado.ruta + String(d.abrir || "index.html").replace(/^\/+|\.\.+/g, "") : (m.pronto ? null : m.web || null),
    };
  }
  pintar();
  abrirDesdeHash();
}

const VISTAS = ["inicio", "descargar"];

function pintar() {
  const todos = Object.values(modulos);
  const usables = todos.filter(m => m.abrir && (m.instalado || enLinea));   // en la PC, solo los instalados son apartados
  $("teclas").innerHTML = usables.map(m =>
    `<button class="tecla" data-m="${esc(m.carpeta)}" style="--c:${esc(m.color || "#64748b")}">${esc(m.icono)}<span>${esc(m.nombre)}</span></button>`).join("");
  document.querySelectorAll("#teclas .tecla").forEach(b => b.onclick = () => ir(b.dataset.m));

  // Inicio: los módulos que ya puedes abrir
  $("tarjetas").innerHTML = usables.map(m => `<article class="tarjeta" style="--c:${esc(m.color || "#64748b")}">
      <div class="t-icono">${esc(m.icono)}</div>
      <div class="t-texto"><h2>${esc(m.nombre)}</h2><p>${esc(m.descripcion)}</p>
      <div class="t-botones"><button class="btn principal" data-abrir="${esc(m.carpeta)}">Abrir</button></div></div></article>`).join("");
  $("sin-modulos").hidden = usables.length > 0;

  // Descargar módulos: todos, con su repo
  $("catalogo").innerHTML = todos.map(m => {
    const estado = m.instalado ? `<span class="chip ok">✓ Instalado${m.version ? " · v" + esc(m.version) : ""}</span>`
      : m.oficial ? `<span class="chip no">No instalado</span>` : `<span class="chip no">No encontré modulos/${esc(m.carpeta)}</span>`;
    const b = [];
    if (m.pronto) b.push(`<button class="btn" disabled>⏳ Muy pronto</button>`);
    else if (m.repo && !m.instalado && bajados().includes(m.carpeta))
      b.push(`<button class="btn principal" data-instalar="${esc(m.carpeta)}">🛠 Instalar</button>`,
        `<a class="btn" href="${esc(zip(m))}" data-bajar="${esc(m.carpeta)}" rel="noopener">⬇ Otra vez</a>`);
    else if (m.repo && !m.instalado) b.push(`<a class="btn principal" href="${esc(zip(m))}" data-bajar="${esc(m.carpeta)}" rel="noopener">⬇ Descargar</a>`);
    if (m.repo && !m.pronto) b.push(`<a class="btn" href="${esc(m.repo)}" target="_blank" rel="noopener">Ver repo</a>`);
    if (m.instalado) b.push(`<button class="btn" data-abrir="${esc(m.carpeta)}">Abrir</button>`);
    else if (m.web && !m.pronto) b.push(`<button class="btn" data-abrir="${esc(m.carpeta)}">En línea</button>`);
    if (!m.oficial) b.push(`<button class="btn" data-quitar="${esc(m.carpeta)}">Quitar</button>`);
    return `<article class="modulo" style="--c:${esc(m.color || "#64748b")}">
      <div class="t-icono">${esc(m.icono)}</div>
      <div class="t-texto"><h2>${esc(m.nombre)}</h2>${estado}<p>${esc(m.descripcion)}</p>
        ${m.repo ? `<small class="repo">${esc(m.repo.replace(/^https?:\/\//, ""))}</small>` : ""}</div>
      <div class="t-botones">${b.join("")}</div></article>`;
  }).join("");

  document.querySelectorAll("[data-abrir]").forEach(b => b.onclick = () => ir(b.dataset.abrir));
  // Al descargar, el botón cambia a "Instalar" (la descarga sigue su curso normal)
  document.querySelectorAll("[data-bajar]").forEach(b => b.onclick = () => {
    localStorage.setItem(BAJADOS, JSON.stringify([...new Set([...bajados(), b.dataset.bajar])]));
    setTimeout(pintar, 600);
  });
  document.querySelectorAll("[data-instalar]").forEach(b => b.onclick = () => instalar(modulos[b.dataset.instalar]));
  document.querySelectorAll("[data-quitar]").forEach(b => b.onclick = () => {
    localStorage.setItem(EXTRAS, JSON.stringify(extras().filter(c => c !== b.dataset.quitar)));
    location.reload();
  });
}

// ---------- Instalar ----------
const BAJADOS = "pokedexprofemike.bajados";
const RUTA_DEFECTO = "%USERPROFILE%\\PokedexProfeMike";
function bajados() { try { return JSON.parse(localStorage.getItem(BAJADOS)) || []; } catch (e) { return []; } }
const zip = m => `${m.repo}/archive/refs/heads/main.zip`;
// Abierta desde la PC, la página sabe en qué carpeta está; en línea se usa la carpeta normal de instalación.
function carpetaModulos() {
  if (location.protocol !== "file:") return null;
  return decodeURIComponent(location.pathname).replace(/^\/(?=[A-Za-z]:)/, "").replace(/\/[^/]*$/, "").replace(/\//g, "\\") + "\\modulos";
}
function comando(m) {
  const dir = carpetaModulos(), destino = dir ? `'${dir.replace(/'/g, "''")}'` : `"$env:USERPROFILE\\PokedexProfeMike\\modulos"`;
  return `$z="$env:TEMP\\${m.carpeta}.zip"; iwr '${zip(m)}' -OutFile $z; Expand-Archive $z ${destino} -Force; Remove-Item $z; "Listo: vuelve a cargar tu Pokedex (F5)"`;
}
function instalar(m) {
  $("i-nombre").textContent = `${m.icono} ${m.nombre}`;
  $("i-comando").textContent = comando(m);
  $("i-carpeta").textContent = carpetaModulos() || RUTA_DEFECTO + "\\modulos";
  $("i-copiar").textContent = "📋 Copiar comando";
  $("instalar").showModal();
}
$("i-copiar").onclick = async () => {
  const t = $("i-comando").textContent;
  try { await navigator.clipboard.writeText(t); } catch (e) {
    const r = document.createRange(); r.selectNodeContents($("i-comando")); getSelection().removeAllRanges(); getSelection().addRange(r); document.execCommand("copy");
  }
  $("i-copiar").textContent = "✓ Copiado";
};
$("i-cerrar").onclick = () => $("instalar").close();
$("i-listo").onclick = () => location.reload();

function lcd(texto) { $("lcd").textContent = texto; }
function lcdResumen() {
  const todos = Object.values(modulos), inst = todos.filter(m => m.instalado).length;
  if (todos.length) lcd(enLinea ? `${todos.filter(m => m.abrir).length} módulos en línea` : `${inst} de ${todos.length} módulos instalados`);
}

function ir(destino) { location.hash = destino && destino !== "inicio" ? encodeURIComponent(destino) : ""; }
function abrirDesdeHash() {
  requestAnimationFrame(() => scrollTo(0, 0));  // "#descargar" es también el id de la sección: que no brinque la página
  const h = decodeURIComponent(location.hash.slice(1));
  const m = modulos[h] && modulos[h].abrir ? modulos[h] : null;
  const vista = m ? null : (VISTAS.includes(h) ? h : "inicio");
  document.querySelectorAll("#teclas .tecla").forEach(b => b.classList.toggle("activa", m && b.dataset.m === h));
  $("tecla-inicio").classList.toggle("activa", vista === "inicio");
  $("tecla-descargar").classList.toggle("activa", vista === "descargar");
  VISTAS.forEach(v => $(v).hidden = v !== vista);
  if (m) {
    if ($("vista").dataset.m !== h) { $("vista").src = m.abrir; $("vista").dataset.m = h; }
    $("vista").hidden = false;
    lcd(`${m.icono} ${m.nombre}${m.instalado ? "" : " · en línea"}`);
  } else {
    $("vista").hidden = true; $("vista").removeAttribute("src"); delete $("vista").dataset.m;
    if (vista === "descargar") lcd(`${Object.keys(modulos).length} módulos disponibles`); else lcdResumen();
  }
}
window.addEventListener("hashchange", abrirDesdeHash);
$("tecla-inicio").onclick = () => ir("");
$("tecla-descargar").onclick = () => ir("descargar");

$("extra").onsubmit = e => {
  e.preventDefault();
  const c = $("extra-carpeta").value.trim().replace(/^modulos[\\/]/, "").replace(/[\\/]+$/, "");
  if (!valida(c)) { $("extra-msg").textContent = "Escribe solo el nombre de la carpeta (letras, números, - o _)."; return; }
  localStorage.setItem(EXTRAS, JSON.stringify([...new Set([...extras(), c])]));
  location.reload();
};

cargar();
