let libros = [
  // Historia
  {cat:"historia", nombre:"Historia", codigo:"909.83 HAR", titulo:"Sapiens: De animales a dioses", autor:"Yuval Noah Harari", resumen:"Recorre la evolución del ser humano desde la prehistoria hasta la era moderna."},
  {cat:"historia", nombre:"Historia", codigo:"940.53 FRA", titulo:"El diario de Ana Frank", autor:"Ana Frank", resumen:"Relata en primera persona la vida de una joven judía escondida durante la Segunda Guerra Mundial."},
  {cat:"historia", nombre:"Historia", codigo:"980 GAL", titulo:"Las venas abiertas de América Latina", autor:"Eduardo Galeano", resumen:"Examina cinco siglos de explotación económica en la región latinoamericana."},
  {cat:"historia", nombre:"Historia", codigo:"955 SAT", titulo:"Persépolis", autor:"Marjane Satrapi", resumen:"Narra en formato de novela gráfica su infancia durante la revolución iraní."},
  {cat:"historia", nombre:"Historia", codigo:"940.54 HER", titulo:"Hiroshima", autor:"John Hersey", resumen:"Relata el testimonio de seis sobrevivientes tras el bombardeo atómico de 1945."},

  // Poesía
  {cat:"poesia", nombre:"Poesía", codigo:"861 NER", titulo:"Veinte poemas de amor y una canción desesperada", autor:"Pablo Neruda", resumen:"Reúne versos juveniles sobre el amor y la melancolía."},
  {cat:"poesia", nombre:"Poesía", codigo:"861 GAR", titulo:"Poeta en Nueva York", autor:"Federico García Lorca", resumen:"Refleja las impresiones del poeta español durante su estancia en Estados Unidos."},
  {cat:"poesia", nombre:"Poesía", codigo:"861 NER2", titulo:"Cien sonetos de amor", autor:"Pablo Neruda", resumen:"Una colección de sonetos dedicados al amor en sus distintas etapas."},
  {cat:"poesia", nombre:"Poesía", codigo:"861 BEC", titulo:"Rimas", autor:"Gustavo Adolfo Bécquer", resumen:"Colección de poemas breves sobre el amor, la naturaleza y la melancolía."},
  {cat:"poesia", nombre:"Poesía", codigo:"861 PAZ", titulo:"Antología poética", autor:"Octavio Paz", resumen:"Recopila parte de la obra poética del escritor mexicano."},

  // Ciencia
  {cat:"ciencia", nombre:"Ciencia", codigo:"530 HAW", titulo:"Una breve historia del tiempo", autor:"Stephen Hawking", resumen:"Explica conceptos de cosmología como el origen y la naturaleza del universo."},
  {cat:"ciencia", nombre:"Ciencia", codigo:"520 SAG", titulo:"Cosmos", autor:"Carl Sagan", resumen:"Presenta un recorrido por la astronomía y el lugar del ser humano en el universo."},
  {cat:"ciencia", nombre:"Ciencia", codigo:"576.8 DAR", titulo:"El origen de las especies", autor:"Charles Darwin", resumen:"Plantea la teoría de la evolución mediante la selección natural."},
  {cat:"ciencia", nombre:"Ciencia", codigo:"576 DAW", titulo:"El gen egoísta", autor:"Richard Dawkins", resumen:"Propone una visión de la evolución centrada en la perspectiva del gen."},
  {cat:"ciencia", nombre:"Ciencia", codigo:"500 BRY", titulo:"Una breve historia de casi todo", autor:"Bill Bryson", resumen:"Explica de forma sencilla y amena los grandes descubrimientos de la ciencia."},

  // Tecnología
  {cat:"tecnologia", nombre:"Tecnología", codigo:"303.48 SCH", titulo:"La cuarta revolución industrial", autor:"Klaus Schwab", resumen:"Analiza cómo la digitalización transforma la economía y la sociedad."},
  {cat:"tecnologia", nombre:"Tecnología", codigo:"006.3 BOS", titulo:"Superinteligencia", autor:"Nick Bostrom", resumen:"Reflexiona sobre los riesgos y posibilidades de una inteligencia artificial avanzada."},
  {cat:"tecnologia", nombre:"Tecnología", codigo:"601 KUR", titulo:"La singularidad está cerca", autor:"Ray Kurzweil", resumen:"Plantea un futuro donde la tecnología y la biología humana convergen."},
  {cat:"tecnologia", nombre:"Tecnología", codigo:"338 ISA2", titulo:"Los innovadores", autor:"Walter Isaacson", resumen:"Cuenta la historia de los inventores y visionarios que crearon la revolución digital."},
  {cat:"tecnologia", nombre:"Tecnología", codigo:"338 ISA", titulo:"Steve Jobs", autor:"Walter Isaacson", resumen:"Biografía del cofundador de Apple y su impacto en la tecnología moderna."},

  // Cultura
  {cat:"cultura", nombre:"Cultura", codigo:"305 PAZ", titulo:"El laberinto de la soledad", autor:"Octavio Paz", resumen:"Ensayo sobre la identidad y el carácter del mexicano."},
  {cat:"cultura", nombre:"Cultura", codigo:"355 SUN", titulo:"El arte de la guerra", autor:"Sun Tzu", resumen:"Tratado clásico chino sobre estrategia, liderazgo y toma de decisiones."},
  {cat:"cultura", nombre:"Cultura", codigo:"982 SAR", titulo:"Facundo: Civilización y barbarie", autor:"Domingo F. Sarmiento", resumen:"Examina el conflicto entre tradición y modernidad en la Argentina del siglo XIX."},
  {cat:"cultura", nombre:"Cultura", codigo:"909 HUN", titulo:"El choque de civilizaciones", autor:"Samuel Huntington", resumen:"Analiza los conflictos culturales entre las grandes civilizaciones del mundo."},
  {cat:"cultura", nombre:"Cultura", codigo:"303 SAI", titulo:"Orientalismo", autor:"Edward Said", resumen:"Cuestiona la forma en que Occidente ha representado a Oriente."},

  // Cuentos
  {cat:"cuentos", nombre:"Cuentos", codigo:"863 BOR", titulo:"Ficciones", autor:"Jorge Luis Borges", resumen:"Reúne relatos breves que combinan filosofía, laberintos y realidades alternas."},
  {cat:"cuentos", nombre:"Cuentos", codigo:"863 QUI", titulo:"Cuentos de amor, de locura y de muerte", autor:"Horacio Quiroga", resumen:"Conjunto de relatos sobre la naturaleza, el peligro y la fragilidad humana."},
  {cat:"cuentos", nombre:"Cuentos", codigo:"863 RUL", titulo:"El llano en llamas", autor:"Juan Rulfo", resumen:"Retrata la vida rural mexicana marcada por la violencia y la pobreza."},
  {cat:"cuentos", nombre:"Cuentos", codigo:"863 COR", titulo:"Bestiario", autor:"Julio Cortázar", resumen:"Colección de cuentos donde lo cotidiano se mezcla con lo fantástico."},
  {cat:"cuentos", nombre:"Cuentos", codigo:"863 GAR", titulo:"Los funerales de la Mamá Grande", autor:"Gabriel García Márquez", resumen:"Reúne relatos ambientados en pueblos imaginarios del Caribe colombiano."},
];

