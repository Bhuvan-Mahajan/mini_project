const mongoose = require('mongoose');
const users = require("./user.js");
const Schema = mongoose.Schema;

const rideSchema = new Schema({
    driver: {
        type: Schema.Types.ObjectId,
        ref: 'User', // Links to the User who is driving
        required: true
    },
    driverName: { // Storing driver name for easier display
        type: String,
        required: true
    },
    startLocation: {
        type: String,
        required: true,
        trim: true
    },
    endLocation: {
        type: String,
        required: true,
        trim: true
    },
    departureTime: {
        type: Date,
        required: true
    },
    availableSeats: {
        type: Number,
        required: true,
        min: 1
    },
    passengers: [{
        type: Schema.Types.ObjectId,
        ref: 'user' // A list of Users who booked this ride
    }],
    pricePerSeat: {
        type: Number,
        required: true
    },
    isFull: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'InProgress', 'Completed', 'Cancelled'],
        default: 'Pending'
    }
}, { timestamps: true }); // Adds createdAt and updatedAt

module.exports = mongoose.model('Ride', rideSchema);