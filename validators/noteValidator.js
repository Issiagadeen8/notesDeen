const { body, validationResult } = require('express-validator');

exports.validateNote = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Le titre est obligatoire')
    .isLength({ min: 3 })
    .withMessage('Le titre doit contenir au moins 3 caractères'),

  body('note')
    .trim()
    .notEmpty()
    .withMessage('Le contenu est obligatoire')
    .isLength({ min: 2 })
    .withMessage('La note doit contenir au moins 2 caractères'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];
