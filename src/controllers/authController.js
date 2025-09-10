const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.validated;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(409).json({ status: 'fail', message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ status: 'success', data: { user: { id: user.id, name: user.name, email: user.email }, token } });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.validated;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ status: 'fail', message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ status: 'fail', message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ status: 'success', data: { token, user: { id: user.id, name: user.name, email: user.email } } });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };
