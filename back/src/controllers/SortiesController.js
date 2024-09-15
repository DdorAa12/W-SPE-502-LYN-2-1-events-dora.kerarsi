const Sortie = require('../models/sortie.model');
const Participant = require('../models/participant.model');

const getAllSorties = async (req, res) => {
    try {
        const sorties = await Sortie.find(); // Récupère toutes les sorties
        res.status(200).json(sorties); // Renvoie les sorties en JSON
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des sorties' });
    }
};

const createSortie = async (req, res) => {
    try {
        if (!req.body) return res.status(400).json({ error: 'Le corps de la requête est vide' });

        const { startDate, endDate, name, eventUID, eventName, picture, location, status } = req.body;

        if (!startDate || !endDate || !name || !eventUID || !eventName || !picture || !location) return res.status(400).json({ error: 'Tous les champs requis doivent être remplis' });

        const sortie = new Sortie({
            startDate,
            endDate,
            name,
            eventUID,
            eventName,
            admin: req.user._id,
            picture,
            location,
            status
        });

        await sortie.save();

        res.status(201).json(sortie);
    } catch (error) {
        console.error('Erreur lors de la création de la sortie:', error, req.user);
        res.status(500).json({ error: 'Erreur lors de la création de la sortie' });
    }
};


// Suppression d'une sortie par ID
const deleteSortie = async (req, res) => {
    try {
        const { id } = req.params;

        // Trouver et supprimer la sortie par ID
        const deletedSortie = await Sortie.findByIdAndDelete(id);

        if (!deletedSortie) {
            return res.status(404).json({ message: 'Sortie non trouvée' });
        }

        res.status(200).json({ message: 'Sortie supprimée avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression de la sortie:', error);
        res.status(500).json({ message: 'Erreur lors de la suppression de la sortie', error });
    }
};

const getSortiesByUserId = async (req, res) => {
    try {
        const { userId } = req.params;

        // Rechercher toutes les entrées dans la collection Participants pour l'utilisateur
        const participantRecords = await Participant.find({ user: userId }).populate('sortie');

        // Extraire les sorties uniques depuis les résultats
        const uniqueSorties = participantRecords.map(p => p.sortie);

        // Retourner les sorties trouvées
        res.json(uniqueSorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};

const getSortiesByAdmin = async (req, res) => {
    try {
        const { userId } = req.params;

        // Rechercher toutes les sorties pour lesquelles l'utilisateur est l'administrateur
        const sorties = await Sortie.find({ admin: userId });

        // Vérifier si des sorties ont été trouvées
        if (sorties.length === 0) {
            return res.status(404).json({ message: 'Aucune sortie trouvée pour cet administrateur' });
        }

        // Retourner les sorties trouvées
        res.json(sorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};

const getSortiesByEventUID = async (req, res) => {
    try {
        const { eventUID } = req.params;

        // Rechercher toutes les sorties pour l'événement spécifié par son nom
        const sorties = await Sortie.find({ eventUID });

        // Vérifier si des sorties ont été trouvées
        if (sorties.length === 0) {
            return res.status(404).json({ message: 'Aucune sortie trouvée pour cet événement' });
        }

        // Retourner les sorties trouvées
        res.json(sorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};


module.exports = {
    getAllSorties,
    createSortie,
    deleteSortie,
    getSortiesByUserId,
    getSortiesByAdmin,
    getSortiesByEventUID
};
