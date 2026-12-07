
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const RevokedToken = require('../models/RevokedToken');
const AuditLog = require('../models/AuditLog');

const registerUser = async (userData) => {
    const { name, email, password, role } = userData;

    if (!name || !email || !password || !role) {
        const error = new Error('Missing required fields');
        error.statusCode = 400;
        throw error;
    }

    if (password.length < 6) {
        const error = new Error('Password must be at least 6 characters long');
        error.statusCode = 400;
        throw error;
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        const error = new Error('Email already registered');
        error.statusCode = 409;
        throw error;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        username: name,
        email: normalizedEmail,
        password: hashedPassword,
        role
    });

    await AuditLog.create({
        action: 'User Registration',
        actor: {
            userId: user._id,
            email: user.email,
            role: user.role
        },
        details: `User ${user.username} registered with role ${user.role}`
    });

    return user;
};

const loginUser = async (userData) => {
    const { email, password } = userData;

    const user = await User.findOne({
        email: email.toLowerCase().trim()
    }).select('+password');

    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error('Invalid credentials');
    }

    const token = jwt.sign(
        { _id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRY_DATE }
    );

    return {
        user: { name: user.username },
        token
    };
};

module.exports = { registerUser, loginUser };
