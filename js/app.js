/* BIB-COD-04 · Lógica de la interfaz de BiblioTec. */

const CLAVE = "bibliotec-datos";
let estado = cargar();

/* ---------- Persistencia (almacenamiento local, sin base de datos) ---------- */
function cargar() {
  const guardado = localStorage.getItem(CLAVE);
  if (guardado) {
    try { return JSON.parse(guardado); } catch (e) { /* datos corruptos: se reinicia */ }
  }
  return { libros: structuredClone(LIBROS_EJEMPLO), prestamos: structuredClone(PRESTAMOS_EJEMPLO), sigId: 4 };
}
function guardar() { localStorage.setItem(CLAVE, JSON.stringify(estado)); }

/* ---------- Utilidades ---------- */
const $ = (sel) => document.querySelector(sel);
const hoy = () => aISO(new Date());
const libroPorCodigo = (c) => estado.libros.find((l) => l.codigo === c);
const estaPrestado = (c) => estado.prestamos.some((p) => p.codigo === c);
const estaVencido = (p) => p.devolucion < hoy();

function formatoFecha(iso) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}
function escapar(t) {
  const div = document.createElement("div");
  div.textContent = t;
  return div.innerHTML;
}

/* ---------- Retroalimentación: mensajes emergentes ---------- */
function avisar(mensaje, tipo = "exito") {
  const iconos = { exito: "✔", advertencia: "⚠", error: "✖" };
  const t = document.createElement("div");
  t.className = `toast ${tipo}`;
  t.setAttribute("role", tipo === "error" ? "alert" : "status");
  t.innerHTML = `<span class="toast-icono">${iconos[tipo]}</span><span>${mensaje}</span>`;
  $("#toasts").appendChild(t);
  setTimeout(() => t.classList.add("saliendo"), 3800);
  setTimeout(() => t.remove(), 4200);
}

/* ---------- Diálogo de confirmación (CR-001) ---------- */
function confirmar({ titulo, cuerpo, textoAceptar = "Aceptar", peligro = false }) {
  const dlg = $("#dialogo");
  $("#dlg-titulo").textContent = titulo;
  $("#dlg-cuerpo").innerHTML = cuerpo;
  $("#dlg-aceptar").textContent = textoAceptar;
  $("#dlg-aceptar").classList.toggle("peligro", peligro);
  dlg.returnValue = "";
  dlg.showModal();
  return new Promise((resolver) => {
    dlg.addEventListener("close", () => resolver(dlg.returnValue === "aceptar"), { once: true });
  });
}

/* ---------- Navegación entre vistas ---------- */
const TITULOS = { inicio: "Inicio", catalogo: "Catálogo", nuevo: "Nuevo préstamo", prestamos: "Préstamos", ayuda: "Ayuda" };

function navegar() {
  const [ruta, param] = (location.hash.slice(1) || "inicio").split("/");
  const destino = TITULOS[ruta] ? ruta : "inicio";

  document.querySelectorAll(".vista").forEach((v) => v.classList.toggle("activa", v.dataset.vista === destino));
  document.querySelectorAll(".menu a").forEach((a) => {
    const activo = a.dataset.ruta === destino;
    a.classList.toggle("activo", activo);
    a.toggleAttribute("aria-current", activo);
  });
  document.title = `${TITULOS[destino]} · BiblioTec`;

  if (destino === "inicio") pintarInicio();
  if (destino === "catalogo") pintarCatalogo();
  if (destino === "nuevo") prepararFormulario(param);
  if (destino === "prestamos") pintarPrestamos();
  window.scrollTo(0, 0);
}

/* ---------- Vista: Inicio ---------- */
function pintarInicio() {
  const vencidos = estado.prestamos.filter(estaVencido);
  $("#st-libros").textContent = estado.libros.length;
  $("#st-disponibles").textContent = estado.libros.filter((l) => !estaPrestado(l.codigo)).length;
  $("#st-activos").textContent = estado.prestamos.length;
  $("#st-vencidos").textContent = vencidos.length;

  $("#aviso-vencidos").innerHTML = vencidos.length
    ? `<div class="banner advertencia">⚠ Hay <strong>${vencidos.length}</strong> préstamo(s) vencido(s).
       <a href="#prestamos">Revisar préstamos</a></div>`
    : "";
}

