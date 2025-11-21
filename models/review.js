
const mongoose = require("mongoose");
const Users = require("./user.js");
const Ride = require("./ride.js");


const reviewSchema = new mongoose.Schema(
 
  {
    // Useful denormalized fields for easy rendering
     
   
    authorName: {
      type: String,
      trim: true,
    },
    authorRole: {
      type: String,
      trim: true,          // e.g., "Student", "Daily Commuter"
    },
    avatarUrl: {
      type: String,
      trim: true,
    },

    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      validate: {
        validator: Number.isFinite,
        message: "Rating must be a number.",
      },
    },
    comment: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    createdAt: { type: Date, default: Date.now },
    

    // Optional flags/moderation

    isVerifiedRider: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["published", "hidden", "reported"],
      default: "published",
      index: true,
    },
  },
  
);



const Review =  mongoose.model("review", reviewSchema);
module.exports = Review;