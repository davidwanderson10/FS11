const express = require('express');
const router = express.Router();

const loginController = require('../controllers/login');

// POST - Cadastrar
router.post('/', loginController.login);


module.exports = router;

