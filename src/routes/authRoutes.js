const express = require('express');
const router = express.Router();
const authService = require('../services/authService');

// Endpoint para login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username y password son requeridos' });
    }

    const resultado = await authService.login(username, password);
    res.json(resultado);
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
});

// Endpoint para registro (opcional, pero útil para testing)
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'Username, email y password son requeridos' });
    }

    const usuario = await authService.registrar(username, email, password);
    res.status(201).json({ mensaje: 'Usuario registrado exitosamente', usuario });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;