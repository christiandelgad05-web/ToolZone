const Categorias = require('../models/categoriasModel');

const getAll = (req, res) => {
  Categorias.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getById = (req, res) => {
  Categorias.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ mensaje: 'Categoria no encontrada' });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { nombre_categoria, descripcion } = req.body;

  if (!nombre_categoria) {
    return res.status(400).json({ mensaje: 'El nombre de la categoria es obligatorio' });
  }

  Categorias.create({ nombre_categoria, descripcion }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Categoria creada correctamente', id: results.insertId });
  });
};

const update = (req, res) => {
  Categorias.update(req.params.id, req.body, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: 'Categoria actualizada correctamente' });
  });
};

const remove = (req, res) => {
  Categorias.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mensaje: 'Categoria eliminada correctamente' });
  });
};

const buscarPorNombre = (req, res) => {
  Categorias.buscarPorNombre(req.params.nombre, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = {getAll, getById, create, update, remove, buscarPorNombre};