const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const authenticateJWT = require('../middleware/authenticateJWT');
const authController = require('../controllers/authController');

// User creates booking
router.post('/', authenticateJWT, bookingController.createBooking);

// User gets own bookings
router.get('/my-bookings', authenticateJWT, bookingController.getUserBookings);

// Admin gets all bookings
router.get('/all', authenticateJWT, authController.checkAdmin, bookingController.getAllBookings);

// Admin updates status (approve/reject)
router.put('/:id/status', authenticateJWT, authController.checkAdmin, bookingController.updateBookingStatus);

module.exports = router;
