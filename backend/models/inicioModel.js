const db = require('../config/db');

const Inicio = {

  totalUsuarios: (callback) => {

    db.query(
      'SELECT COUNT(*) AS total FROM usuarios',
      callback
    );

  }

};

module.exports = Inicio;