// Asignar id único a cada libro
libros.forEach((l, i) => l.id = i);

const nombresCategoria = { historia:"Historia", poesia:"Poesía", ciencia:"Ciencia", tecnologia:"Tecnología", cultura:"Cultura", cuentos:"Cuentos" };
const ordenCategorias = ["historia","poesia","ciencia","tecnologia","cultura","cuentos"];

let prestamos = [];       // {idPrestamo, libroId, titulo, autor, nombreEstudiante, codigo, fechaPrestamo, fechaDevolucion}
let prestados = new Set(); // ids de libros actualmente prestados
let contadorPrestamo = 1;

const catalogo = document.getElementById("catalogo");
const filtros = document.getElementById("filtros");
const buscador = document.getElementById("buscador");
const mensajeVacio = document.getElementById("mensajeVacio");
let filtroActivo = "todos";

/* ---------- Render catálogo ---------- */
function renderizarCatalogo(){
  const texto = buscador.value.trim().toLowerCase();
  catalogo.innerHTML = "";
  let totalVisible = 0;

  ordenCategorias.forEach(cat => {
    if(filtroActivo !== "todos" && filtroActivo !== cat) return;

    const librosCategoria = libros.filter(l =>
      l.cat === cat &&
      (l.titulo.toLowerCase().includes(texto) || l.autor.toLowerCase().includes(texto))
    );

    if(librosCategoria.length === 0) return;
    totalVisible += librosCategoria.length;

    const seccion = document.createElement("section");
    seccion.className = "categoria";

    const tituloCat = document.createElement("div");
    tituloCat.className = "titulo-categoria";
    tituloCat.innerHTML = `<h2>${nombresCategoria[cat]}</h2><span class="conteo">${librosCategoria.length} título(s)</span>`;
    seccion.appendChild(tituloCat);

    const grid = document.createElement("div");
    grid.className = "grid-libros";

    librosCategoria.forEach(libro => {
      const prestado = prestados.has(libro.id);
      const ficha = document.createElement("article");
      ficha.className = "ficha-libro";
      ficha.setAttribute("data-categoria", libro.cat);
      ficha.innerHTML = `
        <div class="clasificacion">${libro.codigo}</div>
        <h3>${libro.titulo}</h3>
        <div class="autor">${libro.autor}</div>
        <div class="resumen">${libro.resumen}</div>
        <div class="pie-ficha">
          <span class="etiqueta-categoria">${nombresCategoria[libro.cat]}</span>
          <span class="${prestado ? 'estado-prestado' : 'estado-disponible'}">${prestado ? '● Prestado' : '● Disponible'}</span>
        </div>
        <button class="btn-accion" ${prestado ? 'disabled' : ''} onclick="abrirModalSolicitud(${libro.id})">
          ${prestado ? 'No disponible' : 'Solicitar préstamo'}
        </button>
      `;
      grid.appendChild(ficha);
    });

    seccion.appendChild(grid);
    catalogo.appendChild(seccion);
  });

  mensajeVacio.style.display = totalVisible === 0 ? "block" : "none";
  actualizarEstadisticas();
}

