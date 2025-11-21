const mongoose = require("mongoose");
const users = require("./user.js");
const Schema = mongoose.Schema;

const rideSchema = new mongoose.Schema({
  startLocation: {
    type: String,
    required: true,
    trim: true,
  },
  endLocation: {
    type: String,
    required: true,
    trim: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  pricePerSeat: {
    type: Number,
    required: true,
    min: 0,
  },
  availableSeats: {
    type: Number,
    required: true,
    min: 1,
    max: 10,
  },
  modeOfTransportation: {
    type: String,
    enum: ["Undecided", "Auto", "Cab"],
    default: "Undecided",
  },
  preference: {
    type: String,
    enum: ["Male", "Female", "Anyone"],
    default: "Anyone",
  },
  isVehicleBooked: {
    type: Boolean,
    default: false,
  },
  additionalNote: {
    type: String,
    trim: true,
  },
  // 👇 Optional: To associate the trip with a user
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Ride = mongoose.model("Ride", rideSchema);
module.exports = Ride;