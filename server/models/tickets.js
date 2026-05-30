const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  passengers: [
    {
      name: { type: String, required: true },
      age: { type: Number, required: true },
      gender: { type: String, required: true },
      berth: { type: String }
    }
  ],
  source: { type: String, required: true },
  destination: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, default: "10:00 AM" }, // ✅ no error now
  coachType: { type: String, required: true },
  food: { type: String },

  trainName: { type: String },
  totalTickets: { type: Number },
  remainingTickets: { type: Number }
});

module.exports = mongoose.model('Ticket', ticketSchema);