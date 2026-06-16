const express = require('express');
const router = express.Router();
const Local = require('../models/Local');

router.post('/', async (req, res) => {
    try {
        const novoLocal = new Local(req.body);
        await novoLocal.save();
        res.status(201).json(novoLocal);
    } catch (error) {
        res.status(500).json(error);
    }
});

router.get('/', async (req, res) => {
    try {
        const locais = await Local.find();
        res.json(locais);
    } catch (error) {
        res.status(500).json(error);
    }
});

module.exports = router;