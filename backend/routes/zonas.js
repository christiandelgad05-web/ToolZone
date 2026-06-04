const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/zonasController');
const verificarToken = require('../middlewares/authMiddleware');

router.get('/', verificarToken, ctrl.getAll);
router.get('/rango/:rango', verificarToken, ctrl.porRango);
router.get('/:id', verificarToken, ctrl.getById);
router.post('/', verificarToken, ctrl.create);
router.put('/:id', verificarToken, ctrl.update);
router.delete('/:id', verificarToken, ctrl.remove);

module.exports = router;