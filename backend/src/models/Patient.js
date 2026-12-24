const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true },
  telephone: { type: String, required: true, match: [/^\d{8}$/, 'Téléphone : 8 chiffres'] },
  dateNaissance: Date,
  medecins: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Medecin' }] // N:N
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
