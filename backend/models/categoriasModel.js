const db = require('../config/db');

const Categorias = {
  getAll: (callback) => {
    db.query('SELECT * FROM categorias', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM categorias WHERE id_categoria = ?', [id], callback);
  },

  create: (data, callback) => {
    db.query('INSERT INTO categorias SET ?', data, callback);
  },

  update: (id, data, callback) => {
    db.query('UPDATE categorias SET ? WHERE id_categoria = ?', [data, id], callback);
  },

  delete: (id, callback) => {
    db.query('DELETE FROM categorias WHERE id_categoria = ?', [id], callback);
  },

  buscarPorNombre: (nombre, callback) => {
    db.query('SELECT * FROM categorias WHERE nombre_categoria LIKE ?', [`%${nombre}%`], callback);
  }
};

module.exports = Categorias;