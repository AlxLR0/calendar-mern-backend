require('dotenv').config();
const express = require('express');
const { dbConection } = require('./database/config');
const cors = require('cors');

// Crear el servidor
const app = express();

//base de datos
dbConection();

//cors
app.use(cors())

//directorio publico
app.use(express.static('public'))

//lectura y parseo del body
app.use(express.json())


// Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/events', require('./routes/events'));

// Levantar el servidor
app.listen(process.env.PORT, () => {
    console.log(`Servidor corriendo en el puerto ${process.env.PORT}`);
});
