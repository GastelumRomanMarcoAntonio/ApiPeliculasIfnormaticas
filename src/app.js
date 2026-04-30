const express = require('express');
const sequelize = require('./config/database');
const peliculaRoutes = require('./routes/peliculaRoutes');
const authRoutes = require('./routes/authRoutes');
const logger = require('./middlewares/logger');
const validarToken = require('./middlewares/validarToken');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(logger);

// Rutas de autenticación (sin middleware de token)
app.use('/auth', authRoutes);

// Middleware de validación de token para todas las rutas siguientes
app.use(validarToken);

// Rutas protegidas
app.use('/peliculas', peliculaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Películas funcionando', usuario: req.usuario });
});

// Sincronizar base de datos y iniciar servidor
sequelize.sync({ force: false })
  .then(() => {
    console.log('Base de datos sincronizada');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al sincronizar la base de datos:', error);
  });

module.exports = app;