/* ---------- Vista: Catálogo ---------- */
function pintarCatalogo() {
  const texto = $("#buscar").value.trim().toLowerCase();
  const filtro = $("#filtro-estado").value; /* CR-003 */
  const visibles = estado.libros.filter((l) => {
    const coincide = !texto || l.titulo.toLowerCase().includes(texto) || l.autor.toLowerCase().includes(texto);
    const prestado = estaPrestado(l.codigo);
    const pasaFiltro = filtro === "todos" || (filtro === "prestado") === prestado;
    return coincide && pasaFiltro;
  });

  $("#contador-libros").textContent = `Mostrando ${visibles.length} de ${estado.libros.length} libros`;

  if (!visibles.length) {
    const criterio = texto ? `con «${escapar($("#buscar").value.trim())}»` : "con el filtro seleccionado";
    $("#tabla-libros").innerHTML = `<tr><td colspan="6" class="vacio">
      <strong>No se encontraron libros ${criterio}.</strong>
      Revise la ortografía o busque solo por una palabra del título o del autor.<br>
      <button class="btn btn-chico" id="btn-limpiar-filtros">Limpiar filtros</button>
    </td></tr>`;
    return;
  }

  $("#tabla-libros").innerHTML = visibles.map((l) => {
    const prestado = estaPrestado(l.codigo);
    return `<tr>
        <td>${l.codigo}</td>
        <td><strong>${escapar(l.titulo)}</strong></td>
        <td>${escapar(l.autor)}</td>
        <td>${l.categoria}</td>
        <td><span class="insignia ${prestado ? "prestado" : "disponible"}">${prestado ? "Prestado" : "Disponible"}</span></td>
        <td>${prestado ? "" : `<a class="btn btn-chico" href="#nuevo/${l.codigo}">Prestar</a>`}</td>
      </tr>`;
  }).join("");
}

$("#tabla-libros").addEventListener("click", (e) => {
  if (e.target.id !== "btn-limpiar-filtros") return;
  $("#buscar").value = "";
  $("#filtro-estado").value = "todos";
  pintarCatalogo();
  $("#buscar").focus();
});

/* ---------- Vista: Nuevo préstamo ---------- */
function prepararFormulario(codigoPreseleccionado) {
  const disponibles = estado.libros.filter((l) => !estaPrestado(l.codigo));
  $("#f-libro").innerHTML =
    `<option value="">— Seleccione un libro —</option>` +
    disponibles.map((l) => `<option value="${l.codigo}">${l.codigo} · ${escapar(l.titulo)}</option>`).join("");
  if (codigoPreseleccionado && disponibles.some((l) => l.codigo === codigoPreseleccionado)) {
    $("#f-libro").value = codigoPreseleccionado;
  }
  if (!$("#f-fecha").value) $("#f-fecha").value = fechaRelativa(7);
  $("#f-fecha").min = fechaRelativa(1);
  $("#f-fecha").max = fechaRelativa(15);
}

function validarPrestamo(datos) {
  const errores = {};
  if (datos.nombre.length < 3) errores.nombre = "Escriba el nombre completo del alumno.";
  if (!/^\d{8}$/.test(datos.matricula)) errores.matricula = "La matrícula debe tener exactamente 8 dígitos.";
  if (!datos.codigo) errores.libro = "Seleccione un libro de la lista.";
  if (!datos.devolucion) errores.fecha = "Indique la fecha de devolución.";
  else if (datos.devolucion <= hoy()) errores.fecha = "La fecha debe ser posterior a hoy.";
  else if (datos.devolucion > fechaRelativa(15)) errores.fecha = "El préstamo no puede exceder 15 días.";
  return errores;
}

/* Validación campo por campo (CR-002) */
const CAMPOS = { nombre: "#f-nombre", matricula: "#f-matricula", libro: "#f-libro", fecha: "#f-fecha" };

function leerFormulario() {
  return {
    nombre: $("#f-nombre").value.trim(),
    matricula: $("#f-matricula").value.trim(),
    codigo: $("#f-libro").value,
    devolucion: $("#f-fecha").value
  };
}

function mostrarErrores(errores, soloCampo) {
  Object.entries(CAMPOS).forEach(([campo, sel]) => {
    if (soloCampo && campo !== soloCampo) return;
    const msg = errores[campo] || "";
    $(`#e-${campo}`).textContent = msg;
    $(sel).setAttribute("aria-invalid", msg ? "true" : "false");
  });
}

function limpiarErrores() { mostrarErrores({}); }

Object.entries(CAMPOS).forEach(([campo, sel]) => {
  const el = $(sel);
  /* Al salir del campo se valida; si ya tenía error, se revalida mientras se corrige. */
  el.addEventListener("blur", () => { if (el.value) mostrarErrores(validarPrestamo(leerFormulario()), campo); });
  el.addEventListener("input", () => {
    if (el.getAttribute("aria-invalid") === "true") mostrarErrores(validarPrestamo(leerFormulario()), campo);
  });
});

