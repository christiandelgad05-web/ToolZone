const API_AUTH = '/api/auth';

function mostrarAlerta(mensaje, tipo = 'warning') {
  const alerta = document.getElementById('alerta');

  if (!alerta) {
    alert(mensaje);
    return;
  }

  alerta.innerHTML = `
    <div class="alert alert-${tipo}" role="alert">
      ${mensaje}
    </div>
  `;
}

// ===============================
// REGISTRO DE USUARIO
// ===============================

const btnRegistro = document.getElementById('btnRegistro');

if (btnRegistro) {
  btnRegistro.addEventListener('click', () => {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const password = document.getElementById('password').value.trim();
    const repetirPassword = document.getElementById('repetirPassword').value.trim();
    const cond = document.getElementById('cond').checked;

    if (!nombre || !email || !telefono || !password || !repetirPassword) {
      mostrarAlerta('Llena todos los campos.', 'warning');
      return;
    }

    if (password !== repetirPassword) {
      mostrarAlerta('Las contraseñas no coinciden.', 'warning');
      return;
    }

    if (!cond) {
      mostrarAlerta('Debes aceptar las condiciones.', 'warning');
      return;
    }

    fetch(`${API_AUTH}/registro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        nombre,
        email,
        telefono,
        password
      })
    })
      .then(res => res.json())
      .then(data => {
        if (
          data.error ||
          data.Error ||
          data.mensaje === 'Este email ya está registrado'
        ) {
          mostrarAlerta(data.error || data.Error || data.mensaje, 'danger');
          return;
        }

        mostrarAlerta(data.mensaje || 'Usuario registrado correctamente.', 'success');

        setTimeout(() => {
          window.location.href = 'login.html';
        }, 900);
      })
      .catch(error => {
        console.error(error);
        mostrarAlerta('Error al conectar con el servidor.', 'danger');
      });
  });
}

// ===============================
// LOGIN DE USUARIO
// ===============================

const btnLogin = document.getElementById('btnLogin');

if (btnLogin) {
  btnLogin.addEventListener('click', () => {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!email || !password) {
      mostrarAlerta('Escribe tu correo y contraseña.', 'warning');
      return;
    }

    fetch(`${API_AUTH}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password
      })
    })
      .then(res => res.json())
      .then(data => {
        if (!data.token) {
          mostrarAlerta(data.mensaje || 'Credenciales incorrectas.', 'danger');
          return;
        }

        // Guardar datos de sesión
        sessionStorage.setItem('token', data.token);
        sessionStorage.setItem('id_usuario', data.id_usuario);
        sessionStorage.setItem('nombre', data.nombre || 'Usuario');
        sessionStorage.setItem('email', data.email || email);

        window.location.href = 'bienvenido-toolzone.html';
      })
      .catch(error => {
        console.error(error);
        mostrarAlerta('Error al conectar con el servidor.', 'danger');
      });
  });
}