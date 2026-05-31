const Booking = require("../models/Booking");
const Event = require("../models/Event");


// BOOK EVENT PAGE
exports.bookEventPage = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.send("Event not found");
        }

        res.render("bookEvent", { event });

    } catch (error) {

        console.log(error);

        res.send("Error loading booking page");
    }

};



// CREATE BOOKING
exports.createBooking = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.send("Event not found");
        }

        const {
            name,
            email,
            tickets
        } = req.body;

        await Booking.create({

            eventId: event._id,

            userName: name,

            userEmail: email,

            tickets

        });

        res.redirect("/bookings");

    } catch (error) {

        console.log(error);

        res.send("Booking failed");
    }

};



// GET ALL BOOKINGS
exports.getAllBookings = async (req, res) => {

    try {

        const bookings = await Booking.find()
            .populate("eventId");

        res.render("bookings", { bookings });

    } catch (error) {

        console.log(error);

        res.send("Error loading bookings");
    }

};



// DELETE BOOKING
exports.deleteBooking = async (req, res) => {

    try {

        await Booking.findByIdAndDelete(req.params.id);

        res.redirect("/bookings");

    } catch (error) {

        console.log(error);

        res.send("Error deleting booking");
    }

};