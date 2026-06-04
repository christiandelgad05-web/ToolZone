const API = '/api';
const token = sessionStorage.getItem('token');

const params = new URLSearchParams(window.location.search);
const idHerramienta = params.get('id');

function mostrarAlerta(mensaje, tipo = 'warning') {
  const alerta = document.getElementById('alerta');

  alerta.innerHTML = `
    <div class="alert alert-${tipo}">
      ${mensaje}
    </div>
  `;
}

// ===============================
// CARGAR HERRAMIENTA
// ===============================

function cargarHerramienta() {
  if (!idHerramienta) {
    mostrarAlerta('No se recibió el ID de la herramienta.', 'danger');
    return;
  }

  fetch(`${API}/herramientas/${idHerramienta}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  })
    .then(res => res.json())
    .then(data => {
      if (data.mensaje || data.error) {
        mostrarAlerta(data.mensaje || data.error, 'danger');
        return;
      }

      document.getElementById('nombre').value = data.nombre || '';
      document.getElementById('descripcion').value = data.descripcion || '';
      document.getElementById('tipo_publicacion').value = data.tipo_publicacion || 'renta';
      document.getElementById('precio').value = data.precio || 0;
      document.getElementById('estado_herramienta').value = data.estado_herramienta || 'disponible';

      const vistaImagen = document.getElementById('vistaImagenActual');

      if (vistaImagen) {
        if (data.imagen) {
          vistaImagen.innerHTML = `
            <img 
              src="${data.imagen}" 
              alt="${data.nombre}" 
              style="width:100%; max-height:180px; object-fit:cover; border-radius:12px;"
            >
          `;
        } else {
          vistaImagen.innerHTML = '<p class="small-muted">Sin imagen actual</p>';
        }
      }
    })
    .catch(error => {
      console.error(error);
      mostrarAlerta('Error al cargar la herramienta.', 'danger');
    });
}

// ===============================
// GUARDAR CAMBIOS CON IMAGEN
// ===============================

function guardarCambios() {
  const nombre = document.getElementById('nombre').value.trim();
  const descripcion = document.getElementById('descripcion').value.trim();
  const tipo_publicacion = document.getElementById('tipo_publicacion').value;
  const precio = Number(document.getElementById('precio').value || 0);
  const estado_herramienta = document.getElementById('estado_herramienta').value;
  const archivoImagen = document.getElementById('imagen')?.files[0];

  if (!nombre || !descripcion || !tipo_publicacion) {
    mostrarAlerta('Llena nombre, descripción y tipo.', 'warning');
    return;
  }

  const formData = new FormData();

  formData.append('nombre', nombre);
  formData.append('descripcion', descripcion);
  formData.append('tipo_publicacion', tipo_publicacion);
  formData.append('precio', precio);
  formData.append('estado_herramienta', estado_herramienta);

  if (archivoImagen) {
    formData.append('imagen', archivoImagen);
  }

  fetch(`${API}/herramientas/${idHerramienta}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`
    },
    body: formData
  })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje || data.error || 'Respuesta recibida');

      if (data.mensaje === 'Herramienta actualizada correctamente') {
        window.location.href = 'buscar-herramienta.html';
      }
    })
    .catch(error => {
      console.error(error);
      mostrarAlerta('Error al actualizar herramienta.', 'danger');
    });
}

// ===============================
// EVENTOS
// ===============================

document.getElementById('btnGuardarCambios').addEventListener('click', guardarCambios);

cargarHerramienta();