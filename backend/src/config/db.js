const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) throw new Error('MONGODB_URI manquante dans .env');
  await mongoose.connect(uri);
  console.log('MongoDB connecté');
}

module.exports = connectDB;
