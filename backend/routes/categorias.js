const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/categoriasController');
const verificarToken = require('../middlewares/authMiddleware');

router.get('/', verificarToken, ctrl.getAll);
router.get('/:id', verificarToken, ctrl.getById);
router.post('/', verificarToken, ctrl.create);
router.put('/:id', verificarToken, ctrl.update);
router.delete('/:id', verificarToken, ctrl.remove);

// endpoint extra
router.get('/buscar/:nombre', verificarToken, ctrl.buscarPorNombre);

module.exports = router;