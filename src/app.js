const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const tareasRoutes = require('./routes/tareas.routes');

const app = express();
const port = process.env.PORT || 4010;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API REST de tareas documentada con Swagger',
    swagger: `http://localhost:${port}/api-docs`,
    health: `http://localhost:${port}/api/health`,
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    ok: true,
    message: 'API de tareas funcionando correctamente',
  });
});

app.get('/api-docs.json', (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.status(200).send(swaggerSpec);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api', tareasRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

module.exports = app;
