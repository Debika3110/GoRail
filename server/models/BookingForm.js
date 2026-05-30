const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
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
  date: { type: String, required: true }, // easier than Date parsing
  time: { type: String, default: "10:00 AM" }, // ✅ FIXED
  coachType: { type: String, required: true },
  food: { type: String }
});

const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;