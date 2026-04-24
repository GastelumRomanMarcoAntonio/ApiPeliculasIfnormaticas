const express = require('express');
const sequelize = require('./config/database');
const peliculaRoutes = require('./routes/peliculaRoutes');
const logger = require('./middlewares/logger');
const validarApiKey = require('./middlewares/validarApiKey');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(logger);

// Rutas
app.use('/peliculas', validarApiKey, peliculaRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Películas funcionando' });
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