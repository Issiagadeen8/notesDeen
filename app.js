require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const helmet = require('helmet');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');
const logger = require('./middleware/logger');
const path = require('path');

const app = express();

// Vérification des variables d'environnement
if (!process.env.MONGO_URI || !process.env.JWT_SECRET) {
  console.error('❌ MONGO_URI ou JWT_SECRET non défini dans le fichier .env');
  process.exit(1);
}

// Middleware globaux
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Route test
app.get('/', (req, res) => {
  res.send('Bienvenue sur l’API de gestion de notes 📚');
});

// Middleware de gestion des erreurs
app.use((err, req, res, next) => {
  console.error('Erreur:', err.stack);
  res.status(500).json({ message: 'Erreur serveur 💥' });
});

// Middleware pour servir les fichiers statiques (ex: images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connexion à MongoDB + Lancement serveur
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connecté à MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Erreur de connexion à MongoDB:', err);
  });
