const Reservation = require('../models/reservationDB');

exports.createBooking = async (req, res) => {
    const clientId = req.user.id;
    try {
        const reservation = new Reservation({
            owner: clientId,
            ...req.body,
        });
        await reservation.save();
        res.json(reservation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        // If admin, return all bookings. If user, return only their bookings.
        // Assuming req.user is populated by authenticateJWT middleware
        // This logic can be split if separate routes are preferred, but shared route 
        // simplifies things if we just check role here.
        // Since we want admin separate, let's keep this specifically for user bookings or update logic.
        // Actually, let's make a clear distinction or handle it:

        // For general user retrieval:
        const reservations = await Reservation.find({ owner: req.user.id });
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getAllBookings = async (req, res) => {
    // Admin only
    try {
        const reservations = await Reservation.find().populate('owner', 'username email phone');
        res.json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateBookingStatus = async (req, res) => {
    // Admin only
    const { status } = req.body; // 'approved' or 'rejected'
    try {
        const reservation = await Reservation.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(reservation);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
