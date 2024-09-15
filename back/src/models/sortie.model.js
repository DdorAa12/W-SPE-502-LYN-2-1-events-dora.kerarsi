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
    eventUID: {
        type: String,
        required: true,
        trim: true,
    },
    eventName: {
        type: String, 
        required: true,
        trim: true,
    },
    eventDescription: {
        type: String,
        required: true,
        trim: true,
    },
    eventPosition: {
        type: [String],
        required: true,
        trim: true,
    },
    picture: {
        type: String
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

const SortieModel = mongoose.model('sorties', sortieSchema);

module.exports = SortieModel;
