const mongoose = require('mongoose');

const medecinSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  specialite: { type: String, required: true },
  telephone: { type: String, match: [/^\d{8}$/, 'Téléphone : 8 chiffres'] }
}, { timestamps: true });

module.exports = mongoose.model('Medecin', medecinSchema);
