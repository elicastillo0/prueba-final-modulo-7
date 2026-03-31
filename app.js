const express = require('express');
const app = express();
const mongoose = require('mongoose');
const devicesRouter = require('./routes/devices');

const port = 3000;

const mongoURI = 'mongodb://localhost:27017/telefonos';
const options = {
    useNewUrlParser: true
};

mongoose.connect(mongoURI, options)
    .then(() => console.log('Conectado a la base de datos MongoDB'))
    .catch(err => console.log(err))

app.use(express.json());

app.use('/devices', devicesRouter);

app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});

