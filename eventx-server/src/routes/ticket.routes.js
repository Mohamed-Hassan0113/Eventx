import { Router } from 'express';
import QRCode from 'qrcode';
import Event from '../models/Event.js';
import Ticket from '../models/Ticket.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// Book ticket (dummy payment acceptedIfTrue)
router.post('/book', requireAuth, async (req,res,next)=>{
  try{
    const { eventId, seatNo, acceptTerms } = req.body;
    if(!acceptTerms) return res.status(400).json({ message: 'Payment/terms not confirmed' });
    const ev = await Event.findById(eventId);
    if(!ev) return res.status(404).json({ message: 'Event not found' });
    const seat = ev.seats.find(s=>s.seatNo===seatNo);
    if(!seat || seat.isBooked) return res.status(400).json({ message: 'Seat unavailable' });
    seat.isBooked = true;
    ev.popularity += 1;
    await ev.save();
    const ticket = await Ticket.create({ user: req.user.id, event: ev._id, seatNo, pricePaid: ev.price });
    const qrPayload = JSON.stringify({ ticketId: ticket._id.toString(), eventId: ev._id.toString() });
    const qrDataUrl = await QRCode.toDataURL(qrPayload);
    ticket.qrData = qrDataUrl;
    await ticket.save();
    res.status(201).json(ticket);
  }catch(e){ next(e); }
});

router.get('/mine', requireAuth, async (req,res,next)=>{
  try{
    const tickets = await Ticket.find({ user: req.user.id }).populate('event');
    res.json(tickets);
  }catch(e){ next(e); }
});

// Check-in (scan QR -> ticketId)
router.post('/checkin', requireAuth, async (req,res,next)=>{
  try{
    const { ticketId } = req.body;
    const ticket = await Ticket.findById(ticketId).populate('event');
    if(!ticket) return res.status(404).json({ message: 'Ticket not found' });
    ticket.checkedInAt = new Date();
    await ticket.save();
    res.json({ ok: true, ticket });
  }catch(e){ next(e); }
});

export default router;
