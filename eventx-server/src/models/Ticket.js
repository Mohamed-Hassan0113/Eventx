import mongoose from 'mongoose';

const TicketSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  seatNo: { type: String, required: true },
  pricePaid: { type: Number, required: true },
  qrData: { type: String },
  checkedInAt: { type: Date }
}, { timestamps: true });

export default mongoose.model('Ticket', TicketSchema);
