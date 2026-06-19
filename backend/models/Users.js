// models/User.js
const mongoose = require('mongoose');

// Définition du schéma pour un utilisateur
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: Number
}, {
  timestamps: true // Ajoute automatiquement createdAt et updatedAt
});

// Exportation du modèle User pour pouvoir l'utiliser dans server.js
module.exports = mongoose.model('User', userSchema);