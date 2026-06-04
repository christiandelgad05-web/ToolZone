const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/solicitudesController');
const verificarToken = require('../middlewares/authMiddleware');

router.get('/', verificarToken, ctrl.getAll);
router.get('/pendientes/lista', verificarToken, ctrl.pendientes);
router.get('/:id', verificarToken, ctrl.getById);

router.post('/', verificarToken, ctrl.create);

router.put('/:id/estado', verificarToken, ctrl.cambiarEstado);
router.put('/:id', verificarToken, ctrl.update);

router.delete('/:id', verificarToken, ctrl.remove);

module.exports = router;    