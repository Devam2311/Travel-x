const mongoose = require('mongoose');

const hotelBookingSchema = new mongoose.Schema({
  user:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  packageName: { type: String, required: true },
  checkIn:     { type: Date,   required: true },
  checkOut:    { type: Date,   required: true },
  guests:      { type: Number, required: true },
  price:       { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('HotelBooking', hotelBookingSchema);
