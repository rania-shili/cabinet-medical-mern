// Fabrique de contrôleurs : le même CRUD pour chaque modèle
function crud(Model, populate = [], links = []) {
  const notFound = (res) => res.status(404).json({ message: 'Élément introuvable' });

  return {
    getAll: async (req, res) => res.json(await Model.find().populate(populate).sort('-createdAt')),

    create: async (req, res) => res.status(201).json(await Model.create(req.body)),

    update: async (req, res) => {
      const doc = await Model.findById(req.params.id);
      if (!doc) return notFound(res);
      doc.set(req.body);
      res.json(await doc.save()); // save() relance les validations
    },

    remove: async (req, res) => {
      // links = [[AutreModele, 'champ']] : interdit de supprimer un élément utilisé
      for (const [Other, field] of links) {
        if (await Other.exists({ [field]: req.params.id })) {
          return res.status(409).json({ message: 'Suppression impossible : élément utilisé ailleurs' });
        }
      }
      const doc = await Model.findByIdAndDelete(req.params.id);
      if (!doc) return notFound(res);
      res.json({ message: 'Supprimé' });
    }
  };
}

module.exports = crud;
