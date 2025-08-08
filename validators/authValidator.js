const { body, validationResult } = require('express-validator');

// Validation inscription
exports.registerValidation = [
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Le nom d’utilisateur est requis')
    .isLength({ min: 3 })
    .withMessage('Le nom d’utilisateur doit contenir au moins 3 caractères'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('L’email est requis')
    .isEmail()
    .withMessage('Email invalide'),

  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis')
    .isLength({ min: 6 })
    .withMessage('Le mot de passe doit contenir au moins 6 caractères'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation connexion
exports.loginValidation = [
  body('email')
    .trim()
    .notEmpty()
    .withMessage('L’email est requis')
    .isEmail()
    .withMessage('Email invalide'),

  body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
