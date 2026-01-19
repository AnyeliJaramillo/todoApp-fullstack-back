const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// conectar a MongoDB
connectDB();

// 🔥 CORS (OBLIGATORIO)
app.use(cors({
  origin: 'http://localhost:4200'
}));

app.use(express.json());

// rutas
app.use('/tasks', require('./routes/task.routes'));

app.get('/', (req, res) => {
  res.send('API TodoApp funcionando');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
