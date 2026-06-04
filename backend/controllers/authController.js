const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Auth = require('../models/authModel');
require('dotenv').config();

const registro = (req, res) => {
  const { nombre, email, telefono, password } = req.body;

  if (!nombre || !email || !telefono || !password) {
    return res.status(400).json({
      mensaje: 'Nombre, email, telefono y password son requeridos'
    });
  }

  Auth.findByEmail(email, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length > 0) {
      return res.status(400).json({
        mensaje: 'Este email ya está registrado'
      });
    }

    const passwordEncriptada = bcrypt.hashSync(password, 10);

    Auth.createUser(
      {
        nombre,
        email,
        telefono,
        password: passwordEncriptada
      },
      (err, results) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
          mensaje: 'Usuario registrado correctamente',
          id: results.insertId
        });
      }
    );
  });
};

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      mensaje: 'Email y password son requeridos'
    });
  }

  Auth.findByEmail(email, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.status(401).json({
        mensaje: 'Credenciales incorrectas'
      });
    }

    const usuario = results[0];

    const passwordCorrecta = bcrypt.compareSync(password, usuario.password);

    if (!passwordCorrecta) {
      return res.status(401).json({
        mensaje: 'Credenciales incorrectas'
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id_usuario,
        email: usuario.email,
        nombre: usuario.nombre
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES
      }
    );

    res.json({
  mensaje: 'Login exitoso',
  token,
  id_usuario: usuario.id_usuario,
  nombre: usuario.nombre,
  email: usuario.email
});
  });
};

module.exports = {
  registro,
  login
};

// CODIGOS DE STATUS HTTP
// Exito: 2xx
// --200 OK: La solicitud se ha procesado correctamente.
// --201 Created: La solicitud se ha procesado correctamente y se ha creado un nuevo recurso.
// Informativos: 1xx
// -100 continue: El servidor ha recibido la solicitud y el cliente puede continuar
// Redirecciones: 3xx
// --301: moved permanently: El recurso solicitado se ha movido permanentemente a una nueva URL. El cliente debe usar la nueva URL para futuras solicitudes.
// --304 Not Modified: El recurso solicitado no ha sido modificado desde la última vez que se solicitó. El cliente puede usar la versión en caché del recurso.
// Errores del cliente: 4xx
// --404 Not Found: El recurso solicitado no se ha encontrado.
// --403 Forbidden: El cliente no tiene permiso para acceder al recurso solicitado.
// --400 Bad Request: La solicitud no se ha podido procesar debido a un error del cliente, como datos inválidos o falta de información requerida.
// --401 Unauthorized: El cliente no ha proporcionado credenciales de autenticación válidas para acceder al recurso solicitado.
// Errores del servidor: 5xx
// --500 Internal Server Error: Error interno del servidor.
// --502 Bad Gateway: El servidor recibió una respuesta no válida de un servidor ascendente.
// --503 Service Unavailable: El servidor no está disponible para manejar la solicitud, generalmente debido a mantenimiento o sobrecarga.
// --504 Gateway Timeout: El servidor no recibió una respuesta a tiempo de un servidor ascendente.
