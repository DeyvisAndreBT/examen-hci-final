// Base de datos inicial de productos recomendados
let productos = [
  {
    id: 1,
    titulo: "Laptop Ultrabook Pro 14\"",
    precio: 2450.00,
    categoria: "Tecnología",
    estado: "Como nuevo",
    ubicacion: "Lima, San Isidro",
    vendedor: "Andrea Torres",
    garantia: "6 meses de garantía directa",
    etiqueta: "Destacado",
    imagen: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
    descripcion: "Procesador Core i7 de 12va generación, 16GB RAM DDR5, SSD NVMe de 512GB y pantalla antirreflejo Full HD. Incluye cargador original."
  },
  {
    id: 2,
    titulo: "Silla Ergonómica de Oficina",
    precio: 420.00,
    categoria: "Hogar",
    estado: "Nuevo",
    ubicacion: "Lima, Surco",
    vendedor: "Muebles Confort PE",
    garantia: "1 año por defectos de fábrica",
    etiqueta: "Recomendado",
    imagen: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
    descripcion: "Respaldo de malla transpirable, soporte lumbar ajustable, reposabrazos 3D y pistón hidráulico certificado hasta 130 kg."
  },
  {
    id: 3,
    titulo: "Bicicleta de Montaña Aro 29",
    precio: 980.00,
    categoria: "Deportes",
    estado: "Usado - Buen estado",
    ubicacion: "Arequipa, Cayma",
    vendedor: "Luis Paredes",
    garantia: "Entrega presencial probada",
    etiqueta: "Oferta",
    imagen: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=700&q=80",
    descripcion: "Cuadro de aluminio ligero, 21 velocidades Shimano, frenos de disco mecánicos y suspensión delantera con bloqueo."
  },
  {
    id: 4,
    titulo: "Audífonos Inalámbricos Noise Cancelling",
    precio: 310.00,
    categoria: "Tecnología",
    estado: "Nuevo",
    ubicacion: "Lima, Miraflores",
    vendedor: "TechStore Perú",
    garantia: "12 meses con boleta",
    etiqueta: "Top Ventas",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    descripcion: "Cancelación activa de ruido híbrida, hasta 35 horas de batería continua, micrófono dual para llamadas y estuche rígido."
  },
  {
    id: 5,
    titulo: "Casaca Impermeable Urbana",
    precio: 165.00,
    categoria: "Moda",
    estado: "Nuevo",
    ubicacion: "Cusco, Wanchaq",
    vendedor: "Andes Wear",
    garantia: "Cambio de talla sin costo",
    etiqueta: "Recomendado",
    imagen: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=700&q=80",
    descripcion: "Tela cortaviento e impermeable con forro térmico interior, capucha desmontable y bolsillos sellados. Tallas S, M y L."
  },
  {
    id: 6,
    titulo: "Cafetera Espresso Automática",
    precio: 540.00,
    categoria: "Hogar",
    estado: "Como nuevo",
    ubicacion: "Lima, San Borja",
    vendedor: "Valeria Ríos",
    garantia: "3 meses de garantía",
    etiqueta: "Popular",
    imagen: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=700&q=80",
    descripcion: "Bomba de presión de 15 bares, espumador de leche integrado de acero inoxidable y bandeja antigoteo extraíble."
  }
];

let categoriaActual = "Todos";
let productoSeleccionado = null;

// Inicialización al cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  renderizarProductos(productos);
  configurarFiltros();
});

// FUNCIONALIDAD 3: Cambiar entre pestaña "Comprar" y "Vender"
function cambiarVista(vista) {
  const vistaComprar = document.getElementById("vista-comprar");
  const vistaVender = document.getElementById("vista-vender");
  const btnComprar = document.getElementById("btn-nav-comprar");
  const btnVender = document.getElementById("btn-nav-vender");

  if (vista === "comprar") {
    vistaComprar.classList.add("active");
    vistaVender.classList.remove("active");
    btnComprar.classList.add("active");
    btnVender.classList.remove("active");
  } else {
    vistaVender.classList.add("active");
    vistaComprar.classList.remove("active");
    btnVender.classList.add("active");
    btnComprar.classList.remove("active");
  }
}

