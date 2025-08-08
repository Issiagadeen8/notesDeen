const express = require('express');
const { register, login } = require('../controllers/authController');
const { registerValidation, loginValidation } = require('../validators/authValidator');

const router = express.Router();

// Enregistrement d'un utilisateur
router.post('/register', registerValidation, register);

// Connexion d'un utilisateur
router.post('/login', loginValidation, login);

module.exports = router;
