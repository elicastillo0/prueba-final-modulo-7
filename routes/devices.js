const express = require('express');
const router = express.Router();
const Device = require('../models/device');

router.post('/', async (req, res, next) => {
    const device = new Device({
        marca: req.body.marca,
        modelo: req.body.modelo,
        sistema_operativo: req.body.sistema_operativo,
        ram_gb: req.body.ram_gb,
        almacenamiento_gb: req.body.almacenamiento_gb,
        precio_eur: req.body.precio_eur,
        disponible: req.body.disponible
    })

    try {
        const newDevice = await device.save();
        res.status(200).json({message: 'Dispositivo creado', device: newDevice});
    } catch (err) {
        res.status(500).json({message: 'Database error'});

    }
});

router.get('/', async (req, res) => {
  try {
    const devices = await Device.find({marca: req.query.marca });
    res.status(200).json(devices);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener dispositivos', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updatedDevice = await Device.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedDevice) {
      return res.status(404).json({ message: 'Dispositivo no encontrado' });
    }

    res.status(200).json({ message: 'Dispositivo actualizado', device: updatedDevice });
  } catch (err) {
    res.status(500).json({ message: 'Error en la base de datos', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deletedDevice = await Device.findByIdAndDelete(req.params.id);

    if (!deletedDevice) {
      return res.status(404).json({ message: 'Dispositivo no encontrado' });
    }

    res.status(200).json({ message: 'Dispositivo eliminado', device: deletedDevice });
  } catch (err) {
    res.status(500).json({ message: 'Error en la base de datos', error: err.message });
  }
});



module.exports = router;