filtros.addEventListener("click", (e) => {
  if(e.target.tagName !== "BUTTON") return;
  filtros.querySelectorAll("button").forEach(b => b.classList.remove("activo"));
  e.target.classList.add("activo");
  filtroActivo = e.target.dataset.filtro;
  renderizarCatalogo();
});
buscador.addEventListener("input", renderizarCatalogo);

/* ---------- Pestañas ---------- */
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("activo"));
    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    btn.classList.add("activo");
    document.getElementById("vista-" + btn.dataset.tab).classList.add("activa");
    if(btn.dataset.tab === "bibliotecario") renderizarReporte();
    if(btn.dataset.tab === "prestamos") renderizarPrestamos();
  });
});

/* ---------- Modal genérico ---------- */
const modalOverlay = document.getElementById("modalOverlay");
const modalTitulo = document.getElementById("modalTitulo");
const modalCuerpo = document.getElementById("modalCuerpo");
const modalConfirmar = document.getElementById("modalConfirmar");
const modalCancelar = document.getElementById("modalCancelar");

function cerrarModal(){ modalOverlay.classList.add("oculto"); }
modalCancelar.addEventListener("click", cerrarModal);

let libroEnSolicitud = null;

function abrirModalSolicitud(libroId){
  libroEnSolicitud = libros.find(l => l.id === libroId);
  if(!libroEnSolicitud || prestados.has(libroId)) return;

  modalTitulo.textContent = "Solicitar préstamo";
  modalCuerpo.innerHTML = `
    <p><strong>${libroEnSolicitud.titulo}</strong><br>${libroEnSolicitud.autor}</p>
    <label style="font-size:12.5px;color:var(--texto-suave)">Nombre del estudiante</label>
    <input id="campoNombreEstudiante" type="text" placeholder="Escribe tu nombre completo">
    <div class="error" id="errorNombre">Por favor escribe tu nombre para continuar.</div>
  `;
  modalConfirmar.textContent = "Confirmar préstamo";
  modalConfirmar.onclick = confirmarSolicitud;
  modalOverlay.classList.remove("oculto");
}

function confirmarSolicitud(){
  const nombre = document.getElementById("campoNombreEstudiante").value.trim();
  if(nombre === ""){
    document.getElementById("errorNombre").style.display = "block";
    return;
  }

  const codigo = "P-" + String(contadorPrestamo++).padStart(4, "0");
  const hoy = new Date();
  const devolucion = new Date(hoy);
  devolucion.setDate(devolucion.getDate() + 7);
  const formato = d => d.toLocaleDateString("es-SV", {day:"2-digit", month:"2-digit", year:"numeric"});

  prestamos.push({
    idPrestamo: codigo,
    libroId: libroEnSolicitud.id,
    titulo: libroEnSolicitud.titulo,
    autor: libroEnSolicitud.autor,
    nombreEstudiante: nombre,
    fechaPrestamo: formato(hoy),
    fechaDevolucion: formato(devolucion),
    fechaDevolucionRaw: devolucion
  });
  prestados.add(libroEnSolicitud.id);

  cerrarModal();
  mostrarToast(`Comprobante ${codigo} — préstamo registrado. Fecha límite de devolución: ${formato(devolucion)}.`);
  renderizarCatalogo();
  renderizarPrestamos();
}

