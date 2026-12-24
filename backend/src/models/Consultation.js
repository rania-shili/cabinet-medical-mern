const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  rendezVous: { type: mongoose.Schema.Types.ObjectId, ref: 'RendezVous', required: true, unique: true },
  diagnostic: { type: String, required: true },
  traitement: String
}, { timestamps: true });

module.exports = mongoose.model('Consultation', schema);
