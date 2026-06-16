const mongoose = require('mongoose');

const LocalSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    cidade: {
        type: String,
        required: true
    },
    latitude: Number,
    longitude: Number
});

module.exports = mongoose.model('Local', LocalSchema);