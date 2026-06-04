const Solicitudes = require('../models/solicitudesModel');

const getAll = (req, res) => {
  Solicitudes.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results);
  });
};

const getById = (req, res) => {
  Solicitudes.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Solicitud no encontrada'
      });
    }

    res.json(results[0]);
  });
};

const create = (req, res) => {
  const {
    id_herramienta,
    tipo_solicitud,
    fecha_inicio,
    fecha_fin,
    mensaje
  } = req.body;

  const id_usuario_solicita = req.usuario.id;

  if (!id_herramienta || !tipo_solicitud) {
    return res.status(400).json({
      mensaje: 'id_herramienta y tipo_solicitud son obligatorios'
    });
  }

  if (!['renta', 'compra', 'prestamo'].includes(tipo_solicitud)) {
    return res.status(400).json({
      mensaje: 'tipo_solicitud invalido'
    });
  }

  Solicitudes.create(
    {
      id_usuario_solicita,
      id_herramienta,
      tipo_solicitud,
      fecha_inicio,
      fecha_fin,
      mensaje
    },
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      res.status(201).json({
        mensaje: 'Solicitud creada correctamente',
        id: results.insertId
      });
    }
  );
};

const update = (req, res) => {
  Solicitudes.update(req.params.id, req.body, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Solicitud no encontrada'
      });
    }

    res.json({
      mensaje: 'Solicitud actualizada correctamente'
    });
  });
};

const cambiarEstado = (req, res) => {
  const { estado_solicitud } = req.body;
  const id_solicitud = req.params.id;
  const id_usuario_actual = req.usuario.id;

  const estadosPermitidos = [
    'pendiente',
    'aceptada',
    'rechazada',
    'en uso',
    'finalizada',
    'cancelada'
  ];

  if (!estado_solicitud) {
    return res.status(400).json({
      mensaje: 'El estado_solicitud es obligatorio'
    });
  }

  if (!estadosPermitidos.includes(estado_solicitud)) {
    return res.status(400).json({
      mensaje: 'Estado de solicitud no válido'
    });
  }

  Solicitudes.getSolicitudConDueno(id_solicitud, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Solicitud no encontrada'
      });
    }

    const solicitud = results[0];

    if (solicitud.id_dueno !== id_usuario_actual) {
      return res.status(403).json({
        mensaje: 'No tienes permiso para modificar esta solicitud'
      });
    }

    Solicitudes.cambiarEstado(id_solicitud, estado_solicitud, (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.affectedRows === 0) {
        return res.status(404).json({
          mensaje: 'Solicitud no encontrada'
        });
      }

      res.json({
        mensaje: `Solicitud ${estado_solicitud} correctamente`
      });
    });
  });
};

const remove = (req, res) => {
  Solicitudes.delete(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Solicitud no encontrada'
      });
    }

    res.json({
      mensaje: 'Solicitud eliminada correctamente'
    });
  });
};

const pendientes = (req, res) => {
  Solicitudes.pendientes((err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.json(results);
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  cambiarEstado,
  remove,
  pendientes
};