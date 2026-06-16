const mongoose = require('mongoose');

const RegistroSchema = new mongoose.Schema({
    temperatura: Number,
    vento: Number,
    radiacao: Number,
    data: {
        type: Date,
        default: Date.now
    },
    local: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Local'
    }
});

module.exports = mongoose.model('Registro', RegistroSchema);