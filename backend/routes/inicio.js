const express = require('express');
const router = express.Router();

const ctrl = require('../controllers/inicioController');

router.get('/', ctrl.inicio);

module.exports = router;