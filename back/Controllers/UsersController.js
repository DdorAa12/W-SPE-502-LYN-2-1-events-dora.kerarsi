const User = require('../Models/User');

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

module.exports = {
    createOrUpdateUser,
    createUserDis
};
