const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',').map((o) => o.trim());

app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Origine bloquée par CORS'));
  }
}));

app.get('/api/health', (req, res) => res.json({ status: 'OK' }));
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
