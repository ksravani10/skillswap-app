const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true, // No two users can have the same email
    },
    password: {
        type: String,
        required: true,
    },
    // This is the "Money" for our app (Time Credits)
    walletBalance: {
        type: Number,
        default: 5, // We give them 5 free hours/credits when thry join!
    },
    // Geo-Location to find neighbors 
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            default: [0, 0]
        },
    },
}, { timestamps: true }); // Automatically manage createdAt and updatedAt fields

module.exports = mongoose.model('User', userSchema)