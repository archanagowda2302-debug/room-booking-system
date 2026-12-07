const authServices = require('../services/authServices');

const sendTokenCookie = (res, token) => {
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });
}

const registerUserController = async (req, res, next) => {
    try {
        const { username, email, password, role } = req.body;

        const userData = await authServices.registerUser({
            name: username,
            email,
            password,
            role
        });

        res.status(201).json({
            message: "User registered successfully",
            user: userData
        });

    } catch (error) {
        next(error);
    }
};

const loginUserController = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const result = await authServices.loginUser({
            email,
            password
        });

        res.status(200).json({
            message: "Login successful",
            ...result
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    registerUserController,
    loginUserController
};