
const authServices = require('../services/authServices');

const sendTokenCookie = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000
    });
};

const registerUserController = async (req, res, next) => {
    try {
        const { username, email, password, role } = req.body;

        const user = await authServices.registerUser({
            name: username,
            email,
            password,
            role
        });

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user
        });

    } catch (error) {
        next(error);
    }
};

const loginUserController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const { user, token } = await authServices.loginUser({
            email,
            password
        });

        sendTokenCookie(res, token);

        res.status(200).json({
            success: true,
            message: 'Login successful',
            user,
            token
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUserController,
    loginUserController
};
