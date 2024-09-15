const User = require('../models/user.model');
const Participant = require('../models/participant.model');
const Sortie = require('../models/sortie.model');

// Fonction pour ajouter un participant
const addParticipant = async (req, res) => {
    try {
        const { sortieId, userId } = req.body;

        // Vérifier si la sortie existe
        const sortie = await Sortie.findById(sortieId);
        if (!sortie) {
            return res.status(404).json({ message: 'Sortie non trouvée' });
        }

        // Vérifier si l'utilisateur existe
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }

        // Créer un nouveau participant
        const participant = new Participant({
            sortie: sortieId,
            user: userId,
        });

        await participant.save();
        res.status(201).json({ message: 'Participant ajouté avec succès', participant });
    } catch (error) {
        console.error('Erreur lors de l\'ajout du participant:', error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};

// Fonction pour supprimer un participant
const removeParticipant = async (req, res) => {
    try {
        const { sortieId, userId } = req.body;

        // Supprimer le participant
        const result = await Participant.findOneAndDelete({
            sortie: sortieId,
            user: userId,
        });

        if (!result) {
            return res.status(404).json({ message: 'Participant non trouvé' });
        }

        res.status(200).json({ message: 'Participant supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du participant:', error);
        res.status(500).json({ message: 'Erreur interne du serveur' });
    }
};
const getParticipantsBySortieId = async (req, res) => {
    try {
        const { sortieId } = req.params;

        // Rechercher les participants associés à la sortie spécifiée
        const participants = await Participant.find({ sortie: sortieId }).populate('users');

        // Retourner les participants trouvés
        res.json(participants);
    } catch (error) {
        console.error('Erreur lors de la récupération des participants:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des participants.' });
    }
};
module.exports = {
    addParticipant,
    removeParticipant,
    getParticipantsBySortieId,
};
