const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/herramientasController');
const verificarToken = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', verificarToken, ctrl.getAll);
router.get('/tipo/:tipo', verificarToken, ctrl.buscarPorTipo);
router.get('/:id', verificarToken, ctrl.getById);

router.post('/', verificarToken, upload.single('imagen'), ctrl.create);
router.put('/:id', verificarToken, upload.single('imagen'), ctrl.update);
router.delete('/:id', verificarToken, ctrl.remove);

module.exports = router;