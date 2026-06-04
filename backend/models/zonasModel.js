const db = require('../config/db');

const Zonas = {
  getAll: (callback) => {
    db.query('SELECT * FROM zonas', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM zonas WHERE id_zona = ?', [id], callback);
  },

  create: (data, callback) => {
    db.query('INSERT INTO zonas SET ?', data, callback);
  },

  update: (id, data, callback) => {
    db.query('UPDATE zonas SET ? WHERE id_zona = ?', [data, id], callback);
  },

  delete: (id, callback) => {
    db.query('DELETE FROM zonas WHERE id_zona = ?', [id], callback);
  },

  porRango: (rango, callback) => {
    db.query('SELECT * FROM zonas WHERE rango_km <= ?', [rango], callback);
  }
};

module.exports = Zonas;