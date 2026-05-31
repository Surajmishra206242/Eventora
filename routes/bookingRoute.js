const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const Event = require("../models/Event");
const isAuthenticated = require("../middleware/authMiddleware");

// BOOK EVENT
router.get("/book/:id", isAuthenticated, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.send("Event Not Found");
        }

        const booking = new Booking({
            eventId: event._id,
            userName: req.session.user.name,
            userEmail: req.session.user.email,
            tickets: 1
        });

        await booking.save();

        res.redirect("/bookings");

    } catch (error) {
        console.log(error);
        res.send("Booking Failed");
    }
});

// ALL BOOKINGS
router.get("/bookings", isAuthenticated, async (req, res) => {
    try {
        const bookings = await Booking.find().populate("eventId");

        res.render("bookings", {
            bookings,
            user: req.session.user
        });

    } catch (error) {
        console.log(error);
        res.send("Cannot Load Bookings");
    }
});

// DELETE BOOKING
router.get("/delete-booking/:id", isAuthenticated, async (req, res) => {
    try {
        await Booking.findByIdAndDelete(req.params.id);
        res.redirect("/bookings");

    } catch (error) {
        console.log(error);
        res.send("Delete Failed");
    }
});

module.exports = router;
