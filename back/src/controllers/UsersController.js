const User = require('../models/user.model');

async function createOrUpdateUser(userData) {
    try {
        if (!userData.email_verified) {
            throw new Error('Email not verified by Google.');
        }

        let user = await User.findOne({ email: userData.email });
        console.log(user)

        if (!user) {
            user = new User({
                sub: userData.sub,
                email: userData.email,
                name: userData.name,
                given_name: userData.given_name,
                family_name: userData.family_name,
                picture: userData.picture,
                email_verified: userData.email_verified,
            });
            await user.save();
            console.log('User created:', user);
        }

        return user;
    } catch (error) {
        console.error('Error creating/updating user:', error);
        throw error;
    }
}

async function createUserDis(userData) {
    let user = await User.findOne({ email: userData.email });
    console.log(user)

    if (!user) {
        user = new User({
            email: userData.email,
            name: userData.name,
            given_name: userData.global_name,
            family_name: "",
            picture: userData.picture,
            email_verified: userData.email_verified,
        });
        await user.save();
        console.log('User created:', user);
    }

    return user;
}

async function updateUser(userData) {
    try {
        let user = await User.findOne({ email: userData.email });
        console.log(userData)
        if (!user) {
            console.log('User not found');
            return null;
        }

        if (userData.given_name) {
            user.given_name = userData.given_name;
        }
        if (userData.picture) {  
            user.picture = userData.picture; 
        }

       
        await user.save();
        
        console.log('User updated successfully:', user);
        return user;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
}

const getUserById = async (req, res) => {
    try {
        const { userId } = req.params;

        // Rechercher l'utilisateur par ID
        const user = await User.findById(userId);

        // Vérifier si l'utilisateur a été trouvé
        if (!user) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }

        // Retourner les détails de l'utilisateur
        res.json(user);
    } catch (error) {
        console.error('Erreur lors de la récupération de l\'utilisateur:', error);
        res.status(500).json({ error: 'Une erreur est survenue lors de la récupération de l\'utilisateur.' });
    }
};

module.exports = {
    createOrUpdateUser,
    createUserDis,
    updateUser,
    getUserById
};
