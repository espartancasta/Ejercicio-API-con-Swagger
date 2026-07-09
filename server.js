require('dotenv').config();
const app = require('./src/app');

const PORT = process.env.PORT || 4010;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Swagger UI disponible en http://localhost:${PORT}/api-docs`);
});
