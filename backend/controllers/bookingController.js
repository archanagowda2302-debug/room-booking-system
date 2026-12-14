const Booking = require('../models/Booking');
const Room = require('../models/Room');

const createBooking = async (req, res) => {
    try {
        const { roomId, startTime, endTime } = req.body;

        if (!roomId || !startTime || !endTime) {
            return res.status(400).json({
                message: 'Room, start time and end time are required'
            });
        }

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            start >= end ||
            start <= new Date()
        ) {
            return res.status(400).json({
                message: 'Please provide valid future booking times'
            });
        }

        const room = await Room.findById(roomId);

        if (!room || !room.isAvailable) {
            return res.status(404).json({
                message: 'Room not found or unavailable'
            });
        }

        // Check overlapping bookings
        const conflictingBooking = await Booking.findOne({
            room: roomId,
            status: 'CONFIRMED',
            startTime: { $lt: end },
            endTime: { $gt: start }
        });

        if (conflictingBooking) {
            return res.status(409).json({
                message: 'Room is already booked for this time slot'
            });
        }

        const booking = await Booking.create({
            user: req.user._id,
            room: roomId,
            startTime: start,
            endTime: end
        });

        const populatedBooking = await Booking.findById(booking._id)
            .populate('user', 'name email')
            .populate('room');

        res.status(201).json({
            message: 'Room booked successfully',
            booking: populatedBooking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user._id
        })
            .populate('room')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email')
            .populate('room')
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('user', 'name email')
            .populate('room');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (
            req.user.role !== 'ADMIN' &&
            booking.user._id.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        res.status(200).json({
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (
            req.user.role !== 'ADMIN' &&
            booking.user.toString() !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: 'Access denied'
            });
        }

        if (booking.status === 'CANCELLED') {
            return res.status(400).json({
                message: 'Booking is already cancelled'
            });
        }

        booking.status = 'CANCELLED';

        await booking.save();

        res.status(200).json({
            message: 'Booking cancelled successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getAllBookings,
    getBookingById,
    cancelBooking
};