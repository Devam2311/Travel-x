const mongoose = require('mongoose');

const agentBookingSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  agentName:  { type: String, required: true },
  service:    { type: String, required: true },   
  date:       { type: Date,   required: true },
  fee:        { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('AgentBooking', agentBookingSchema);
