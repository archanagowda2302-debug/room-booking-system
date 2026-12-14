const express = require('express');

const router = express.Router();

const {
    createRoom,
    getAllRooms,
    updateRoom,
    deleteRoom,
    checkAvailability
} = require('../controllers/roomController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

router.get('/', protect, getAllRooms);

router.get('/availability', protect, checkAvailability);

router.post('/', protect, adminOnly, createRoom);

router.put('/:id', protect, adminOnly, updateRoom);

router.delete('/:id', protect, adminOnly, deleteRoom);

module.exports = router;