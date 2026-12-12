
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

dotenv.config({ path: './.env' });

console.log("ENV PATH:", process.cwd());
console.log("JWT EXPIRY:", process.env.JWT_EXPIRY_DATE);

const app = express();


app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());


const authRoutes = require('./routes/authRoutes');
const { errorHandler } = require('./middleware/errorMiddleware');

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.status(200).send('Server is running healthy!');
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running healthy'
    });
});


app.use(errorHandler);

const PORT = process.env.PORT || 5000;


const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log('MongoDB connection failed:', error.message);
    }
};

startServer();
