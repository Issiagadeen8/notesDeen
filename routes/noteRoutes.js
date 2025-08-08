const express = require('express');
const {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');


const { validateNote } = require('../validators/noteValidator');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload'); // Importer le middleware d'authentification


const router = express.Router();

// Protéger toutes les routes suivantes avec auth
router.use(auth);

// Ajouter une note
router.post('/', validateNote, createNote);

// Récupérer toutes les notes de l'utilisateur connecté
router.get('/', getAllNotes);

// Récupérer une note par son ID
router.get('/:id', getNoteById);

// Mettre à jour une note
router.put('/:id', validateNote, updateNote);

// Supprimer une note
router.delete('/:id', deleteNote);

// Ajouter une note avec un fichier (ex: image)
router.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Aucun fichier téléchargé.' });
  }

  const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
  res.status(201).json({
    message: 'Fichier téléchargé avec succès.',
    fileUrl,
  });
});
// Exporter le routeur

module.exports = router;
