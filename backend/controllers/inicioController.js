const Inicio = require('../models/inicioModel');

const inicio = (req, res) => {

  Inicio.totalUsuarios((err, results) => {

    if (err) {

      return res.status(500).json({
        error: err.message
      });

    }

    res.json({

      mensaje: 'Bienvenido al sistema ToolZone',

      fecha: new Date().toISOString(),

      modulos: [
        'Usuarios',
        'Herramientas',
        'Categorias',
        'Solicitudes',
        'Zonas'
      ],

      total_usuarios: results[0].total

    });

  });

};

module.exports = {
  inicio
};