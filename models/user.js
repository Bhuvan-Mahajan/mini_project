const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the User Schema
const userSchema = new Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true 
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true, 
        lowercase: true, 
        trim: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'] 
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password is required'],
        minlength: [6, 'Password must be at least 6 characters long'],
        required : true,
    },
    createdAt: {
        type: Date,
        default: Date.now 
    }
   
});



const User = mongoose.model('User', userSchema);

module.exports = User;