// FUNCIONALIDAD 1: Renderizar la lista de recomendaciones
function renderizarProductos(lista) {
  const grid = document.getElementById("grid-recomendaciones");
  const contador = document.getElementById("contador-resultados");

  contador.textContent = `${lista.length} ${lista.length === 1 ? "producto" : "productos"}`;

  if (lista.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding:2rem; color:#374151;">No se encontraron productos con esos filtros.</p>`;
    return;
  }

  grid.innerHTML = lista
    .map(
      (prod) => `
      <article class="producto-card" onclick="abrirDetalle(${prod.id})">
        <div class="card-img-container">
          <img src="${prod.imagen}" alt="${prod.titulo}" />
          <span class="card-tag">${prod.etiqueta}</span>
        </div>
        <div class="card-body">
          <span class="card-cat">${prod.categoria}</span>
          <h4 class="card-title">${prod.titulo}</h4>
          <p class="card-meta">${prod.estado} • ${prod.ubicacion}</p>
          <div class="card-footer">
            <span class="card-price">S/ ${prod.precio.toFixed(2)}</span>
            <button class="btn-ver-detalle" type="button">Ver detalles</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

// Configurar botones de categoría
function configurarFiltros() {
  const botones = document.querySelectorAll(".filtro-btn");
  botones.forEach((btn) => {
    btn.addEventListener("click", () => {
      botones.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      categoriaActual = btn.dataset.cat;
      filtrarProductos();
    });
  });
}

// Filtrar por texto y categoría
function filtrarProductos() {
  const texto = document.getElementById("buscador").value.toLowerCase().trim();

  const filtrados = productos.filter((prod) => {
    const coincideCat = categoriaActual === "Todos" || prod.categoria === categoriaActual;
    const coincideTexto =
      prod.titulo.toLowerCase().includes(texto) ||
      prod.descripcion.toLowerCase().includes(texto) ||
      prod.ubicacion.toLowerCase().includes(texto);
    return coincideCat && coincideTexto;
  });

  renderizarProductos(filtrados);
}

// FUNCIONALIDAD 2: Abrir modal con el producto y sus características
function abrirDetalle(id) {
  const prod = productos.find((p) => p.id === id);
  if (!prod) return;

  productoSeleccionado = prod;

  document.getElementById("modal-img").src = prod.imagen;
  document.getElementById("modal-tag").textContent = prod.etiqueta;
  document.getElementById("modal-categoria").textContent = prod.categoria;
  document.getElementById("modal-titulo").textContent = prod.titulo;
  document.getElementById("modal-precio").textContent = `S/ ${prod.precio.toFixed(2)}`;
  document.getElementById("modal-descripcion").textContent = prod.descripcion;

  document.getElementById("spec-estado").textContent = prod.estado;
  document.getElementById("spec-ubicacion").textContent = prod.ubicacion;
  document.getElementById("spec-vendedor").textContent = prod.vendedor;
  document.getElementById("spec-garantia").textContent = prod.garantia;

  document.getElementById("modal-producto").classList.add("open");
}

function cerrarModal() {
  document.getElementById("modal-producto").classList.remove("open");
}

function cerrarModalExterno(event) {
  if (event.target.id === "modal-producto") {
    cerrarModal();
  }
}

// Publicar nuevo producto desde el menú "Vender"
function publicarProducto(event) {
  event.preventDefault();

  const nuevoProducto = {
    id: Date.now(),
    titulo: document.getElementById("titulo").value.trim(),
    precio: parseFloat(document.getElementById("precio").value),
    categoria: document.getElementById("categoria").value,
    estado: document.getElementById("estado").value,
    ubicacion: document.getElementById("ubicacion").value.trim(),
    vendedor: document.getElementById("vendedor").value.trim(),
    garantia: "Acordar entrega con el vendedor",
    etiqueta: "Nuevo ingreso",
    imagen:
      document.getElementById("imagen").value.trim() ||
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    descripcion: document.getElementById("descripcion").value.trim()
  };

  productos.unshift(nuevoProducto);
  document.getElementById("form-publicar").reset();

  // Volver a la vista Comprar y actualizar catálogo
  categoriaActual = "Todos";
  document.querySelectorAll(".filtro-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.cat === "Todos");
  });
  filtrarProductos();
  cambiarVista("comprar");
  mostrarToast(`¡"${nuevoProducto.titulo}" publicado en recomendaciones!`);
}

// Acciones dentro del modal de producto
function accionComprar() {
  if (!productoSeleccionado) return;
  cerrarModal();
  mostrarToast(`Solicitud de compra enviada por "${productoSeleccionado.titulo}".`);
}

function accionContactar() {
  if (!productoSeleccionado) return;
  mostrarToast(`Abriendo chat con ${productoSeleccionado.vendedor}...`);
}

// Notificación visual
function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}