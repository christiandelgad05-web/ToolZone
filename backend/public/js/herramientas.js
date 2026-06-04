const API = '/api';

function getToken() {
  return sessionStorage.getItem('token');
}

function getUsuarioActual() {
  return Number(sessionStorage.getItem('id_usuario'));
}

function headersAuth() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  };
}

// ===============================
// CARGAR HERRAMIENTAS
// ===============================

function cargarHerramientas() {
  const contenedor = document.getElementById('listaHerramientas');

  if (!contenedor) return;

  contenedor.innerHTML = '<p class="small-muted">Cargando herramientas...</p>';

  fetch(`${API}/herramientas`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  })
    .then(res => {
      if (res.status === 401) {
        sessionStorage.clear();
        window.location.href = 'login.html';
        return null;
      }

      return res.json();
    })
    .then(data => {
      if (!data) return;
      pintarHerramientas(data);
    })
    .catch(error => {
      console.error(error);
      contenedor.innerHTML = '<div class="alert alert-danger">Error al cargar herramientas.</div>';
    });
}

// ===============================
// MOSTRAR HERRAMIENTAS
// ===============================

function pintarHerramientas(lista) {
  const contenedor = document.getElementById('listaHerramientas');

  if (!contenedor) return;

  if (!Array.isArray(lista) || lista.length === 0) {
    contenedor.innerHTML = '<p class="small-muted">No hay herramientas registradas.</p>';
    return;
  }

  const idUsuarioActual = getUsuarioActual();

  contenedor.innerHTML = '';

  lista.forEach(herramienta => {
    const id = herramienta.id_herramienta || herramienta.id || '';
    const nombre = herramienta.nombre || 'Herramienta';
    const descripcion = herramienta.descripcion || '';
    const tipo = herramienta.tipo_publicacion || '';
    const precio = herramienta.precio || 0;
    const dueno = herramienta.nombre_dueno || 'Sin dueño';
    const idDueno = Number(herramienta.id_usuario);
    const imagen = herramienta.imagen || '';

    const esDueno = idUsuarioActual === idDueno;

    let botonesDueno = '';

    if (esDueno) {
      botonesDueno = `
        <a 
          class="btn btn-sm btn-outline-primary w-100 mt-2"
          href="editar-herramienta.html?id=${id}">
          Editar
        </a>

        <button 
          class="btn btn-sm btn-outline-danger w-100 mt-2"
          onclick="eliminarHerramienta(${id})">
          Eliminar
        </button>
      `;
    }

    contenedor.innerHTML += `
      <div class="tool-card">
        <div class="d-flex gap-2">
          <div class="image-box" style="width:90px; min-height:75px; overflow:hidden">
            ${
              imagen
                ? `<img src="${imagen}" alt="${nombre}" style="width:100%; height:100%; object-fit:cover;">`
                : 'IMG'
            }
          </div>

          <div class="flex-grow-1">
            <b>${nombre}</b><br>
            <span class="small-muted">${descripcion}</span><br>
            <span class="badge text-bg-success">${tipo}</span>
            <span class="small-muted">$${precio}</span><br>
            <span class="small-muted">Publicado por: ${dueno}</span>
          </div>
        </div>

        <button 
          class="btn btn-sm btn-outline-success w-100 mt-2"
          onclick="crearSolicitud(${id}, '${tipo}')">
          Comprar / Rentar / Pedir
        </button>

        ${botonesDueno}
      </div>
    `;
  });
}

// ===============================
// FILTRAR POR TIPO
// ===============================

function filtrarTipo(tipo) {
  const contenedor = document.getElementById('listaHerramientas');

  if (!contenedor) return;

  contenedor.innerHTML = '<p class="small-muted">Filtrando...</p>';

  fetch(`${API}/herramientas/tipo/${tipo}`, {
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  })
    .then(res => res.json())
    .then(data => {
      pintarHerramientas(data);
    })
    .catch(error => {
      console.error(error);
      contenedor.innerHTML = '<div class="alert alert-danger">Error al filtrar.</div>';
    });
}

// ===============================
// AGREGAR HERRAMIENTA CON IMAGEN
// ===============================

function agregarHerramienta() {
  const nombre = document.getElementById('nombre').value.trim();
  const descripcion = document.getElementById('descripcion').value.trim();
  const tipo_publicacion = document.getElementById('tipo_publicacion').value;
  const precio = Number(document.getElementById('precio').value || 0);
  const id_categoria = Number(document.getElementById('id_categoria')?.value || 1);
  const archivoImagen = document.getElementById('imagen')?.files[0];

  if (!nombre || !descripcion || !tipo_publicacion) {
    alert('Llena los campos obligatorios.');
    return;
  }

  const formData = new FormData();

  formData.append('nombre', nombre);
  formData.append('descripcion', descripcion);
  formData.append('tipo_publicacion', tipo_publicacion);
  formData.append('precio', precio);
  formData.append('estado_herramienta', 'disponible');
  formData.append('id_categoria', id_categoria);

  if (archivoImagen) {
    formData.append('imagen', archivoImagen);
  }

  fetch(`${API}/herramientas`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${getToken()}`
    },
    body: formData
  })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje || data.error || 'Respuesta recibida');

      if (data.mensaje === 'Herramienta creada correctamente') {
        window.location.href = 'buscar-herramienta.html';
      }
    })
    .catch(error => {
      console.error(error);
      alert('Error al guardar herramienta.');
    });
}

// ===============================
// CREAR SOLICITUD
// ===============================

function crearSolicitud(id_herramienta, tipo) {
  const tipo_solicitud = tipo === 'venta' ? 'compra' : tipo;

  fetch(`${API}/solicitudes`, {
    method: 'POST',
    headers: headersAuth(),
    body: JSON.stringify({
      id_herramienta,
      tipo_solicitud,
      mensaje: 'Solicitud creada desde frontend'
    })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje || data.error || 'Respuesta recibida');
    })
    .catch(error => {
      console.error(error);
      alert('Error al crear solicitud.');
    });
}

// ===============================
// ELIMINAR HERRAMIENTA
// ===============================

function eliminarHerramienta(id_herramienta) {
  if (!confirm('¿Seguro que quieres eliminar esta herramienta?')) {
    return;
  }

  fetch(`${API}/herramientas/${id_herramienta}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${getToken()}`
    }
  })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje || data.error || 'Respuesta recibida');

      if (data.mensaje === 'Herramienta eliminada correctamente') {
        cargarHerramientas();
      }
    })
    .catch(error => {
      console.error(error);
      alert('Error al eliminar herramienta.');
    });
}

// ===============================
// EVENTOS
// ===============================

const btnAgregar = document.getElementById('btnAgregarHerramienta');

if (btnAgregar) {
  btnAgregar.addEventListener('click', agregarHerramienta);
}

if (document.getElementById('listaHerramientas')) {
  cargarHerramientas();

  const buscarTexto = document.getElementById('buscarTexto');

  if (buscarTexto) {
    buscarTexto.addEventListener('input', () => {
      const texto = buscarTexto.value.toLowerCase();

      document.querySelectorAll('.tool-card').forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(texto)
          ? 'block'
          : 'none';
      });
    });
  }
}