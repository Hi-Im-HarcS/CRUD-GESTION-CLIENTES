require('dotenv').config();
const express = require('express');
const cors = require('cors');

const clientesRoutes = require('./routes/clientes.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/clientes', clientesRoutes);

app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});