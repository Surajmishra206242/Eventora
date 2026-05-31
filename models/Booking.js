const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    userName: {
        type: String,
        required: true
    },

    userEmail: {
        type: String,
        required: true
    },

    tickets: {
        type: Number,
        required: true
    },

    bookedAt: {
        type: Date,
        default: Date.now,
    },

});

module.exports = mongoose.model("Booking", bookingSchema);