$("#form-prestamo").addEventListener("submit", (e) => {
  e.preventDefault();
  const datos = leerFormulario();
  const errores = validarPrestamo(datos);
  const total = Object.keys(errores).length;
  mostrarErrores(errores);
  if (total) {
    const primero = Object.keys(CAMPOS).find((c) => errores[c]);
    $(CAMPOS[primero]).focus();
    avisar(`No se pudo guardar: ${total === 1 ? "hay 1 campo" : `hay ${total} campos`} por corregir (marcados en rojo).`, "error");
    return;
  }

  estado.prestamos.push({ id: estado.sigId++, ...datos, prestado: hoy() });
  guardar();
  const libro = libroPorCodigo(datos.codigo);
  avisar(`Préstamo registrado: «${escapar(libro.titulo)}» para ${escapar(datos.nombre)}.`, "exito");
  e.target.reset();
  location.hash = "#prestamos";
});

$("#form-prestamo").addEventListener("reset", () => {
  limpiarErrores();
  setTimeout(() => { $("#f-fecha").value = fechaRelativa(7); }, 0);
});

/* ---------- Vista: Préstamos ---------- */
function pintarPrestamos() {
  const lista = [...estado.prestamos].sort((a, b) => a.devolucion.localeCompare(b.devolucion));
  if (!lista.length) {
    $("#tabla-prestamos").innerHTML = `<tr><td colspan="7" class="vacio">No hay préstamos activos.</td></tr>`;
    return;
  }
  $("#tabla-prestamos").innerHTML = lista.map((p) => {
    const vencido = estaVencido(p);
    const libro = libroPorCodigo(p.codigo);
    return `<tr class="${vencido ? "fila-vencida" : ""}">
      <td>${escapar(p.nombre)}</td>
      <td>${p.matricula}</td>
      <td>${escapar(libro ? libro.titulo : p.codigo)}</td>
      <td>${formatoFecha(p.prestado)}</td>
      <td>${formatoFecha(p.devolucion)}</td>
      <td><span class="insignia ${vencido ? "vencido" : "vigente"}">${vencido ? "Vencido" : "Vigente"}</span></td>
      <td><button class="btn btn-chico" data-devolver="${p.id}">Devolver</button></td>
    </tr>`;
  }).join("");
}

$("#tabla-prestamos").addEventListener("click", async (e) => {
  const id = Number(e.target.dataset.devolver);
  if (!id) return;
  const p = estado.prestamos.find((x) => x.id === id);
  const libro = libroPorCodigo(p.codigo);
  const ok = await confirmar({
    titulo: "¿Registrar devolución?",
    cuerpo: `<p>Verifique que el alumno entregó este libro:</p>
      <dl><dt>Alumno</dt><dd>${escapar(p.nombre)} (${p.matricula})</dd>
      <dt>Libro</dt><dd>${escapar(libro.titulo)}</dd>
      <dt>Devolver antes de</dt><dd>${formatoFecha(p.devolucion)}${estaVencido(p) ? " · vencido" : ""}</dd></dl>`,
    textoAceptar: "Sí, registrar devolución"
  });
  if (ok) registrarDevolucion(p);
  else avisar("Devolución cancelada. No se realizó ningún cambio.", "advertencia");
});

function registrarDevolucion(p) {
  estado.prestamos = estado.prestamos.filter((x) => x.id !== p.id);
  guardar();
  const libro = libroPorCodigo(p.codigo);
  avisar(`Devolución registrada: «${escapar(libro.titulo)}» ya está disponible.`, "exito");
  pintarPrestamos();
}

/* ---------- Vista: Ayuda ---------- */
$("#btn-restablecer").addEventListener("click", async () => {
  const ok = await confirmar({
    titulo: "¿Restablecer datos de ejemplo?",
    cuerpo: "<p>Se borrarán los préstamos registrados en este navegador. Esta acción no se puede deshacer.</p>",
    textoAceptar: "Sí, restablecer",
    peligro: true
  });
  if (!ok) return;
  localStorage.removeItem(CLAVE);
  estado = cargar();
  avisar("Se restablecieron los datos de ejemplo.", "advertencia");
});

/* ---------- Arranque ---------- */
$("#buscar").addEventListener("input", pintarCatalogo);
$("#filtro-estado").addEventListener("change", pintarCatalogo);
$("#version").textContent = VERSION;
window.addEventListener("hashchange", navegar);
navegar();
