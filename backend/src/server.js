const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: [process.env.CLIENT_URL, 'http://localhost:5173', 'http://localhost:5174', 'http://127.0.0.1:5173'] }));
app.use(express.json());
app.get('/', (req, res) => res.json({ message: 'API Cabinet médical' }));
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api', require('./routes/resourceRoutes'));

// Gestion centrale des erreurs (Express 5 y envoie aussi les erreurs async)
app.use((err, req, res, next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'Cette valeur existe déjà (email, créneau ou consultation).' });
  if (err.name === 'ValidationError' || err.name === 'CastError') return res.status(400).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: 'Erreur serveur' });
});

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
})();
