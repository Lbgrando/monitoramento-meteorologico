const express = require('express');
const router = express.Router();
const Registro = require('../models/Registro');

router.post('/', async (req, res) => {
    try {
        const novoRegistro = new Registro(req.body);
        await novoRegistro.save();
        res.status(201).json(novoRegistro);
    } catch (error) {
        res.status(500).json(error);
    }
});

router.get('/', async (req, res) => {
    try {
        const registros = await Registro.find().populate('local');
        res.json(registros);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;