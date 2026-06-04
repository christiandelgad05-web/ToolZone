const db = require('../config/db');

const Solicitudes = {
  getAll: (callback) => {
  db.query(
    `SELECT 
      s.id_solicitud,
      s.id_usuario_solicita,
      s.id_herramienta,
      s.tipo_solicitud,
      s.estado_solicitud,
      s.fecha_inicio,
      s.fecha_fin,
      s.mensaje,

      h.nombre AS nombre_herramienta,
      h.precio,
      h.tipo_publicacion,
      h.id_usuario AS id_dueno,

      u_solicita.nombre AS nombre_solicitante,
      u_solicita.email AS email_solicitante,

      u_dueno.nombre AS nombre_dueno,
      u_dueno.email AS email_dueno

    FROM solicitudes s
    INNER JOIN herramientas h 
      ON s.id_herramienta = h.id_herramienta
    INNER JOIN usuarios u_solicita
      ON s.id_usuario_solicita = u_solicita.id_usuario
    INNER JOIN usuarios u_dueno
      ON h.id_usuario = u_dueno.id_usuario
    ORDER BY s.id_solicitud DESC`,
    callback
  );
},

  getById: (id, callback) => {
    db.query(
      'SELECT * FROM solicitudes WHERE id_solicitud = ?',
      [id],
      callback
    );
  },

  create: (data, callback) => {
    db.query(
      'INSERT INTO solicitudes SET ?',
      data,
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      'UPDATE solicitudes SET ? WHERE id_solicitud = ?',
      [data, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      'DELETE FROM solicitudes WHERE id_solicitud = ?',
      [id],
      callback
    );
  },

  pendientes: (callback) => {
    db.query(
      "SELECT * FROM solicitudes WHERE estado_solicitud = 'pendiente'",
      callback
    );
  },

  getSolicitudConDueno: (id_solicitud, callback) => {
    db.query(
      `SELECT 
        s.*,
        h.id_usuario AS id_dueno,
        h.nombre AS nombre_herramienta
      FROM solicitudes s
      INNER JOIN herramientas h 
        ON s.id_herramienta = h.id_herramienta
      WHERE s.id_solicitud = ?`,
      [id_solicitud],
      callback
    );
  },

  cambiarEstado: (id_solicitud, estado_solicitud, callback) => {
    db.query(
      'UPDATE solicitudes SET estado_solicitud = ? WHERE id_solicitud = ?',
      [estado_solicitud, id_solicitud],
      callback
    );
  }
};

module.exports = Solicitudes;