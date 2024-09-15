const mongoose = require('mongoose');
const { Schema } = mongoose;

const participantSchema = new Schema({
    sortie: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sortie',
        required: true,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
}, {
    timestamps: true,
});

// Créer le modèle
const ParticipantModel = mongoose.model('participants', participantSchema);

module.exports = ParticipantModel;
