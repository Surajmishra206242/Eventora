const Event = require("../models/Event");


// GET ALL EVENTS
exports.getAllEvents = async (req, res) => {

    try {

        const events = await Event.find();

        res.render("events", { events });

    } catch (error) {

        console.log(error);

        res.send("Error loading events");
    }

};



// GET SINGLE EVENT
exports.getSingleEvent = async (req, res) => {

    try {

        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.send("Event not found");
        }

        res.render("eventDetails", { event });

    } catch (error) {

        console.log(error);

        res.send("Error loading event");
    }

};



// ADD EVENT PAGE
exports.addEventPage = (req, res) => {

    res.render("addEvent");

};



// CREATE EVENT
exports.createEvent = async (req, res) => {

    try {

        const {
            title,
            description,
            date,
            time,
            location,
            price,
            image
        } = req.body;

        await Event.create({

            title,
            description,
            date,
            time,
            location,
            price,
            image

        });

        res.redirect("/events");

    } catch (error) {

        console.log(error);

        res.send("Error creating event");
    }

};



// DELETE EVENT
exports.deleteEvent = async (req, res) => {

    try {

        await Event.findByIdAndDelete(req.params.id);

        res.redirect("/events");

    } catch (error) {

        console.log(error);

        res.send("Error deleting event");
    }

};