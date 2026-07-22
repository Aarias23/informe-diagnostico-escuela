// Lista de espacios evaluados
const espacios = [
  {
    tipo: "aulas",
    carpeta: "educacion_inicial_b",
    nombre: "Educación Inicial B",
    descripcionCorta: "Área de educación inicial, bloque B",
    imagen: "assets/espacios/aulas/educacion_inicial_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "primero_a",
    nombre: "Aula Primero A",
    descripcionCorta: "Ubicada en el primer nivel, bloque A",
    imagen: "assets/espacios/aulas/primero_a/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "primero_b",
    nombre: "Aula Primero B",
    descripcionCorta: "Ubicada en el primer nivel, bloque B",
    imagen: "assets/espacios/aulas/primero_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "segundo_a",
    nombre: "Aula Segundo A",
    descripcionCorta: "Ubicada en el segundo nivel, bloque A",
    imagen: "assets/espacios/aulas/segundo_a/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "segundo_b",
    nombre: "Aula Segundo B",
    descripcionCorta: "Ubicada en el segundo nivel, bloque B",
    imagen: "assets/espacios/aulas/segundo_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "tercero_b",
    nombre: "Aula Tercero B",
    descripcionCorta: "Ubicada en el tercer nivel, bloque B",
    imagen: "assets/espacios/aulas/tercero_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "cuarto_a",
    nombre: "Aula Cuarto A",
    descripcionCorta: "Ubicada en el tercer piso, bloque A",
    imagen: "assets/espacios/aulas/cuarto_a/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "cuarto_b",
    nombre: "Aula Cuarto B",
    descripcionCorta: "Ubicada en el tercer piso, bloque B",
    imagen: "assets/espacios/aulas/cuarto_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "quinto_a",
    nombre: "Aula Quinto A",
    descripcionCorta: "Presenta desgaste severo en paredes",
    imagen: "assets/espacios/aulas/quinto_a/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "quinto_b",
    nombre: "Aula Quinto B",
    descripcionCorta: "Presenta desgaste severo en paredes",
    imagen: "assets/espacios/aulas/quinto_b/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "sexto_a",
    nombre: "Aula Sexto A",
    descripcionCorta: "Ubicada en el segundo piso",
    imagen: "assets/espacios/aulas/sexto_a/imagen_01.jpg",
  },
  {
    tipo: "aulas",
    carpeta: "sexto_b",
    nombre: "Aula Sexto B",
    descripcionCorta: "Ubicada en el segundo piso del primer edificio",
    imagen: "assets/espacios/aulas/sexto_b/imagen_01.jpg",
  },
  {
    tipo: "pasillos",
    carpeta: "pasillos",
    nombre: "Pasillos de los edificios",
    descripcionCorta: "Presentan deterioro severo en la pintura",
    imagen: "assets/espacios/pasillos/imagen_01.jpg",
  },
  {
    tipo: "edificio",
    carpeta: "edificio",
    nombre: "Edificación Escolar",
    descripcionCorta: "Espacios del edificio",
    imagen: "assets/espacios/edificio/imagen_01.jpg",
  },
  {
    tipo: "patio",
    carpeta: "patio",
    nombre: "Patio escolar",
    descripcionCorta: "Área exterior de recreación",
    imagen: "assets/espacios/patio/imagen_01.jpg",
  },
  {
    tipo: "banos",
    carpeta: "banos",
    nombre: "Baños escolares",
    descripcionCorta: "Área interior de servicios sanitarios",
    imagen: "assets/espacios/banos/imagen_01.jpg",
  },
];

// Generar tarjetas al cargar la página
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("cards-container");
  container.innerHTML = espacios
    .map(
      (e) => `
    <div class="col-md-4">
      <div class="card h-100 shadow-sm">
        <img src="${e.imagen}" class="card-img-top" alt="${e.nombre}">
        <div class="card-body">
          <h5 class="card-title">${e.nombre}</h5>
          <p class="card-text">${e.descripcionCorta}</p>
          <button class="btn btn-primary" onclick="verDetalles('${e.tipo}','${e.carpeta}')">
            Ver detalles
          </button>
        </div>
      </div>
    </div>
  `,
    )
    .join("");
});

// Función para abrir modal con detalles
function verDetalles(tipo, carpeta) {
  let ruta;

  if (tipo === "aulas") {
    ruta = `assets/espacios/aulas/${carpeta}/datos.json`;
  } else {
    ruta = `assets/espacios/${carpeta}/datos.json`;
  }

  fetch(ruta)
    .then((res) => res.json())
    .then((data) => {
      const imagenesHtml = data.imagenes
        .map((img, i) => {
          // Caso 1: string simple
          if (typeof img === "string") {
            const basePath =
              tipo === "aulas"
                ? `assets/espacios/aulas/${carpeta}/${img}`
                : `assets/espacios/${carpeta}/${img}`;
            return `
              <div class="col-md-4">
                <img src="${basePath}" 
                     class="img-fluid rounded shadow-sm" 
                     alt="Imagen ${i + 1}">
              </div>
            `;
          }

          // Caso 2: objeto {src, descripcion}
          const basePath =
            tipo === "aulas"
              ? `assets/espacios/aulas/${carpeta}/${img.src}`
              : `assets/espacios/${carpeta}/${img.src}`;
          return `
            <div class="col-md-4">
              <img src="${basePath}" 
                   class="img-fluid rounded shadow-sm" 
                   alt="Imagen ${i + 1}">
              ${img.descripcion ? `<p class="mt-2 text-muted">${img.descripcion}</p>` : ""}
            </div>
          `;
        })
        .join("");

      const modalHtml = `
        <div class="modal fade" id="detalleModal" tabindex="-1">
          <div class="modal-dialog modal-lg modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header flex-column align-items-start">
                <h5 class="modal-title mb-1">${data.curso} – ${data.ciclo}</h5>
                <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="modal"></button>
              </div>
              <div class="modal-body">
                <p><strong>Ubicación:</strong> ${data.ubicacion}</p>
                <p>${data.descripcion}</p>
                <h6>Necesidades de intervención:</h6>
                <ul>
                  ${data.necesidades.map((n) => `<li>${n}</li>`).join("")}
                </ul>
                <p><strong>Prioridad:</strong> ${data.prioridad}</p>
                <p><strong>Fecha de Evaluación:</strong> ${data.fechaEvaluacion}</p>
                <div class="row g-3">
                  ${imagenesHtml}
                </div>
              </div>
              <div class="modal-footer">
                <button class="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      `;

      document.body.insertAdjacentHTML("beforeend", modalHtml);
      const modal = new bootstrap.Modal(
        document.getElementById("detalleModal"),
      );
      modal.show();

      document
        .getElementById("detalleModal")
        .addEventListener("hidden.bs.modal", () => {
          document.getElementById("detalleModal").remove();
        });
    })
    .catch((err) => console.error("Error cargando detalles:", err));
}
