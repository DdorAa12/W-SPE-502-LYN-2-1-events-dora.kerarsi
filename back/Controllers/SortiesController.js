const Sortie = require('../Models/Sortie'); // Assure-toi que le chemin est correct

const createSortie = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'Le corps de la requête est vide' });
        }

        const { startDate, endDate, name, eventName, location, admin, status } = req.body;

        if (!startDate || !endDate || !name || !eventName || !location || !admin) {
            return res.status(400).json({ error: 'Tous les champs requis doivent être remplis' });
        }

        const sortie = new Sortie({
            startDate,
            endDate,
            name,
            eventName,
            location,
            admin,
            status
        });

        await sortie.save();
        res.status(201).json(sortie);
    } catch (error) {
        console.error('Erreur lors de la création de la sortie:', error);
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

module.exports = {
    createSortie,
    deleteSortie,
};
