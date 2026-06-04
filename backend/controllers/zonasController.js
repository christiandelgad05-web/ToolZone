const Zonas = require('../models/zonasModel');

const getAll = (req, res) => {
  Zonas.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

const getById = (req, res) => {
  Zonas.getById(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { nombre_zona, ciudad, estado, rango_km } = req.body;

  if (!nombre_zona || !ciudad || !estado || !rango_km) {
    return res.status(400).json({ mensaje: 'Todos los campos son obligatorios' });
  }

  if (rango_km <= 0) {
    return res.status(400).json({ mensaje: 'El rango_km debe ser mayor a 0' });
  }

  Zonas.create({ nombre_zona, ciudad, estado, rango_km }, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ mensaje: 'Zona creada correctamente', id: results.insertId });
  });
};

const update = (req, res) => {
  Zonas.update(req.params.id, req.body, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.json({ mensaje: 'Zona actualizada correctamente' });
  });
};

const remove = (req, res) => {
  Zonas.delete(req.params.id, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.affectedRows === 0) return res.status(404).json({ mensaje: 'Zona no encontrada' });
    res.json({ mensaje: 'Zona eliminada correctamente' });
  });
};

const porRango = (req, res) => {
  const rango = req.params.rango;

  if (rango <= 0) {
    return res.status(400).json({ mensaje: 'El rango debe ser mayor a 0' });
  }

  Zonas.porRango(rango, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
};

module.exports = {getAll,getById,create,update,remove,porRango};