const express = require('express');

const router = express.Router();

const {
    createBooking,
    getMyBookings,
    getAllBookings,
    getBookingById,
    cancelBooking
} = require('../controllers/bookingController');

const {
    protect,
    adminOnly,
    userOnly
} = require('../middleware/authMiddleware');

router.post('/', protect, userOnly, createBooking);

router.get('/my-bookings', protect, userOnly, getMyBookings);

router.get('/all', protect, adminOnly, getAllBookings);

router.get('/:id', protect, getBookingById);

router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;