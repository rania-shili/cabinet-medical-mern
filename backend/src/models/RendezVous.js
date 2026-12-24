const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  medecin: { type: mongoose.Schema.Types.ObjectId, ref: 'Medecin', required: true },
  date: { type: Date, required: true },
  motif: String,
  statut: { type: String, enum: ['prevu', 'termine'], default: 'prevu' }
}, { timestamps: true });

schema.index({ medecin: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('RendezVous', schema);
