const Room = require('../models/Room');
const Booking = require('../models/Booking');

const createRoom = async (req, res) => {
    try {
        const {
            name,
            roomNumber,
            capacity,
            description,
            location
        } = req.body;

        if (!name || !roomNumber || !capacity) {
            return res.status(400).json({
                message: 'Name, room number and capacity are required'
            });
        }

        const existingRoom = await Room.findOne({ roomNumber });

        if (existingRoom) {
            return res.status(409).json({
                message: 'Room number already exists'
            });
        }

        const room = await Room.create({
            name,
            roomNumber,
            capacity,
            description,
            location
        });

        res.status(201).json({
            message: 'Room created successfully',
            room
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find();

        res.status(200).json({
            count: rooms.length,
            rooms
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateRoom = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: 'Room not found'
            });
        }

        const allowedFields = [
            'name',
            'roomNumber',
            'capacity',
            'description',
            'location',
            'isAvailable'
        ];

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                room[field] = req.body[field];
            }
        });

        await room.save();

        res.status(200).json({
            message: 'Room updated successfully',
            room
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteRoom = async (req, res) => {
    try {
        const room = await Room.findById(req.params.id);

        if (!room) {
            return res.status(404).json({
                message: 'Room not found'
            });
        }

        const activeBooking = await Booking.findOne({
            room: room._id,
            status: 'CONFIRMED',
            endTime: { $gt: new Date() }
        });

        if (activeBooking) {
            return res.status(400).json({
                message: 'Cannot delete a room with active bookings'
            });
        }

        await room.deleteOne();

        res.status(200).json({
            message: 'Room deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const checkAvailability = async (req, res) => {
    try {
        const { startTime, endTime } = req.query;

        if (!startTime || !endTime) {
            return res.status(400).json({
                message: 'Start time and end time are required'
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
                message: 'Invalid booking time'
            });
        }

        const bookedRoomIds = await Booking.distinct('room', {
            status: 'CONFIRMED',
            startTime: { $lt: end },
            endTime: { $gt: start }
        });

        const rooms = await Room.find({
            isAvailable: true,
            _id: { $nin: bookedRoomIds }
        });

        res.status(200).json({
            count: rooms.length,
            availableRooms: rooms
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createRoom,
    getAllRooms,
    updateRoom,
    deleteRoom,
    checkAvailability
};