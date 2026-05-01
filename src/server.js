const express = require('express');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const userRoutes = require('./routes/userRoutes');
const trainingRoutes = require('./routes/trainingRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

const swaggerPath = path.join(__dirname, '../resources/swagger.yaml');
const swaggerDocument = YAML.load(swaggerPath);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/users', userRoutes);
app.use('/trainings', trainingRoutes);
app.use('/enrollments', enrollmentRoutes);

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API Plataforma de Treinamentos e Desenvolvimento de Pessoas',
    docs: 'http://localhost:4000/api-docs',
    status: 'online',
  });
});

app.use((req, res) => {
  res.status(404).json({
    error: 'Rota nao encontrada',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Swagger UI em http://localhost:${PORT}/api-docs`);
});
