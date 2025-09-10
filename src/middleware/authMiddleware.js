const jwt = require('jsonwebtoken');
const { User } = require('../models');

module.exports = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    if (!header) return res.status(401).json({ status: 'fail', message: 'No token provided' });
    const parts = header.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ status: 'fail', message: 'Invalid token format' });
    const token = parts[1];

    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) return res.status(401).json({ status: 'fail', message: 'User not found' });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ status: 'fail', message: 'Unauthorized', error: err.message });
  }
};
