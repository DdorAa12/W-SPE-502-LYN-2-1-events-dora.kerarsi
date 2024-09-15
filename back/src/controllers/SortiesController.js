const Sortie = require('../models/sortie.model');
const Participant = require('../models/participant.model');
const User = require('../models/user.model');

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

        const { startDate, endDate, name, eventUID, eventName, eventDescription, eventPosition, picture, location, status } = req.body;

        if (!startDate || !endDate || !name || !eventUID || !eventName || !location) return res.status(400).json({ error: 'Tous les champs requis doivent être remplis' });

        const sortie = new Sortie({
            startDate,
            endDate,
            name,
            eventUID,
            eventName,
            eventDescription,
            eventPosition,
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

const getSortiesByUser = async (req, res) => {
    try {
        const ownerSortiesWithFlag = await Sortie.find({ admin: req.user._id })
            .then((res) => res.map(sortie => ({...sortie.toObject(), owner: true })));

        const sortieIds = await Participant.find({ user: req.user._id }).populate('sorties')
            .then((res) => res.map(p => p.sortie));

        const participantSorties = await Sortie.find({ _id: { $in: sortieIds } });

        res.json([...ownerSortiesWithFlag, ...participantSorties]);
    } catch (error) {
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};

const getSortiesByUserId = async (req, res) => {
    try {
        const { userId } = req.params;

        const participantRecords = await Participant.find({ user: userId }).populate('sortie');

        const uniqueSorties = participantRecords.map(p => p.sortie);

        res.json(uniqueSorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};

const getSortiesByAdmin = async (req, res) => {
    try {
        const { userId } = req.params;

        const sorties = await Sortie.find({ admin: userId });

        if (sorties.length === 0) {
            return res.status(404).json({ message: 'Aucune sortie trouvée pour cet administrateur' });
        }

        res.json(sorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};

const getSortiesByEventUID = async (req, res) => {
    try {
        const { eventUID } = req.params;

        const sorties = await Sortie.find({ eventUID });

        if (sorties.length === 0) {
            return res.status(404).json({ message: 'Aucune sortie trouvée pour cet événement' });
        }

        res.json(sorties);
    } catch (error) {
        console.error('Erreur lors de la récupération des sorties:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des sorties.' });
    }
};


const getParticipantsBySortieId = async (req, res) => {
    try {
        const { sortieId } = req.params;

        const sortie = await Sortie.findById(sortieId)

        const participantsIds = await Participant.find({ sortie: sortieId }).populate('users')
            .then((res) => res.map(p => p.user));

        const participants = await User.find({ _id: { $in: participantsIds } })

        res.json([ await User.findById(sortie.admin).then((data) => ({ ...data.toObject(), owner: true })), ...participants ]);
    } catch (error) {
        console.error('Erreur lors de la récupération des participants:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération des participants.' });
    }
};

module.exports = {
    getAllSorties,
    createSortie,
    deleteSortie,
    getSortiesByUser,
    getSortiesByUserId,
    getSortiesByAdmin,
    getSortiesByEventUID,

    getParticipantsBySortieId
};
