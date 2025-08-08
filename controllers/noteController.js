const Note = require('../models/NoteModel');

// ➕ Créer une note
exports.createNote = async (req, res) => {
  try {
    const { title, note } = req.body;

    const newNote = new Note({
      title,
      note
     // Associer la note à l'utilisateur connecté
    });

    await newNote.save();

    res.status(201).json({ message: 'Note créée avec succès', note: newNote });
  } catch (error) {
    console.error('Erreur création de note:', error);
    res.status(500).json({ message: 'Erreur serveur lors de la création de la note.', error: error.message });
  }
};

// 📄 Obtenir toutes les notes
exports.getAllNotes = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sortBy = req.query.sortBy || 'createdAt'; // 'createdAt' ou 'title'
    const order = req.query.order === 'desc' ? -1 : 1;

    const skip = (page - 1) * limit;

    // Construire l'objet de tri
    const sortOptions = {};
    if (sortBy === 'title') {
      sortOptions.title = order;
    } else {
      sortOptions.createdAt = order;
    }

    // Récupérer les notes paginées et triées
    const notes = await Note.find({ owner: req.user.id }) // Uniquement les notes de l'utilisateur connecté
      .sort(sortOptions)
      .skip(skip)
      .limit(limit);
    
    const total = await Note.countDocuments({ owner: req.user.id });

    res.json({
      notes,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Erreur récupération des notes:', error);
    res.status(500).json({ message: 'Erreur serveur lors de la récupération des notes.', error: error.message });
  }
};

// 📄 Obtenir une note spécifique
exports.getNoteById = async (req, res) => {
  try {
    // SÉCURITÉ : Vérifier que la note appartient bien à l'utilisateur connecté
    const note = await Note.findOne({ _id: req.params.id, owner: req.user.id });

    if (!note) return res.status(404).json({ message: 'Note non trouvée' });

    res.status(200).json(note);
  } catch (error) {
    console.error('Erreur récupération note par ID:', error);
    res.status(500).json({ message: 'Erreur serveur.', error: error.message });
  }
};

// ✏️ Modifier une note
exports.updateNote = async (req, res) => {
  try {
    // SÉCURITÉ : S'assurer que l'utilisateur ne modifie que ses propres notes
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!note) return res.status(404).json({ message: 'Note non trouvée' });

    res.status(200).json({ message: 'Note modifiée', note });
  } catch (error) {
    console.error('Erreur modification de note:', error);
    res.status(500).json({ message: 'Erreur serveur lors de la modification.', error: error.message });
  }
};

// 🗑️ Supprimer une note
exports.deleteNote = async (req, res) => {
  try {
    // SÉCURITÉ : S'assurer que l'utilisateur ne supprime que ses propres notes
    const note = await Note.findOneAndDelete({ _id: req.params.id, owner: req.user.id });

    if (!note) return res.status(404).json({ message: 'Note non trouvée' });

    res.status(200).json({ message: 'Note supprimée' });
  } catch (error) {
    console.error('Erreur suppression de note:', error);
    res.status(500).json({ message: 'Erreur serveur lors de la suppression.', error: error.message });
  }
};
