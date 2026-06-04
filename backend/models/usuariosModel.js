const db = require('../config/db');

const Usuarios = {
  getAll: (callback) => {
    db.query(
      'SELECT id_usuario, nombre, email, telefono, direccion, fecha_registro FROM usuarios',
      callback
    );
  },

  getById: (id, callback) => {
    db.query(
      'SELECT id_usuario, nombre, email, telefono, direccion, fecha_registro FROM usuarios WHERE id_usuario = ?',
      [id],
      callback
    );
  },

  create: (data, callback) => {
    db.query(
      'INSERT INTO usuarios SET ?',
      data,
      callback
    );
  },

  update: (id, data, callback) => {
    db.query(
      'UPDATE usuarios SET ? WHERE id_usuario = ?',
      [data, id],
      callback
    );
  },

  delete: (id, callback) => {
    db.query(
      'DELETE FROM usuarios WHERE id_usuario = ?',
      [id],
      callback
    );
  }
};

module.exports = Usuarios;