/* ---------- Mis préstamos ---------- */
function renderizarPrestamos(){
  const lista = document.getElementById("listaPrestamos");
  const sinPrestamos = document.getElementById("sinPrestamos");
  lista.innerHTML = "";

  if(prestamos.length === 0){
    sinPrestamos.style.display = "block";
    return;
  }
  sinPrestamos.style.display = "none";

  prestamos.forEach(p => {
    const hoy = new Date();
    hoy.setHours(0,0,0,0);
    const limite = new Date(p.fechaDevolucionRaw);
    limite.setHours(0,0,0,0);
    const diffDias = Math.round((limite - hoy) / (1000*60*60*24));

    let estadoHTML;
    if(diffDias < 0){
      estadoHTML = `<p class="codigo" style="color:var(--rojo-acento)">Vencido hace ${Math.abs(diffDias)} día(s)</p>`;
    } else if(diffDias === 0){
      estadoHTML = `<p class="codigo" style="color:var(--rojo-acento)">Vence hoy</p>`;
    } else {
      estadoHTML = `<p class="codigo">Quedan ${diffDias} día(s) para devolverlo</p>`;
    }

    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-prestamo";
    tarjeta.innerHTML = `
      <div class="info">
        <h3>${p.titulo}</h3>
        <p>${p.autor} — Solicitado por: ${p.nombreEstudiante}</p>
        <p class="codigo">Comprobante: ${p.idPrestamo} · Devolución antes del ${p.fechaDevolucion}</p>
        ${estadoHTML}
      </div>
      <button class="btn-devolver" onclick="abrirModalDevolucion('${p.idPrestamo}')">Devolver libro</button>
    `;
    lista.appendChild(tarjeta);
  });
}

function abrirModalDevolucion(idPrestamo){
  const prestamo = prestamos.find(p => p.idPrestamo === idPrestamo);
  if(!prestamo) return;

  modalTitulo.textContent = "Confirmar devolución";
  modalCuerpo.innerHTML = `
    <p><strong>${prestamo.titulo}</strong><br>${prestamo.autor}</p>
    <p>Comprobante ${prestamo.idPrestamo} — solicitado por ${prestamo.nombreEstudiante}.</p>
    <p>¿Confirmas que ya terminaste de usar este libro y deseas registrarlo como devuelto?</p>
  `;
  modalConfirmar.textContent = "Sí, devolver";
  modalConfirmar.onclick = () => {
    devolverPrestamo(idPrestamo);
    cerrarModal();
  };
  modalOverlay.classList.remove("oculto");
}

function devolverPrestamo(idPrestamo){
  const indice = prestamos.findIndex(p => p.idPrestamo === idPrestamo);
  if(indice === -1) return;
  const prestamo = prestamos[indice];
  prestados.delete(prestamo.libroId);
  prestamos.splice(indice, 1);

  mostrarToast(`Devolución registrada para "${prestamo.titulo}". ¡Gracias por devolverlo a tiempo!`);
  renderizarPrestamos();
  renderizarCatalogo();
}

/* ---------- Panel del bibliotecario ---------- */
function renderizarReporte(){
  const reporte = document.getElementById("reporte");
  const totalLibros = libros.length;
  const totalPrestados = prestamos.length;
  const totalDisponibles = totalLibros - totalPrestados;

  let html = `
    <div class="reporte-tarjeta global"><strong>${totalLibros}</strong><span>Libros totales</span></div>
    <div class="reporte-tarjeta global"><strong>${totalDisponibles}</strong><span>Disponibles</span></div>
    <div class="reporte-tarjeta global"><strong>${totalPrestados}</strong><span>Prestados</span></div>
  `;

  ordenCategorias.forEach(cat => {
    const enCategoria = libros.filter(l => l.cat === cat).length;
    html += `<div class="reporte-tarjeta"><strong>${enCategoria}</strong><span>${nombresCategoria[cat]}</span></div>`;
  });

  reporte.innerHTML = html;
}

document.getElementById("formAgregar").addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = document.getElementById("campoTitulo").value.trim();
  const autor = document.getElementById("campoAutor").value.trim();
  const cat = document.getElementById("campoCategoria").value;
  let codigo = document.getElementById("campoCodigo").value.trim();
  const resumen = document.getElementById("campoResumen").value.trim() || "Sin descripción registrada.";

  if(titulo === "" || autor === "") return;
  if(codigo === "") codigo = "S/C";

  const nuevoLibro = { id: libros.length, cat, nombre: nombresCategoria[cat], codigo, titulo, autor, resumen };
  libros.push(nuevoLibro);

  e.target.reset();
  mostrarToast(`"${titulo}" fue agregado al catálogo en la categoría ${nombresCategoria[cat]}.`);
  renderizarCatalogo();
  renderizarReporte();
});

/* ---------- Estadísticas del encabezado ---------- */
function actualizarEstadisticas(){
  document.getElementById("statTotal").textContent = libros.length;
  document.getElementById("statPrestados").textContent = prestados.size;
  document.getElementById("statDisponibles").textContent = libros.length - prestados.size;
}

/* ---------- Toast ---------- */
let toastTimeout;
function mostrarToast(mensaje){
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.remove("oculto");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.add("oculto"), 4500);
}

renderizarCatalogo();