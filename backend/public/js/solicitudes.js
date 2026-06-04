const API_SOL = '/api';
const tokenSol = sessionStorage.getItem('token');

function cargarSolicitudes() {
  const contenedor = document.getElementById('listaSolicitudes');

  if (!contenedor) return;

  contenedor.innerHTML = '<p class="small-muted">Cargando actividad...</p>';

  fetch(`${API_SOL}/solicitudes`, {
    headers: {
      'Authorization': `Bearer ${tokenSol}`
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

      if (!Array.isArray(data) || data.length === 0) {
        contenedor.innerHTML = '<p class="small-muted">No tienes actividad registrada.</p>';
        return;
      }

      contenedor.innerHTML = '';

      data.forEach(solicitud => {
        const id = solicitud.id_solicitud;
        const herramienta = solicitud.nombre_herramienta || `Herramienta #${solicitud.id_herramienta}`;
        const solicitante = solicitud.nombre_solicitante || 'Usuario';
        const dueno = solicitud.nombre_dueno || 'Dueño';
        const tipo = solicitud.tipo_solicitud || '';
        const estado = solicitud.estado_solicitud || 'pendiente';
        const precio = solicitud.precio || 0;
        const mensaje = solicitud.mensaje || 'Sin mensaje';

        contenedor.innerHTML += `
          <div class="tool-card">
            <h6 class="fw-bold mb-2">Solicitud #${id}</h6>

            <p class="mb-1">
              <b>Herramienta:</b> ${herramienta}
            </p>

            <p class="mb-1">
              <b>Solicitante:</b> ${solicitante}
            </p>

            <p class="mb-1">
              <b>Dueño:</b> ${dueno}
            </p>

            <p class="mb-1">
              <b>Tipo:</b> ${tipo}
            </p>

            <p class="mb-1">
              <b>Precio:</b> $${precio}
            </p>

            <p class="mb-2">
              <b>Mensaje:</b> ${mensaje}
            </p>

            <span class="badge text-bg-warning mb-2">
              ${estado}
            </span>

            <div class="d-grid gap-2 mt-2">
              <button 
                class="btn btn-sm btn-success"
                onclick="cambiarEstadoSolicitud(${id}, 'aceptada')">
                Aceptar
              </button>

              <button 
                class="btn btn-sm btn-danger"
                onclick="cambiarEstadoSolicitud(${id}, 'rechazada')">
                Rechazar
              </button>

              <button 
                class="btn btn-sm btn-primary"
                onclick="cambiarEstadoSolicitud(${id}, 'en uso')">
                En uso
              </button>

              <button 
                class="btn btn-sm btn-dark"
                onclick="cambiarEstadoSolicitud(${id}, 'finalizada')">
                Finalizar
              </button>

              <button 
                class="btn btn-sm btn-secondary"
                onclick="cambiarEstadoSolicitud(${id}, 'cancelada')">
                Cancelar
              </button>
            </div>
          </div>
        `;
      });
    })
    .catch(error => {
      console.error(error);
      contenedor.innerHTML = '<div class="alert alert-danger">Error al cargar actividad.</div>';
    });
}

function cambiarEstadoSolicitud(id_solicitud, estado_solicitud) {
  if (!confirm(`¿Seguro que quieres cambiar la solicitud a "${estado_solicitud}"?`)) {
    return;
  }

  fetch(`${API_SOL}/solicitudes/${id_solicitud}/estado`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${tokenSol}`
    },
    body: JSON.stringify({
      estado_solicitud
    })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.mensaje || data.error || 'Respuesta recibida');
      cargarSolicitudes();
    })
    .catch(error => {
      console.error(error);
      alert('Error al cambiar el estado de la solicitud.');
    });
}

cargarSolicitudes();