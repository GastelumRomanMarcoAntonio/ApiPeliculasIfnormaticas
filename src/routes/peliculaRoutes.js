const express = require('express');
const router = express.Router();
const peliculaService = require('../services/peliculaService');

router.get('/', async (req, res) => {
  try {
    const peliculas = await peliculaService.getAll();
    res.json(peliculas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const pelicula = await peliculaService.getById(req.params.id);
    if (!pelicula) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.json(pelicula);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const pelicula = await peliculaService.create(req.body);
    res.status(201).json(pelicula);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const pelicula = await peliculaService.update(req.params.id, req.body);
    if (!pelicula) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.json(pelicula);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await peliculaService.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Película no encontrada' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;