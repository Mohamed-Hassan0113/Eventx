import { Router } from 'express';
import Event from '../models/Event.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const router = Router();

// Public browse with search/filter
router.get('/', async (req,res,next)=>{
  try{
    const { q, status } = req.query;
    const query = {};
    if(status) query.status = status;
    if(q) query.title = { $regex: q, $options: 'i' };
    const events = await Event.find(query).sort({ date: 1 });
    res.json(events);
  }catch(e){ next(e); }
});

router.get('/:id', async (req,res,next)=>{
  try{
    const ev = await Event.findById(req.params.id);
    if(!ev) return res.status(404).json({ message: 'Not found' });
    res.json(ev);
  }catch(e){ next(e); }
});

// Admin CRUD
router.post('/', requireAuth, requireRole('admin'), async (req,res,next)=>{
  try{
    const { title, description, date, venue, price, seatsTotal, status } = req.body;
    const seats = Array.from({ length: seatsTotal||50 }).map((_,i)=>({ seatNo: `S${i+1}`, isBooked: false }));
    const ev = await Event.create({ title, description, date, venue, price, seatsTotal, seats, status });
    res.status(201).json(ev);
  }catch(e){ next(e); }
});

router.put('/:id', requireAuth, requireRole('admin'), async (req,res,next)=>{
  try{
    const ev = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(ev);
  }catch(e){ next(e); }
});

router.delete('/:id', requireAuth, requireRole('admin'), async (req,res,next)=>{
  try{
    await Event.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  }catch(e){ next(e); }
});

export default router;
