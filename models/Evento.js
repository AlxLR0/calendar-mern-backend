const { Schema, model } = require('mongoose');


const EventoSchema = Schema({
    title: {
        type: String,
        required: true
    },
    start: {
        type: Date,
        required: true
    },

    end: {
        type: Date,
        required: true
    },
    notes: {
        type: String
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: 'Usuario',
        required: true
    }

});

EventoSchema.method('toJSON', function () {
    const { __v, _id, ...objetc } = this.toObject();
    objetc.id = _id;
    return objetc;
});





module.exports = model('Evento', EventoSchema);