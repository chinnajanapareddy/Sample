const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role, identifier: user.identifier, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '10h' }
  );

const login = async (req, res) => {
  const { identifier, password } = req.body;
  const user = await User.findOne({ identifier });

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) return res.status(401).json({ message: 'Invalid credentials' });

  return res.json({ token: signToken(user), role: user.role, name: user.name });
};

const register = async (req, res) => {
  const { name, identifier, password, role } = req.body;
  const existing = await User.findOne({ identifier });
  if (existing) return res.status(409).json({ message: 'Identifier already exists' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, identifier, password: hashed, role });
  return res.status(201).json({ id: user._id, name: user.name, role: user.role });
};

module.exports = { login, register };
