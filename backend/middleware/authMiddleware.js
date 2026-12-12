
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const RevokedToken = require('../models/RevokedToken');

const protect = async (req, res, next) => {
    try {
        
        const authHeader = req.headers.authorization;

        const token = req.cookies?.token ||
            (authHeader?.startsWith('Bearer ')
                ? authHeader.split(' ')[1]
                : null);

        if (!token) {
            return res.status(401).json({
                message: 'Unauthorized: No token provided'
            });
        }

       
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        
        const revokedToken = await RevokedToken.findOne({ token });

        if (revokedToken) {
            return res.status(401).json({
                message: 'Unauthorized: Token has been revoked'
            });
        }

        const user = await User.findById(decoded._id)
            .select('-password');

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized: User not found'
            });
        }

        
        req.user = user;

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Unauthorized: Invalid token'
        });
    }
};

module.exports = { protect };
