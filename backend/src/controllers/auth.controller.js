const db = require('../config/db');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const { generateToken } = require('../utils/jwt');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: 'validation failed',
        fields: {
          ...( !name && { name: 'is required' }),
          ...( !email && { email: 'is required' }),
          ...( !password && { password: 'is required' }),
        },
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = {
      id: uuidv4(),
      name,
      email,
      password: hashedPassword,
    };

    await db('users').insert(user);

    const token = generateToken(user);

    res.status(201).json({
      token,
      user: { id: user.id, name, email },
    });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await db('users').where({ email }).first();

    if (!user) {
      return res.status(401).json({ error: 'unauthorized' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'unauthorized' });
    }

    const token = generateToken(user);

    res.json({
      token,
      user: { id: user.id, name: user.name, email },
    });
  } catch (err) {
    next(err);
  }
};