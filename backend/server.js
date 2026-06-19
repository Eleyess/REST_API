// server.js

// 1. Importations des modules
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

// Configuration de dotenv en indiquant le chemin spécifique vers config/.env
require('dotenv').config({ path: path.join(__dirname, 'config', '.env') });

// Importation du modèle User
const User = require('./models/Users');

// Initialisation de l'application Express
const app = express();

// Middleware pour permettre à Express de lire le JSON dans le corps des requêtes (req.body)
app.use(express.json());

// 2. Connexion à la base de données MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((err) => console.error('Erreur de connexion à MongoDB :', err));


// ==========================================
// 3. DEFINITION DES ROUTES REST API
// ==========================================

/**
 * ROUTE 1 : GET - Retourner tous les utilisateurs
 * URL : http://localhost:5000/api/users
 */
app.get('/api/users', async (req, res) => {
  try {
    // Utilisation de la méthode Mongoose find() pour récupérer tous les documents
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération", error: error.message });
  }
});

/**
 * ROUTE 2 : POST - Ajouter un nouvel utilisateur
 * URL : http://localhost:5000/api/users
 */
app.post('/api/users', async (req, res) => {
  try {
    // Création d'une nouvelle instance de User avec les données reçues du client (req.body)
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    });

    // Sauvegarde dans la base de données
    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la création", error: error.message });
  }
});

/**
 * ROUTE 3 : PUT - Modifier un utilisateur par son ID
 * URL : http://localhost:5000/api/users/:id
 */
app.put('/api/users/:id', async (req, res) => {
  try {
    // findByIdAndUpdate prend l'ID depuis req.params, les nouvelles données depuis req.body,
    // et { new: true } permet de renvoyer le document mis à jour.
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la mise à jour", error: error.message });
  }
});

/**
 * ROUTE 4 : DELETE - Supprimer un utilisateur par son ID
 * URL : http://localhost:5000/api/users/:id
 */
app.delete('/api/users/:id', async (req, res) => {
  try {
    // Suppression du document correspondant à l'ID transmis
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json({ message: "Utilisateur supprimé avec succès !", user: deletedUser });
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la suppression", error: error.message });
  }
});

// Route pour servir l'accueil du frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Servir les fichiers statiques de ton dossier public (le front buildé)
app.use(express.static(path.join(__dirname, 'public')));

// Rediriger toutes les autres requêtes vers l'index.html de ton front (pour le SPA)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 4. Lancement du serveur Express
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});