const { body, validationResult } = require('express-validator');

exports.validateNote = [
  body('matiere').notEmpty().withMessage('Le champ "matière" est requis'),
  body('note')
    .isFloat({ min: 0, max: 20 })
    .withMessage('La note doit être entre 0 et 20'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ erreurs: errors.array() });
    }
    next();
  }
];
