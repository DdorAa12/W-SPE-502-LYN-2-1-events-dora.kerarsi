const mongoose = require('mongoose');
const { Schema } = mongoose;

const sortieSchema = new Schema({
    startDate: {
        type: Date,
        required: true,
    },
    endDate: {
        type: Date,
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    eventName: {
        type: String, 
        required: true,
        trim: true,
    },
    location: {
        type: String,
        required: true,
        trim: true,
    },
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', 
        required: true,
    },
    status: {
        type: String,
        default: 'public',
    },
}, {
    timestamps: true, 
});

const Sortie = mongoose.model('Sortie', sortieSchema);

module.exports = Sortie;
