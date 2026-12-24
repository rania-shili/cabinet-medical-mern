const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Réponse commune : { token, user } sans le mot de passe
function session(user) {
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
  return { token, user: { id: user._id, name: user.name, email: user.email, role: user.role } };
}

async function register(req, res) {
  const { name, email, password } = req.body; // le rôle du client est ignoré
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ message: 'Nom, email et mot de passe (6 caractères) requis' });
  }
  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hash });
  res.status(201).json(session(user));
}

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email).toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password))) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
  }
  res.json(session(user));
}

module.exports = { register, login };
