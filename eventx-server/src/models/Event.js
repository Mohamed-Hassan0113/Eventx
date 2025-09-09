import mongoose from 'mongoose';

const SeatSchema = new mongoose.Schema({
  seatNo: String,
  isBooked: { type: Boolean, default: false }
}, { _id: false });

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  venue: String,
  price: { type: Number, default: 0 },
  seatsTotal: { type: Number, default: 50 },
  seats: [SeatSchema],
  status: { type: String, enum: ['upcoming','active','closed'], default: 'upcoming' },
  popularity: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Event', EventSchema);
