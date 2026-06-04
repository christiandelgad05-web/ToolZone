const Usuarios = require('../models/usuariosModel');

const getAll = (req, res) => {
  Usuarios.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getById = (req, res) => {
  Usuarios.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.length === 0) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    res.json(results[0]);
  });
};

const create = (req, res) => {
  const {
    nombre,
    email,
    telefono,
    password,
    direccion
  } = req.body;

  if (!nombre || !email || !password) {
    return res.status(400).json({
      mensaje: 'Nombre, email y password son obligatorios'
    });
  }

  const data = {
    nombre,
    email,
    telefono,
    password,
    direccion
  };

  Usuarios.create(data, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    res.status(201).json({
      mensaje: 'Usuario creado correctamente',
      id: results.insertId
    });
  });
};

const update = (req, res) => {
  Usuarios.update(req.params.id, req.body, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    res.json({
      mensaje: 'Usuario actualizado correctamente'
    });
  });
};

const remove = (req, res) => {
  Usuarios.delete(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });

    if (results.affectedRows === 0) {
      return res.status(404).json({
        mensaje: 'Usuario no encontrado'
      });
    }

    res.json({
      mensaje: 'Usuario eliminado correctamente'
    });
  });
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};