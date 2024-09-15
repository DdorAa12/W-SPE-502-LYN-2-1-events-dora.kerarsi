const jwt = require('jsonwebtoken')
const User = require("../models/user.model");
const JWT_SECRET = 'doraxcyprienxevent'

const extractBearerToken = headerValue => {
    if (typeof headerValue !== 'string') {
        return false
    }

    const matches = headerValue.match(/(bearer)\s+(\S+)/i)
    return matches && matches[2]
}

exports.checkTokenMiddleware = (req, res, next) => {
    const token = req.headers.authorization && extractBearerToken(req.headers.authorization)

    if (!token) return res.status(401).json({ message: 'Error: Need a token' })

    jwt.verify(token, JWT_SECRET, async (err, decodedToken) => {
        if (err) {
            res.status(401).json({ message: 'Error: Bad token' })
        } else {
            req.user =  await User.findById(decodedToken.id)
            req.decodedToken = decodedToken
            return next()
        }
    })
}