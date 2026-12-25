const jour = (d) => (d ? new Date(d).toLocaleDateString('fr-FR') : '');
const heure = (d) => new Date(d).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
const rdv = (r) => (r ? `${r.patient?.nom} avec ${r.medecin?.nom}, ${heure(r.date)}` : '');

// Description des pages : ResourcePage les construit à partir de ce tableau
export const resources = [
  { path: 'patients', title: 'Patients',
    fields: [
      { name: 'nom', label: 'Nom', required: true },
      { name: 'telephone', label: 'Téléphone', required: true },
      { name: 'dateNaissance', label: 'Date de naissance', type: 'date' },
      { name: 'medecins', label: 'Médecins (Ctrl + clic)', type: 'multi', from: 'medecins', text: (m) => m.nom }
    ],
    show: (p) => [p.nom, p.telephone, jour(p.dateNaissance), p.medecins.map((m) => m.nom).join(', ')] },
  { path: 'medecins', title: 'Médecins', adminWrite: true,
    fields: [
      { name: 'nom', label: 'Nom', required: true },
      { name: 'specialite', label: 'Spécialité', required: true },
      { name: 'telephone', label: 'Téléphone' }
    ],
    show: (m) => [m.nom, m.specialite, m.telephone] },
  { path: 'rendezvous', title: 'Rendez-vous',
    fields: [
      { name: 'patient', label: 'Patient', type: 'select', from: 'patients', text: (p) => p.nom, required: true },
      { name: 'medecin', label: 'Médecin', type: 'select', from: 'medecins', text: (m) => m.nom, required: true },
      { name: 'date', label: 'Date et heure', type: 'datetime-local', required: true },
      { name: 'motif', label: 'Motif' },
      { name: 'statut', label: 'Statut', type: 'select', options: ['prevu', 'termine'] }
    ],
    show: (r) => [rdv(r), r.motif, r.statut] },
  { path: 'consultations', title: 'Consultations',
    fields: [
      { name: 'rendezVous', label: 'Rendez-vous', type: 'select', from: 'rendezvous', text: rdv, required: true },
      { name: 'diagnostic', label: 'Diagnostic', required: true },
      { name: 'traitement', label: 'Traitement' }
    ],
    show: (c) => [rdv(c.rendezVous), c.diagnostic, c.traitement] }
];
