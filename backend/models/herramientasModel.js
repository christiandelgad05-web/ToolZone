const db = require('../config/db');

const Herramientas = {
  getAll: (callback) => {
    db.query(
      `SELECT 
        h.*,
        u.nombre AS nombre_dueno,
        u.email AS email_dueno
      FROM herramientas h
      LEFT JOIN usuarios u
        ON h.id_usuario = u.id_usuario
      ORDER BY h.id_herramienta DESC`,
      callback
    );
  },

  getById: (id, callback) => {
    db.query(
      'SELECT * FROM herramientas WHERE id_herramienta = ?',
      [id],
      callback
    );
  },

  create: (data, callback) => {
    db.query(
      'INSERT INTO herramientas SET ?',
      data,
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      'UPDATE herramientas SET ? WHERE id_herramienta = ?',
      [data, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      'DELETE FROM solicitudes WHERE id_herramienta = ?',
      [id],
      (err) => {
        if (err) return callback(err);

        db.query(
          'DELETE FROM herramientas WHERE id_herramienta = ?',
          [id],
          callback
        );
      }
    );
  },

  buscarPorTipo: (tipo, callback) => {
    db.query(
      `SELECT 
        h.*,
        u.nombre AS nombre_dueno,
        u.email AS email_dueno
      FROM herramientas h
      LEFT JOIN usuarios u
        ON h.id_usuario = u.id_usuario
      WHERE h.tipo_publicacion = ?
      ORDER BY h.id_herramienta DESC`,
      [tipo],
      callback
    );
  }
};

module.exports = Herramientas;