const router = require('express').Router();
const crud = require('../controllers/crudController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const Medecin = require('../models/Medecin');
const Patient = require('../models/Patient');
const RendezVous = require('../models/RendezVous');
const Consultation = require('../models/Consultation');

router.use(protect); // toutes les routes suivantes sont privées

function mount(path, c, writeGuards = []) {
  router.get(path, c.getAll);
  router.post(path, ...writeGuards, c.create);
  router.put(`${path}/:id`, ...writeGuards, c.update);
  router.delete(`${path}/:id`, adminOnly, c.remove);
}

mount('/medecins', crud(Medecin, [], [[Patient, 'medecins'], [RendezVous, 'medecin']]), [adminOnly]);
mount('/patients', crud(Patient, ['medecins'], [[RendezVous, 'patient']]));
mount('/rendezvous', crud(RendezVous, ['patient', 'medecin'], [[Consultation, 'rendezVous']]));
mount('/consultations', crud(Consultation, [{ path: 'rendezVous', populate: ['patient', 'medecin'] }]));

module.exports = router;
