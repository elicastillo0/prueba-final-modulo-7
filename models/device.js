const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema(
  {
    marca: String,
    modelo: String,
    sistema_operativo: String,
    ram_gb: Number,
    almacenamiento_gb: Number,
    precio_eur: Number,
    disponible: Boolean
  },
  {
    versionKey: false,
    collection: 'devices'
  }
);

module.exports = mongoose.model('Device', deviceSchema);

