const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

const { usuarios } = require('../data/db');
const verificarToken = require('../middlewares/auth');

// REGISTER
router.post('/register', async (req, res) => {
  const { username, email, password, rol } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password mínimo 6 caracteres' });
  }

  const existe = usuarios.find(u => u.email === email);
  if (existe) {
    return res.status(400).json({ error: 'Email ya registrado' });
  }

  const hash = await bcrypt.hash(password, 10);

  const nuevoUsuario = {
    id: uuidv4(),
    username,
    email,
    password: hash,
    rol: rol || 'participante',
    puntuacionTotal: 0,
    problemasResueltos: 0
  };

  usuarios.push(nuevoUsuario);

  res.json({ msg: 'Usuario registrado' });
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const usuario = usuarios.find(u => u.email === email);
  if (!usuario) {
    return res.status(400).json({ error: 'Credenciales inválidas' });
  }

  const match = await bcrypt.compare(password, usuario.password);
  if (!match) {
    return res.status(400).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: usuario.id, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({ token });
});

// ME
router.get('/me', verificarToken, (req, res) => {
  const usuario = usuarios.find(u => u.id === req.usuario.id);
  res.json(usuario);
});

module.exports = router;