const Herramientas = require('../models/herramientasModel');

const getAll = (req, res) => {
  Herramientas.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getById = (req, res) => {
  Herramientas.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Herramienta no encontrada'
      });
    }

    res.json(results[0]);
  });
};

const create = (req, res) => {
  const {
    nombre,
    descripcion,
    tipo_publicacion,
    precio,
    estado_herramienta,
    id_categoria
  } = req.body;

  const id_usuario = req.usuario.id;
  const imagen = req.file ? `uploads/${req.file.filename}` : '';

  if (!nombre || !descripcion || !tipo_publicacion) {
    return res.status(400).json({
      mensaje: 'Nombre, descripción y tipo de publicación son obligatorios'
    });
  }

  if (!['renta', 'venta', 'prestamo'].includes(tipo_publicacion)) {
    return res.status(400).json({
      mensaje: 'El tipo_publicacion debe ser renta, venta o prestamo'
    });
  }

  const data = {
    nombre,
    descripcion,
    tipo_publicacion,
    precio: precio || 0,
    imagen,
    estado_herramienta: estado_herramienta || 'disponible',
    id_usuario,
    id_categoria: id_categoria || 1
  };

  Herramientas.create(data, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      mensaje: 'Herramienta creada correctamente',
      id: results.insertId
    });
  });
};

const update = (req, res) => {
  const id_herramienta = req.params.id;
  const id_usuario_actual = Number(req.usuario.id);

  Herramientas.getById(id_herramienta, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Herramienta no encontrada'
      });
    }

    const herramienta = results[0];
    const id_dueno = Number(herramienta.id_usuario);

    if (id_dueno !== id_usuario_actual) {
      return res.status(403).json({
        mensaje: 'No tienes permiso para editar esta herramienta'
      });
    }

    const {
      nombre,
      descripcion,
      tipo_publicacion,
      precio,
      estado_herramienta
    } = req.body;

    const imagen = req.file
      ? `uploads/${req.file.filename}`
      : herramienta.imagen || '';

    if (!nombre || !descripcion || !tipo_publicacion) {
      return res.status(400).json({
        mensaje: 'Nombre, descripción y tipo de publicación son obligatorios'
      });
    }

    if (!['renta', 'venta', 'prestamo'].includes(tipo_publicacion)) {
      return res.status(400).json({
        mensaje: 'El tipo_publicacion debe ser renta, venta o prestamo'
      });
    }

    const data = {
      nombre,
      descripcion,
      tipo_publicacion,
      precio: precio || 0,
      imagen,
      estado_herramienta: estado_herramienta || 'disponible',
      id_categoria: herramienta.id_categoria || 1
    };

    Herramientas.update(id_herramienta, data, (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.affectedRows === 0) {
        return res.status(404).json({
          mensaje: 'Herramienta no encontrada'
        });
      }

      res.json({
        mensaje: 'Herramienta actualizada correctamente'
      });
    });
  });
};

const remove = (req, res) => {
  const id_herramienta = req.params.id;
  const id_usuario_actual = Number(req.usuario.id);

  Herramientas.getById(id_herramienta, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Herramienta no encontrada'
      });
    }

    const herramienta = results[0];
    const id_dueno = Number(herramienta.id_usuario);

    if (id_dueno !== id_usuario_actual) {
      return res.status(403).json({
        mensaje: 'No tienes permiso para eliminar esta herramienta'
      });
    }

    Herramientas.delete(id_herramienta, (err, results) => {
      if (err) return res.status(500).json({ error: err.message });

      if (results.affectedRows === 0) {
        return res.status(404).json({
          mensaje: 'Herramienta no encontrada'
        });
      }

      res.json({
        mensaje: 'Herramienta eliminada correctamente'
      });
    });
  });
};

const buscarPorTipo = (req, res) => {
  const { tipo } = req.params;

  if (!['renta', 'venta', 'prestamo'].includes(tipo)) {
    return res.status(400).json({
      mensaje: 'Tipo invalido. Usa renta, venta o prestamo'
    });
  }

  Herramientas.buscarPorTipo(tipo, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  buscarPorTipo
};