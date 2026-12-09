const { Schema, model } = require('mongoose');

const EventoSchema = Schema({
    title: {
        type: String,
        require: true
    },
    start: {
        type: Date,
        require: true
    },

    end: {
        type: Date,
        require: true
    },
    notes: {
        type: String
    },
    User: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario'
    }

});

module.exports = model('Evento', EventoSchema);